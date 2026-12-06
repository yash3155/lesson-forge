import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  createLogger,
  formatFindingsHuman,
  resolveRepoRoot,
  resolveToolchainDir,
} from "../core/index.js";
import {
  discoverChapterInputs,
  prepareLessonFromChapter,
} from "../lesson/index.js";
import { runStaticCheck } from "../qa/check.js";
import { runPrepare } from "../qa/prepare.js";
import { runReview } from "../qa/review.js";
import { SidecarTtsProvider, type TtsProvider } from "../speech/tts/index.js";
import { runBuild } from "./build.js";
import { runPackage } from "./package.js";
import { checkChapterFrozenVoices, runOfflinePreflight } from "./preflight.js";

const LANG_FOLDERS: Record<string, string> = {
  en: "english",
  hi: "hindi",
};

export interface ProduceChapterOptions {
  book: string;
  chapter: string;
  library?: string;
  keepIntermediates?: boolean;
  /** Synthesize missing offline-capable (e.g. local Kokoro English) voices via local speech-sidecar. */
  synthLocal?: boolean;
  /** Internal test hook to allow running without ffmpeg/browser binaries in CI. */
  skipMediaPreflight?: boolean;
  /** Internal test hook to skip MP4 encoding when ffmpeg/browser are absent in CI. */
  renderMp4?: boolean;
  /** Internal test hook to override repo root. */
  repoRoot?: string;
  /** Internal test hook to override toolchain directory. */
  toolchainDir?: string;
  /** Internal test hook to override log output. */
  log?: (line: string) => void;
}

export interface ProduceChapterResult {
  ok: boolean;
  failedStage?: string;
  error?: string;
  platformArch: string;
  languagesProduced: string[];
  outputPaths: Record<string, string>;
  chapterLibraryDir?: string;
  manifestPath?: string;
}

class FrozenOnlyTtsProvider implements TtsProvider {
  readonly name = "frozen-only";

  synthesizeBatch(): Promise<never> {
    return Promise.reject(
      new Error("Offline production refuses to synthesize unfrozen voice segments."),
    );
  }
}

export async function runProduceChapter(
  options: ProduceChapterOptions,
): Promise<ProduceChapterResult> {
  const logger = createLogger();
  const log =
    options.log ??
    ((msg: string) => {
      logger.info(msg);
    });
  const repoRoot = options.repoRoot ?? resolveRepoRoot();
  const toolchainDir = options.toolchainDir ?? resolveToolchainDir();

  const book = options.book.trim();
  const chapter = options.chapter.trim();

  if (!book || !chapter) {
    const msg = "Both --book and --chapter are required.";
    log(`FAILED at Stage 0 (Offline preflight): ${msg}`);
    return {
      ok: false,
      failedStage: "Stage 0: Offline preflight",
      error: msg,
      platformArch: `${process.platform}-${process.arch}`,
      languagesProduced: [],
      outputPaths: {},
    };
  }

  // Stage 0: Offline preflight
  log("Stage 0: Offline preflight - starting");
  const preflight = await runOfflinePreflight({
    repoRoot,
    toolchainDir,
    skipBrowserCheck: options.skipMediaPreflight,
    skipFfmpegCheck: options.skipMediaPreflight,
  });
  log(`Platform: ${preflight.platformArch} (Node v${preflight.nodeVersion})`);
  log(`Toolchain directory: ${preflight.toolchainDir}`);
  if (preflight.browserPath) {
    log(`Remotion browser: ${preflight.browserPath}`);
    process.env.REMOTION_BROWSER_EXECUTABLE = preflight.browserPath;
  }
  if (!preflight.toolchainLockHasPlatformEntries) {
    log(
      `Note: toolchain.lock.json has no pinned platform entries for ${preflight.platformArch}; relying on locally provisioned tools.`,
    );
  }

  if (!preflight.ok) {
    const details = preflight.issues
      .map((iss) => `- ${iss.item}: ${iss.detail}\n  Offline fix: ${iss.remediation}`)
      .join("\n");
    log(`FAILED at Stage 0 (Offline preflight):\n${details}`);
    return {
      ok: false,
      failedStage: "Stage 0: Offline preflight",
      error: details,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }
  log("Stage 0: Offline preflight - passed");

  // Stage 1: Locate and validate the selected chapter's script
  log("Stage 1: Locate and validate chapter script - starting");
  const discovery = discoverChapterInputs(repoRoot, book, chapter);
  if (discovery.mode === "missing") {
    const msg =
      `Chapter inputs not found for book '${book}', chapter '${chapter}'. ` +
      `Expected ${discovery.authoringLessonPath} or ${discovery.enScriptPath}.`;
    log(`FAILED at Stage 1 (Locate and validate chapter script): ${msg}`);
    return {
      ok: false,
      failedStage: "Stage 1: Locate and validate chapter script",
      error: msg,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }
  log(
    `Stage 1: Locate and validate chapter script - found ${discovery.mode === "lesson-yaml" ? discovery.authoringLessonPath : discovery.enScriptPath}`,
  );
  if (discovery.hiScriptPath) {
    log(`Stage 1: Hindi script found at ${discovery.hiScriptPath}`);
  } else if (discovery.mode === "script-only") {
    log("Stage 1: No Hindi script found; producing English only.");
  }

  // Stage 2: Prepare machine-readable lesson data needed by the renderer
  log("Stage 2: Prepare machine-readable lesson data - starting");
  const preparedLesson = await prepareLessonFromChapter({ repoRoot, book, chapter });
  if (!preparedLesson.ok) {
    log(`FAILED at Stage 2 (Prepare machine-readable lesson data):\n${preparedLesson.message}`);
    return {
      ok: false,
      failedStage: "Stage 2: Prepare machine-readable lesson data",
      error: preparedLesson.message,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }
  log(
    `Stage 2: Prepare machine-readable lesson data - ready (${preparedLesson.lessonFile}, sourceMode=${preparedLesson.sourceMode}, regenerated=${String(preparedLesson.regenerated)})`,
  );

  // Stage 3: Run static checks and report all blocking missing information before rendering
  log("Stage 3: Run static checks - starting");
  const checkRes = await runStaticCheck(preparedLesson.lessonFile, { writeArtifacts: true });
  if (checkRes.hasBlocker) {
    const summary = formatFindingsHuman(checkRes.findings);
    log(`FAILED at Stage 3 (Run static checks):\n${summary}`);
    return {
      ok: false,
      failedStage: "Stage 3: Run static checks",
      error: summary,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }
  log(
    `Stage 3: Run static checks - passed for languages: ${checkRes.languages.join(", ")} (report: ${checkRes.checkReportPath})`,
  );

  // Stage 4: Prepare layouts and verify safe areas
  log("Stage 4: Prepare layouts and verify safe areas - starting");
  const prepareRes = await runPrepare(preparedLesson.lessonFile);
  if (prepareRes.hasBlocker) {
    const details = prepareRes.reports
      .filter((r) => r.findings.length > 0)
      .map((r) => `[${r.lang}]\n${formatFindingsHuman(r.findings)}`)
      .join("\n");
    log(`FAILED at Stage 4 (Prepare layouts and verify safe areas):\n${details}`);
    return {
      ok: false,
      failedStage: "Stage 4: Prepare layouts and verify safe areas",
      error: details,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }
  log(
    `Stage 4: Prepare layouts and verify safe areas - passed (${prepareRes.reports.map((r) => `${r.lang}:${String(r.stills.length)} stills`).join(", ")})`,
  );

  // Stage 5: Verify frozen voice segments and build timeline
  log("Stage 5: Build timeline and verify frozen voice segments - starting");
  let ttsProvider: TtsProvider = new FrozenOnlyTtsProvider();
  if (options.synthLocal) {
    const sidecarBase = path.join(repoRoot, "sidecar", ".venv");
    const sidecarBin =
      process.platform === "win32"
        ? path.join(sidecarBase, "Scripts", "speech-sidecar.exe")
        : path.join(sidecarBase, "bin", "speech-sidecar");
    if (!existsSync(sidecarBin)) {
      const msg =
        `Local speech sidecar not found at ${sidecarBin}. ` +
        "Install it once with: uv sync --project sidecar --extra kokoro";
      log(`FAILED at Stage 5 (Build timeline and verify frozen voice segments): ${msg}`);
      return {
        ok: false,
        failedStage: "Stage 5: Build timeline and verify frozen voice segments",
        error: msg,
        platformArch: preflight.platformArch,
        languagesProduced: [],
        outputPaths: {},
      };
    }
    ttsProvider = new SidecarTtsProvider(sidecarBin);
    log(`Stage 5: Using local offline speech sidecar (${sidecarBin}) for any unfrozen offline voices.`);
  } else {
    const voiceCheck = await checkChapterFrozenVoices(checkRes.baseDir, checkRes.irPaths);
    if (!voiceCheck.ok) {
      const details = voiceCheck.issues
        .map((iss) => `- ${iss.item}: ${iss.detail}\n  Offline fix: ${iss.remediation}`)
        .join("\n");
      log(`FAILED at Stage 5 (Build timeline and verify frozen voice segments):\n${details}`);
      return {
        ok: false,
        failedStage: "Stage 5: Build timeline and verify frozen voice segments",
        error: details,
        platformArch: preflight.platformArch,
        languagesProduced: [],
        outputPaths: {},
      };
    }
  }
  log("Stage 5: Build timeline and verify frozen voice segments - passed");

  // Stage 6: Render and mux the complete chapter video
  log("Stage 6: Render and mux chapter video - starting");
  const buildRes = await runBuild(preparedLesson.lessonFile, {
    offline: true,
    provider: ttsProvider,
    renderMp4: options.renderMp4 ?? true,
  });
  if (buildRes.hasBlocker) {
    const details = buildRes.languages
      .filter((l) => l.findings.length > 0)
      .map((l) => `[${l.lang}]\n${formatFindingsHuman(l.findings)}`)
      .join("\n");
    log(`FAILED at Stage 6 (Render and mux chapter video):\n${details}`);
    return {
      ok: false,
      failedStage: "Stage 6: Render and mux chapter video",
      error: details,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }
  for (const langSummary of buildRes.languages) {
    log(
      `Stage 6 [${langSummary.lang}]: renderedScenes=${String(langSummary.renderedScenes.length)}, reusedScenes=${String(langSummary.reusedScenes.length)}, reusedVoiceSegments=${String(langSummary.reusedSegments)}`,
    );
  }
  log("Stage 6: Render and mux chapter video - passed");

  // Stage 7: Run media review and package result
  log("Stage 7: Run media review and package result - starting");
  const reviewRes = await runReview(preparedLesson.lessonFile, {
    languages: checkRes.languages,
  });
  if (reviewRes.hasUnwaivedHighOrBlocker) {
    const msg = `Media review blocked packaging. See QA report: ${reviewRes.reportMdPath}`;
    log(`FAILED at Stage 7 (Run media review and package result): ${msg}`);
    return {
      ok: false,
      failedStage: "Stage 7: Run media review and package result",
      error: msg,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }

  const pkgRes = await runPackage(preparedLesson.lessonFile, {
    libraryDir: options.library,
    keepIntermediates: options.keepIntermediates,
  });
  if (!pkgRes.ok) {
    const msg = `Packaging failed. See QA report: ${reviewRes.reportMdPath}`;
    log(`FAILED at Stage 7 (Run media review and package result): ${msg}`);
    return {
      ok: false,
      failedStage: "Stage 7: Run media review and package result",
      error: msg,
      platformArch: preflight.platformArch,
      languagesProduced: [],
      outputPaths: {},
    };
  }
  log(
    `Stage 7: Run media review and package result - passed (${pkgRes.noop ? "up-to-date cache hit" : `${String(pkgRes.filesWritten.length)} files packaged`})`,
  );

  // Stage 8: Print exact English and, if available, Hindi output paths
  log("Stage 8: Output paths");
  const outputPaths: Record<string, string> = {};
  const languagesProduced: string[] = [];

  if (existsSync(pkgRes.manifestPath)) {
    const manifest = JSON.parse(await readFile(pkgRes.manifestPath, "utf8")) as {
      bookId: string;
      chapterFolder: string;
      languages: string[];
    };
    const chMatch = /^(ch\d+)-(.*)$/i.exec(manifest.chapterFolder);
    const chCode = chMatch?.[1] ?? "ch01";
    const slug = chMatch?.[2] ?? manifest.chapterFolder;

    for (const lang of manifest.languages) {
      languagesProduced.push(lang);
      const langFolder = LANG_FOLDERS[lang] ?? lang;
      const mp4Path = path.join(
        pkgRes.chapterLibraryDir,
        langFolder,
        `${manifest.bookId}_${chCode}_${slug}_${lang}.mp4`,
      );
      outputPaths[lang] = mp4Path;
      log(`Output (${lang}): ${mp4Path}`);
    }
  }

  log(`Manifest: ${pkgRes.manifestPath}`);
  log("Chapter production completed successfully.");

  return {
    ok: true,
    platformArch: preflight.platformArch,
    languagesProduced,
    outputPaths,
    chapterLibraryDir: pkgRes.chapterLibraryDir,
    manifestPath: pkgRes.manifestPath,
  };
}

export async function runProduceChapterCommand(opts: {
  book?: string;
  chapter?: string;
  library?: string;
  keepIntermediates?: boolean;
  synthLocal?: boolean;
}): Promise<boolean> {
  if (!opts.book || !opts.chapter) {
    const logger = createLogger();
    logger.error("Usage: npm run produce:chapter -- --book <book> --chapter <chapter>");
    return false;
  }
  const res = await runProduceChapter({
    book: opts.book,
    chapter: opts.chapter,
    library: opts.library,
    keepIntermediates: opts.keepIntermediates,
    synthLocal: opts.synthLocal,
  });
  return res.ok;
}
