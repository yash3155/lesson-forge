import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { compileLessonToIR, loadLessonFile, type TimelineIR } from "../../src/lesson/index.js";
import { createMathBridge } from "../../src/math/index.js";
import { RemotionSceneRenderer } from "../../src/render/index.js";
import { computeFormulaMorph } from "../../src/render/motion/morph.js";
import { createVerbalizerBridge, loadLexicon } from "../../src/speech/text/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-13 Motion & visual enhancements v1", () => {
  it("morphs eq4_3 line1 -> line2 -> line3 with no duplicated or missing matched symbols", () => {
    const line1 = String.raw`R_c = m \ln\left(1 + \frac{R_m}{m}\right)`;
    const line2 = String.raw`R_c = 2\,\ln\left(1 + \frac{0.10}{2}\right)`;
    const line3 = String.raw`R_c = 0.09758 = 9.758\%`;

    for (const p of [0, 0.25, 0.5, 0.75, 1]) {
      const m12 = computeFormulaMorph(line1, line2, p);
      const rcTokens12 = m12.filter((t) => t.symbol === "R_c" && t.toIndex !== null);
      expect(rcTokens12.length).toBe(1);
      expect(rcTokens12[0]?.opacity).toBe(1);

      const m23 = computeFormulaMorph(line2, line3, p);
      const rcTokens23 = m23.filter((t) => t.symbol === "R_c" && t.toIndex !== null);
      expect(rcTokens23.length).toBe(1);
      expect(rcTokens23[0]?.opacity).toBe(1);
    }
  });

  it("supports props.motion: none per scene deterministically", async () => {
    const loaded = await loadLessonFile(EXAMPLE_LESSON);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;

    const lexEn = await loadLexicon(REPO_ROOT, "en");
    const ir = compileLessonToIR(loaded.lesson, {
      lang: "en",
      toolchainLockHash: "dev",
      math: createMathBridge(EXAMPLE_LESSON, loaded.locator),
      verbalizer: createVerbalizerBridge({ en: lexEn }),
    });

    const scene = ir.scenes[0];
    expect(scene).toBeDefined();
    if (!scene) return;

    const tl: TimelineIR = {
      fps: 30,
      totalFrames: 90,
      scenes: [{ id: scene.id, startFrame: 0, durationFrames: 90, segments: [], cues: [] }],
    };

    const renderer = new RemotionSceneRenderer();
    const withMotion = renderer.renderSceneFrameHtml(ir, scene, tl, 45, true);
    const noMotionScene = {
      ...scene,
      props: { ...(scene.props as Record<string, unknown>), motion: "none" },
    };
    const withoutMotionA = renderer.renderSceneFrameHtml(ir, noMotionScene, tl, 45, true);
    const withoutMotionB = renderer.renderSceneFrameHtml(ir, noMotionScene, tl, 45, true);

    expect(withoutMotionA.hash).toBe(withoutMotionB.hash);
    expect(withoutMotionA.html).toContain("scale(1)");
    expect(withMotion.html).not.toBe(withoutMotionA.html);
  });
});
