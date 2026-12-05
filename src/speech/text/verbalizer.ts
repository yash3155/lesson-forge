import { makeFinding } from "../../core/index.js";
import type { VerbalizerBridge } from "../../lesson/compiler.js";
import type { Finding, GlossaryIR, Lang, ValueIR } from "../../lesson/ir.js";
import type { SourceLocator } from "../../lesson/loader.js";
import { extractTermRefs, resolveLocalizedText } from "../../lesson/refs.js";
import type { LessonYaml } from "../../lesson/schema.js";
import { applyLexicon, type LexiconMap } from "./lexicon.js";
import { decimalToWordsEn, spokenNumberEn } from "./numbers-en.js";
import { decimalToWordsHi, spokenNumberHi } from "./numbers-hi.js";

const VALUE_REF_RE = /\{([a-z][a-z0-9_]*)\.([A-Za-z][A-Za-z0-9_]*)(?:\|([a-z]+(?::\d+)?))?\}/g;
const LIT_REF_RE = /\{lit:([^}]+)\}/g;
const TERM_REF_RE = /\[\[([a-z][a-z0-9_]*)(?:\|([^\]]+))?\]\]/g;

export function spokenNumber(
  exactDecimal: string,
  formatSpec: string | undefined,
  lang: Lang,
  currency = "USD",
): string {
  if (lang === "hi") {
    return spokenNumberHi(exactDecimal, formatSpec, currency);
  }
  return spokenNumberEn(exactDecimal, formatSpec, currency);
}

export function verbalizeText(
  rawText: string,
  lang: Lang,
  values: Record<string, ValueIR>,
  glossary: Record<string, GlossaryIR>,
  lexicon: LexiconMap,
  currency = "USD",
): string {
  // 1. Replace [[term]] and [[term|custom]]
  let text = rawText.replace(TERM_REF_RE, (_full, termId: string, custom?: string) => {
    if (custom && custom.trim().length > 0) {
      return custom;
    }
    const entry = glossary[termId];
    return entry?.say ?? entry?.term ?? termId;
  });

  // 2. Replace {calc.var|fmt}
  text = text.replace(VALUE_REF_RE, (full, calcId: string, varName: string, fmt?: string) => {
    const entry = values[`${calcId}.${varName}`];
    if (!entry) return full;
    return spokenNumber(entry.exact, fmt, lang, currency);
  });

  // 3. Replace {lit:X}
  text = text.replace(LIT_REF_RE, (_full, litVal: string) => {
    if (/^-?\d+(?:\.\d+)?$/.test(litVal.trim())) {
      return lang === "hi" ? decimalToWordsHi(litVal) : decimalToWordsEn(litVal);
    }
    return litVal;
  });

  // 4. Apply pronunciation lexicon
  return applyLexicon(text, lexicon);
}

export function splitSentences(text: string, lang: Lang): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  const sepRe = lang === "hi" ? /(?<=[.!?।])\s+/ : /(?<=[.!?])\s+/;
  return trimmed
    .split(sepRe)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function createVerbalizerBridge(lexicons: Record<Lang, LexiconMap>): VerbalizerBridge {
  return {
    verbalize(_displayText, rawText, lang, values, glossary, currency) {
      return verbalizeText(rawText, lang, values, glossary, lexicons[lang] ?? {}, currency);
    },
  };
}

const NUM_WORD_RE =
  /\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|hundred|thousand|million)\s+(percent|dollars?|cents?|basis points?)\b/i;

const COMPLEX_LATEX_RE = /\\frac|\^|\\sum|\\int|\\sqrt/;

export function validateLessonSpeech(
  file: string,
  lesson: LessonYaml,
  lexicons: Record<Lang, LexiconMap>,
  locator: SourceLocator,
): Finding[] {
  const findings: Finding[] = [];
  const langs = lesson.meta.languages;

  const glossaryTokens = new Set<string>();
  for (const g of lesson.glossary) {
    if (g.abbr) glossaryTokens.add(g.abbr);
    if (typeof g.term === "string") {
      for (const tok of g.term.split(/\s+/)) glossaryTokens.add(tok);
    }
  }

  // Check SAY-DERIVED on formulas
  (lesson.formulas ?? []).forEach((f, fi) => {
    f.lines.forEach((line, li) => {
      if (!line.say && COMPLEX_LATEX_RE.test(line.latex)) {
        const loc = locator.locate(["formulas", fi, "lines", li]);
        findings.push(
          makeFinding({
            code: "SAY-DERIVED",
            severity: "HIGH",
            message: `Complex formula line '${f.id}.line${String(li + 1)}' has no authored 'say'`,
            location: { file, ...loc },
          }),
        );
      }
    });
  });

  // Check narration segments for NUM-LITERAL, NUM-WORDS, LEXICON, PACE
  lesson.sections.forEach((sec, si) => {
    sec.scenes.forEach((scene, sci) => {
      scene.narration.forEach((item, ni) => {
        if (!("say" in item)) return;
        for (const lang of langs) {
          const raw = resolveLocalizedText(item.say, lang);
          const loc = locator.locate(["sections", si, "scenes", sci, "narration", ni, "say"]);

          // Strip {...} and [[...]] before checking bare digits
          const stripped = raw
            .replace(/\{[^}]+\}/g, " ")
            .replace(/\[\[[^\]]+\]\]/g, " ");

          if (/\d/.test(stripped)) {
            findings.push(
              makeFinding({
                code: "NUM-LITERAL",
                severity: "HIGH",
                message: `Bare digit in '${scene.id}' (${lang}) narration; use a calc ref or {lit:...}`,
                fingerprint: `NUM-LITERAL:${scene.id}:seg${String(ni)}:${lang}`,
                location: { file, ...loc },
              }),
            );
          }

          if (NUM_WORD_RE.test(stripped)) {
            findings.push(
              makeFinding({
                code: "NUM-WORDS",
                severity: "MEDIUM",
                message: `Spelled-out quantity in '${scene.id}' (${lang}) narration; prefer a calc ref`,
                fingerprint: `NUM-WORDS:${scene.id}:seg${String(ni)}:${lang}`,
                location: { file, ...loc },
              }),
            );
          }

          // All-caps acronyms (2+ letters) not in lexicon or glossary
          const lexicon = lexicons[lang] ?? {};
          for (const m of stripped.matchAll(/\b([A-Z]{2,})\b/g)) {
            const tok = m[1] ?? "";
            if (!(tok in lexicon) && !glossaryTokens.has(tok)) {
              findings.push(
                makeFinding({
                  code: "LEXICON",
                  severity: "MEDIUM",
                  message: `All-caps token '${tok}' in '${scene.id}' (${lang}) has no lexicon or glossary entry`,
                  fingerprint: `LEXICON:${scene.id}:${tok}:${lang}`,
                  location: { file, ...loc },
                }),
              );
            }
          }

          // PACE: segment > 45 words or any sentence > 35 words
          const words = raw.trim().split(/\s+/).filter(Boolean);
          if (words.length > 45) {
            findings.push(
              makeFinding({
                code: "PACE",
                severity: "MEDIUM",
                message: `Segment in '${scene.id}' (${lang}) has ${String(words.length)} words (> 45)`,
                fingerprint: `PACE:${scene.id}:seg${String(ni)}:${lang}`,
                location: { file, ...loc },
              }),
            );
          } else {
            const sents = splitSentences(raw, lang);
            for (const sent of sents) {
              const sw = sent.split(/\s+/).filter(Boolean).length;
              if (sw > 35) {
                findings.push(
                  makeFinding({
                    code: "PACE",
                    severity: "MEDIUM",
                    message: `Sentence in '${scene.id}' (${lang}) has ${String(sw)} words (> 35)`,
                    fingerprint: `PACE:${scene.id}:seg${String(ni)}:${lang}`,
                    location: { file, ...loc },
                  }),
                );
                break;
              }
            }
          }

          // Also ensure term refs don't leave raw digits
          for (const _t of extractTermRefs(raw)) {
            // checked in refs.ts
          }
        }
      });
    });
  });

  return findings;
}
