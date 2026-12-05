import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { hashString } from "../core/index.js";
import type { LessonIR, SceneIR, TimelineIR } from "../lesson/ir.js";
import { SceneRenderer } from "./SceneRenderer.js";

export interface RenderedFrame {
  html: string;
  hash: string;
}

export interface Renderer {
  readonly name: string;
  renderSceneFrameHtml(
    ir: LessonIR,
    scene: SceneIR,
    timeline: TimelineIR,
    frame: number,
    finalState?: boolean,
  ): RenderedFrame;
}

export class RemotionSceneRenderer implements Renderer {
  readonly name = "remotion";

  renderSceneFrameHtml(
    ir: LessonIR,
    scene: SceneIR,
    timeline: TimelineIR,
    frame: number,
    finalState = false,
  ): RenderedFrame {
    const sceneTL = timeline.scenes.find((s) => s.id === scene.id);
    const cues = sceneTL?.cues ?? [];
    const durationFrames = sceneTL?.durationFrames ?? 30;
    const html = renderToStaticMarkup(
      React.createElement(SceneRenderer, {
        ir,
        scene,
        cues,
        frame,
        durationFrames,
        finalState,
      }),
    );
    return {
      html,
      hash: hashString(html),
    };
  }
}
