# Teaching standard

Derived from the original blueprint (`docs/reference/NEW_VIDEO_PROJECT_BLUEPRINT.md`). The right column shows **how the system enforces each rule**. Where a rule cannot be automated, it goes to the single human review, and it never triggers an automatic rewrite.

| Rule | Enforcement |
| --- | --- |
| One coherent whole-chapter lesson; sections are navigation points, not separate videos. | One `lesson.yaml` per chapter → one master video + chapter markers from `sections`. |
| No fixed duration cap: spend enough time to teach the material clearly; do not pad to a runtime. | Omit `meta.targetMinutes` unless the user explicitly requests a soft planning estimate. It never limits or blocks a chapter. |
| Orient the learner: where we are, why it matters, what came before and what comes next. | `COVERAGE` check; a `roadmap` scene is recommended at the start of each section (MEDIUM if missing). |
| Concrete situation first, intuition before terminology. | Human review. Supported by `concept_card` / `comparison_table` templates. |
| Define every term, symbol, unit and convention when it first matters. | `glossary` + `defines` + `TERM-BEFORE-DEF` and `SYM-UNDEFINED` (BLOCKER); `LEXICON` for pronunciations. |
| Explain formulas from the underlying relationship; show a clean formula while it is explained; reveal symbols and substitutions in sync. | `formulas.lines` as a derivation + per-line `say` + cues at segment boundaries (P4); `SAY-DERIVED`, `FORMULA-SIZE`. |
| Work calculations step by step with assumptions, units and conventions; check the arithmetic. | `calcs` with typed inputs/units, `expect`, `tol`; `CALC-MISMATCH` (BLOCKER). |
| Label hypothetical examples. | `hypothetical: true` → automatic on-screen badge; `SOURCE-MISSING` otherwise. |
| Ground textbook claims; keep external context distinct. | `sources` with `kind`; scene-level `sources`; external sources rendered with a distinct "Beyond the book" tag. |
| The visual appears before or when it is discussed, not seconds later. | Structural: cue fires at segment start minus 150 ms lead. |
| Equivalent teaching depth in every language. | Calcs, formulas and cues are shared; only `say` and display text are localized. A missing translation is a BLOCKER. |
| Readable pace. | `PACE` (advisory) and `TTS-RATE`. |
