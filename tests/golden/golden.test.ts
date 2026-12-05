import { copyFile, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { runBuild } from "../../src/cli/build.js";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { compileLessonToIR, loadLessonFile, type TimelineIR } from "../../src/lesson/index.js";
import { createMathBridge } from "../../src/math/index.js";
import { RemotionSceneRenderer } from "../../src/render/index.js";
import { createVerbalizerBridge, loadLexicon } from "../../src/speech/text/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-11 Golden tests", () => {
  it("produces identical frame hashes and builds offline for Hull 4.2 in en and hi", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-golden-"));
    try {
      const tmpLesson = path.join(tmpDir, "lesson.yaml");
      await copyFile(EXAMPLE_LESSON, tmpLesson);
      const built = await runBuild(tmpLesson, { offline: true });
      expect(built.hasBlocker).toBe(false);

      const loaded = await loadLessonFile(EXAMPLE_LESSON);
      if (!loaded.lesson) return;
      const lexEn = await loadLexicon(REPO_ROOT, "en");
      const lexHi = await loadLexicon(REPO_ROOT, "hi");
      const renderer = new RemotionSceneRenderer();

      for (const lang of ["en", "hi"] as const) {
        const ir = compileLessonToIR(loaded.lesson, {
          lang,
          toolchainLockHash: "golden",
          math: createMathBridge(EXAMPLE_LESSON, loaded.locator),
          verbalizer: createVerbalizerBridge({ en: lexEn, hi: lexHi }),
        });
        const tl: TimelineIR = {
          fps: 30,
          totalFrames: ir.scenes.length * 90,
          scenes: ir.scenes.map((s, i) => ({
            id: s.id,
            startFrame: i * 90,
            durationFrames: 90,
            segments: [],
            cues: [],
          })),
        };
        const hashesA = ir.scenes.map((s) => renderer.renderSceneFrameHtml(ir, s, tl, 0, true).hash);
        const hashesB = ir.scenes.map((s) => renderer.renderSceneFrameHtml(ir, s, tl, 0, true).hash);
        expect(hashesA).toEqual(hashesB);
      }
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });
});
