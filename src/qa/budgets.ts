import { makeFinding } from "../core/index.js";
import type { Finding, TemplateId } from "../lesson/ir.js";
import type { SourceLocator } from "../lesson/loader.js";
import type { LessonYaml } from "../lesson/schema.js";

export interface TemplateBudget {
  maxItems?: number;
  maxFormulaLines?: number;
  maxTableRows?: number;
  maxTableCols?: number;
}

/**
 * Stub template budgets for Gate 1 until WP-06 measures exact font metrics.
 */
export const STUB_TEMPLATE_BUDGETS: Record<TemplateId, TemplateBudget> = {
  title_card: {},
  roadmap: { maxItems: 6 },
  concept_card: {},
  definition_card: { maxItems: 5 },
  formula_derivation: { maxFormulaLines: 6 },
  worked_example: { maxFormulaLines: 6 },
  comparison_table: { maxTableRows: 8, maxTableCols: 5 },
  line_chart: { maxItems: 5 },
  cashflow_timeline: { maxItems: 10 },
  misconception_split: {},
  recap: { maxItems: 6 },
  surface_3d: {},
};

export function checkTemplateBudgets(
  file: string,
  lesson: LessonYaml,
  locator: SourceLocator,
): Finding[] {
  const findings: Finding[] = [];
  const formulas = new Map((lesson.formulas ?? []).map((f) => [f.id, f]));
  const tables = new Map((lesson.tables ?? []).map((t) => [t.id, t]));

  lesson.sections.forEach((sec, si) => {
    sec.scenes.forEach((scene, sci) => {
      const budget = STUB_TEMPLATE_BUDGETS[scene.template];
      const props = scene.props ?? {};
      const scenePath: (string | number)[] = ["sections", si, "scenes", sci, "props"];

      if (budget.maxFormulaLines !== undefined && typeof props.formula === "string") {
        const f = formulas.get(props.formula);
        if (f && f.lines.length > budget.maxFormulaLines) {
          const loc = locator.locate([...scenePath, "formula"]);
          findings.push(
            makeFinding({
              code: "BUDGET",
              severity: "BLOCKER",
              message: `Formula '${f.id}' has ${String(f.lines.length)} lines (max ${String(budget.maxFormulaLines)})`,
              location: { file, ...loc },
            }),
          );
        }
      }

      if (typeof props.table === "string") {
        const t = tables.get(props.table);
        if (t) {
          if (budget.maxTableRows !== undefined && t.rows.length > budget.maxTableRows) {
            const loc = locator.locate([...scenePath, "table"]);
            findings.push(
              makeFinding({
                code: "BUDGET",
                severity: "BLOCKER",
                message: `Table '${t.id}' has ${String(t.rows.length)} rows (max ${String(budget.maxTableRows)})`,
                location: { file, ...loc },
              }),
            );
          }
          if (budget.maxTableCols !== undefined && t.columns.length > budget.maxTableCols) {
            const loc = locator.locate([...scenePath, "table"]);
            findings.push(
              makeFinding({
                code: "BUDGET",
                severity: "BLOCKER",
                message: `Table '${t.id}' has ${String(t.columns.length)} columns (max ${String(budget.maxTableCols)})`,
                location: { file, ...loc },
              }),
            );
          }
        }
      }

      if (budget.maxItems !== undefined) {
        const list =
          (Array.isArray(props.items) ? props.items : null) ??
          (Array.isArray(props.points) ? props.points : null) ??
          (Array.isArray(props.events) ? props.events : null) ??
          (Array.isArray(props.series) ? props.series : null);
        if (list && list.length > budget.maxItems) {
          const loc = locator.locate(scenePath);
          findings.push(
            makeFinding({
              code: "BUDGET",
              severity: "BLOCKER",
              message: `Scene '${scene.id}' has ${String(list.length)} items (max ${String(budget.maxItems)})`,
              location: { file, ...loc },
            }),
          );
        }
      }
    });
  });

  return findings;
}
