import { evolvePath } from "@remotion/paths";
import { scaleLinear } from "d3-scale";
import { line as d3Line } from "d3-shape";
import React from "react";
import type { CueIR, GlossaryIR, Lang } from "../../lesson/ir.js";
import { KatexBlock } from "../components/KatexBlock.js";
import { computeCueState } from "../cues.js";
import { THEME, badgesForLang, fontFamilyForLang } from "../theme.js";

export interface TemplateRenderProps {
  sceneId: string;
  sectionTitle: string;
  props: Record<string, unknown>;
  cues: readonly (CueIR & { frame: number })[];
  frame: number;
  durationFrames: number;
  lang: Lang;
  hypothetical: boolean;
  hasExternalSource: boolean;
  glossary: Record<string, GlossaryIR>;
  finalState?: boolean;
}

interface LabeledItem {
  id: string;
  text: string;
  latex?: string;
}

interface ResolvedFormula {
  id: string;
  label?: string;
  lines: { latex: string; note?: string }[];
}

interface ResolvedTable {
  id: string;
  label?: string;
  columns: string[];
  rows: string[][];
}

export const TEMPLATE_VERSION = "1.1.0";

export const SceneFrame: React.FC<{
  children: React.ReactNode;
  sectionTitle: string;
  chapterLabel: string;
  progressPercent: number;
  lang: Lang;
  hypothetical: boolean;
  hasExternalSource: boolean;
  frame: number;
  durationFrames: number;
  motion?: string;
}> = ({
  children,
  sectionTitle,
  chapterLabel,
  progressPercent,
  lang,
  hypothetical,
  hasExternalSource,
  frame,
  durationFrames,
  motion = "default",
}) => {
  const badges = badgesForLang(lang);
  // Subtle deterministic camera push (1.0 -> 1.015) unless motion is "none"
  const progress = durationFrames > 1 ? Math.min(1, Math.max(0, frame / (durationFrames - 1))) : 0;
  const scale = motion === "none" ? 1 : 1 + 0.015 * progress;

  return (
    <div
      data-testid="lf-scene-root"
      style={{
        width: THEME.width,
        height: THEME.height,
        backgroundColor: THEME.colors.bg,
        backgroundImage:
          "radial-gradient(ellipse at 12% 18%, rgba(232,196,90,0.10), transparent 34%), radial-gradient(ellipse at 88% 82%, rgba(103,200,198,0.08), transparent 38%)",
        color: THEME.colors.text,
        fontFamily: fontFamilyForLang(lang),
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        paddingLeft: THEME.safeMarginX,
        paddingRight: THEME.safeMarginX,
        paddingTop: THEME.safeMarginY,
        paddingBottom: THEME.safeMarginY + THEME.captionZoneHeight,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 18,
          minHeight: 32,
        }}
      >
        <div style={{ fontSize: 18, color: THEME.colors.textMuted, fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase" }}>
          {chapterLabel}
        </div>
        <div style={{ display: "flex", gap: 8 }} aria-label="Lesson progress">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              style={{
                width: 48,
                height: 10,
                borderRadius: 8,
                backgroundColor: (index + 1) / 4 <= progressPercent ? THEME.colors.accent : "transparent",
                border: `2px solid ${(index + 1) / 4 <= progressPercent ? THEME.colors.accent : THEME.colors.border}`,
              }}
            />
          ))}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 18, minHeight: 66 }}>
        <div style={{ width: 8, height: 52, borderRadius: 4, backgroundColor: THEME.colors.accent, flex: "none" }} />
        <div style={{ flex: 1, fontSize: 46, lineHeight: 1.16, fontWeight: 700 }}>{sectionTitle}</div>
        <div style={{ display: "flex", gap: 12 }}>
          {hypothetical && (
            <span
              style={{
                fontSize: 18,
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(232, 196, 90, 0.12)",
                border: `1px solid ${THEME.colors.highlight}`,
                color: THEME.colors.highlight,
              }}
            >
              {badges.illustrative}
            </span>
          )}
          {hasExternalSource && (
            <span
              style={{
                fontSize: 18,
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: "rgba(103, 200, 198, 0.12)",
                border: `1px solid ${THEME.colors.accent}`,
                color: THEME.colors.positive,
              }}
            >
              {badges.external}
            </span>
          )}
        </div>
      </div>
      <div
        data-testid="lf-scene-content"
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundColor: THEME.colors.surface,
          border: `2px solid ${THEME.colors.border}`,
          borderRadius: 22,
          padding: 32,
          boxSizing: "border-box",
        }}
      >
        <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "center", transform: `scale(${String(scale)})`, transformOrigin: "center center" }}>
          {children}
        </div>
      </div>
    </div>
  );
};

export const TitleCardTemplate: React.FC<TemplateRenderProps> = ({ props, sectionTitle }) => {
  const subtitle = typeof props.subtitle === "string" ? props.subtitle : undefined;
  const chapterLabel = typeof props.chapterLabel === "string" ? props.chapterLabel : undefined;
  return (
    <div style={{ textAlign: "center", padding: "0 80px" }}>
      {chapterLabel && (
        <div style={{ fontSize: 28, color: THEME.colors.accent, marginBottom: 20 }}>
          {chapterLabel}
        </div>
      )}
      <h1 style={{ fontSize: 64, margin: 0, lineHeight: 1.2 }}>{sectionTitle}</h1>
      {subtitle && (
        <p style={{ fontSize: 32, color: THEME.colors.textMuted, marginTop: 24 }}>{subtitle}</p>
      )}
    </div>
  );
};

export const RoadmapTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  finalState,
}) => {
  const items = (props.items as { id: string; state: string; label: string }[] | undefined) ?? [];
  const targets = items.map((it) => it.id);
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: 1200, margin: "0 auto", width: "100%" }}>
      {items.map((item) => {
        const visible = item.state === "done" || revealed.has(item.id);
        const isCurrent = item.state === "current" || highlighted.has(item.id);
        return (
          <div
            key={item.id}
            style={{
              opacity: visible ? 1 : 0.18,
              display: "flex",
              alignItems: "center",
              gap: 24,
              padding: "24px 32px",
              borderRadius: 16,
              backgroundColor: isCurrent ? THEME.colors.surfaceAlt : THEME.colors.surface,
              border: `2px solid ${isCurrent ? THEME.colors.accent : THEME.colors.border}`,
              fontSize: 34,
              fontWeight: isCurrent ? 700 : 500,
            }}
          >
            <span style={{ color: isCurrent ? THEME.colors.accent : THEME.colors.positive }}>
              {item.state === "done" ? "✓" : isCurrent ? "▶" : "○"}
            </span>
            <span>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
};

export const ConceptCardTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  finalState,
}) => {
  const q = props.question as LabeledItem | undefined;
  const a = props.answer as LabeledItem | undefined;
  const targets = [q?.id, a?.id].filter((x): x is string => Boolean(x));
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 36, maxWidth: 1300, margin: "0 auto", width: "100%" }}>
      {q && (
        <div
          style={{
            opacity: revealed.has(q.id) ? 1 : 0,
            padding: "36px 44px",
            borderRadius: 20,
            backgroundColor: THEME.colors.surface,
            border: `2px solid ${highlighted.has(q.id) ? THEME.colors.highlight : THEME.colors.accent}`,
            fontSize: 42,
            fontWeight: 700,
          }}
        >
          {q.text}
        </div>
      )}
      {a && (
        <div
          style={{
            opacity: revealed.has(a.id) ? 1 : 0,
            padding: "32px 44px",
            borderRadius: 20,
            backgroundColor: THEME.colors.surfaceAlt,
            border: `2px solid ${highlighted.has(a.id) ? THEME.colors.highlight : THEME.colors.positive}`,
            fontSize: 34,
            color: THEME.colors.positive,
          }}
        >
          {a.text}
        </div>
      )}
    </div>
  );
};

export const DefinitionCardTemplate: React.FC<TemplateRenderProps> = ({
  props,
  glossary,
}) => {
  const termId = typeof props.term === "string" ? props.term : "";
  const entry = glossary[termId];
  return (
    <div
      style={{
        maxWidth: 1300,
        margin: "0 auto",
        width: "100%",
        padding: "44px 52px",
        borderRadius: 20,
        backgroundColor: THEME.colors.surface,
        border: `2px solid ${THEME.colors.accent}`,
      }}
    >
      <div style={{ fontSize: 46, fontWeight: 700, color: THEME.colors.accent }}>
        {entry?.term ?? termId}
      </div>
      <div style={{ fontSize: 32, marginTop: 20, lineHeight: 1.5 }}>{entry?.definition ?? ""}</div>
      {entry?.unit && (
        <div style={{ fontSize: 24, color: THEME.colors.textMuted, marginTop: 16 }}>
          {entry.unit}
        </div>
      )}
    </div>
  );
};

export const FormulaDerivationTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  finalState,
}) => {
  const formula = props.resolvedFormula as ResolvedFormula | undefined;
  const lines = formula?.lines ?? [];
  const targets = lines.map((_l, i) => `${formula?.id ?? "eq"}.line${String(i + 1)}`);
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 1400, margin: "0 auto", width: "100%" }}>
      {formula?.label && (
        <div style={{ fontSize: 26, color: THEME.colors.textMuted }}>{formula.label}</div>
      )}
      {lines.map((line, idx) => {
        const target = `${formula?.id ?? "eq"}.line${String(idx + 1)}`;
        const visible = revealed.has(target);
        return (
          <div key={target} style={{ opacity: visible ? 1 : 0 }}>
            <KatexBlock latex={line.latex} highlighted={highlighted.has(target)} fontSize={40} />
          </div>
        );
      })}
    </div>
  );
};

export const ComparisonTableTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  lang,
  finalState,
}) => {
  const table = props.resolvedTable as ResolvedTable | undefined;
  const rows = table?.rows ?? [];
  const targets = rows.map((_r, i) => `${table?.id ?? "t"}.row${String(i + 1)}`);
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ maxWidth: 1400, margin: "0 auto", width: "100%" }}>
      {table?.label && (
        <div style={{ fontSize: 28, color: THEME.colors.textMuted, marginBottom: 18 }}>
          {table.label}
        </div>
      )}
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: THEME.colors.surface,
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: THEME.colors.surfaceAlt }}>
            {(table?.columns ?? []).map((col, ci) => (
              <th
                key={ci}
                style={{
                  textAlign: "left",
                  padding: "20px 28px",
                  fontSize: 28,
                  color: THEME.colors.accent,
                  borderBottom: `2px solid ${THEME.colors.border}`,
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => {
            const target = `${table?.id ?? "t"}.row${String(ri + 1)}`;
            const visible = revealed.has(target);
            const hl = highlighted.has(target);
            return (
              <tr
                key={target}
                style={{
                  opacity: visible ? 1 : 0.12,
                  backgroundColor: hl ? "rgba(251, 191, 36, 0.1)" : "transparent",
                }}
              >
                {row.map((cell, ci) => (
                  <td
                    key={ci}
                    style={{
                      padding: "20px 28px",
                      fontSize: 30,
                      fontFamily: ci > 0 ? THEME.fonts.mono : fontFamilyForLang(lang),
                      borderBottom: `1px solid ${THEME.colors.border}`,
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export const LineChartTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  durationFrames,
  finalState,
}) => {
  const title = typeof props.title === "string" ? props.title : undefined;
  const xLabel = typeof props.xLabel === "string" ? props.xLabel : "x";
  const yLabel = typeof props.yLabel === "string" ? props.yLabel : "y";
  const motion = typeof props.motion === "string" ? props.motion : "default";
  const series =
    (props.series as { id: string; label: string; points: [number | string, number | string][] }[] | undefined) ??
    [];
  const targets = series.map((s) => s.id);
  const { revealed } = computeCueState(cues, frame, targets, finalState);

  const w = 1200;
  const h = 460;
  const pad = 60;
  const drawProgress =
    motion === "none" || finalState
      ? 1
      : durationFrames > 1
        ? Math.min(1, Math.max(0, frame / Math.max(1, Math.floor(durationFrames * 0.6))))
        : 1;

  const allY = series.flatMap((s) => s.points.map(([_px, py]) => Number(py))).filter(Number.isFinite);
  const yMin = allY.length > 0 ? Math.min(0, ...allY) : 0;
  const yMax = allY.length > 0 ? Math.max(1, ...allY) : 100;
  const yScale = scaleLinear().domain([yMin, yMax]).range([h - pad, pad]);

  return (
    <div style={{ maxWidth: 1300, margin: "0 auto", width: "100%" }}>
      {title && <div style={{ fontSize: 32, marginBottom: 16 }}>{title}</div>}
      <svg width={w} height={h} viewBox={`0 0 ${String(w)} ${String(h)}`}>
        <line x1={pad} y1={h - pad} x2={w - pad} y2={h - pad} stroke={THEME.colors.textMuted} strokeWidth={2} />
        <line x1={pad} y1={pad} x2={pad} y2={h - pad} stroke={THEME.colors.textMuted} strokeWidth={2} />
        <text x={w / 2} y={h - 15} fill={THEME.colors.textMuted} fontSize={22} textAnchor="middle">
          {xLabel}
        </text>
        <text x={20} y={h / 2} fill={THEME.colors.textMuted} fontSize={22} textAnchor="middle" transform={`rotate(-90 20 ${String(h / 2)})`}>
          {yLabel}
        </text>
        {series.map((s, si) => {
          if (!revealed.has(s.id) && !finalState) return null;
          const xScale = scaleLinear()
            .domain([0, Math.max(1, s.points.length - 1)])
            .range([pad, w - pad]);
          const pathGen = d3Line<[number | string, number | string]>()
            .x((_d, idx) => xScale(idx))
            .y((d) => {
              const numY = Number(d[1]);
              return yScale(Number.isFinite(numY) ? numY : yMin);
            });
          const d = pathGen(s.points) ?? "";
          const evolved = d ? evolvePath(drawProgress, d) : null;
          return (
            <path
              key={s.id}
              d={d}
              fill="none"
              stroke={si === 0 ? THEME.colors.accent : THEME.colors.positive}
              strokeWidth={4}
              strokeDasharray={evolved?.strokeDasharray}
              strokeDashoffset={evolved?.strokeDashoffset}
            />
          );
        })}
      </svg>
    </div>
  );
};

export const CashflowTimelineTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  finalState,
}) => {
  const events =
    (props.events as { id: string; time: string; amount: string; direction: "in" | "out" }[] | undefined) ??
    [];
  const targets = events.map((e) => e.id);
  const { revealed } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", width: "100%", padding: "40px 20px" }}>
      {events.map((ev) => (
        <div
          key={ev.id}
          style={{
            opacity: revealed.has(ev.id) ? 1 : 0.15,
            textAlign: "center",
            padding: "20px 24px",
            borderRadius: 14,
            backgroundColor: THEME.colors.surface,
            border: `2px solid ${ev.direction === "in" ? THEME.colors.positive : THEME.colors.warning}`,
          }}
        >
          <div style={{ fontSize: 24, color: THEME.colors.textMuted }}>{ev.time}</div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              marginTop: 10,
              color: ev.direction === "in" ? THEME.colors.positive : THEME.colors.warning,
            }}
          >
            {ev.direction === "in" ? "+" : "−"} {ev.amount}
          </div>
        </div>
      ))}
    </div>
  );
};

export const MisconceptionSplitTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  finalState,
}) => {
  const myth = props.myth as LabeledItem | undefined;
  const reality = props.reality as LabeledItem | undefined;
  const targets = [myth?.id, reality?.id].filter((x): x is string => Boolean(x));
  const { revealed } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, width: "100%" }}>
      {myth && (
        <div
          style={{
            opacity: revealed.has(myth.id) ? 1 : 0,
            padding: "40px 36px",
            borderRadius: 20,
            backgroundColor: "rgba(248, 113, 113, 0.08)",
            border: `2px solid ${THEME.colors.warning}`,
          }}
        >
          <div style={{ fontSize: 24, color: THEME.colors.warning, fontWeight: 700, marginBottom: 16 }}>
            MYTH
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.4 }}>{myth.text}</div>
        </div>
      )}
      {reality && (
        <div
          style={{
            opacity: revealed.has(reality.id) ? 1 : 0,
            padding: "40px 36px",
            borderRadius: 20,
            backgroundColor: "rgba(52, 211, 153, 0.08)",
            border: `2px solid ${THEME.colors.positive}`,
          }}
        >
          <div style={{ fontSize: 24, color: THEME.colors.positive, fontWeight: 700, marginBottom: 16 }}>
            REALITY
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.4 }}>{reality.text}</div>
        </div>
      )}
    </div>
  );
};

export const RecapTemplate: React.FC<TemplateRenderProps> = ({
  props,
  cues,
  frame,
  finalState,
}) => {
  const points = (props.points as LabeledItem[] | undefined) ?? [];
  const targets = points.map((p) => p.id);
  const { revealed } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 1400, margin: "0 auto", width: "100%" }}>
      {points.map((pt, idx) => (
        <div
          key={pt.id}
          style={{
            opacity: revealed.has(pt.id) ? 1 : 0,
            padding: "24px 32px",
            borderRadius: 16,
            backgroundColor: THEME.colors.surface,
            border: `1px solid ${THEME.colors.border}`,
          }}
        >
          <div style={{ fontSize: 30, fontWeight: 600 }}>
            {String(idx + 1)}. {pt.text}
          </div>
          {pt.latex && (
            <div style={{ marginTop: 14 }}>
              <KatexBlock latex={pt.latex} fontSize={30} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
