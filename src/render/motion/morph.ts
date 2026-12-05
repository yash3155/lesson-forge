export interface MorphToken {
  id: string;
  symbol: string;
  fromIndex: number | null;
  toIndex: number | null;
  opacity: number;
}

const LATEX_TOKEN_RE = /\\[A-Za-z]+|[A-Za-z]_[A-Za-z0-9]+|[A-Za-z]|\d+(?:\.\d+)?|[=+\-*/(),]/g;

export function tokenizeFormula(latex: string): string[] {
  const matches = latex.match(LATEX_TOKEN_RE);
  return matches ? [...matches] : [];
}

/**
 * Compute 1-to-1 symbol morph state between two consecutive derivation lines.
 * Each occurrence in `next` matches at most one unused occurrence in `prev`
 * with the same symbol, so no matched symbol is ever duplicated or missing.
 */
export function computeFormulaMorph(
  prevLatex: string,
  nextLatex: string,
  progress: number,
): MorphToken[] {
  const p = Math.min(1, Math.max(0, progress));
  const prevTokens = tokenizeFormula(prevLatex);
  const nextTokens = tokenizeFormula(nextLatex);

  const usedPrev = new Set<number>();
  const result: MorphToken[] = [];

  nextTokens.forEach((sym, toIdx) => {
    let matchedFrom: number | null = null;
    for (let i = 0; i < prevTokens.length; i++) {
      if (!usedPrev.has(i) && prevTokens[i] === sym) {
        usedPrev.add(i);
        matchedFrom = i;
        break;
      }
    }
    result.push({
      id: `next_${String(toIdx)}_${sym}`,
      symbol: sym,
      fromIndex: matchedFrom,
      toIndex: toIdx,
      opacity: matchedFrom !== null ? 1 : p,
    });
  });

  prevTokens.forEach((sym, fromIdx) => {
    if (!usedPrev.has(fromIdx) && p < 1) {
      result.push({
        id: `prev_${String(fromIdx)}_${sym}`,
        symbol: sym,
        fromIndex: fromIdx,
        toIndex: null,
        opacity: 1 - p,
      });
    }
  });

  return result;
}

export function annotateLatexTokens(latex: string, prefix: string): string {
  let idx = 0;
  return latex.replace(/([A-Za-z]_[A-Za-z0-9]+|[A-Za-z])/g, (sym) => {
    idx += 1;
    return `\\htmlId{${prefix}_${String(idx)}}{${sym}}`;
  });
}
