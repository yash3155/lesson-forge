import type { MathBridge } from "../lesson/compiler.js";
import type { SourceLocator } from "../lesson/loader.js";
import type { LessonYaml } from "../lesson/schema.js";
import { evaluateCalcs } from "./eval.js";
import { expandLatexValues, formatDisplayText } from "./format.js";

export * from "./eval.js";
export * from "./format.js";
export * from "./katex.js";

export function createMathBridge(file: string, locator: SourceLocator): MathBridge {
  return {
    evaluateAll(lesson: LessonYaml) {
      return evaluateCalcs(file, lesson, locator).values;
    },
    formatDisplay(text, values, currency) {
      return formatDisplayText(text, values, currency);
    },
    expandLatex(latex, values, currency) {
      return expandLatexValues(latex, values, currency);
    },
  };
}
