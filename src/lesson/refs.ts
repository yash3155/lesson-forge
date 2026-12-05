import { makeFinding } from "../core/index.js";
import type { CueIR, Finding } from "./ir.js";
import type { SourceLocator } from "./loader.js";
import type { LessonYaml, LocalizedText, NarrationItemYaml, SceneYaml } from "./schema.js";

export interface ValueRef {
  raw: string;
  calcId: string;
  varName: string;
  format?: string;
}

export interface TermRef {
  raw: string;
  termId: string;
  customWords?: string;
}

const VALUE_REF_RE = /\{([a-z][a-z0-9_]*)\.([A-Za-z][A-Za-z0-9_]*)(?:\|([a-z]+(?::\d+)?))?\}/g;
const VAL_MACRO_RE = /\\val\{([a-z][a-z0-9_]*)\.([A-Za-z][A-Za-z0-9_]*)(?:\|([a-z]+(?::\d+)?))?\}/g;
const TERM_REF_RE = /\[\[([a-z][a-z0-9_]*)(?:\|([^\]]+))?\]\]/g;

export function extractValueRefs(text: string): ValueRef[] {
  const refs: ValueRef[] = [];
  for (const m of text.matchAll(VALUE_REF_RE)) {
    refs.push({
      raw: m[0],
      calcId: m[1] ?? "",
      varName: m[2] ?? "",
      format: m[3],
    });
  }
  return refs;
}

export function extractValMacros(latex: string): ValueRef[] {
  const refs: ValueRef[] = [];
  for (const m of latex.matchAll(VAL_MACRO_RE)) {
    refs.push({
      raw: m[0],
      calcId: m[1] ?? "",
      varName: m[2] ?? "",
      format: m[3],
    });
  }
  return refs;
}

export function extractTermRefs(text: string): TermRef[] {
  const refs: TermRef[] = [];
  for (const m of text.matchAll(TERM_REF_RE)) {
    refs.push({
      raw: m[0],
      termId: m[1] ?? "",
      customWords: m[2],
    });
  }
  return refs;
}

const IGNORED_LATEX_MACROS = new Set([
  "\\text",
  "\\textbf",
  "\\textit",
  "\\mathrm",
  "\\left",
  "\\right",
  "\\frac",
  "\\tfrac",
  "\\dfrac",
  "\\times",
  "\\cdot",
  "\\div",
  "\\pm",
  "\\approx",
  "\\leq",
  "\\geq",
  "\\neq",
  "\\quad",
  "\\qquad",
  "\\sqrt",
  "\\sum",
  "\\int",
  "\\exp",
  "\\log",
  "\\sin",
  "\\cos",
  "\\tan",
  "\\lim",
  "\\to",
  "\\infty",
  "\\val",
]);

/**
 * Extract mathematical symbols from a LaTeX expression for glossary/symbol checking.
 * Recognizes subscripted identifiers like `R_c`, `R_m`, single-letter variables like `A`, `m`, `n`, `e`,
 * and known symbol macros (such as `\ln`) when declared in the glossary.
 */
export function extractLatexSymbols(latex: string, knownMacroSymbols: ReadonlySet<string>): string[] {
  // Strip \text{...} and \val{...} blocks before scanning for math symbols
  let cleaned = latex.replace(/\\text\{[^}]*\}/g, " ");
  cleaned = cleaned.replace(/\\val\{[^}]*\}/g, " ");

  const found = new Set<string>();

  // Match known symbol macros (e.g. \ln)
  for (const m of cleaned.matchAll(/\\[A-Za-z]+/g)) {
    const macro = m[0];
    if (knownMacroSymbols.has(macro) && !IGNORED_LATEX_MACROS.has(macro)) {
      found.add(macro);
    }
  }
  // Remove all LaTeX commands so command letters aren't mistaken for variables
  cleaned = cleaned.replace(/\\[A-Za-z]+/g, " ");

  // Match subscripted symbols like R_c, R_m, S_0 (with optional braces R_{c})
  cleaned = cleaned.replace(/([A-Za-z])_\{([A-Za-z0-9]+)\}/g, (_all, base: string, sub: string) => {
    found.add(`${base}_${sub}`);
    return " ";
  });
  cleaned = cleaned.replace(/([A-Za-z])_([A-Za-z0-9]+)/g, (_all, base: string, sub: string) => {
    found.add(`${base}_${sub}`);
    return " ";
  });

  // Match remaining single-letter math variables
  for (const m of cleaned.matchAll(/[A-Za-z]/g)) {
    found.add(m[0]);
  }

  return [...found];
}

export function resolveLocalizedText(text: LocalizedText, lang: string): string {
  if (typeof text === "string") return text;
  return text[lang] ?? Object.values(text)[0] ?? "";
}

export function normalizeCue(cue: Extract<NarrationItemYaml, { cue: unknown }>["cue"]): CueIR {
  if (typeof cue === "string") {
    return { kind: "reveal", target: cue };
  }
  if ("reveal" in cue) return { kind: "reveal", target: cue.reveal };
  if ("highlight" in cue) return { kind: "highlight", target: cue.highlight };
  return { kind: "clear", target: cue.clear };
}

function collectStrings(value: unknown, basePath: (string | number)[], out: { text: string; path: (string | number)[] }[]): void {
  if (typeof value === "string") {
    out.push({ text: value, path: basePath });
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) => {
      collectStrings(item, [...basePath, idx], out);
    });
    return;
  }
  if (value && typeof value === "object") {
    for (const [k, v] of Object.entries(value)) {
      collectStrings(v, [...basePath, k], out);
    }
  }
}

export function validateLessonSemantics(
  file: string,
  lesson: LessonYaml,
  locator: SourceLocator,
): Finding[] {
  const findings: Finding[] = [];
  const langs = lesson.meta.languages;

  const push = (
    code: string,
    severity: Finding["severity"],
    message: string,
    segments: (string | number)[],
  ) => {
    const loc = locator.locate(segments);
    findings.push(
      makeFinding({
        code,
        severity,
        message,
        location: { file, ...loc },
      }),
    );
  };

  // 1. Duplicate IDs
  const sourceIds = new Set<string>();
  lesson.sources.forEach((s, i) => {
    if (sourceIds.has(s.id)) {
      push("ID-DUP", "BLOCKER", `Duplicate source id '${s.id}'`, ["sources", i, "id"]);
    }
    sourceIds.add(s.id);
  });

  const glossaryMap = new Map<string, (typeof lesson.glossary)[number]>();
  const symbolToGlossaryId = new Map<string, string>();
  const knownMacroSymbols = new Set<string>();
  lesson.glossary.forEach((g, i) => {
    if (glossaryMap.has(g.id)) {
      push("ID-DUP", "BLOCKER", `Duplicate glossary id '${g.id}'`, ["glossary", i, "id"]);
    }
    glossaryMap.set(g.id, g);
    if (g.symbol) {
      symbolToGlossaryId.set(g.symbol, g.id);
      if (g.symbol.startsWith("\\")) {
        knownMacroSymbols.add(g.symbol);
      }
    }
    if (g.source && !sourceIds.has(g.source)) {
      push("REF-UNKNOWN", "BLOCKER", `Unknown source '${g.source}' in glossary '${g.id}'`, [
        "glossary",
        i,
        "source",
      ]);
    }
  });

  const calcOutputs = new Map<string, Set<string>>();
  const calcInputs = new Map<string, Set<string>>();
  if (lesson.calcs) {
    for (const [calcId, calc] of Object.entries(lesson.calcs)) {
      if (calc.source && !sourceIds.has(calc.source)) {
        push("REF-UNKNOWN", "BLOCKER", `Unknown source '${calc.source}' in calc '${calcId}'`, [
          "calcs",
          calcId,
          "source",
        ]);
      }
      if (!calc.source && !calc.hypothetical) {
        push("SOURCE-MISSING", "HIGH", `Calc '${calcId}' has no source and is not hypothetical`, [
          "calcs",
          calcId,
        ]);
      }
      calcInputs.set(calcId, new Set(Object.keys(calc.inputs)));
      calcOutputs.set(calcId, new Set(Object.keys(calc.outputs)));
    }
  }

  const formulaMap = new Map<string, NonNullable<LessonYaml["formulas"]>[number]>();
  (lesson.formulas ?? []).forEach((f, i) => {
    if (formulaMap.has(f.id)) {
      push("ID-DUP", "BLOCKER", `Duplicate formula id '${f.id}'`, ["formulas", i, "id"]);
    }
    formulaMap.set(f.id, f);
    if (f.source && !sourceIds.has(f.source)) {
      push("REF-UNKNOWN", "BLOCKER", `Unknown source '${f.source}' in formula '${f.id}'`, [
        "formulas",
        i,
        "source",
      ]);
    } else if (!f.source) {
      push("SOURCE-MISSING", "HIGH", `Formula '${f.id}' has no source`, ["formulas", i]);
    }
    f.lines.forEach((line, li) => {
      for (const sym of extractLatexSymbols(line.latex, knownMacroSymbols)) {
        if (!symbolToGlossaryId.has(sym)) {
          push(
            "SYM-UNDEFINED",
            "BLOCKER",
            `Formula symbol '${sym}' in '${f.id}.line${String(li + 1)}' has no glossary entry`,
            ["formulas", i, "lines", li, "latex"],
          );
        }
      }
    });
  });

  const tableMap = new Map<string, NonNullable<LessonYaml["tables"]>[number]>();
  (lesson.tables ?? []).forEach((t, i) => {
    if (tableMap.has(t.id)) {
      push("ID-DUP", "BLOCKER", `Duplicate table id '${t.id}'`, ["tables", i, "id"]);
    }
    tableMap.set(t.id, t);
    if (t.source && !sourceIds.has(t.source)) {
      push("REF-UNKNOWN", "BLOCKER", `Unknown source '${t.source}' in table '${t.id}'`, [
        "tables",
        i,
        "source",
      ]);
    } else if (!t.source) {
      push("SOURCE-MISSING", "HIGH", `Table '${t.id}' has no source`, ["tables", i]);
    }
  });

  // 2. I18N-MISSING checks on localizedText maps and required multilingual fields
  const checkLocalizedField = (
    val: LocalizedText | undefined,
    segments: (string | number)[],
    requireMapWhenMultiLang: boolean,
  ) => {
    if (val === undefined) return;
    if (typeof val === "string") {
      if (requireMapWhenMultiLang && langs.length > 1) {
        push(
          "I18N-MISSING",
          "BLOCKER",
          `Field must provide translations for all languages (${langs.join(", ")})`,
          segments,
        );
      }
      return;
    }
    for (const lang of langs) {
      const entry = val[lang];
      if (!entry || entry.trim().length === 0) {
        push("I18N-MISSING", "BLOCKER", `Missing translation for language '${lang}'`, segments);
      }
    }
  };

  checkLocalizedField(lesson.meta.title, ["meta", "title"], true);
  lesson.glossary.forEach((g, i) => {
    checkLocalizedField(g.term, ["glossary", i, "term"], false);
    checkLocalizedField(g.definition, ["glossary", i, "definition"], true);
    checkLocalizedField(g.unit, ["glossary", i, "unit"], false);
    checkLocalizedField(g.say, ["glossary", i, "say"], false);
  });
  (lesson.formulas ?? []).forEach((f, i) => {
    f.lines.forEach((line, li) => {
      checkLocalizedField(line.say, ["formulas", i, "lines", li, "say"], true);
      checkLocalizedField(line.note, ["formulas", i, "lines", li, "note"], false);
    });
  });
  (lesson.tables ?? []).forEach((t, i) => {
    t.columns.forEach((col, ci) => {
      checkLocalizedField(col, ["tables", i, "columns", ci], false);
    });
    t.rows.forEach((row, ri) => {
      row.forEach((cell, ci) => {
        checkLocalizedField(cell, ["tables", i, "rows", ri, ci], false);
      });
    });
  });

  // 3. Value refs across formulas, tables, sections/scenes
  const checkValueRefs = (text: string, segments: (string | number)[], isLatex: boolean) => {
    const refs = isLatex ? extractValMacros(text) : extractValueRefs(text);
    for (const ref of refs) {
      const outputs = calcOutputs.get(ref.calcId);
      const inputs = calcInputs.get(ref.calcId);
      if (!outputs && !inputs) {
        push("REF-UNKNOWN", "BLOCKER", `Unknown calc '${ref.calcId}' in '${ref.raw}'`, segments);
      } else if (!outputs?.has(ref.varName) && !inputs?.has(ref.varName)) {
        push(
          "REF-UNKNOWN",
          "BLOCKER",
          `Unknown variable '${ref.varName}' on calc '${ref.calcId}' in '${ref.raw}'`,
          segments,
        );
      }
    }
  };

  (lesson.formulas ?? []).forEach((f, i) => {
    f.lines.forEach((line, li) => {
      checkValueRefs(line.latex, ["formulas", i, "lines", li, "latex"], true);
      if (line.say) {
        const items: { text: string; path: (string | number)[] }[] = [];
        collectStrings(line.say, ["formulas", i, "lines", li, "say"], items);
        items.forEach((s) => {
          checkValueRefs(s.text, s.path, false);
        });
      }
    });
  });

  (lesson.tables ?? []).forEach((t, i) => {
    t.columns.forEach((col, ci) => {
      const items: { text: string; path: (string | number)[] }[] = [];
      collectStrings(col, ["tables", i, "columns", ci], items);
      items.forEach((s) => {
        checkValueRefs(s.text, s.path, false);
      });
    });
    t.rows.forEach((row, ri) => {
      row.forEach((cell, ci) => {
        const items: { text: string; path: (string | number)[] }[] = [];
        collectStrings(cell, ["tables", i, "rows", ri, ci], items);
        items.forEach((s) => {
          checkValueRefs(s.text, s.path, false);
        });
      });
    });
  });

  // 4. Sections & scenes: ID-DUP, defines order (TERM-BEFORE-DEF), cues (CUE-ORPHAN), props refs
  const sectionIds = new Set<string>();
  const sceneIds = new Set<string>();
  const definedTerms = new Set<string>();

  lesson.sections.forEach((sec, secIdx) => {
    if (sectionIds.has(sec.id)) {
      push("ID-DUP", "BLOCKER", `Duplicate section id '${sec.id}'`, ["sections", secIdx, "id"]);
    }
    sectionIds.add(sec.id);
    checkLocalizedField(sec.title, ["sections", secIdx, "title"], true);

    sec.scenes.forEach((scene, sceneIdx) => {
      const scenePath: (string | number)[] = ["sections", secIdx, "scenes", sceneIdx];
      if (sceneIds.has(scene.id)) {
        push("ID-DUP", "BLOCKER", `Duplicate scene id '${scene.id}'`, [...scenePath, "id"]);
      }
      sceneIds.add(scene.id);
      checkLocalizedField(scene.title, [...scenePath, "title"], true);

      // Scene sources
      if (scene.sources) {
        scene.sources.forEach((srcId, si) => {
          if (!sourceIds.has(srcId)) {
            push("REF-UNKNOWN", "BLOCKER", `Unknown source '${srcId}' in scene '${scene.id}'`, [
              ...scenePath,
              "sources",
              si,
            ]);
          }
        });
      }
      if (scene.template !== "title_card" && (!scene.sources || scene.sources.length === 0)) {
        push("SOURCE-MISSING", "HIGH", `Teaching scene '${scene.id}' has no sources`, scenePath);
      }

      // Register terms defined in this scene BEFORE checking mentions/symbols in this scene
      (scene.defines ?? []).forEach((termId, di) => {
        if (!glossaryMap.has(termId)) {
          push("REF-UNKNOWN", "BLOCKER", `Unknown glossary id '${termId}' in defines`, [
            ...scenePath,
            "defines",
            di,
          ]);
        } else {
          definedTerms.add(termId);
        }
      });

      // Collect valid cue targets & revealable targets for this scene
      const validTargets = new Set<string>();
      const revealableTargets = new Set<string>();
      const seenPropIds = new Set<string>();

      const props = scene.props ?? {};
      const registerPropId = (id: string, propPath: (string | number)[], revealable = true) => {
        if (seenPropIds.has(id)) {
          push("ID-DUP", "BLOCKER", `Duplicate element id '${id}' in scene '${scene.id}'`, propPath);
        }
        seenPropIds.add(id);
        validTargets.add(id);
        if (revealable) revealableTargets.add(id);
      };

      checkSceneProps(
        scene,
        scenePath,
        {
          formulaMap,
          tableMap,
          calcOutputs,
          glossaryMap,
          symbolToGlossaryId,
          knownMacroSymbols,
          definedTerms,
        },
        registerPropId,
        validTargets,
        revealableTargets,
        push,
      );

      // Check all string value refs & term refs in props
      const propStrings: { text: string; path: (string | number)[] }[] = [];
      collectStrings(props, [...scenePath, "props"], propStrings);
      for (const ps of propStrings) {
        if (ps.path[ps.path.length - 1] === "latex") {
          checkValueRefs(ps.text, ps.path, true);
        } else {
          checkValueRefs(ps.text, ps.path, false);
        }
      }

      // Check narration items
      const revealedTargets = new Set<string>();
      scene.narration.forEach((item, ni) => {
        const itemPath = [...scenePath, "narration", ni];
        if ("say" in item) {
          checkLocalizedField(item.say, [...itemPath, "say"], true);
          const strs: { text: string; path: (string | number)[] }[] = [];
          collectStrings(item.say, [...itemPath, "say"], strs);
          for (const s of strs) {
            checkValueRefs(s.text, s.path, false);
            for (const tref of extractTermRefs(s.text)) {
              if (!glossaryMap.has(tref.termId)) {
                push("REF-UNKNOWN", "BLOCKER", `Unknown term '${tref.termId}' in '${tref.raw}'`, s.path);
              } else if (!definedTerms.has(tref.termId)) {
                push(
                  "TERM-BEFORE-DEF",
                  "BLOCKER",
                  `Term '[[${tref.termId}]]' used before its defining scene`,
                  s.path,
                );
              }
            }
          }
        } else if ("cue" in item) {
          const cue = normalizeCue(item.cue);
          if (!validTargets.has(cue.target)) {
            push("REF-UNKNOWN", "BLOCKER", `Unknown cue target '${cue.target}'`, [
              ...itemPath,
              "cue",
            ]);
          }
          if (cue.kind === "reveal") {
            revealedTargets.add(cue.target);
          }
          // Cue must have a following `say`
          const hasFollowingSay = scene.narration.slice(ni + 1).some((later) => "say" in later);
          if (!hasFollowingSay) {
            push(
              "CUE-ORPHAN",
              "HIGH",
              `Cue '${cue.target}' has no following 'say' segment in scene '${scene.id}'`,
              [...itemPath, "cue"],
            );
          }
        }
      });

      // Every revealable target should be revealed
      for (const target of revealableTargets) {
        if (!revealedTargets.has(target)) {
          push(
            "CUE-ORPHAN",
            "HIGH",
            `Revealable element '${target}' is never revealed in scene '${scene.id}'`,
            scenePath,
          );
        }
      }
    });
  });

  return findings;
}

function checkSceneProps(
  scene: SceneYaml,
  scenePath: (string | number)[],
  ctx: {
    formulaMap: Map<string, NonNullable<LessonYaml["formulas"]>[number]>;
    tableMap: Map<string, NonNullable<LessonYaml["tables"]>[number]>;
    calcOutputs: Map<string, Set<string>>;
    glossaryMap: Map<string, LessonYaml["glossary"][number]>;
    symbolToGlossaryId: Map<string, string>;
    knownMacroSymbols: Set<string>;
    definedTerms: Set<string>;
  },
  registerPropId: (id: string, path: (string | number)[], revealable?: boolean) => void,
  validTargets: Set<string>,
  revealableTargets: Set<string>,
  push: (code: string, sev: Finding["severity"], msg: string, segs: (string | number)[]) => void,
): void {
  const props = scene.props ?? {};

  if (typeof props.formula === "string") {
    const f = ctx.formulaMap.get(props.formula);
    if (!f) {
      push("REF-UNKNOWN", "BLOCKER", `Unknown formula '${props.formula}'`, [
        ...scenePath,
        "props",
        "formula",
      ]);
    } else {
      f.lines.forEach((line, li) => {
        const target = `${f.id}.line${String(li + 1)}`;
        validTargets.add(target);
        revealableTargets.add(target);
        for (const sym of extractLatexSymbols(line.latex, ctx.knownMacroSymbols)) {
          const gId = ctx.symbolToGlossaryId.get(sym);
          if (gId && !ctx.definedTerms.has(gId)) {
            push(
              "TERM-BEFORE-DEF",
              "BLOCKER",
              `Formula symbol '${sym}' (glossary '${gId}') used in scene '${scene.id}' before its defining scene`,
              [...scenePath, "props", "formula"],
            );
          }
        }
      });
    }
  }

  if (typeof props.table === "string") {
    const t = ctx.tableMap.get(props.table);
    if (!t) {
      push("REF-UNKNOWN", "BLOCKER", `Unknown table '${props.table}'`, [
        ...scenePath,
        "props",
        "table",
      ]);
    } else {
      t.rows.forEach((_row, ri) => {
        const target = `${t.id}.row${String(ri + 1)}`;
        validTargets.add(target);
        revealableTargets.add(target);
      });
    }
  }

  if (typeof props.calc === "string" && !ctx.calcOutputs.has(props.calc)) {
    push("REF-UNKNOWN", "BLOCKER", `Unknown calc '${props.calc}'`, [
      ...scenePath,
      "props",
      "calc",
    ]);
  }

  if (typeof props.term === "string" && !ctx.glossaryMap.has(props.term)) {
    push("REF-UNKNOWN", "BLOCKER", `Unknown glossary term '${props.term}'`, [
      ...scenePath,
      "props",
      "term",
    ]);
  }

  if (Array.isArray(props.items)) {
    props.items.forEach((rawItem: unknown, idx) => {
      if (rawItem && typeof rawItem === "object") {
        const item = rawItem as Record<string, unknown>;
        if (typeof item.id === "string") {
          registerPropId(
            item.id,
            [...scenePath, "props", "items", idx, "id"],
            item.state !== "done",
          );
        }
      }
    });
  }

  if (Array.isArray(props.points)) {
    props.points.forEach((rawPt: unknown, idx) => {
      if (rawPt && typeof rawPt === "object") {
        const pt = rawPt as Record<string, unknown>;
        if (typeof pt.id === "string") {
          registerPropId(pt.id, [...scenePath, "props", "points", idx, "id"]);
        }
        if (typeof pt.latex === "string") {
          for (const sym of extractLatexSymbols(pt.latex, ctx.knownMacroSymbols)) {
            const gId = ctx.symbolToGlossaryId.get(sym);
            if (!gId) {
              push("SYM-UNDEFINED", "BLOCKER", `Formula symbol '${sym}' has no glossary entry`, [
                ...scenePath,
                "props",
                "points",
                idx,
                "latex",
              ]);
            } else if (!ctx.definedTerms.has(gId)) {
              push(
                "TERM-BEFORE-DEF",
                "BLOCKER",
                `Formula symbol '${sym}' (glossary '${gId}') used before its defining scene`,
                [...scenePath, "props", "points", idx, "latex"],
              );
            }
          }
        }
      }
    });
  }

  for (const key of ["question", "answer", "myth", "reality"] as const) {
    const obj = props[key];
    if (obj && typeof obj === "object" && "id" in obj && typeof obj.id === "string") {
      registerPropId(obj.id, [...scenePath, "props", key, "id"]);
    }
  }

  if (Array.isArray(props.events)) {
    props.events.forEach((rawEv: unknown, idx) => {
      if (rawEv && typeof rawEv === "object") {
        const ev = rawEv as Record<string, unknown>;
        if (typeof ev.id === "string") {
          registerPropId(ev.id, [...scenePath, "props", "events", idx, "id"]);
        }
      }
    });
  }

  if (Array.isArray(props.series)) {
    props.series.forEach((rawSr: unknown, idx) => {
      if (rawSr && typeof rawSr === "object") {
        const sr = rawSr as Record<string, unknown>;
        if (typeof sr.id === "string") {
          registerPropId(sr.id, [...scenePath, "props", "series", idx, "id"]);
        }
      }
    });
  }
}
