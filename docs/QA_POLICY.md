# QA policy

Quality is mainly achieved **by construction** (see ARCHITECTURE §3). QA confirms it and catches what construction cannot. QA is **bounded**: there are four gates, fixed severities, one report, one correction batch and persistent human waivers. There is **no automatic rewrite loop**.

## Severities

| Severity | Effect |
| --- | --- |
| BLOCKER | Stops the current command. Must be fixed. Cannot be waived. |
| HIGH | Stops `package`. Fix it or waive it with a written reason. |
| MEDIUM | Reported only. |
| LOW | Reported only (diagnostic). |

## Gates

### Gate 1 — `video check` (static, < 5 s, no audio, no render)

| Code | Severity | Check |
| --- | --- | --- |
| SCHEMA | BLOCKER | `lesson.yaml` matches `schemas/lesson.schema.json` and the template props schemas. |
| I18N-MISSING | BLOCKER | Every per-language field has text for every language in `meta.languages`. |
| ID-DUP / REF-UNKNOWN | BLOCKER | Unique ids; every `{calc.var}`, `\val{}`, `[[term]]`, cue target, source id and formula/table id resolves. |
| CALC-EVAL | BLOCKER | Every expression evaluates; only allowed functions; no NaN/∞. |
| CALC-MISMATCH | BLOCKER | `\|computed − expect\| ≤ tol`. |
| CALC-UNVERIFIED | HIGH | Non-hypothetical output without `expect`. |
| TEX-COMPILE | BLOCKER | Each LaTeX line compiles in KaTeX `strict: "error"` after substitution. |
| SYM-UNDEFINED | BLOCKER | Every formula symbol maps to a glossary entry. |
| TERM-BEFORE-DEF | BLOCKER | No `[[term]]` mention and no formula symbol appears before its defining scene. |
| SOURCE-MISSING | HIGH | A teaching scene has no `sources`; a calc/formula/table has no source and is not hypothetical. |
| COVERAGE | HIGH | Every section of the chapter map (for this chapter) appears in `sections` in order, or is explicitly excluded in `meta`. |
| NUM-LITERAL | HIGH | Bare digits in `say`. |
| SAY-DERIVED | HIGH | A complex formula line has no authored `say`. |
| BUDGET | BLOCKER | Text, formula or table exceeds its template budget, measured with the pinned fonts. |
| LEXICON | MEDIUM | An all-caps token or symbol has no pronunciation in the glossary or lexicon. |
| NUM-LITERAL-DISPLAY / NUM-WORDS | MEDIUM | See LESSON_FORMAT. |
| CUE-ORPHAN | HIGH | A revealable element is never revealed, or a cue is the last item with no following `say`. |
| PACE | MEDIUM | Segment > 45 words or sentence > 35 words. There is no fixed chapter-duration target or maximum; teach the material to the depth it needs and avoid padding. |

### Gate 2 — `video prepare` (stills, about 1 s per scene)

| Code | Severity | Check |
| --- | --- | --- |
| LAYOUT-OVERFLOW | BLOCKER | DOM probe on the final-state still: no element exceeds its box or the safe area (5 % margins). |
| LAYOUT-OVERLAP | HIGH | Text boxes do not intersect each other or the caption zone. |
| FORMULA-SIZE | HIGH | Rendered formula glyph height ≥ 28 px at 1080p. |
| CONTRAST | HIGH | WCAG AA (4.5:1 body, 3:1 large text) against the theme background. |

### Gate 3 — `video build` (media)

| Code | Severity | Check |
| --- | --- | --- |
| TTS-FAIL | BLOCKER | Every segment produced decodable audio longer than 0.3 s. |
| VOICE-UNAVAILABLE | BLOCKER | The online voice could not be reached for an unfrozen segment. The message names the fallback (`--voice-fallback`). |
| VOICE-MISSING | BLOCKER | `--offline` and a segment is not frozen yet. |
| VOICE-MIXED | BLOCKER | A language's frozen segments come from more than one voice (no silent voice switching mid-chapter). |
| TTS-RATE | HIGH | Measured words-per-minute per segment within 110–190 (catches skipped or garbled text). |
| SILENCE | HIGH | No internal silence longer than 1.2 s except authored `pause`. |
| LOUDNESS | HIGH | Narration −16 LUFS ±1, true peak ≤ −1 dBTP. |
| AV-DURATION | BLOCKER | Video and audio stream durations differ by < 1 frame per scene and < 100 ms in total. |
| PROBE | BLOCKER | H.264/yuv420p/1920×1080/30 fps, AAC 48 kHz stereo, faststart. |

### Gate 4 — `video review` (whole output)

| Code | Severity | Check |
| --- | --- | --- |
| BLACK / FREEZE | HIGH | ffmpeg `blackdetect` (> 0.5 s) and `freezedetect` (> 8 s while narration is active) flag no unexpected stretches. |
| ASR-MATCH (optional) | HIGH | faster-whisper back-transcription: normalized WER ≤ 8 % per segment, and **every number reference heard correctly**. |
| OCR-TOKENS (optional) | HIGH | No visible `undefined`, `NaN`, `{`, `\frac` or `[[` on contact-sheet frames. |
| CAPTIONS | BLOCKER | SRT/VTT exist, cover 100 % of speech, ≤ 42 chars per line, ≤ 2 lines. |
| HUMAN-REVIEW | — | One checklist (accuracy, clarity, sync, legibility) filled in `qa/review.yaml` by you. |

## Waivers

`projects/<book>/chapters/<ch>/qa/waivers.yaml`:

```yaml
- fingerprint: "PACE:s4_2_table:seg3"   # stable: code + location, not message text
  reason: "Long sentence is intentional; it reads naturally."
  by: "YA"
  date: 2026-12-05
```

A waiver silences that exact finding on every later run. If the underlying content changes, the fingerprint still matches, but the report shows a **"waived, content changed"** note so you can re-confirm it.

## Correction cycle

1. `video review` produces one consolidated `qa/report.md`, grouped by scene, with a direct `lesson.yaml` line reference for each finding.
2. You (or a sub-agent) fix all confirmed issues in one batch.
3. `video build` rebuilds only the affected scenes (hash-based). `video review --delta` shows what changed and confirms the fixes.
