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
  loadTimingDefaults,
  runVoiceStage,
} from "../../src/speech/tts/index.js";
import {
  buildTimeline,
  formatSrt,
  formatVtt,
  generateCaptions,
  generateChaptersTxt,
} from "../../src/timeline/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-05 Timeline, captions, chapter markers", () => {
  it("builds frame-exact timeline with cues inside scenes and 100% caption coverage for en and hi", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-tl-"));
    try {
      const loaded = await loadLessonFile(EXAMPLE_LESSON);
      expect(loaded.lesson).not.toBeNull();
      if (!loaded.lesson) return;

      const lexEn = await loadLexicon(REPO_ROOT, "en");
      const lexHi = await loadLexicon(REPO_ROOT, "hi");
      const timing = await loadTimingDefaults(REPO_ROOT);
      const math = createMathBridge(EXAMPLE_LESSON, loaded.locator);
      const verbalizer = createVerbalizerBridge({ en: lexEn, hi: lexHi });
      const provider = new MockTtsProvider();

      for (const lang of ["en", "hi"] as const) {
        const ir = compileLessonToIR(loaded.lesson, {
          lang,
          toolchainLockHash: "dev",
          math,
          verbalizer,
        });
        const voiceRes = await runVoiceStage({
          chapterDir: tmpDir,
          ir,
          profile: { provider: "mock", voice: `mock_${lang}`, online: false },
          provider,
        });

        const { timeline } = buildTimeline(ir, voiceRes.durationsMs, voiceRes.audioPaths, timing);

        // Total frames = sum of scene durations within 1 frame
        const sumSceneFrames = timeline.scenes.reduce((acc, s) => acc + s.durationFrames, 0);
        expect(Math.abs(timeline.totalFrames - sumSceneFrames)).toBeLessThanOrEqual(1);

        // Property: no cue outside its scene
        for (const sc of timeline.scenes) {
          const endFrame = sc.startFrame + sc.durationFrames;
          for (const cue of sc.cues) {
            expect(cue.frame).toBeGreaterThanOrEqual(sc.startFrame);
            expect(cue.frame).toBeLessThanOrEqual(endFrame);
          }
        }

        // Captions cover every speech segment and respect <= 42 chars x 2 lines
        const captions = generateCaptions(ir, timeline, {
          maxCharsPerLine: timing.maxCharsPerLine,
          maxLines: timing.maxLines,
        });
        const speechIds = ir.scenes.flatMap((s) =>
          s.segments.filter((seg) => seg.kind === "speech").map((seg) => seg.id),
        );
        const captionedSegIds = new Set(captions.map((c) => c.segmentId));
        for (const id of speechIds) {
          expect(captionedSegIds.has(id)).toBe(true);
        }
        for (const c of captions) {
          expect(c.lines.length).toBeLessThanOrEqual(2);
          for (const line of c.lines) {
            expect(line.length).toBeLessThanOrEqual(42);
          }
        }

        const srt = formatSrt(captions);
        const vtt = formatVtt(captions);
        expect(srt).toContain("-->");
        expect(vtt.startsWith("WEBVTT")).toBe(true);

        const chapters = generateChaptersTxt(ir, timeline);
        expect(chapters).toContain("00:00:00 4.2 ");
      }
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });
});
