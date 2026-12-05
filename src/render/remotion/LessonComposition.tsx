import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import type { LessonIR, TimelineIR } from "../../lesson/ir.js";
import { SceneRenderer } from "../SceneRenderer.js";

export interface LessonCompositionProps {
  ir: LessonIR;
  timeline: TimelineIR;
  finalState?: boolean;
}

const SceneWrapper: React.FC<{
  ir: LessonIR;
  sceneIndex: number;
  timeline: TimelineIR;
  finalState?: boolean;
}> = ({ ir, sceneIndex, timeline, finalState }) => {
  const localFrame = useCurrentFrame();
  const sceneIR = ir.scenes[sceneIndex];
  const sceneTL = timeline.scenes[sceneIndex];
  if (!sceneIR || !sceneTL) return null;

  const globalFrame = sceneTL.startFrame + localFrame;
  return (
    <SceneRenderer
      ir={ir}
      scene={sceneIR}
      cues={sceneTL.cues}
      frame={globalFrame}
      durationFrames={sceneTL.durationFrames}
      finalState={finalState}
    />
  );
};

export const LessonComposition: React.FC<LessonCompositionProps> = ({
  ir,
  timeline,
  finalState = false,
}) => {
  return (
    <AbsoluteFill>
      {timeline.scenes.map((scTL, idx) => (
        <Sequence
          key={scTL.id}
          from={scTL.startFrame}
          durationInFrames={scTL.durationFrames}
        >
          <SceneWrapper
            ir={ir}
            sceneIndex={idx}
            timeline={timeline}
            finalState={finalState}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
