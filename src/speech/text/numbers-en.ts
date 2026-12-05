import { formatScaledHalfEven, parseFormatSpec, roundHalfEven } from "../../math/format.js";

const ONES = [
  "zero",
  "one",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "eleven",
  "twelve",
  "thirteen",
  "fourteen",
  "fifteen",
  "sixteen",
  "seventeen",
  "eighteen",
  "nineteen",
];

const TENS = [
  "",
  "",
  "twenty",
  "thirty",
  "forty",
  "fifty",
  "sixty",
  "seventy",
  "eighty",
  "ninety",
];

const SCALES: [bigint, string][] = [
  [1_000_000_000_000n, "trillion"],
  [1_000_000_000n, "billion"],
  [1_000_000n, "million"],
  [1_000n, "thousand"],
];

function underThousandEn(n: number): string {
  const parts: string[] = [];
  const hundreds = Math.floor(n / 100);
  const rem = n % 100;
  if (hundreds > 0) {
    parts.push(`${ONES[hundreds] ?? ""} hundred`);
  }
  if (rem > 0) {
    if (rem < 20) {
      parts.push(ONES[rem] ?? "");
    } else {
      const t = Math.floor(rem / 10);
      const u = rem % 10;
      parts.push(u > 0 ? `${TENS[t] ?? ""}-${ONES[u] ?? ""}` : (TENS[t] ?? ""));
    }
  }
  return parts.join(" ");
}

export function integerToWordsEn(n: bigint): string {
  if (n < 0n) {
    return `minus ${integerToWordsEn(-n)}`;
  }
  if (n === 0n) {
    return "zero";
  }
  let rem = n;
  const parts: string[] = [];
  for (const [scaleVal, scaleName] of SCALES) {
    if (rem >= scaleVal) {
      const count = rem / scaleVal;
      rem %= scaleVal;
      parts.push(`${integerToWordsEn(count)} ${scaleName}`);
    }
  }
  if (rem > 0n) {
    parts.push(underThousandEn(Number(rem)));
  }
  return parts.join(" ");
}

export function decimalToWordsEn(numStr: string): string {
  const trimmed = numStr.trim();
  const neg = trimmed.startsWith("-");
  const unsigned = neg ? trimmed.slice(1) : trimmed;
  const [intPart = "0", fracPart] = unsigned.split(".");
  const intWords = integerToWordsEn(BigInt(intPart || "0"));
  const prefix = neg && intPart !== "0" ? "minus " : "";
  if (fracPart === undefined || fracPart.length === 0) {
    return `${prefix}${intWords}`;
  }
  const fracWords = fracPart
    .split("")
    .map((d) => ONES[Number.parseInt(d, 10)] ?? d)
    .join(" ");
  return `${prefix}${intWords} point ${fracWords}`;
}

const CURRENCY_WORDS_EN: Record<string, { majorSg: string; majorPl: string; minorSg: string; minorPl: string }> = {
  USD: { majorSg: "dollar", majorPl: "dollars", minorSg: "cent", minorPl: "cents" },
  INR: { majorSg: "rupee", majorPl: "rupees", minorSg: "paisa", minorPl: "paise" },
  EUR: { majorSg: "euro", majorPl: "euros", minorSg: "cent", minorPl: "cents" },
  GBP: { majorSg: "pound", majorPl: "pounds", minorSg: "penny", minorPl: "pence" },
};

export function spokenNumberEn(
  exactDecimal: string,
  formatSpec: string | undefined,
  currency = "USD",
): string {
  const fmt = parseFormatSpec(formatSpec);
  switch (fmt.kind) {
    case "int":
      return integerToWordsEn(BigInt(roundHalfEven(exactDecimal, 0)));
    case "num":
      return decimalToWordsEn(roundHalfEven(exactDecimal, fmt.decimals));
    case "pct":
      return `${decimalToWordsEn(formatScaledHalfEven(exactDecimal, 2, fmt.decimals))} percent`;
    case "money": {
      const rounded = roundHalfEven(exactDecimal, fmt.decimals);
      const [intPart = "0", fracPart = ""] = rounded.split(".");
      const majorVal = BigInt(intPart || "0");
      const cw = CURRENCY_WORDS_EN[currency] ?? {
        majorSg: currency,
        majorPl: currency,
        minorSg: "cent",
        minorPl: "cents",
      };
      const majorUnit = majorVal === 1n ? cw.majorSg : cw.majorPl;
      const majorWords = `${integerToWordsEn(majorVal)} ${majorUnit}`;
      if (fmt.decimals === 0 || !fracPart || /^0+$/.test(fracPart)) {
        return majorWords;
      }
      const minorVal = BigInt(fracPart.padEnd(2, "0").slice(0, 2));
      const minorUnit = minorVal === 1n ? cw.minorSg : cw.minorPl;
      return `${majorWords} ${integerToWordsEn(minorVal)} ${minorUnit}`;
    }
    case "bp": {
      const rounded = formatScaledHalfEven(exactDecimal, 4, fmt.decimals);
      const unit = rounded === "1" || rounded === "1.0" ? "basis point" : "basis points";
      return `${decimalToWordsEn(rounded)} ${unit}`;
    }
    case "raw":
    default: {
      const normalized = exactDecimal.includes(".")
        ? exactDecimal.replace(/\.?0+$/, "")
        : exactDecimal;
      return decimalToWordsEn(normalized || "0");
    }
  }
}
