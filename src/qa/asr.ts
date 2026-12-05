import { makeFinding } from "../core/index.js";
import type { Finding, Lang } from "../lesson/ir.js";

const EN_WORD_DIGITS: Record<string, string> = {
  zero: "0",
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
  ten: "10",
  twenty: "20",
  thirty: "30",
  forty: "40",
  fifty: "50",
  sixty: "60",
  seventy: "70",
  eighty: "80",
  ninety: "90",
  hundred: "100",
};

const HI_WORD_DIGITS: Record<string, string> = {
  शून्य: "0",
  एक: "1",
  दो: "2",
  तीन: "3",
  चार: "4",
  पाँच: "5",
  छह: "6",
  सात: "7",
  आठ: "8",
  नौ: "9",
  दस: "10",
  बीस: "20",
};

export function extractNumberTokens(text: string, lang: Lang): string[] {
  const map = lang === "hi" ? HI_WORD_DIGITS : EN_WORD_DIGITS;
  const tokens = text
    .toLowerCase()
    .replace(/[.,!?।%$]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const nums: string[] = [];
  for (const tok of tokens) {
    if (/^\d+$/.test(tok)) {
      nums.push(tok);
    } else if (tok in map) {
      nums.push(map[tok] ?? tok);
    }
  }
  return nums;
}

export function computeWordErrorRate(refText: string, hypText: string): number {
  const ref = refText.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const hyp = hypText.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (ref.length === 0) return hyp.length === 0 ? 0 : 1;

  const dp: number[][] = Array.from({ length: ref.length + 1 }, () =>
    Array.from({ length: hyp.length + 1 }, () => 0),
  );
  for (let i = 0; i <= ref.length; i++) {
    const row = dp[i];
    if (row) row[0] = i;
  }
  for (let j = 0; j <= hyp.length; j++) {
    const row0 = dp[0];
    if (row0) row0[j] = j;
  }

  for (let i = 1; i <= ref.length; i++) {
    const row = dp[i];
    if (!row) continue;
    for (let j = 1; j <= hyp.length; j++) {
      const cost = ref[i - 1] === hyp[j - 1] ? 0 : 1;
      row[j] = Math.min(
        (dp[i - 1]?.[j] ?? 0) + 1,
        (row[j - 1] ?? 0) + 1,
        (dp[i - 1]?.[j - 1] ?? 0) + cost,
      );
    }
  }
  return (dp[ref.length]?.[hyp.length] ?? 0) / ref.length;
}

export function checkAsrMatch(
  segmentId: string,
  expectedSpoken: string,
  transcribedText: string,
  lang: Lang,
  maxWer = 0.08,
): Finding[] {
  const findings: Finding[] = [];
  const expectedNums = extractNumberTokens(expectedSpoken, lang);
  const heardNums = extractNumberTokens(transcribedText, lang);

  if (expectedNums.join(",") !== heardNums.join(",")) {
    findings.push(
      makeFinding({
        code: "ASR-MATCH",
        severity: "HIGH",
        message: `ASR number mismatch in '${segmentId}' (${lang}): expected [${expectedNums.join(" ")}], heard [${heardNums.join(" ")}]`,
        fingerprint: `ASR-MATCH:num:${segmentId}:${lang}`,
      }),
    );
    return findings;
  }

  const wer = computeWordErrorRate(expectedSpoken, transcribedText);
  if (wer > maxWer) {
    findings.push(
      makeFinding({
        code: "ASR-MATCH",
        severity: "HIGH",
        message: `ASR WER ${wer.toFixed(3)} exceeds ${String(maxWer)} in '${segmentId}' (${lang})`,
        fingerprint: `ASR-MATCH:wer:${segmentId}:${lang}`,
      }),
    );
  }
  return findings;
}
