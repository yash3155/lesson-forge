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
  type TakeawayItem,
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
  subtitleLines?: readonly string[];
}

function buildExplicitTakeaways(ir: LessonIR, scene: SceneIR): TakeawayItem[] {
  const props = (scene.props ?? {}) as Record<string, unknown>;
  const items: TakeawayItem[] = [];

  switch (scene.template) {
    case "roadmap": {
      const list = (props.items as { state: string; label: string }[] | undefined) ?? [];
      for (const [idx, it] of list.slice(0, 4).entries()) {
        items.push({
          tag: `${String(idx + 1).padStart(2, "0")} · ${it.state === "done" ? "DONE" : it.state === "current" ? "NOW" : "NEXT"}`,
          title: it.label,
          active: it.state === "current",
        });
      }
      break;
    }
    case "concept_card": {
      const q = props.question as { text?: string } | undefined;
      const a = props.answer as { text?: string } | undefined;
      if (q?.text) items.push({ tag: "01 · QUESTION", title: q.text });
      if (a?.text) items.push({ tag: "02 · KEY INSIGHT", title: a.text, active: true });
      break;
    }
    case "definition_card": {
      const termId = typeof props.term === "string" ? props.term : "";
      const entry = ir.glossary[termId];
      if (entry) {
        items.push({ tag: "01 · TERM", title: entry.term, detail: entry.unit });
        items.push({ tag: "02 · DEFINITION", title: entry.definition, active: true });
      }
      break;
    }
    case "formula_derivation":
    case "worked_example": {
      const formula = props.resolvedFormula as { label?: string; lines?: { note?: string }[] } | undefined;
      if (formula?.label) {
        items.push({ tag: "01 · FORMULA", title: formula.label, active: true });
      }
      for (const line of formula?.lines ?? []) {
        if (line.note && items.length < 4) {
          items.push({ tag: `${String(items.length + 1).padStart(2, "0")} · NOTE`, title: line.note });
        }
      }
      break;
    }
    case "comparison_table": {
      const table = props.resolvedTable as { label?: string; columns?: string[] } | undefined;
      if (table?.label) items.push({ tag: "01 · TABLE", title: table.label, active: true });
      if (table?.columns && table.columns.length > 0) {
        items.push({ tag: "02 · COLUMNS", title: table.columns.join(" · ") });
      }
      break;
    }
    case "line_chart": {
      const title = typeof props.title === "string" ? props.title : undefined;
      const xLabel = typeof props.xLabel === "string" ? props.xLabel : undefined;
      const yLabel = typeof props.yLabel === "string" ? props.yLabel : undefined;
      if (title) items.push({ tag: "01 · CHART", title, active: true });
      if (xLabel && yLabel) items.push({ tag: "02 · AXES", title: `${yLabel} vs ${xLabel}` });
      break;
    }
    case "cashflow_timeline": {
      const events = (props.events as { time: string; amount: string; direction: "in" | "out" }[] | undefined) ?? [];
      for (const ev of events.slice(0, 4)) {
        items.push({
          tag: `${ev.time} · ${ev.direction === "in" ? "INFLOW" : "OUTFLOW"}`,
          title: `${ev.direction === "in" ? "+" : "−"} ${ev.amount}`,
          active: ev.direction === "in",
        });
      }
      break;
    }
    case "misconception_split": {
      const myth = props.myth as { text?: string } | undefined;
      const reality = props.reality as { text?: string } | undefined;
      if (myth?.text) items.push({ tag: "01 · MYTH", title: myth.text });
      if (reality?.text) items.push({ tag: "02 · REALITY", title: reality.text, active: true });
      break;
    }
    case "recap": {
      const points = (props.points as { text?: string }[] | undefined) ?? [];
      for (const [idx, pt] of points.slice(0, 4).entries()) {
        if (pt.text) {
          items.push({
            tag: `${String(idx + 1).padStart(2, "0")} · POINT`,
            title: pt.text,
            active: idx === 0,
          });
        }
      }
      break;
    }
    case "title_card": {
      const subtitle = typeof props.subtitle === "string" ? props.subtitle : undefined;
      if (subtitle) items.push({ tag: "01 · OVERVIEW", title: subtitle, active: true });
      break;
    }
    case "surface_3d": {
      const title = typeof props.title === "string" ? props.title : undefined;
      if (title) items.push({ tag: "01 · SURFACE", title, active: true });
      break;
    }
  }

  return items.slice(0, 4);
}

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  ir,
  scene,
  cues,
  frame,
  durationFrames,
  finalState = false,
  subtitleLines,
}) => {
  const section = ir.sections.find((s) => s.id === scene.sectionId);
  const sectionTitle = section ? `${section.number} ${section.title}` : "";
  const chapterNumber = section?.number.split(".")[0] ?? "1";
  const bookLabel = ir.lessonId.match(/^(.*?)-ch\d+/i)?.[1]?.replaceAll("-", " ").toUpperCase() ?? "LESSON";
  const topicBreadcrumb = section?.title ? ` · ${section.title.toUpperCase()}` : "";
  const sceneIndex = Math.max(0, ir.scenes.findIndex((item) => item.id === scene.id));
  const progressPercent = ir.scenes.length > 0 ? (sceneIndex + 1) / ir.scenes.length : 1;
  const propsObj = (scene.props ?? {}) as Record<string, unknown>;
  const motion = typeof propsObj.motion === "string" ? propsObj.motion : "default";
  const hasExternalSource = ir.sources.some((s) => s.kind === "external");
  const takeaways = buildExplicitTakeaways(ir, scene);
  const TemplateComponent = TEMPLATE_MAP[scene.template];

  return (
    <SceneFrame
      sectionTitle={sectionTitle}
      chapterLabel={`${bookLabel} · CHAPTER ${chapterNumber}${topicBreadcrumb}`}
      progressPercent={progressPercent}
      lang={ir.lang}
      hypothetical={scene.hypothetical}
      hasExternalSource={hasExternalSource}
      frame={frame}
      durationFrames={durationFrames}
      motion={motion}
      takeaways={takeaways}
      subtitleLines={subtitleLines}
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
