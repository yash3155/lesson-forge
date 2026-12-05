import { hashCanonical } from "../core/index.js";
import type {
  CueIR,
  GlossaryIR,
  Lang,
  LessonIR,
  SceneIR,
  SegmentIR,
  SourceIR,
  ValueIR,
} from "./ir.js";
import { normalizeCue, resolveLocalizedText } from "./refs.js";
import type { LessonYaml, LocalizedText } from "./schema.js";

export interface MathBridge {
  evaluateAll(lesson: LessonYaml): Record<string, ValueIR>;
  formatDisplay(text: string, values: Record<string, ValueIR>, currency: string): string;
  expandLatex(latex: string, values: Record<string, ValueIR>, currency: string): string;
}

export interface VerbalizerBridge {
  verbalize(
    displayText: string,
    rawText: string,
    lang: Lang,
    values: Record<string, ValueIR>,
    glossary: Record<string, GlossaryIR>,
    currency: string,
  ): string;
}

export interface CompileOptions {
  lang: Lang;
  toolchainLockHash: string;
  math?: MathBridge;
  verbalizer?: VerbalizerBridge;
}

function buildPlaceholderValues(lesson: LessonYaml): Record<string, ValueIR> {
  const values: Record<string, ValueIR> = {};
  if (!lesson.calcs) return values;

  for (const [calcId, calc] of Object.entries(lesson.calcs)) {
    const hypothetical = calc.hypothetical ?? false;
    for (const [varName, inp] of Object.entries(calc.inputs)) {
      values[`${calcId}.${varName}`] = {
        exact: String(inp.value),
        unit: inp.unit,
        hypothetical,
        sourceId: calc.source,
      };
    }
    for (const [varName, out] of Object.entries(calc.outputs)) {
      values[`${calcId}.${varName}`] = {
        exact: out.expect !== undefined ? String(out.expect) : "0",
        unit: out.unit,
        hypothetical,
        sourceId: calc.source,
      };
    }
  }
  return values;
}

function resolvePropsDeep(
  value: unknown,
  lang: Lang,
  formatStr: (s: string, isLatex: boolean) => string,
  keyName?: string,
): unknown {
  if (typeof value === "string") {
    return formatStr(value, keyName === "latex");
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolvePropsDeep(item, lang, formatStr));
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    // Detect localizedText map: keys are language codes and values are strings
    if (
      entries.length > 0 &&
      entries.every(([k, v]) => /^[a-z]{2}(-[A-Z]{2})?$/.test(k) && typeof v === "string")
    ) {
      const resolved = resolveLocalizedText(value as LocalizedText, lang);
      return formatStr(resolved, keyName === "latex");
    }
    const out: Record<string, unknown> = {};
    for (const [k, v] of entries) {
      out[k] = resolvePropsDeep(v, lang, formatStr, k);
    }
    return out;
  }
  return value;
}

export function compileLessonToIR(lesson: LessonYaml, options: CompileOptions): LessonIR {
  const { lang, toolchainLockHash, math, verbalizer } = options;
  const currency = lesson.meta.currency ?? "USD";

  const sources: SourceIR[] = lesson.sources.map((s) => ({
    id: s.id,
    kind: s.kind,
    ref: s.ref,
    url: s.url,
    rights: s.rights,
  }));

  const values: Record<string, ValueIR> = math
    ? math.evaluateAll(lesson)
    : buildPlaceholderValues(lesson);

  const glossary: Record<string, GlossaryIR> = {};
  for (const g of lesson.glossary) {
    glossary[g.id] = {
      id: g.id,
      term: resolveLocalizedText(g.term, lang),
      abbr: g.abbr,
      symbol: g.symbol,
      definition: resolveLocalizedText(g.definition, lang),
      unit: g.unit ? resolveLocalizedText(g.unit, lang) : undefined,
      say: g.say ? resolveLocalizedText(g.say, lang) : undefined,
      source: g.source,
    };
  }

  const formatStr = (s: string, isLatex: boolean): string => {
    const withTerms = isLatex
      ? s
      : s.replace(/\[\[([a-z][a-z0-9_]*)(?:\|([^\]]+))?\]\]/g, (_m, id: string, custom?: string) => {
          if (custom && custom.trim().length > 0) return custom;
          return glossary[id]?.term ?? id;
        });
    if (!math) return withTerms;
    return isLatex
      ? math.expandLatex(withTerms, values, currency)
      : math.formatDisplay(withTerms, values, currency);
  };

  const formulaById = new Map((lesson.formulas ?? []).map((f) => [f.id, f]));
  const tableById = new Map((lesson.tables ?? []).map((t) => [t.id, t]));

  const sections: LessonIR["sections"] = [];
  const scenes: SceneIR[] = [];

  for (const sec of lesson.sections) {
    const sceneIds: string[] = [];
    for (const scene of sec.scenes) {
      sceneIds.push(scene.id);
      const resolvedProps = resolvePropsDeep(scene.props ?? {}, lang, formatStr) as Record<
        string,
        unknown
      >;

      // Attach resolved formula/table into props when referenced
      if (typeof resolvedProps.formula === "string") {
        const f = formulaById.get(resolvedProps.formula);
        if (f) {
          resolvedProps.resolvedFormula = {
            id: f.id,
            label: f.label,
            lines: f.lines.map((l) => ({
              latex: formatStr(l.latex, true),
              note: l.note ? formatStr(resolveLocalizedText(l.note, lang), false) : undefined,
            })),
          };
        }
      }
      if (typeof resolvedProps.table === "string") {
        const t = tableById.get(resolvedProps.table);
        if (t) {
          resolvedProps.resolvedTable = {
            id: t.id,
            label: t.label,
            columns: t.columns.map((c) => formatStr(resolveLocalizedText(c, lang), false)),
            rows: t.rows.map((r) => r.map((cell) => formatStr(resolveLocalizedText(cell, lang), false))),
          };
        }
      }

      const segments: SegmentIR[] = [];
      let pendingCues: CueIR[] = [];
      let segIndex = 0;

      for (const item of scene.narration) {
        if ("cue" in item) {
          pendingCues.push(normalizeCue(item.cue));
        } else if ("pause" in item) {
          segIndex += 1;
          segments.push({
            kind: "pause",
            id: `${scene.id}_seg${String(segIndex)}`,
            ms: item.pause,
            cues: pendingCues,
          });
          pendingCues = [];
        } else {
          segIndex += 1;
          const raw = resolveLocalizedText(item.say, lang);
          const display = formatStr(raw, false);
          const spoken = verbalizer
            ? verbalizer.verbalize(display, raw, lang, values, glossary, currency)
            : display;
          const segId = `${scene.id}_seg${String(segIndex)}`;
          segments.push({
            kind: "speech",
            id: segId,
            display,
            spoken,
            cues: pendingCues,
            hash: hashCanonical({ lang, spoken }),
          });
          pendingCues = [];
        }
      }

      const calcId = typeof resolvedProps.calc === "string" ? resolvedProps.calc : undefined;
      const calcHypothetical = calcId ? (lesson.calcs?.[calcId]?.hypothetical ?? false) : false;

      const sceneBody = {
        id: scene.id,
        sectionId: sec.id,
        template: scene.template,
        templateVersion: "1.0.0",
        props: resolvedProps,
        hypothetical: calcHypothetical,
        segments,
      };
      scenes.push({
        ...sceneBody,
        hash: hashCanonical({ ...sceneBody, toolchainLockHash }),
      });
    }

    sections.push({
      id: sec.id,
      number: sec.number,
      title: resolveLocalizedText(sec.title, lang),
      sceneIds,
    });
  }

  return {
    irVersion: 1,
    lessonId: lesson.meta.id,
    lang,
    toolchainLockHash,
    sources,
    values,
    glossary,
    sections,
    scenes,
  };
}
