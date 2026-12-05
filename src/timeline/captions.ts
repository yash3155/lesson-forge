import type { LessonIR, TimelineIR } from "../lesson/ir.js";

export interface CaptionCue {
  index: number;
  startMs: number;
  endMs: number;
  lines: string[];
  segmentId: string;
}

const CLAUSE_SPLIT_RE = /(?<=[,;:—.!?।])\s+/;

function wrapSingleBlock(text: string, maxCharsPerLine: number): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function splitCaptionBlocks(
  text: string,
  maxCharsPerLine = 42,
  maxLines = 2,
): string[][] {
  const clauses = text
    .trim()
    .split(CLAUSE_SPLIT_RE)
    .map((c) => c.trim())
    .filter(Boolean);

  const blocks: string[][] = [];
  let accLines: string[] = [];

  for (const clause of clauses) {
    const clauseLines = wrapSingleBlock(clause, maxCharsPerLine);
    // Try combining with previous lines if it fits within maxLines
    const combinedText =
      accLines.length > 0 ? `${accLines.join(" ")} ${clause}` : clause;
    const combinedLines = wrapSingleBlock(combinedText, maxCharsPerLine);

    if (combinedLines.length <= maxLines) {
      accLines = combinedLines;
    } else {
      if (accLines.length > 0) {
        blocks.push(accLines);
      }
      // Chunk clauseLines into groups of maxLines
      for (let i = 0; i < clauseLines.length; i += maxLines) {
        const slice = clauseLines.slice(i, i + maxLines);
        if (i + maxLines < clauseLines.length) {
          blocks.push(slice);
          accLines = [];
        } else {
          accLines = slice;
        }
      }
    }
  }
  if (accLines.length > 0) {
    blocks.push(accLines);
  }
  return blocks.length > 0 ? blocks : [[""]];
}

export function generateCaptions(
  ir: LessonIR,
  timeline: TimelineIR,
  options: { maxCharsPerLine?: number; maxLines?: number } = {},
): CaptionCue[] {
  const maxCharsPerLine = options.maxCharsPerLine ?? 42;
  const maxLines = options.maxLines ?? 2;
  const cues: CaptionCue[] = [];
  let index = 1;

  for (let si = 0; si < ir.scenes.length; si++) {
    const sceneIR = ir.scenes[si];
    const sceneTL = timeline.scenes[si];
    if (!sceneIR || !sceneTL) continue;

    for (let sgi = 0; sgi < sceneIR.segments.length; sgi++) {
      const segIR = sceneIR.segments[sgi];
      const segTL = sceneTL.segments[sgi];
      if (!segIR || !segTL || segIR.kind !== "speech") continue;

      const startMs = Math.round((segTL.startFrame * 1000) / timeline.fps);
      const endMs = Math.round(((segTL.startFrame + segTL.durationFrames) * 1000) / timeline.fps);
      const totalMs = Math.max(100, endMs - startMs);

      const blocks = splitCaptionBlocks(segIR.display, maxCharsPerLine, maxLines);
      const weights = blocks.map((b) => Math.max(1, b.join(" ").length));
      const totalWeight = weights.reduce((a, b) => a + b, 0);

      let cursorMs = startMs;
      blocks.forEach((lines, bi) => {
        const isLast = bi === blocks.length - 1;
        const shareMs = isLast
          ? endMs - cursorMs
          : Math.round((totalMs * (weights[bi] ?? 1)) / totalWeight);
        cues.push({
          index: index++,
          startMs: cursorMs,
          endMs: cursorMs + Math.max(100, shareMs),
          lines,
          segmentId: segIR.id,
        });
        cursorMs += shareMs;
      });
    }
  }

  return cues;
}

function formatTimestamp(ms: number, sep: "," | "."): string {
  const clamped = Math.max(0, Math.round(ms));
  const hours = Math.floor(clamped / 3_600_000);
  const mins = Math.floor((clamped % 3_600_000) / 60_000);
  const secs = Math.floor((clamped % 60_000) / 1000);
  const remMs = clamped % 1000;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}${sep}${String(remMs).padStart(3, "0")}`;
}

export function formatSrt(cues: readonly CaptionCue[]): string {
  return cues
    .map(
      (c) =>
        `${String(c.index)}\n${formatTimestamp(c.startMs, ",")} --> ${formatTimestamp(c.endMs, ",")}\n${c.lines.join("\n")}\n`,
    )
    .join("\n");
}

export function formatVtt(cues: readonly CaptionCue[]): string {
  const body = cues
    .map(
      (c) =>
        `${formatTimestamp(c.startMs, ".")} --> ${formatTimestamp(c.endMs, ".")}\n${c.lines.join("\n")}\n`,
    )
    .join("\n");
  return `WEBVTT\n\n${body}`;
}
