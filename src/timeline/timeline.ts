import type { LessonIR, TimelineIR } from "../lesson/ir.js";
import type { TimingDefaults } from "../speech/tts/config.js";

const FPS = 30;

function msToFrame(ms: number): number {
  return Math.round((ms * FPS) / 1000);
}

export function buildTimeline(
  ir: LessonIR,
  durationsMs: Record<string, number>,
  audioPaths: Record<string, string>,
  timing: TimingDefaults,
): { timeline: TimelineIR; totalDurationMs: number } {
  let runningMs = 0;
  const scenesOut: TimelineIR["scenes"] = [];

  for (const scene of ir.scenes) {
    const sceneStartMs = runningMs;
    const sceneStartFrame = msToFrame(sceneStartMs);
    runningMs += timing.sceneIntroMs;

    const segmentsOut: TimelineIR["scenes"][number]["segments"] = [];
    const cuesOut: TimelineIR["scenes"][number]["cues"] = [];

    scene.segments.forEach((seg, idx) => {
      if (idx > 0) {
        runningMs += timing.segmentGapMs;
      }
      const segStartMs = runningMs;
      const segStartFrame = msToFrame(segStartMs);
      const segDurMs = seg.kind === "pause" ? seg.ms : (durationsMs[seg.id] ?? 0);
      const segEndMs = segStartMs + segDurMs;
      const segEndFrame = msToFrame(segEndMs);
      const durationFrames = Math.max(1, segEndFrame - segStartFrame);

      const cueMs = Math.max(sceneStartMs, segStartMs - timing.cueLeadMs);
      const cueFrame = Math.max(sceneStartFrame, msToFrame(cueMs));
      for (const cue of seg.cues) {
        cuesOut.push({ ...cue, frame: cueFrame });
      }

      segmentsOut.push({
        id: seg.id,
        startFrame: segStartFrame,
        durationFrames,
        audio: seg.kind === "speech" ? audioPaths[seg.id] : undefined,
      });

      runningMs = segEndMs;
    });

    runningMs += timing.sceneOutroMs;
    const sceneEndFrame = msToFrame(runningMs);
    const sceneDurationFrames = Math.max(1, sceneEndFrame - sceneStartFrame);

    // Clamp all cues strictly inside [sceneStartFrame, sceneEndFrame]
    for (const c of cuesOut) {
      if (c.frame > sceneEndFrame) {
        c.frame = sceneEndFrame;
      }
    }

    scenesOut.push({
      id: scene.id,
      startFrame: sceneStartFrame,
      durationFrames: sceneDurationFrames,
      segments: segmentsOut,
      cues: cuesOut,
    });
  }

  const totalFrames = msToFrame(runningMs);
  return {
    timeline: {
      fps: 30,
      totalFrames,
      scenes: scenesOut,
    },
    totalDurationMs: runningMs,
  };
}
