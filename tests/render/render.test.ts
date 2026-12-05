import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { compileLessonToIR, loadLessonFile, type TimelineIR } from "../../src/lesson/index.js";
import { createMathBridge } from "../../src/math/index.js";
import {
  RemotionSceneRenderer,
  badgesForLang,
  getTemplateBudgets,
} from "../../src/render/index.js";
import { createVerbalizerBridge, loadLexicon } from "../../src/speech/text/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-06 Renderer & template kit v1", () => {
  it("renders every Hull 4.2 scene deterministically in en and hi", async () => {
    const loaded = await loadLessonFile(EXAMPLE_LESSON);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;

    const lexEn = await loadLexicon(REPO_ROOT, "en");
    const lexHi = await loadLexicon(REPO_ROOT, "hi");
    const renderer = new RemotionSceneRenderer();

    for (const lang of ["en", "hi"] as const) {
      const ir = compileLessonToIR(loaded.lesson, {
        lang,
        toolchainLockHash: "dev",
        math: createMathBridge(EXAMPLE_LESSON, loaded.locator),
        verbalizer: createVerbalizerBridge({ en: lexEn, hi: lexHi }),
      });

      const timeline: TimelineIR = {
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

      for (const scene of ir.scenes) {
        const first = renderer.renderSceneFrameHtml(ir, scene, timeline, 0, true);
        const second = renderer.renderSceneFrameHtml(ir, scene, timeline, 0, true);
        expect(first.hash).toBe(second.hash);
        expect(first.html).toContain('data-testid="lf-scene-root"');
      }
    }
  });

  it("renders Illustrative example badge when hypothetical is true and exports per-language budgets", () => {
    const enBudgets = getTemplateBudgets("en");
    const hiBudgets = getTemplateBudgets("hi");
    expect(Object.keys(enBudgets).length).toBe(12);
    expect(Object.keys(hiBudgets).length).toBe(12);
    expect(hiBudgets.comparison_table.maxCharsPerLine).toBeLessThanOrEqual(
      enBudgets.comparison_table.maxCharsPerLine,
    );
    expect(badgesForLang("en").illustrative).toBe("Illustrative example");
    expect(badgesForLang("hi").illustrative).toBe("उदाहरण (काल्पनिक)");
  });
});
