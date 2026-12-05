import { all, create, type MathJsInstance } from "mathjs";
import { makeFinding } from "../core/index.js";
import type { Finding, ValueIR } from "../lesson/ir.js";
import type { SourceLocator } from "../lesson/loader.js";
import type { LessonYaml } from "../lesson/schema.js";

const ALLOWED_FUNCTIONS = new Set([
  "exp",
  "log",
  "log10",
  "sqrt",
  "abs",
  "pow",
  "min",
  "max",
  "sum",
]);

function createBigNumberMath(): MathJsInstance {
  return create(all ?? {}, {
    number: "BigNumber",
    precision: 64,
  });
}

function defaultTolerance(expect: number): number {
  const s = String(expect);
  const dotIdx = s.indexOf(".");
  if (dotIdx === -1) return 0.5;
  const decimals = s.length - dotIdx - 1;
  return 0.5 * 10 ** -decimals;
}

export function evaluateCalcs(
  file: string,
  lesson: LessonYaml,
  locator: SourceLocator,
): { values: Record<string, ValueIR>; findings: Finding[] } {
  const values: Record<string, ValueIR> = {};
  const findings: Finding[] = [];
  if (!lesson.calcs) return { values, findings };

  const math = createBigNumberMath();

  for (const [calcId, calc] of Object.entries(lesson.calcs)) {
    const hypothetical = calc.hypothetical ?? false;
    const scope: Record<string, unknown> = {};

    for (const [varName, inp] of Object.entries(calc.inputs)) {
      const bn = math.bignumber(inp.value);
      scope[varName] = bn;
      values[`${calcId}.${varName}`] = {
        exact: bn.toString(),
        unit: inp.unit,
        hypothetical,
        sourceId: calc.source,
      };
    }

    for (const [varName, out] of Object.entries(calc.outputs)) {
      const segs: (string | number)[] = ["calcs", calcId, "outputs", varName, "expr"];
      const loc = locator.locate(segs);

      let evaluated: unknown;
      try {
        const node = math.parse(out.expr);
        // Validate AST: only allowed functions and defined scope variables
        node.traverse((child) => {
          if (child.type === "FunctionNode") {
            const fnNode = child as unknown as { fn: { name?: string } };
            const fnName = fnNode.fn.name ?? "";
            if (!ALLOWED_FUNCTIONS.has(fnName)) {
              throw new Error(`Disallowed function '${fnName}'`);
            }
          } else if (child.type === "SymbolNode") {
            const symNode = child as unknown as { name: string };
            if (!(symNode.name in scope) && !ALLOWED_FUNCTIONS.has(symNode.name)) {
              throw new Error(`Unknown symbol '${symNode.name}'`);
            }
          }
        });
        evaluated = node.compile().evaluate(scope);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        findings.push(
          makeFinding({
            code: "CALC-EVAL",
            severity: "BLOCKER",
            message: `Calc '${calcId}.${varName}' failed to evaluate: ${msg}`,
            location: { file, ...loc },
          }),
        );
        continue;
      }

      const bnVal = math.bignumber(evaluated as string | number);
      if (!bnVal.isFinite()) {
        findings.push(
          makeFinding({
            code: "CALC-EVAL",
            severity: "BLOCKER",
            message: `Calc '${calcId}.${varName}' produced non-finite value (${bnVal.toString()})`,
            location: { file, ...loc },
          }),
        );
        continue;
      }

      scope[varName] = bnVal;
      values[`${calcId}.${varName}`] = {
        exact: bnVal.toString(),
        unit: out.unit,
        hypothetical,
        sourceId: calc.source,
      };

      if (out.expect !== undefined) {
        const expectBn = math.bignumber(out.expect);
        const tol = out.tol ?? defaultTolerance(out.expect);
        const diff = math.abs(math.subtract(bnVal, expectBn) as Parameters<typeof math.abs>[0]);
        const diffNum = Number(diff.toString());
        if (diffNum > tol) {
          const expectLoc = locator.locate(["calcs", calcId, "outputs", varName, "expect"]);
          findings.push(
            makeFinding({
              code: "CALC-MISMATCH",
              severity: "BLOCKER",
              message: `Calc '${calcId}.${varName}' computed ${bnVal.toString()}, expected ${String(out.expect)} ± ${String(tol)}`,
              location: { file, ...expectLoc },
            }),
          );
        }
      } else if (!hypothetical) {
        findings.push(
          makeFinding({
            code: "CALC-UNVERIFIED",
            severity: "HIGH",
            message: `Non-hypothetical calc output '${calcId}.${varName}' has no 'expect' value`,
            location: { file, ...loc },
          }),
        );
      }
    }
  }

  return { values, findings };
}
