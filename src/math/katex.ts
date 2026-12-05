import katex from "katex";
import { makeFinding } from "../core/index.js";
import type { Finding, ValueIR } from "../lesson/ir.js";
import type { SourceLocator } from "../lesson/loader.js";
import type { LessonYaml } from "../lesson/schema.js";
import { expandLatexValues } from "./format.js";

export const FIXED_KATEX_MACROS: Record<string, string> = {};

export function compileKatexStrict(
  rawLatex: string,
  values: Record<string, ValueIR>,
  currency = "USD",
): { html: string; expanded: string } {
  const expanded = expandLatexValues(rawLatex, values, currency);
  const html = katex.renderToString(expanded, {
    strict: "error",
    throwOnError: true,
    macros: { ...FIXED_KATEX_MACROS },
    displayMode: true,
  });
  return { html, expanded };
}

export function validateLessonLatex(
  file: string,
  lesson: LessonYaml,
  values: Record<string, ValueIR>,
  locator: SourceLocator,
): Finding[] {
  const findings: Finding[] = [];
  const currency = lesson.meta.currency ?? "USD";

  (lesson.formulas ?? []).forEach((formula, fi) => {
    formula.lines.forEach((line, li) => {
      try {
        compileKatexStrict(line.latex, values, currency);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        const loc = locator.locate(["formulas", fi, "lines", li, "latex"]);
        findings.push(
          makeFinding({
            code: "TEX-COMPILE",
            severity: "BLOCKER",
            message: `KaTeX compile error in '${formula.id}.line${String(li + 1)}': ${msg}`,
            location: { file, ...loc },
          }),
        );
      }
    });
  });

  lesson.sections.forEach((sec, si) => {
    sec.scenes.forEach((scene, sci) => {
      const points = scene.props?.points;
      if (Array.isArray(points)) {
        points.forEach((rawPt: unknown, pi) => {
          if (rawPt && typeof rawPt === "object") {
            const pt = rawPt as Record<string, unknown>;
            if (typeof pt.latex === "string") {
              try {
                compileKatexStrict(pt.latex, values, currency);
              } catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                const loc = locator.locate([
                  "sections",
                  si,
                  "scenes",
                  sci,
                  "props",
                  "points",
                  pi,
                  "latex",
                ]);
                findings.push(
                  makeFinding({
                    code: "TEX-COMPILE",
                    severity: "BLOCKER",
                    message: `KaTeX compile error in '${scene.id}.points[${String(pi)}]': ${msg}`,
                    location: { file, ...loc },
                  }),
                );
              }
            }
          }
        });
      }
    });
  });

  return findings;
}
