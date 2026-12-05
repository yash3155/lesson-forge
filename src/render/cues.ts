import type { CueIR } from "../lesson/ir.js";

export interface CueState {
  revealed: Set<string>;
  highlighted: Set<string>;
}

export function computeCueState(
  cues: readonly (CueIR & { frame: number })[],
  frame: number,
  allTargets: readonly string[],
  finalState = false,
): CueState {
  if (finalState) {
    return {
      revealed: new Set(allTargets),
      highlighted: new Set(),
    };
  }

  const revealed = new Set<string>();
  const highlighted = new Set<string>();

  for (const cue of cues) {
    if (cue.frame > frame) continue;
    if (cue.kind === "reveal") {
      revealed.add(cue.target);
    } else if (cue.kind === "highlight") {
      revealed.add(cue.target);
      highlighted.add(cue.target);
    } else {
      // clear
      highlighted.delete(cue.target);
    }
  }

  return { revealed, highlighted };
}
