import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import type { LessonIR, TimelineIR } from "../../lesson/ir.js";
import { generateCaptions, type CaptionCue } from "../../timeline/captions.js";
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
  captions: readonly CaptionCue[];
  finalState?: boolean;
}> = ({ ir, sceneIndex, timeline, captions, finalState }) => {
  const localFrame = useCurrentFrame();
  const sceneIR = ir.scenes[sceneIndex];
  const sceneTL = timeline.scenes[sceneIndex];
  if (!sceneIR || !sceneTL) return null;

  const globalFrame = sceneTL.startFrame + localFrame;
  const currentMs = (globalFrame * 1000) / timeline.fps;
  const activeCue = finalState
    ? undefined
    : captions.find((c) => currentMs >= c.startMs && currentMs < c.endMs);

  return (
    <SceneRenderer
      ir={ir}
      scene={sceneIR}
      cues={sceneTL.cues}
      frame={globalFrame}
      durationFrames={sceneTL.durationFrames}
      finalState={finalState}
      subtitleLines={activeCue?.lines}
    />
  );
};

export const LessonComposition: React.FC<LessonCompositionProps> = ({
  ir,
  timeline,
  finalState = false,
}) => {
  const captions = React.useMemo(() => generateCaptions(ir, timeline), [ir, timeline]);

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
            captions={captions}
            finalState={finalState}
          />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
