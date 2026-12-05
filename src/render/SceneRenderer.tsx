import React from "react";
import type { CueIR, LessonIR, SceneIR, TemplateId } from "../lesson/ir.js";
import { Surface3D } from "../plugins/surface3d.js";
import {
  CashflowTimelineTemplate,
  ComparisonTableTemplate,
  ConceptCardTemplate,
  DefinitionCardTemplate,
  FormulaDerivationTemplate,
  LineChartTemplate,
  MisconceptionSplitTemplate,
  RecapTemplate,
  RoadmapTemplate,
  SceneFrame,
  TitleCardTemplate,
  type TemplateRenderProps,
} from "./templates/AllTemplates.js";

const Surface3DTemplate: React.FC<TemplateRenderProps> = ({ props, frame, durationFrames }) => {
  const title = typeof props.title === "string" ? props.title : undefined;
  const xLabel = typeof props.xLabel === "string" ? props.xLabel : "Maturity";
  const yLabel = typeof props.yLabel === "string" ? props.yLabel : "Time";
  const zLabel = typeof props.zLabel === "string" ? props.zLabel : "Rate";
  const grid = Array.isArray(props.grid) ? (props.grid as number[][]) : [[0, 0], [0, 0]];
  const motion = typeof props.motion === "string" ? props.motion : "default";
  return (
    <Surface3D
      title={title}
      xLabel={xLabel}
      yLabel={yLabel}
      zLabel={zLabel}
      grid={grid}
      frame={frame}
      durationFrames={durationFrames}
      motion={motion}
    />
  );
};

const TEMPLATE_MAP: Record<TemplateId, React.FC<TemplateRenderProps>> = {
  title_card: TitleCardTemplate,
  roadmap: RoadmapTemplate,
  concept_card: ConceptCardTemplate,
  definition_card: DefinitionCardTemplate,
  formula_derivation: FormulaDerivationTemplate,
  worked_example: FormulaDerivationTemplate,
  comparison_table: ComparisonTableTemplate,
  line_chart: LineChartTemplate,
  cashflow_timeline: CashflowTimelineTemplate,
  misconception_split: MisconceptionSplitTemplate,
  recap: RecapTemplate,
  surface_3d: Surface3DTemplate,
};

export interface SceneRendererProps {
  ir: LessonIR;
  scene: SceneIR;
  cues: readonly (CueIR & { frame: number })[];
  frame: number;
  durationFrames: number;
  finalState?: boolean;
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  ir,
  scene,
  cues,
  frame,
  durationFrames,
  finalState = false,
}) => {
  const section = ir.sections.find((s) => s.id === scene.sectionId);
  const sectionTitle = section ? `${section.number} ${section.title}` : "";
  const chapterNumber = section?.number.split(".")[0] ?? "1";
  const bookLabel = ir.lessonId.match(/^(.*?)-ch\d+/i)?.[1]?.replaceAll("-", " ").toUpperCase() ?? "LESSON";
  const sceneIndex = Math.max(0, ir.scenes.findIndex((item) => item.id === scene.id));
  const progressPercent = ir.scenes.length > 0 ? (sceneIndex + 1) / ir.scenes.length : 1;
  const propsObj = (scene.props ?? {}) as Record<string, unknown>;
  const motion = typeof propsObj.motion === "string" ? propsObj.motion : "default";
  const hasExternalSource = ir.sources.some((s) => s.kind === "external");
  const TemplateComponent = TEMPLATE_MAP[scene.template];

  return (
    <SceneFrame
      sectionTitle={sectionTitle}
      chapterLabel={`${bookLabel} · CHAPTER ${chapterNumber}`}
      progressPercent={progressPercent}
      lang={ir.lang}
      hypothetical={scene.hypothetical}
      hasExternalSource={hasExternalSource}
      frame={frame}
      durationFrames={durationFrames}
      motion={motion}
    >
      <TemplateComponent
        sceneId={scene.id}
        sectionTitle={sectionTitle}
        props={propsObj}
        cues={cues}
        frame={frame}
        durationFrames={durationFrames}
        lang={ir.lang}
        hypothetical={scene.hypothetical}
        hasExternalSource={hasExternalSource}
        glossary={ir.glossary}
        finalState={finalState}
      />
    </SceneFrame>
  );
};
