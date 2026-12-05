import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { makeFinding } from "../../core/index.js";
import type { Finding, Lang, LessonIR } from "../../lesson/ir.js";
import type { VoiceProfile } from "./config.js";
import type { SynthSegmentInput, SynthSegmentOutput, TtsProvider } from "./provider.js";

export interface FrozenSegmentEntry {
  hash: string;
  file: string;
  format: string;
  durationMs: number;
  provider: string;
  voice: string;
}

export interface VoiceLockFile {
  lockVersion: 1;
  lang: Lang;
  provider: string;
  voice: string;
  segments: Record<string, FrozenSegmentEntry>;
}

export interface VoiceStageOptions {
  chapterDir: string;
  ir: LessonIR;
  profile: VoiceProfile;
  provider: TtsProvider;
  offline?: boolean;
}

export interface VoiceStageResult {
  lockPath: string;
  durationsMs: Record<string, number>;
  audioPaths: Record<string, string>;
  synthesizedCount: number;
  reusedCount: number;
  findings: Finding[];
}

export async function runVoiceStage(options: VoiceStageOptions): Promise<VoiceStageResult> {
  const { chapterDir, ir, profile, provider, offline = false } = options;
  const langDir = path.join(chapterDir, "voice", ir.lang);
  const lockPath = path.join(langDir, "voice.lock.json");
  const findings: Finding[] = [];

  const profileVoice = profile.voice || profile.speaker || profile.provider;
  let lock: VoiceLockFile = {
    lockVersion: 1,
    lang: ir.lang,
    provider: profile.provider,
    voice: profileVoice,
    segments: {},
  };

  if (existsSync(lockPath)) {
    const raw = await readFile(lockPath, "utf8");
    lock = JSON.parse(raw) as VoiceLockFile;
    if (lock.provider !== profile.provider || lock.voice !== profileVoice) {
      findings.push(
        makeFinding({
          code: "VOICE-MIXED",
          severity: "BLOCKER",
          message: `Language '${ir.lang}' already has frozen segments from ${lock.provider}/${lock.voice}; refusing to mix with ${profile.provider}/${profileVoice}`,
          fingerprint: `VOICE-MIXED:${ir.lang}`,
        }),
      );
      return {
        lockPath,
        durationsMs: {},
        audioPaths: {},
        synthesizedCount: 0,
        reusedCount: 0,
        findings,
      };
    }
  }

  const durationsMs: Record<string, number> = {};
  const audioPaths: Record<string, string> = {};
  const toSynthesize: SynthSegmentInput[] = [];
  let reusedCount = 0;

  for (const scene of ir.scenes) {
    for (const seg of scene.segments) {
      if (seg.kind !== "speech") continue;
      const existing = lock.segments[seg.hash];
      if (existing) {
        const absFile = path.join(langDir, existing.file);
        if (existsSync(absFile)) {
          durationsMs[seg.id] = existing.durationMs;
          audioPaths[seg.id] = absFile;
          reusedCount += 1;
          continue;
        }
      }
      toSynthesize.push({ id: seg.id, text: seg.spoken, hash: seg.hash });
    }
  }

  let synthesizedCount = 0;
  if (toSynthesize.length > 0) {
    if (offline && profile.online) {
      findings.push(
        makeFinding({
          code: "VOICE-MISSING",
          severity: "BLOCKER",
          message: `--offline is set and ${String(toSynthesize.length)} '${ir.lang}' segments are not frozen yet`,
          fingerprint: `VOICE-MISSING:${ir.lang}`,
        }),
      );
      return {
        lockPath,
        durationsMs,
        audioPaths,
        synthesizedCount: 0,
        reusedCount,
        findings,
      };
    }

    let outputs: SynthSegmentOutput[];
    try {
      outputs = await provider.synthesizeBatch(profile, langDir, toSynthesize);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const code = profile.online ? "VOICE-UNAVAILABLE" : "TTS-FAIL";
      const hint = profile.online ? " Use --voice-fallback (indic-parler) for offline Hindi." : "";
      findings.push(
        makeFinding({
          code,
          severity: "BLOCKER",
          message: `TTS failed for '${ir.lang}' (${profile.provider}): ${msg}.${hint}`,
          fingerprint: `${code}:${ir.lang}`,
        }),
      );
      return {
        lockPath,
        durationsMs,
        audioPaths,
        synthesizedCount: 0,
        reusedCount,
        findings,
      };
    }

    await mkdir(langDir, { recursive: true });
    for (const out of outputs) {
      if (out.durationMs <= 300) {
        findings.push(
          makeFinding({
            code: "TTS-FAIL",
            severity: "BLOCKER",
            message: `Segment '${out.id}' produced audio shorter than 0.3 s (${String(out.durationMs)} ms)`,
            fingerprint: `TTS-FAIL:${out.id}`,
          }),
        );
      }
      const relFile = path.basename(out.audioPath);
      lock.segments[out.hash] = {
        hash: out.hash,
        file: relFile,
        format: out.format,
        durationMs: out.durationMs,
        provider: profile.provider,
        voice: profileVoice,
      };
      durationsMs[out.id] = out.durationMs;
      audioPaths[out.id] = out.audioPath;
      synthesizedCount += 1;
    }

    await writeFile(lockPath, JSON.stringify(lock, null, 2) + "\n", "utf8");
  }

  return {
    lockPath,
    durationsMs,
    audioPaths,
    synthesizedCount,
    reusedCount,
    findings,
  };
}
