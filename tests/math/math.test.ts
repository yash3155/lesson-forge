import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { loadLessonFile } from "../../src/lesson/index.js";
import {
  compileKatexStrict,
  evaluateCalcs,
  expandLatexValues,
  formatValue,
  roundHalfEven,
  validateLessonLatex,
} from "../../src/math/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");
const BROKEN_DIR = path.join(REPO_ROOT, "tests", "fixtures", "broken");

describe("WP-02 Math engine", () => {
  it("evaluates Hull 4.2 example calcs and formats 110.00/110.25/110.38/110.52, 9.758%, 8.08%, $20.20", async () => {
    const loaded = await loadLessonFile(EXAMPLE_LESSON);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;

    const { values, findings } = evaluateCalcs(EXAMPLE_LESSON, loaded.lesson, loaded.locator);
    expect(findings).toEqual([]);

    expect(formatValue(values["t4_1.annual"]?.exact ?? "", "num:2", "display")).toBe("110.00");
    expect(formatValue(values["t4_1.semiannual"]?.exact ?? "", "num:2", "display")).toBe("110.25");
    expect(formatValue(values["t4_1.quarterly"]?.exact ?? "", "num:2", "display")).toBe("110.38");
    expect(formatValue(values["t4_1.continuous"]?.exact ?? "", "num:2", "display")).toBe("110.52");

    expect(formatValue(values["ex4_1.Rc"]?.exact ?? "", "pct:3", "display")).toBe("9.758%");
    expect(formatValue(values["ex4_2.Rm"]?.exact ?? "", "pct:2", "display")).toBe("8.08%");
    expect(formatValue(values["ex4_2.payment"]?.exact ?? "", "money:2", "display")).toBe("$20.20");
    expect(formatValue(values["ex4_2.payment"]?.exact ?? "", "money:2", "latex")).toBe("\\$20.20");

    const texFindings = validateLessonLatex(EXAMPLE_LESSON, loaded.lesson, values, loaded.locator);
    expect(texFindings).toEqual([]);
  });

  it("uses half-even (banker's) rounding deterministically", () => {
    expect(roundHalfEven("2.345", 2)).toBe("2.34");
    expect(roundHalfEven("2.355", 2)).toBe("2.36");
    expect(roundHalfEven("0.005", 2)).toBe("0.00");
    expect(roundHalfEven("0.015", 2)).toBe("0.02");
  });

  it("formats all format specifiers across display and latex targets", () => {
    expect(formatValue("42.7", "int", "display")).toBe("43");
    expect(formatValue("0.0025", "bp:1", "display")).toBe("25.0 bp");
    expect(formatValue("0.0025", "bp:0", "latex")).toBe("25\\text{ bp}");
    expect(formatValue("0.1", "pct:0", "latex")).toBe("10\\%");
    expect(formatValue("1000", "money:0", "display", "USD")).toBe("$1,000");
    expect(formatValue("1000", "money:0", "latex", "USD")).toBe("\\$1,000");

    const expanded = expandLatexValues(
      "\\text{Payment} = \\val{ex4_2.payment|money:2}",
      {
        "ex4_2.payment": { exact: "20.20", hypothetical: false },
      },
      "USD",
    );
    expect(expanded).toBe("\\text{Payment} = \\$20.20");
    expect(() => compileKatexStrict(expanded, {}, "USD")).not.toThrow();
  });

  it("maps disallowed functions to CALC-EVAL with line info", async () => {
    const file = path.join(BROKEN_DIR, "14-calc-eval.yaml");
    const loaded = await loadLessonFile(file);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;
    const { findings } = evaluateCalcs(file, loaded.lesson, loaded.locator);
    expect(findings[0]?.code).toBe("CALC-EVAL");
    expect(findings[0]?.location?.line).toBe(15);
  });

  it("maps expect mismatches to CALC-MISMATCH with line info", async () => {
    const file = path.join(BROKEN_DIR, "15-calc-mismatch.yaml");
    const loaded = await loadLessonFile(file);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;
    const { findings } = evaluateCalcs(file, loaded.lesson, loaded.locator);
    expect(findings[0]?.code).toBe("CALC-MISMATCH");
    expect(findings[0]?.location?.line).toBe(15);
  });

  it("maps KaTeX compile errors to TEX-COMPILE with line info", async () => {
    const file = path.join(BROKEN_DIR, "16-tex-compile.yaml");
    const loaded = await loadLessonFile(file);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;
    const findings = validateLessonLatex(file, loaded.lesson, {}, loaded.locator);
    expect(findings[0]?.code).toBe("TEX-COMPILE");
    expect(findings[0]?.location?.line).toBe(19);
  });
});
