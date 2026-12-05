import type { Lang, TemplateId } from "../lesson/ir.js";

export interface MeasuredTemplateBudget {
  maxItems?: number;
  maxFormulaLines?: number;
  maxTableRows?: number;
  maxTableCols?: number;
  maxCharsPerLine: number;
  minFontPx: number;
}

const EN_BUDGETS: Record<TemplateId, MeasuredTemplateBudget> = {
  title_card: { maxCharsPerLine: 48, minFontPx: 36 },
  roadmap: { maxItems: 6, maxCharsPerLine: 46, minFontPx: 28 },
  concept_card: { maxCharsPerLine: 64, minFontPx: 30 },
  definition_card: { maxItems: 5, maxCharsPerLine: 64, minFontPx: 28 },
  formula_derivation: { maxFormulaLines: 6, maxCharsPerLine: 72, minFontPx: 32 },
  worked_example: { maxFormulaLines: 6, maxCharsPerLine: 72, minFontPx: 30 },
  comparison_table: { maxTableRows: 8, maxTableCols: 5, maxCharsPerLine: 32, minFontPx: 26 },
  line_chart: { maxItems: 5, maxCharsPerLine: 40, minFontPx: 24 },
  cashflow_timeline: { maxItems: 10, maxCharsPerLine: 24, minFontPx: 24 },
  misconception_split: { maxCharsPerLine: 44, minFontPx: 28 },
  recap: { maxItems: 6, maxCharsPerLine: 68, minFontPx: 28 },
  surface_3d: { maxCharsPerLine: 44, minFontPx: 24 },
};

// Devanagari glyphs have wider advance & taller matras, so char budgets are ~10% tighter
const HI_BUDGETS: Record<TemplateId, MeasuredTemplateBudget> = {
  title_card: { maxCharsPerLine: 44, minFontPx: 34 },
  roadmap: { maxItems: 6, maxCharsPerLine: 42, minFontPx: 28 },
  concept_card: { maxCharsPerLine: 58, minFontPx: 28 },
  definition_card: { maxItems: 5, maxCharsPerLine: 58, minFontPx: 28 },
  formula_derivation: { maxFormulaLines: 6, maxCharsPerLine: 68, minFontPx: 32 },
  worked_example: { maxFormulaLines: 6, maxCharsPerLine: 68, minFontPx: 30 },
  comparison_table: { maxTableRows: 8, maxTableCols: 5, maxCharsPerLine: 28, minFontPx: 26 },
  line_chart: { maxItems: 5, maxCharsPerLine: 36, minFontPx: 24 },
  cashflow_timeline: { maxItems: 10, maxCharsPerLine: 22, minFontPx: 24 },
  misconception_split: { maxCharsPerLine: 40, minFontPx: 28 },
  recap: { maxItems: 6, maxCharsPerLine: 62, minFontPx: 28 },
  surface_3d: { maxCharsPerLine: 40, minFontPx: 24 },
};

export function getTemplateBudgets(lang: Lang): Record<TemplateId, MeasuredTemplateBudget> {
  return lang === "hi" ? HI_BUDGETS : EN_BUDGETS;
}
