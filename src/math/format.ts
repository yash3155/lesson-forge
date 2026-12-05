import type { ValueIR } from "../lesson/ir.js";

export type FormatTarget = "display" | "latex";

const CURRENCY_SYMBOLS: Record<string, string> = {
  USD: "$",
  INR: "₹",
  EUR: "€",
  GBP: "£",
};

export interface ParsedFormat {
  kind: "int" | "num" | "pct" | "money" | "bp" | "raw";
  decimals: number;
}

export function parseFormatSpec(spec?: string): ParsedFormat {
  if (!spec || spec === "raw") return { kind: "raw", decimals: 0 };
  if (spec === "int") return { kind: "int", decimals: 0 };
  const [kind, decStr] = spec.split(":");
  const decimals = decStr !== undefined ? Number.parseInt(decStr, 10) : 2;
  if (kind === "num" || kind === "pct" || kind === "money" || kind === "bp") {
    return { kind, decimals: Number.isFinite(decimals) && decimals >= 0 ? decimals : 2 };
  }
  return { kind: "raw", decimals: 0 };
}

function parseDecimalParts(raw: string): { neg: boolean; digits: string; exp: number } {
  const trimmed = raw.trim();
  const neg = trimmed.startsWith("-");
  const unsigned = neg || trimmed.startsWith("+") ? trimmed.slice(1) : trimmed;
  const [mantissa, expPart] = unsigned.toLowerCase().split("e");
  const baseExp = expPart !== undefined ? Number.parseInt(expPart, 10) : 0;
  const [intPart = "0", fracPart = ""] = (mantissa ?? "0").split(".");
  const digits = `${intPart}${fracPart}`.replace(/^0+/, "") || "0";
  const exp = baseExp - fracPart.length;
  return { neg: neg && digits !== "0", digits, exp };
}

export function formatScaledHalfEven(
  exactDecimal: string,
  powerOf10: number,
  decimals: number,
): string {
  const { neg, digits, exp } = parseDecimalParts(exactDecimal);
  // Value is (-1)^neg * BigInt(digits) * 10^(exp + powerOf10)
  // Target scale is 10^(-decimals), so shift = exp + powerOf10 + decimals
  const shift = exp + powerOf10 + decimals;

  let scaledDigits: bigint;
  if (shift >= 0) {
    scaledDigits = BigInt(digits) * 10n ** BigInt(shift);
  } else {
    const drop = -shift;
    const padded = digits.padStart(drop + 1, "0");
    const keepStr = padded.slice(0, padded.length - drop);
    const dropStr = padded.slice(padded.length - drop);
    let kept = BigInt(keepStr);
    const first = dropStr[0] ?? "0";
    const restNonZero = /[1-9]/.test(dropStr.slice(1));
    const isOdd = kept % 2n === 1n;
    if (first > "5" || (first === "5" && (restNonZero || isOdd))) {
      kept += 1n;
    }
    scaledDigits = kept;
  }

  const rawStr = scaledDigits.toString();
  const sign = neg && scaledDigits !== 0n ? "-" : "";
  if (decimals === 0) {
    return `${sign}${rawStr}`;
  }
  const paddedOut = rawStr.padStart(decimals + 1, "0");
  const intOut = paddedOut.slice(0, paddedOut.length - decimals);
  const fracOut = paddedOut.slice(paddedOut.length - decimals);
  return `${sign}${intOut}.${fracOut}`;
}

export function roundHalfEven(exactDecimal: string, decimals: number): string {
  return formatScaledHalfEven(exactDecimal, 0, decimals);
}

function addThousandsCommas(numStr: string): string {
  const [intPart, fracPart] = numStr.split(".");
  const grouped = (intPart ?? "").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return fracPart !== undefined ? `${grouped}.${fracPart}` : grouped;
}

export function formatValue(
  exactDecimal: string,
  formatSpec: string | undefined,
  target: FormatTarget,
  currency = "USD",
): string {
  const fmt = parseFormatSpec(formatSpec);
  const symbol = CURRENCY_SYMBOLS[currency] ?? `${currency} `;

  switch (fmt.kind) {
    case "int":
      return roundHalfEven(exactDecimal, 0);
    case "num":
      return roundHalfEven(exactDecimal, fmt.decimals);
    case "pct": {
      const num = formatScaledHalfEven(exactDecimal, 2, fmt.decimals);
      return target === "latex" ? `${num}\\%` : `${num}%`;
    }
    case "money": {
      const num = addThousandsCommas(roundHalfEven(exactDecimal, fmt.decimals));
      return target === "latex" ? `\\${symbol}${num}` : `${symbol}${num}`;
    }
    case "bp": {
      const num = formatScaledHalfEven(exactDecimal, 4, fmt.decimals);
      return target === "latex" ? `${num}\\text{ bp}` : `${num} bp`;
    }
    case "raw":
    default:
      return exactDecimal;
  }
}

const DISPLAY_REF_RE = /\{([a-z][a-z0-9_]*)\.([A-Za-z][A-Za-z0-9_]*)(?:\|([a-z]+(?::\d+)?))?\}/g;
const LIT_REF_RE = /\{lit:([^}]+)\}/g;
const VAL_MACRO_RE = /\\val\{([a-z][a-z0-9_]*)\.([A-Za-z][A-Za-z0-9_]*)(?:\|([a-z]+(?::\d+)?))?\}/g;

export function formatDisplayText(
  text: string,
  values: Record<string, ValueIR>,
  currency = "USD",
): string {
  const withRefs = text.replace(
    DISPLAY_REF_RE,
    (full, calcId: string, varName: string, fmt?: string) => {
      const entry = values[`${calcId}.${varName}`];
      if (!entry) return full;
      return formatValue(entry.exact, fmt, "display", currency);
    },
  );
  return withRefs.replace(LIT_REF_RE, (_full, litVal: string) => litVal);
}

export function expandLatexValues(
  latex: string,
  values: Record<string, ValueIR>,
  currency = "USD",
): string {
  return latex.replace(VAL_MACRO_RE, (full, calcId: string, varName: string, fmt?: string) => {
    const entry = values[`${calcId}.${varName}`];
    if (!entry) return full;
    return formatValue(entry.exact, fmt, "latex", currency);
  });
}
