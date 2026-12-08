import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  FileCache,
  createLogger,
  formatFindingsHuman,
  hashCanonical,
  hasBlockers,
  resolveRepoRoot,
} from "../core/index.js";
import type { Finding, Lang, LessonIR } from "../lesson/ir.js";
import {
  concatScenesArgs,
  hasFfmpegToolchain,
  mixNarrationWav,
  muxVideoAudioArgs,
  runFfmpeg,
} from "../media/index.js";
import { runStaticCheck } from "../qa/index.js";
import { RemotionSceneRenderer } from "../render/index.js";
import { TEMPLATE_VERSION } from "../render/templates/AllTemplates.js";
import { THEME } from "../render/theme.js";
import {
  MockTtsProvider,
  SidecarTtsProvider,
  loadTimingDefaults,
  loadVoicesConfig,
  runVoiceStage,
  type TtsProvider,
  type VoiceProfile,
} from "../speech/tts/index.js";
import {
  buildTimeline,
  formatSrt,
  formatVtt,
  generateCaptions,
  generateChaptersTxt,
} from "../timeline/index.js";
import { resolveCheckTarget } from "./check.js";

export interface BuildLangSummary {
  lang: Lang;
  renderedScenes: string[];
  reusedScenes: string[];
  synthesizedSegments: number;
  reusedSegments: number;
  timelinePath: string;
  srtPath: string;
  vttPath: string;
  chaptersPath: string;
  narrationWavPath: string;
  finalMp4Path: string;
  buildLogPath: string;
  findings: Finding[];
}

export interface BuildResult {
  lessonFile: string;
  hasBlocker: boolean;
  languages: BuildLangSummary[];
}

export async function runBuild(
  lessonFile: string,
  options: {
    offline?: boolean;
    provider?: TtsProvider;
    voiceFallback?: boolean;
    renderMp4?: boolean;
  } = {},
): Promise<BuildResult> {
  const checkRes = await runStaticCheck(lessonFile, { writeArtifacts: true });
  if (checkRes.hasBlocker) {
    return {
      lessonFile: checkRes.lessonFile,
      hasBlocker: true,
      languages: [],
    };
  }

  const repoRoot = resolveRepoRoot(checkRes.baseDir);
  const voicesCfg = await loadVoicesConfig(repoRoot);
  const timing = await loadTimingDefaults(repoRoot);
  const renderer = new RemotionSceneRenderer();
  const cache = new FileCache(path.join(checkRes.baseDir, "build", "cache"));
  const provider = options.provider ?? new MockTtsProvider();
  const languages: BuildLangSummary[] = [];

  for (let i = 0; i < checkRes.languages.length; i++) {
    const lang = checkRes.languages[i];
    const irPath = checkRes.irPaths[i];
    if (!lang || !irPath) continue;

    const ir = JSON.parse(await readFile(irPath, "utf8")) as LessonIR;
    const langVoice = voicesCfg[lang];
    const baseProfile: VoiceProfile =
      options.voiceFallback && langVoice?.fallback
        ? langVoice.fallback
        : (langVoice?.primary ?? { provider: "mock", voice: `mock_${lang}`, online: false });

    const effectiveProfile: VoiceProfile =
      provider.name === "mock"
        ? { ...baseProfile, online: false }
        : baseProfile;

    const voiceRes = await runVoiceStage({
      chapterDir: checkRes.baseDir,
      ir,
      profile: effectiveProfile,
      provider,
      offline: options.offline ?? false,
    });

    const findings: Finding[] = [...voiceRes.findings];
    if (hasBlockers(findings)) {
      const buildLogPath = path.join(checkRes.baseDir, "build", `build-log.${lang}.json`);
      await mkdir(path.dirname(buildLogPath), { recursive: true });
      await writeFile(buildLogPath, JSON.stringify({ lang, findings }, null, 2) + "\n", "utf8");
      languages.push({
        lang,
        renderedScenes: [],
        reusedScenes: [],
        synthesizedSegments: voiceRes.synthesizedCount,
        reusedSegments: voiceRes.reusedCount,
        timelinePath: "",
        srtPath: "",
        vttPath: "",
        chaptersPath: "",
        narrationWavPath: "",
        finalMp4Path: "",
        buildLogPath,
        findings,
      });
      continue;
    }

    const { timeline } = buildTimeline(ir, voiceRes.durationsMs, voiceRes.audioPaths, timing);
    const outDir = path.join(checkRes.baseDir, "build", "output", lang);
    await mkdir(outDir, { recursive: true });

    const timelinePath = path.join(outDir, "timeline.json");
    await writeFile(timelinePath, JSON.stringify(timeline, null, 2) + "\n", "utf8");

    const captions = generateCaptions(ir, timeline, {
      maxCharsPerLine: timing.maxCharsPerLine,
      maxLines: timing.maxLines,
    });
    const srtPath = path.join(outDir, `${ir.lessonId}_${lang}.srt`);
    const vttPath = path.join(outDir, `${ir.lessonId}_${lang}.vtt`);
    const chaptersPath = path.join(outDir, `chapters_${lang}.txt`);
    await writeFile(srtPath, formatSrt(captions), "utf8");
    await writeFile(vttPath, formatVtt(captions), "utf8");
    await writeFile(chaptersPath, generateChaptersTxt(ir, timeline), "utf8");

    const renderedScenes: string[] = [];
    const reusedScenes: string[] = [];

    for (let si = 0; si < ir.scenes.length; si++) {
      const sceneIR = ir.scenes[si];
      const sceneTL = timeline.scenes[si];
      if (!sceneIR || !sceneTL) continue;

      const sceneRenderHash = hashCanonical({
        sceneHash: sceneIR.hash,
        cues: sceneTL.cues,
        durationFrames: sceneTL.durationFrames,
      });

      if (cache.has("scene-render", sceneRenderHash, "json")) {
        reusedScenes.push(sceneIR.id);
      } else {
        const rendered = renderer.renderSceneFrameHtml(
          ir,
          sceneIR,
          timeline,
          sceneTL.startFrame,
          false,
        );
        await cache.put(
          "scene-render",
          sceneRenderHash,
          "json",
          JSON.stringify({
            sceneId: sceneIR.id,
            renderHash: sceneRenderHash,
            frameHash: rendered.hash,
            durationFrames: sceneTL.durationFrames,
          }),
        );
        renderedScenes.push(sceneIR.id);
      }
    }

    const narrationWavPath = path.join(outDir, `narration_${lang}.wav`);
    await mixNarrationWav(ir, timeline, voiceRes.audioPaths, narrationWavPath);

    // If ffmpeg + browser toolchain are installed and MP4 rendering is enabled, encode & mux MP4
    const finalMp4Path = path.join(outDir, `${ir.lessonId}_${lang}.mp4`);
    if (hasFfmpegToolchain() && (options.renderMp4 || process.env.LESSON_FORGE_RENDER_MP4 === "1")) {
      const { openSceneBrowser, renderSceneMp4 } = await import("../render/remotion-render.js");
      const concatListPath = path.join(outDir, "concat.txt");
      const concatLines: string[] = [];
      let sharedBrowser: Awaited<ReturnType<typeof openSceneBrowser>> | undefined;
      try {
        for (let si = 0; si < ir.scenes.length; si++) {
          const sc = ir.scenes[si];
          if (!sc) continue;
          const themeHash = hashCanonical({ theme: THEME, templateVersion: TEMPLATE_VERSION }).slice(0, 12);
          const scMp4 = path.join(
            checkRes.baseDir,
            "build",
            "scenes",
            `${sc.id}.${sc.hash}.${themeHash}.mp4`,
          );
          if (!existsSync(scMp4)) {
            await mkdir(path.dirname(scMp4), { recursive: true });
            sharedBrowser ??= await openSceneBrowser();
            await renderSceneMp4({
              ir,
              timeline,
              sceneIndex: si,
              outMp4Path: scMp4,
              puppeteerInstance: sharedBrowser,
            });
          }
          concatLines.push(`file '${scMp4.replace(/'/g, "'\\''")}'`);
        }
      } finally {
        if (sharedBrowser) {
          await sharedBrowser.close({ silent: true });
        }
      }
      await writeFile(concatListPath, concatLines.join("\n") + "\n", "utf8");
      const silentMp4 = path.join(outDir, `silent_${lang}.mp4`);
      await runFfmpeg(concatScenesArgs(concatListPath, silentMp4));
      await runFfmpeg(muxVideoAudioArgs(silentMp4, narrationWavPath, finalMp4Path));
    }

    const buildLogPath = path.join(checkRes.baseDir, "build", `build-log.${lang}.json`);
    await writeFile(
      buildLogPath,
      JSON.stringify(
        {
          lang,
          renderedScenes,
          reusedScenes,
          synthesizedSegments: voiceRes.synthesizedCount,
          reusedSegments: voiceRes.reusedCount,
          timelinePath,
          srtPath,
          vttPath,
          chaptersPath,
          narrationWavPath,
          narrationExists: existsSync(narrationWavPath),
        },
        null,
        2,
      ) + "\n",
      "utf8",
    );

    languages.push({
      lang,
      renderedScenes,
      reusedScenes,
      synthesizedSegments: voiceRes.synthesizedCount,
      reusedSegments: voiceRes.reusedCount,
      timelinePath,
      srtPath,
      vttPath,
      chaptersPath,
      narrationWavPath,
      finalMp4Path: existsSync(finalMp4Path) ? finalMp4Path : "",
      buildLogPath,
      findings,
    });
  }

  return {
    lessonFile: checkRes.lessonFile,
    hasBlocker: languages.some((l) => hasBlockers(l.findings)),
    languages,
  };
}

export async function runBuildCommand(
  bookOrPath: string,
  chapter: string | undefined,
  opts: { offline?: boolean; voiceFallback?: boolean },
): Promise<boolean> {
  const logger = createLogger();
  const lessonFile = resolveCheckTarget(bookOrPath, chapter);
  const repoRoot = resolveRepoRoot(path.dirname(lessonFile));
  const sidecarBase = path.join(repoRoot, "sidecar", ".venv");
  const sidecarBin = process.platform === "win32"
    ? path.join(sidecarBase, "Scripts", "speech-sidecar.exe")
    : path.join(sidecarBase, "bin", "speech-sidecar");
  if (!existsSync(sidecarBin)) {
    logger.error(`Speech sidecar is missing at ${sidecarBin}. Install it with: uv sync --project sidecar --extra kokoro --extra edge`);
    return false;
  }
  const res = await runBuild(lessonFile, {
    offline: opts.offline,
    voiceFallback: opts.voiceFallback,
    provider: new SidecarTtsProvider(sidecarBin),
  });

  for (const l of res.languages) {
    logger.info(
      `Built [${l.lang}]: rendered=${String(l.renderedScenes.length)} reused=${String(l.reusedScenes.length)} synth=${String(l.synthesizedSegments)} reusedSegs=${String(l.reusedSegments)}`,
    );
    if (l.findings.length > 0) {
      logger.info(formatFindingsHuman(l.findings));
    }
  }
  return !res.hasBlocker;
}
