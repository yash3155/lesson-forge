import type { CueIR } from "../lesson/ir.js";

export interface WordTiming {
  word: string;
  startMs: number;
  endMs: number;
}

const INLINE_CUE_RE = /\{\^(reveal|highlight|clear):([a-z][a-z0-9_.]*)\}/g;

export function stripInlineCues(text: string): string {
  return text.replace(new RegExp(INLINE_CUE_RE.source, "g"), "").replace(/\s{2,}/g, " ").trim();
}

export function resolveInlineCues(
  rawText: string,
  segmentStartFrame: number,
  fps: number,
  alignment?: readonly WordTiming[],
): (CueIR & { frame: number })[] {
  const cues: (CueIR & { frame: number })[] = [];
  const re = new RegExp(INLINE_CUE_RE.source, "g");
  let match: RegExpExecArray | null;

  while ((match = re.exec(rawText)) !== null) {
    const kind = (match[1] ?? "highlight") as CueIR["kind"];
    const target = match[2] ?? "";
    const prefixClean = stripInlineCues(rawText.slice(0, match.index));
    const wordIndex = prefixClean ? prefixClean.split(/\s+/).filter(Boolean).length : 0;

    let frame = segmentStartFrame;
    const alignedWord = alignment?.[wordIndex];
    if (alignedWord) {
      frame = segmentStartFrame + Math.round((alignedWord.startMs * fps) / 1000);
    }
    cues.push({ kind, target, frame });
  }
  return cues;
}
