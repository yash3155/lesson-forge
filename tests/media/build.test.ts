import { existsSync } from "node:fs";
import { copyFile, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { runBuild } from "../../src/cli/build.js";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { validateGate3Media } from "../../src/media/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-07 Build & media assembly", () => {
  it("builds offline and re-renders only 1 scene + re-synthesizes 1 segment when one say is edited", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-build-"));
    try {
      const tmpLesson = path.join(tmpDir, "lesson.yaml");
      await copyFile(EXAMPLE_LESSON, tmpLesson);

      const first = await runBuild(tmpLesson, { offline: true });
      expect(first.hasBlocker).toBe(false);
      expect(first.languages.length).toBe(2);
      const en1 = first.languages.find((l) => l.lang === "en");
      expect(en1?.renderedScenes.length).toBe(9);
      expect(en1?.reusedScenes.length).toBe(0);
      expect(existsSync(en1?.narrationWavPath ?? "")).toBe(true);
      expect(existsSync(en1?.srtPath ?? "")).toBe(true);

      // Edit exactly one `say` in English in s4_2_roadmap
      const originalYaml = await readFile(tmpLesson, "utf8");
      const editedYaml = originalYaml.replace(
        'en: "In the last section we met the main kinds of interest rates that markets quote."',
        'en: "In the previous section we introduced the main kinds of interest rates that markets quote."',
      );
      expect(editedYaml).not.toBe(originalYaml);
      await writeFile(tmpLesson, editedYaml, "utf8");

      const second = await runBuild(tmpLesson, { offline: true });
      expect(second.hasBlocker).toBe(false);
      const en2 = second.languages.find((l) => l.lang === "en");
      expect(en2).toBeDefined();
      const buildLog = JSON.parse(await readFile(en2?.buildLogPath ?? "", "utf8")) as {
        renderedScenes: string[];
        reusedScenes: string[];
        synthesizedSegments: number;
      };
      expect(buildLog.renderedScenes).toEqual(["s4_2_roadmap"]);
      expect(buildLog.reusedScenes.length).toBe(8);
      expect(buildLog.synthesizedSegments).toBe(1);

      // Hindi was untouched -> 0 scenes re-rendered, 0 segments re-synthesized
      const hi2 = second.languages.find((l) => l.lang === "hi");
      expect(hi2?.renderedScenes).toEqual([]);
      expect(hi2?.reusedScenes.length).toBe(9);
      expect(hi2?.synthesizedSegments).toBe(0);
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it("validates Gate 3 PROBE and AV-DURATION checks", () => {
    const ok = validateGate3Media("out.mp4", {
      videoCodec: "h264",
      pixFmt: "yuv420p",
      width: 1920,
      height: 1080,
      fps: 30,
      videoDurationMs: 12000,
      audioCodec: "aac",
      sampleRate: 48000,
      channels: 2,
      audioDurationMs: 12020,
    });
    expect(ok).toEqual([]);

    const bad = validateGate3Media("bad.mp4", {
      videoCodec: "vp9",
      pixFmt: "yuv420p",
      width: 1280,
      height: 720,
      fps: 30,
      videoDurationMs: 12000,
      audioCodec: "mp3",
      sampleRate: 44100,
      channels: 1,
      audioDurationMs: 12500,
    });
    expect(bad.some((f) => f.code === "PROBE")).toBe(true);
    expect(bad.some((f) => f.code === "AV-DURATION")).toBe(true);
  });
});
