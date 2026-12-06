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

export const TEMPLATE_VERSION = "2.0.0";

export interface TakeawayItem {
  tag: string;
  title: string;
  detail?: string;
  active?: boolean;
}

const SEGMENT_COUNT = 16;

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
  takeaways?: readonly TakeawayItem[];
  subtitleLines?: readonly string[];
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
  takeaways = [],
  subtitleLines,
}) => {
  const badges = badgesForLang(lang);
  // Subtle deterministic camera push (1.0 -> 1.012) unless motion is "none"
  const progress = durationFrames > 1 ? Math.min(1, Math.max(0, frame / (durationFrames - 1))) : 0;
  const scale = motion === "none" ? 1 : 1 + 0.012 * progress;
  const clampedProgress = Math.min(1, Math.max(0, progressPercent));
  const progressValue = Math.round(clampedProgress * 100);
  const filledSegments = Math.max(1, Math.round(clampedProgress * SEGMENT_COUNT));
  const visibleTakeaways = takeaways.slice(0, 4);

  return (
    <div
      data-testid="lf-scene-root"
      style={{
        width: THEME.width,
        height: THEME.height,
        backgroundColor: THEME.colors.bg,
        backgroundImage:
          "radial-gradient(ellipse 72% 62% at 50% 44%, rgba(198, 190, 150, 0.035), transparent 100%), radial-gradient(ellipse at center, transparent 48%, rgba(0, 0, 0, 0.24) 100%)",
        color: THEME.colors.text,
        fontFamily: fontFamilyForLang(lang),
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        paddingLeft: THEME.safeMarginX,
        paddingRight: THEME.safeMarginX,
        paddingTop: 26,
        paddingBottom: 24,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header: compact uppercase breadcrumb + segmented progress rail */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: 28,
          marginBottom: 10,
        }}
      >
        <div
          style={{
            fontSize: 18,
            color: THEME.colors.accent,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            maxWidth: 1320,
          }}
        >
          {chapterLabel}
        </div>
        <div
          role="progressbar"
          aria-label="Lesson progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressValue}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 5,
            width: 288,
            flex: "none",
          }}
        >
          {Array.from({ length: SEGMENT_COUNT }, (_, index) => {
            const isFilled = index < filledSegments;
            return (
              <div
                key={index}
                style={{
                  flex: 1,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: isFilled ? THEME.colors.accent : THEME.colors.railInactive,
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Section title with narrow gold marker */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          minHeight: 56,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            width: 5,
            height: 44,
            borderRadius: 3,
            backgroundColor: THEME.colors.accent,
            flex: "none",
          }}
        />
        <div
          style={{
            flex: 1,
            fontSize: 42,
            lineHeight: 1.15,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: THEME.colors.text,
            overflowWrap: "break-word",
          }}
        >
          {sectionTitle}
        </div>
        {(hypothetical || hasExternalSource) && (
          <div style={{ display: "flex", gap: 10, flex: "none" }}>
            {hypothetical && (
              <span
                style={{
                  fontSize: 18,
                  padding: "5px 14px",
                  borderRadius: 8,
                  backgroundColor: "rgba(226, 193, 90, 0.10)",
                  border: `1px solid ${THEME.colors.accent}`,
                  color: THEME.colors.accent,
                  fontWeight: 600,
                }}
              >
                {badges.illustrative}
              </span>
            )}
            {hasExternalSource && (
              <span
                style={{
                  fontSize: 18,
                  padding: "5px 14px",
                  borderRadius: 8,
                  backgroundColor: "rgba(94, 201, 167, 0.10)",
                  border: `1px solid ${THEME.colors.positive}`,
                  color: THEME.colors.positive,
                  fontWeight: 600,
                }}
              >
                {badges.external}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Teaching stage: sits directly on the warm charcoal canvas */}
      <div
        data-testid="lf-scene-content"
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          boxSizing: "border-box",
          paddingTop: 6,
          paddingBottom: 10,
        }}
      >
        <div
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            transform: `scale(${String(scale)})`,
            transformOrigin: "center center",
          }}
        >
          {children}
        </div>
      </div>

      {/* Takeaway band: separated by fine rule, populated only from explicit existing scene data */}
      <div
        style={{
          height: visibleTakeaways.length > 0 ? 168 : 28,
          flex: "none",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          paddingTop: 10,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginBottom: visibleTakeaways.length > 0 ? 10 : 0,
          }}
        >
          <span
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: THEME.colors.accent,
              flex: "none",
            }}
          >
            POINTS TO REMEMBER
          </span>
          <div
            style={{
              flex: 1,
              height: 1,
              background: "linear-gradient(90deg, rgba(226, 193, 90, 0.35), rgba(255, 255, 255, 0.08) 70%, transparent)",
            }}
          />
        </div>
        {visibleTakeaways.length > 0 && (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${String(visibleTakeaways.length)}, minmax(0, 1fr))`,
              gap: 0,
              flex: 1,
              minHeight: 0,
            }}
          >
            {visibleTakeaways.map((item, idx) => (
              <div
                key={`${item.tag}-${String(idx)}`}
                style={{
                  borderLeft: idx === 0
                    ? `2px solid ${item.active ? THEME.colors.accent : THEME.colors.borderSubtle}`
                    : `1px solid ${item.active ? THEME.colors.accent : THEME.colors.borderSubtle}`,
                  paddingLeft: 16,
                  paddingRight: 16,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-start",
                  gap: 4,
                  minWidth: 0,
                }}
              >
                <div
                  style={{
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.10em",
                    textTransform: "uppercase",
                    color: item.active ? THEME.colors.accent : THEME.colors.textMuted,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.tag}
                </div>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 600,
                    lineHeight: 1.25,
                    color: THEME.colors.text,
                    maxHeight: "2.55em",
                    overflow: "hidden",
                  }}
                >
                  {item.title}
                </div>
                {item.detail && (
                  <div
                    style={{
                      fontSize: 18,
                      lineHeight: 1.3,
                      color: THEME.colors.textMuted,
                      maxHeight: "2.65em",
                      overflow: "hidden",
                    }}
                  >
                    {item.detail}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom caption zone */}
      <div
        data-testid="lf-caption-zone"
        style={{
          height: 104,
          flex: "none",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          paddingTop: 8,
          boxSizing: "border-box",
        }}
      >
        {subtitleLines && subtitleLines.length > 0 && (
          <div
            style={{
              maxWidth: 1460,
              padding: "8px 24px",
              borderRadius: 8,
              backgroundColor: "rgba(17, 18, 15, 0.84)",
              border: `1px solid ${THEME.colors.borderSubtle}`,
              color: THEME.colors.text,
              fontSize: 27,
              lineHeight: 1.32,
              fontWeight: 500,
              textAlign: "center",
              textShadow: "0 1px 2px rgba(0, 0, 0, 0.6)",
            }}
          >
            {subtitleLines.map((line, idx) => (
              <div key={idx}>{line}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const TitleCardTemplate: React.FC<TemplateRenderProps> = ({ props, sectionTitle }) => {
  const subtitle = typeof props.subtitle === "string" ? props.subtitle : undefined;
  const chapterLabel = typeof props.chapterLabel === "string" ? props.chapterLabel : undefined;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20, maxWidth: 1400, width: "100%" }}>
      {chapterLabel && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: THEME.colors.accent,
            padding: "8px 18px",
            borderRadius: 8,
            backgroundColor: THEME.colors.surface,
            border: `1px solid ${THEME.colors.accent}`,
          }}
        >
          {chapterLabel}
        </div>
      )}
      <h1 style={{ fontSize: 56, margin: 0, lineHeight: 1.18, color: THEME.colors.text }}>{sectionTitle}</h1>
      {subtitle && (
        <p style={{ fontSize: 30, color: THEME.colors.textMuted, margin: 0, lineHeight: 1.4 }}>{subtitle}</p>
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
  const useGrid = items.length > 3;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: useGrid ? "1fr 1fr" : "1fr",
        gap: 22,
        width: "100%",
      }}
    >
      {items.map((item, idx) => {
        const visible = item.state === "done" || item.state === "current" || revealed.has(item.id);
        const isCurrent = item.state === "current" || highlighted.has(item.id);
        const isDone = item.state === "done";
        const borderColor = isCurrent
          ? THEME.colors.accent
          : isDone
            ? THEME.colors.positive
            : THEME.colors.border;
        const badgeColor = isCurrent
          ? THEME.colors.accent
          : isDone
            ? THEME.colors.positive
            : THEME.colors.textMuted;
        const badgeText = isDone ? "✓ DONE" : isCurrent ? "▶ CURRENT" : "○ UPCOMING";

        return (
          <div
            key={item.id}
            style={{
              opacity: visible ? 1 : 0.28,
              display: "flex",
              flexDirection: "column",
              gap: 10,
              padding: "22px 26px",
              borderRadius: 12,
              backgroundColor: isCurrent ? THEME.colors.surfaceAlt : THEME.colors.surface,
              backgroundImage: isCurrent
                ? "linear-gradient(105deg, rgba(226, 193, 90, 0.08), transparent 65%)"
                : undefined,
              border: `${isCurrent ? "2px" : "1px"} solid ${borderColor}`,
              boxShadow: isCurrent ? "0 6px 20px rgba(0, 0, 0, 0.24)" : "0 2px 10px rgba(0, 0, 0, 0.14)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.10em", color: badgeColor }}>
                {badgeText}
              </span>
              <span style={{ fontSize: 18, fontFamily: THEME.fonts.mono, color: THEME.colors.textMuted }}>
                {String(idx + 1).padStart(2, "0")}
              </span>
            </div>
            <div
              style={{
                fontSize: 28,
                lineHeight: 1.32,
                fontWeight: isCurrent ? 700 : 500,
                color: THEME.colors.text,
              }}
            >
              {item.label}
            </div>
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
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1.15fr",
        gap: 24,
        width: "100%",
        alignItems: "stretch",
      }}
    >
      {q && (
        <div
          style={{
            opacity: revealed.has(q.id) ? 1 : 0.12,
            padding: "30px 34px",
            borderRadius: 12,
            backgroundColor: THEME.colors.surface,
            backgroundImage: "linear-gradient(120deg, rgba(122, 168, 216, 0.07), transparent 65%)",
            border: `${highlighted.has(q.id) ? "2px" : "1px"} solid ${highlighted.has(q.id) ? THEME.colors.accent : THEME.colors.info}`,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.20)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: highlighted.has(q.id) ? THEME.colors.accent : THEME.colors.info,
            }}
          >
            ? QUESTION / SETUP
          </div>
          <div style={{ fontSize: 32, lineHeight: 1.35, fontWeight: 700, color: THEME.colors.text }}>
            {q.text}
          </div>
        </div>
      )}
      {a && (
        <div
          style={{
            opacity: revealed.has(a.id) ? 1 : 0.08,
            padding: "30px 34px",
            borderRadius: 12,
            backgroundColor: THEME.colors.surfaceAlt,
            backgroundImage: "linear-gradient(120deg, rgba(94, 201, 167, 0.07), transparent 65%)",
            border: `${highlighted.has(a.id) ? "2px" : "1px"} solid ${highlighted.has(a.id) ? THEME.colors.accent : THEME.colors.positive}`,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.20)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: highlighted.has(a.id) ? THEME.colors.accent : THEME.colors.positive,
            }}
          >
            → KEY INSIGHT
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.4, color: THEME.colors.text }}>
            {a.text}
          </div>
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
  const items = (props.items as LabeledItem[] | undefined) ?? [];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "0.85fr 1.35fr",
        gap: 24,
        width: "100%",
        alignItems: "stretch",
      }}
    >
      <div
        style={{
          padding: "30px 34px",
          borderRadius: 12,
          backgroundColor: THEME.colors.surface,
          backgroundImage: "linear-gradient(120deg, rgba(226, 193, 90, 0.08), transparent 65%)",
          border: `1px solid ${THEME.colors.accent}`,
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.20)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 14,
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: THEME.colors.accent,
          }}
        >
          TERM
        </div>
        <div style={{ fontSize: 40, fontWeight: 700, color: THEME.colors.text, lineHeight: 1.2 }}>
          {entry?.term ?? termId}
        </div>
        {entry?.unit && (
          <div style={{ fontSize: 20, color: THEME.colors.textMuted }}>
            Unit: {entry.unit}
          </div>
        )}
      </div>
      <div
        style={{
          padding: "30px 34px",
          borderRadius: 12,
          backgroundColor: THEME.colors.surfaceAlt,
          border: `1px solid ${THEME.colors.positive}`,
          boxShadow: "0 6px 20px rgba(0, 0, 0, 0.20)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: THEME.colors.positive,
          }}
        >
          DEFINITION
        </div>
        <div style={{ fontSize: 30, lineHeight: 1.45, color: THEME.colors.text }}>
          {entry?.definition ?? ""}
        </div>
        {items.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
            {items.map((it) => (
              <div key={it.id} style={{ fontSize: 24, color: THEME.colors.textMuted }}>
                • {it.text}
              </div>
            ))}
          </div>
        )}
      </div>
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
  const katexFontSize = lines.length > 4 ? 34 : 38;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: "100%" }}>
      {formula?.label && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.10em",
            textTransform: "uppercase",
            color: THEME.colors.accent,
          }}
        >
          {formula.label}
        </div>
      )}
      {lines.map((line, idx) => {
        const target = `${formula?.id ?? "eq"}.line${String(idx + 1)}`;
        const visible = revealed.has(target);
        const isHl = highlighted.has(target);
        const isLast = idx === lines.length - 1 && lines.length > 1;
        const stepLabel =
          idx === 0
            ? "01 · FORMULA"
            : isLast
              ? `${String(idx + 1).padStart(2, "0")} · RESULT`
              : `${String(idx + 1).padStart(2, "0")} · STEP`;
        const stepColor = isHl
          ? THEME.colors.accent
          : isLast
            ? THEME.colors.positive
            : THEME.colors.info;

        return (
          <div
            key={target}
            style={{
              opacity: visible ? 1 : 0.08,
              display: "grid",
              gridTemplateColumns: "170px 1fr",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: stepColor,
                fontFamily: THEME.fonts.mono,
              }}
            >
              {isHl ? `▶ ${stepLabel}` : stepLabel}
            </div>
            <KatexBlock
              latex={line.latex}
              highlighted={isHl}
              isResult={isLast && !isHl}
              fontSize={katexFontSize}
            />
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
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 14 }}>
      {table?.label && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: THEME.colors.accent,
          }}
        >
          {table.label}
        </div>
      )}
      <div
        style={{
          borderRadius: 12,
          border: `1px solid ${THEME.colors.border}`,
          backgroundColor: THEME.colors.surface,
          overflow: "hidden",
        }}
      >
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ backgroundColor: THEME.colors.surfaceAlt }}>
              {(table?.columns ?? []).map((col, ci) => (
                <th
                  key={ci}
                  style={{
                    textAlign: "left",
                    padding: "16px 24px",
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: THEME.colors.info,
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
                    opacity: visible ? 1 : 0.14,
                    backgroundColor: hl ? "rgba(226, 193, 90, 0.12)" : "transparent",
                    borderLeft: hl ? `4px solid ${THEME.colors.accent}` : "4px solid transparent",
                  }}
                >
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      style={{
                        padding: "16px 24px",
                        fontSize: 27,
                        fontWeight: hl ? 600 : 400,
                        color: hl && ci === 0 ? THEME.colors.accent : THEME.colors.text,
                        fontFamily: ci > 0 ? THEME.fonts.mono : fontFamilyForLang(lang),
                        borderBottom:
                          ri === rows.length - 1 ? "none" : `1px solid ${THEME.colors.border}`,
                      }}
                    >
                      {hl && ci === 0 ? `▶ ${cell}` : cell}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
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
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);

  const w = 1120;
  const h = 440;
  const padLeft = 82;
  const padRight = 36;
  const padTop = 32;
  const padBottom = 64;
  const drawProgress =
    motion === "none" || finalState
      ? 1
      : durationFrames > 1
        ? Math.min(1, Math.max(0, frame / Math.max(1, Math.floor(durationFrames * 0.6))))
        : 1;

  const allY = series.flatMap((s) => s.points.map(([_px, py]) => Number(py))).filter(Number.isFinite);
  const yMin = allY.length > 0 ? Math.min(0, ...allY) : 0;
  const yMax = allY.length > 0 ? Math.max(1, ...allY) : 100;
  const yScale = scaleLinear().domain([yMin, yMax]).range([h - padBottom, padTop]);
  const yTicks = [yMin, (yMin + yMax) / 2, yMax];
  const seriesColors = [THEME.colors.accent, THEME.colors.positive, THEME.colors.info, THEME.colors.violet];

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1.65fr 0.65fr", gap: 24, width: "100%", alignItems: "stretch" }}>
      <div
        style={{
          padding: "20px 24px",
          borderRadius: 12,
          backgroundColor: THEME.colors.surface,
          border: `1px solid ${THEME.colors.border}`,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {title && (
          <div style={{ fontSize: 24, fontWeight: 700, color: THEME.colors.text }}>
            {title}
          </div>
        )}
        <svg width="100%" viewBox={`0 0 ${String(w)} ${String(h)}`} style={{ display: "block" }}>
          {yTicks.map((tick, ti) => {
            const ty = yScale(tick);
            return (
              <g key={ti}>
                <line
                  x1={padLeft}
                  y1={ty}
                  x2={w - padRight}
                  y2={ty}
                  stroke={THEME.colors.borderSubtle}
                  strokeWidth={1}
                />
                <text
                  x={padLeft - 12}
                  y={ty + 6}
                  fill={THEME.colors.textMuted}
                  fontSize={18}
                  fontFamily={THEME.fonts.mono}
                  textAnchor="end"
                >
                  {Number.isInteger(tick) ? String(tick) : tick.toFixed(1)}
                </text>
              </g>
            );
          })}
          <line x1={padLeft} y1={h - padBottom} x2={w - padRight} y2={h - padBottom} stroke={THEME.colors.textMuted} strokeWidth={2} />
          <line x1={padLeft} y1={padTop} x2={padLeft} y2={h - padBottom} stroke={THEME.colors.textMuted} strokeWidth={2} />
          <text x={(padLeft + w - padRight) / 2} y={h - 14} fill={THEME.colors.textMuted} fontSize={20} textAnchor="middle">
            {xLabel}
          </text>
          <text x={22} y={(padTop + h - padBottom) / 2} fill={THEME.colors.textMuted} fontSize={20} textAnchor="middle" transform={`rotate(-90 22 ${String((padTop + h - padBottom) / 2)})`}>
            {yLabel}
          </text>
          {series.map((s, si) => {
            if (!revealed.has(s.id) && !finalState) return null;
            const color = seriesColors[si % seriesColors.length] ?? THEME.colors.accent;
            const isHl = highlighted.has(s.id);
            const xScale = scaleLinear()
              .domain([0, Math.max(1, s.points.length - 1)])
              .range([padLeft, w - padRight]);
            const pathGen = d3Line<[number | string, number | string]>()
              .x((_d, idx) => xScale(idx))
              .y((d) => {
                const numY = Number(d[1]);
                return yScale(Number.isFinite(numY) ? numY : yMin);
              });
            const d = pathGen(s.points) ?? "";
            const evolved = d ? evolvePath(drawProgress, d) : null;
            return (
              <g key={s.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={color}
                  strokeWidth={isHl ? 5 : 3.5}
                  strokeDasharray={evolved?.strokeDasharray}
                  strokeDashoffset={evolved?.strokeDashoffset}
                />
                {drawProgress >= 0.95 &&
                  s.points.map((pt, pi) => {
                    const numY = Number(pt[1]);
                    const cx = xScale(pi);
                    const cy = yScale(Number.isFinite(numY) ? numY : yMin);
                    return (
                      <g key={pi}>
                        <circle cx={cx} cy={cy} r={isHl ? 7 : 5} fill={THEME.colors.surface} stroke={color} strokeWidth={3} />
                        {si === 0 && (
                          <text
                            x={cx}
                            y={h - padBottom + 24}
                            fill={THEME.colors.textMuted}
                            fontSize={18}
                            fontFamily={THEME.fonts.mono}
                            textAnchor="middle"
                          >
                            {String(pt[0])}
                          </text>
                        )}
                      </g>
                    );
                  })}
              </g>
            );
          })}
        </svg>
      </div>
      <div
        style={{
          padding: "22px 24px",
          borderRadius: 12,
          backgroundColor: THEME.colors.surface,
          border: `1px solid ${THEME.colors.border}`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: THEME.colors.textMuted }}>
          SERIES &amp; AXES
        </div>
        <div style={{ fontSize: 20, color: THEME.colors.textMuted }}>
          X: {xLabel}
        </div>
        <div style={{ fontSize: 20, color: THEME.colors.textMuted }}>
          Y: {yLabel}
        </div>
        <div style={{ height: 1, backgroundColor: THEME.colors.borderSubtle, margin: "4px 0" }} />
        {series.map((s, si) => {
          const color = seriesColors[si % seriesColors.length] ?? THEME.colors.accent;
          const isHl = highlighted.has(s.id);
          return (
            <div
              key={s.id}
              style={{
                padding: "12px 14px",
                borderRadius: 8,
                backgroundColor: isHl ? "rgba(226, 193, 90, 0.10)" : THEME.colors.surfaceAlt,
                border: `1px solid ${isHl ? THEME.colors.accent : THEME.colors.border}`,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <span style={{ width: 14, height: 14, borderRadius: 3, backgroundColor: color, flex: "none" }} />
              <span style={{ fontSize: 22, fontWeight: 600, color: THEME.colors.text }}>{s.label}</span>
            </div>
          );
        })}
      </div>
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
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, padding: "20px 0" }}>
      <div style={{ position: "relative", display: "grid", gridTemplateColumns: `repeat(${String(Math.max(1, events.length))}, minmax(0, 1fr))`, gap: 24, alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            top: "50%",
            height: 2,
            backgroundColor: THEME.colors.border,
            zIndex: 0,
          }}
        />
        {events.map((ev) => {
          const isRevealed = revealed.has(ev.id);
          const isHl = highlighted.has(ev.id);
          const isIn = ev.direction === "in";
          const semanticColor = isIn ? THEME.colors.positive : THEME.colors.warning;
          const borderColor = isHl ? THEME.colors.accent : semanticColor;
          return (
            <div
              key={ev.id}
              style={{
                position: "relative",
                zIndex: 1,
                opacity: isRevealed ? 1 : 0.16,
                textAlign: "center",
                padding: "22px 20px",
                borderRadius: 12,
                backgroundColor: THEME.colors.surface,
                backgroundImage: isIn
                  ? "linear-gradient(145deg, rgba(94, 201, 167, 0.08), transparent 70%)"
                  : "linear-gradient(145deg, rgba(224, 122, 104, 0.08), transparent 70%)",
                border: `${isHl ? "2px" : "1px"} solid ${borderColor}`,
                boxShadow: "0 6px 20px rgba(0, 0, 0, 0.20)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ fontSize: 20, fontFamily: THEME.fonts.mono, color: THEME.colors.textMuted }}>
                {ev.time}
              </div>
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.10em",
                  color: semanticColor,
                }}
              >
                {isIn ? "↑ INFLOW" : "↓ OUTFLOW"}
              </div>
              <div
                style={{
                  fontSize: 30,
                  fontWeight: 700,
                  color: THEME.colors.text,
                  fontFamily: THEME.fonts.mono,
                }}
              >
                {isIn ? "+" : "−"} {ev.amount}
              </div>
            </div>
          );
        })}
      </div>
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
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, width: "100%", alignItems: "stretch" }}>
      {myth && (
        <div
          style={{
            opacity: revealed.has(myth.id) ? 1 : 0.12,
            padding: "32px 34px",
            borderRadius: 12,
            backgroundColor: THEME.colors.surface,
            backgroundImage: "linear-gradient(135deg, rgba(224, 122, 104, 0.08), transparent 65%)",
            border: `${highlighted.has(myth.id) ? "2px" : "1.5px"} solid ${THEME.colors.warning}`,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.20)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ fontSize: 20, color: THEME.colors.warning, fontWeight: 700, letterSpacing: "0.12em" }}>
            ✕ MYTH
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.42, color: THEME.colors.text }}>{myth.text}</div>
        </div>
      )}
      {reality && (
        <div
          style={{
            opacity: revealed.has(reality.id) ? 1 : 0.12,
            padding: "32px 34px",
            borderRadius: 12,
            backgroundColor: THEME.colors.surfaceAlt,
            backgroundImage: "linear-gradient(135deg, rgba(94, 201, 167, 0.08), transparent 65%)",
            border: `${highlighted.has(reality.id) ? "2px" : "1.5px"} solid ${THEME.colors.positive}`,
            boxShadow: "0 6px 20px rgba(0, 0, 0, 0.20)",
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <div style={{ fontSize: 20, color: THEME.colors.positive, fontWeight: 700, letterSpacing: "0.12em" }}>
            ✓ REALITY
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.42, color: THEME.colors.text }}>{reality.text}</div>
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
  const { revealed, highlighted } = computeCueState(cues, frame, targets, finalState);
  const cardAccents = [
    THEME.colors.accent,
    THEME.colors.info,
    THEME.colors.positive,
    THEME.colors.violet,
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: points.length === 1 ? "1fr" : "1fr 1fr",
        gap: 20,
        width: "100%",
        alignItems: "stretch",
      }}
    >
      {points.map((pt, idx) => {
        const isRevealed = revealed.has(pt.id);
        const isHl = highlighted.has(pt.id);
        const accentColor = cardAccents[idx % cardAccents.length] ?? THEME.colors.accent;
        const borderColor = isHl ? THEME.colors.accent : accentColor;

        return (
          <div
            key={pt.id}
            style={{
              opacity: isRevealed ? 1 : 0.12,
              padding: "22px 26px",
              borderRadius: 12,
              backgroundColor: isHl ? THEME.colors.surfaceAlt : THEME.colors.surface,
              border: `${isHl ? "2px" : "1px"} solid ${borderColor}`,
              boxShadow: "0 6px 18px rgba(0, 0, 0, 0.18)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  fontFamily: THEME.fonts.mono,
                  color: THEME.colors.bg,
                  backgroundColor: accentColor,
                  borderRadius: 6,
                  padding: "3px 10px",
                  flex: "none",
                  marginTop: 2,
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <div style={{ fontSize: 27, fontWeight: 600, lineHeight: 1.35, color: THEME.colors.text }}>
                {pt.text}
              </div>
            </div>
            {pt.latex && (
              <div style={{ marginTop: 4 }}>
                <KatexBlock latex={pt.latex} highlighted={isHl} fontSize={28} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
