import { existsSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { compileLessonToIR, loadLessonFile } from "../../src/lesson/index.js";
import { createMathBridge } from "../../src/math/index.js";
import { createVerbalizerBridge, loadLexicon } from "../../src/speech/text/index.js";
import {
  MockTtsProvider,
  SidecarTtsProvider,
  runVoiceStage,
  type TtsProvider,
  type VoiceProfile,
} from "../../src/speech/tts/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

async function buildExampleIR(lang: "en" | "hi") {
  const loaded = await loadLessonFile(EXAMPLE_LESSON);
  if (!loaded.lesson) throw new Error("Failed to load example");
  const lexEn = await loadLexicon(REPO_ROOT, "en");
  const lexHi = await loadLexicon(REPO_ROOT, "hi");
  return compileLessonToIR(loaded.lesson, {
    lang,
    toolchainLockHash: "dev",
    math: createMathBridge(EXAMPLE_LESSON, loaded.locator),
    verbalizer: createVerbalizerBridge({ en: lexEn, hi: lexHi }),
  });
}

describe("WP-04 Speech sidecar & voice freezing", () => {
  it("freezes segments on first run and makes zero provider calls on second run", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-voice-"));
    try {
      const irEn = await buildExampleIR("en");
      const profile: VoiceProfile = { provider: "mock", voice: "af_heart", online: false };
      const provider = new MockTtsProvider();

      const first = await runVoiceStage({ chapterDir: tmpDir, ir: irEn, profile, provider });
      expect(first.findings).toEqual([]);
      expect(first.synthesizedCount).toBeGreaterThan(10);
      expect(first.reusedCount).toBe(0);
      expect(provider.callCount).toBe(1);
      expect(existsSync(first.lockPath)).toBe(true);

      const second = await runVoiceStage({
        chapterDir: tmpDir,
        ir: irEn,
        profile,
        provider,
        offline: true,
      });
      expect(second.findings).toEqual([]);
      expect(second.synthesizedCount).toBe(0);
      expect(second.reusedCount).toBe(first.synthesizedCount);
      expect(provider.callCount).toBe(1);
      expect(second.durationsMs).toEqual(first.durationsMs);
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it("flags VOICE-MISSING when --offline is used before online voice is frozen", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-voice-offline-"));
    try {
      const irHi = await buildExampleIR("hi");
      const profile: VoiceProfile = { provider: "edge", voice: "hi-IN-SwaraNeural", online: true };
      const provider = new MockTtsProvider();

      const res = await runVoiceStage({
        chapterDir: tmpDir,
        ir: irHi,
        profile,
        provider,
        offline: true,
      });
      expect(res.findings[0]?.code).toBe("VOICE-MISSING");
      expect(provider.callCount).toBe(0);
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it("flags VOICE-MIXED when attempting to switch voices mid-chapter", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-voice-mix-"));
    try {
      const irHi = await buildExampleIR("hi");
      const provider = new MockTtsProvider();
      await runVoiceStage({
        chapterDir: tmpDir,
        ir: irHi,
        profile: { provider: "edge", voice: "hi-IN-SwaraNeural", online: true },
        provider,
      });

      const mixed = await runVoiceStage({
        chapterDir: tmpDir,
        ir: irHi,
        profile: { provider: "indic-parler", voice: "Divya", speaker: "Divya", online: false },
        provider,
      });
      expect(mixed.findings[0]?.code).toBe("VOICE-MIXED");
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it("flags VOICE-UNAVAILABLE with --voice-fallback hint when online provider throws", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-voice-err-"));
    try {
      const irHi = await buildExampleIR("hi");
      const failing: TtsProvider = {
        name: "edge",
        synthesizeBatch() {
          return Promise.reject(new Error("Network unreachable"));
        },
      };
      const res = await runVoiceStage({
        chapterDir: tmpDir,
        ir: irHi,
        profile: { provider: "edge", voice: "hi-IN-SwaraNeural", online: true },
        provider: failing,
      });
      expect(res.findings[0]?.code).toBe("VOICE-UNAVAILABLE");
      expect(res.findings[0]?.message).toContain("--voice-fallback");
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it("invokes Python speech-sidecar synth --json with mock provider", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-sidecar-"));
    try {
      const sidecar = new SidecarTtsProvider("uv", ["run", "--project", path.join(REPO_ROOT, "sidecar"), "speech-sidecar"]);
      const out = await sidecar.synthesizeBatch(
        { provider: "mock", voice: "af_heart", online: false },
        tmpDir,
        [{ id: "seg1", text: "Hello world from lesson forge", hash: "abc123" }],
      );
      expect(out.length).toBe(1);
      expect(out[0]?.durationMs).toBeGreaterThanOrEqual(400);
      expect(existsSync(out[0]?.wavPath ?? "")).toBe(true);

      // Verify align --json and transcribe --json on the synthesized WAV
      const { execFile } = await import("node:child_process");
      const uvArgs = ["run", "--project", path.join(REPO_ROOT, "sidecar"), "speech-sidecar"];

      const runSidecar = (cmd: string, payload: unknown) =>
        new Promise<string>((resolve, reject) => {
          const child = execFile("uv", [...uvArgs, cmd, "--json"], (err, stdout) => {
            if (err) reject(new Error(err.message));
            else resolve(stdout);
          });
          child.stdin?.write(JSON.stringify(payload));
          child.stdin?.end();
        });

      const alignOut = JSON.parse(
        await runSidecar("align", {
          provider: "mock",
          audioPath: out[0]?.wavPath,
          text: "Hello world from lesson forge",
          lang: "en",
        }),
      ) as { words: { word: string; startMs: number; endMs: number }[] };
      expect(alignOut.words.length).toBe(5);
      expect(alignOut.words[0]?.startMs).toBe(0);

      const transOut = JSON.parse(
        await runSidecar("transcribe", {
          provider: "mock",
          audioPath: out[0]?.wavPath,
          expectedText: "Hello world from lesson forge",
          lang: "en",
        }),
      ) as { text: string };
      expect(transOut.text).toBe("Hello world from lesson forge");
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });
});
