import React from "react";
import { Composition } from "remotion";
import type { LessonIR, TimelineIR } from "../../lesson/ir.js";
import { THEME } from "../theme.js";
import { LessonComposition } from "./LessonComposition.js";

const EMPTY_IR: LessonIR = {
  irVersion: 1,
  lessonId: "empty",
  lang: "en",
  toolchainLockHash: "dev",
  sources: [],
  values: {},
  glossary: {},
  sections: [],
  scenes: [],
};

const EMPTY_TIMELINE: TimelineIR = {
  fps: 30,
  totalFrames: 30,
  scenes: [],
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="LessonVideo"
      component={LessonComposition as unknown as React.FC<Record<string, unknown>>}
      durationInFrames={EMPTY_TIMELINE.totalFrames}
      fps={THEME.fps}
      width={THEME.width}
      height={THEME.height}
      defaultProps={{ ir: EMPTY_IR, timeline: EMPTY_TIMELINE }}
      calculateMetadata={({ props }) => {
        const tl = (props as { timeline?: TimelineIR }).timeline;
        return {
          durationInFrames: Math.max(1, tl?.totalFrames ?? EMPTY_TIMELINE.totalFrames),
        };
      }}
    />
  );
};
