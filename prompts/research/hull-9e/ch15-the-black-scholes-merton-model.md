# Hull, Options, Futures, and Other Derivatives, 9th edition — Chapter 15: The Black–Scholes–Merton model

**Scope:** The Black–Scholes–Merton framework: assumptions, derivation, risk-neutral valuation, pricing, implied volatility, and dividends.  
**Starts:** PDF p. 344  
**Sections:** 15.1, 15.2, 15.3, 15.4, 15.5, 15.6, 15.7, 15.8, 15.9, 15.10, 15.11, 15.12  
**Appendices:** Appendix: Proof of Black–Scholes–Merton formula using risk-neutral valuation

## How to use this pack

1. Open NotebookLM (or your RAG tool) with **only this book** selected as the source. Start a **new chat** for this chapter.
2. Paste **Prompt 0** once. Save its `## Chapter overview` answer as the first part of `projects/hull-9e/chapters/ch15/inputs/research_notes.md`.
3. Paste the research prompts **R1…R7** one at a time. Append each answer, in order, to `projects/hull-9e/chapters/ch15/inputs/research_notes.md`.
4. Paste **Prompt F** (fact register). Append the answer to the same `research_notes.md`.
5. Paste the script prompts **S1…S7** one at a time. Append each answer, in order, to `projects/hull-9e/chapters/ch15/inputs/draft_script.md`.
6. If an answer is cut off, paste: `Continue exactly where you stopped, keeping the same format.`
7. Tip: copy answers with NotebookLM's **copy** button (keeps Markdown and the ```latex blocks).
8. Then run `video check hull-9e ch15` (after the authoring step) — it verifies every number against the fact register.

---

## Prompt 0 — Rules and chapter context

````text
You are helping me build a source-grounded video lesson. Follow these rules in every answer of this conversation:

1. Use ONLY the selected source (Hull, Options, Futures, and Other Derivatives, 9th edition). If something is not in the source, write `NOT IN SOURCE` instead of guessing. If you add outside context, put it under a heading `External context (not from the book)` with a citation.
2. Cite every claim, number, formula, table and worked example with the section number and the **printed book page** (not the PDF page), for example `[Hull §4.2, p. 81]`.
3. Copy every number in a worked example, table or formula **exactly as printed**, including rounding. Never recompute and replace a printed number. If you notice a printed number that looks inconsistent, keep it and add `CHECK:` with your concern.
4. Write every formula in LaTeX inside a fenced code block marked `latex` (so backslashes survive copy-paste), followed by a line `Where:` that defines every symbol with its meaning and unit.
5. Label any example that you invent (not from the book) as `HYPOTHETICAL`.
6. Write for a motivated beginner: concrete situation first, intuition before jargon, and define each term, acronym, symbol and convention when it first matters.
7. Use Markdown headings exactly as requested so my tools can parse the answer. Do not add a preamble or closing remarks.
8. Write in English. (My system produces the Hindi version later from the approved English, keeping English finance terms.)

We are working on Chapter 15: The Black–Scholes–Merton model.
Chapter scope: The Black–Scholes–Merton framework: assumptions, derivation, risk-neutral valuation, pricing, implied volatility, and dividends.
Previous chapter: Chapter 14 (Wiener processes and Ito's lemma). Next chapter: Chapter 16 (Employee stock options).
Sections:
- 15.1 Lognormal property of stock prices (starts at PDF page 345)
- 15.2 The distribution of the rate of return (starts at PDF page 346)
- 15.3 The expected return (starts at PDF page 347)
- 15.4 Volatility (starts at PDF page 348)
- 15.5 The idea underlying the Black–Scholes–Merton differential equation (starts at PDF page 352)
- 15.6 Derivation of the Black–Scholes–Merton differential equation (starts at PDF page 354)
- 15.7 Risk-neutral valuation (starts at PDF page 357)
- 15.8 Black–Scholes–Merton pricing formulas (starts at PDF page 358)
- 15.9 Cumulative normal distribution function (starts at PDF page 361)
- 15.10 Warrants and employee stock options (starts at PDF page 362)
- 15.11 Implied volatilities (starts at PDF page 364)
- 15.12 Dividends (starts at PDF page 366)

First, reply with:
## Chapter overview
- The learner's big question this chapter answers (1–2 sentences).
- Prerequisites from earlier chapters (bullets, with chapter numbers).
- The 5–8 key ideas in teaching order (bullets).
- What later chapters build on this chapter (bullets, with chapter numbers).
Then write READY.
````

## Prompt R1 — Research notes: 15.1, 15.2

````text
For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)

Sections:
- 15.1 Lognormal property of stock prices (starts at PDF page 345)
- 15.2 The distribution of the rate of return (starts at PDF page 346)
````

## Prompt R2 — Research notes: 15.3, 15.4

````text
For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)

Sections:
- 15.3 The expected return (starts at PDF page 347)
- 15.4 Volatility (starts at PDF page 348)
````

## Prompt R3 — Research notes: 15.5, 15.6

````text
For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)

Sections:
- 15.5 The idea underlying the Black–Scholes–Merton differential equation (starts at PDF page 352)
- 15.6 Derivation of the Black–Scholes–Merton differential equation (starts at PDF page 354)
````

## Prompt R4 — Research notes: 15.7, 15.8

````text
For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)

Sections:
- 15.7 Risk-neutral valuation (starts at PDF page 357)
- 15.8 Black–Scholes–Merton pricing formulas (starts at PDF page 358)
````

## Prompt R5 — Research notes: 15.9, 15.10

````text
For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)

Sections:
- 15.9 Cumulative normal distribution function (starts at PDF page 361)
- 15.10 Warrants and employee stock options (starts at PDF page 362)
````

## Prompt R6 — Research notes: 15.11, 15.12

````text
For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)

Sections:
- 15.11 Implied volatilities (starts at PDF page 364)
- 15.12 Dividends (starts at PDF page 366)
````

## Prompt R7 — Research notes: 15.A1

````text
For EACH section listed below, produce exactly this structure:

## <section number> <section title>
### 1. Likely beginner question or confusion
### 2. Plain-language explanation
### 3. Concrete intuitive example
(Prefer the book's own example; otherwise a clearly labelled HYPOTHETICAL one.)
### 4. Step-by-step mechanics, formulas and calculations
(Every equation with its book equation number, in ```latex blocks with `Where:`. Every worked example / table from the book with all inputs, each arithmetic step, and the printed result.)
### 5. Terms, acronyms, symbols and units defined
(One bullet each: **term** — definition — unit if any.)
### 6. Common misconception and correction
### 7. Connections
(Backward: what earlier section/chapter this relies on. Forward: what later section/chapter uses it.)
### 8. Retrieval check
(Two short questions a learner should answer after this section, each with its answer.)
### 9. Sources and verification notes
(Pages used; list each printed number you copied, so I can verify it.)

Sections:
- 15.A1 Appendix: Proof of Black–Scholes–Merton formula using risk-neutral valuation (starts at PDF page 375)
````

## Prompt F — Fact and number register (used to verify every calculation)

````text
List EVERY numbered equation, worked example, table and numeric fact in Chapter 15 (including appendices), in book order, using exactly this structure:

## Fact register
### Equations
| Eq. no. | LaTeX | Meaning of each symbol (unit) | Book page |
### Worked examples
For each example: `#### Example <no.> (p. NN)`, then a table | Input | Symbol | Value as printed | Unit |, then a table | Output | Symbol | Value as printed | Unit | Rounding as printed |.
### Tables
For each table: `#### Table <no.> (p. NN)` and the table reproduced with values exactly as printed.
### Other numeric facts
| Fact | Value as printed | Book page |

Do not compute anything new. Copy values exactly as printed. Mark anything unclear with CHECK:.
````

## Prompt S1 — Draft script: 15.1, 15.2

````text
Write the narration script for the sections listed below, as one continuous lesson (sections are navigation points, not separate videos). Use exactly this structure:

## <section number> <section title>
### Scene <n>: <one-line purpose>
TEMPLATE: <one of: roadmap | concept_card | definition_card | formula_derivation | worked_example | comparison_table | line_chart | cashflow_timeline | misconception_split | recap>
DEFINES: <terms or symbols first defined in this scene, or "none">
SHOW: <numbered list of what appears on screen, in reveal order: text, formula lines (```latex), table rows, chart points>
SAY: <the narration, 40–120 words, natural spoken English; mark each reveal with [SHOW 1], [SHOW 2] … at the exact point where it should appear>
SOURCE: <[Book §x.y, p. NN] or HYPOTHETICAL>

Rules for the script:
- Start each section with a short "where we are / why this matters" scene (TEMPLATE: roadmap) that links to the previous section.
- Concrete situation first; then intuition; then the term; then the formula.
- Every formula is shown line by line (symbolic → substituted values → result) and each line is explained in SAY in plain words, not as a string of symbols.
- Use digits for all numbers exactly as printed in the book (my system converts them to speech).
- Include one misconception_split scene where the book or the research notes give a real misconception.
- Do not use any term before the scene that DEFINES it.
Begin with one opening scene (TEMPLATE: concept_card) that poses the chapter's big question with a concrete situation, before the first section.


Sections:
- 15.1 Lognormal property of stock prices (starts at PDF page 345)
- 15.2 The distribution of the rate of return (starts at PDF page 346)
````

## Prompt S2 — Draft script: 15.3, 15.4

````text
Write the narration script for the sections listed below, as one continuous lesson (sections are navigation points, not separate videos). Use exactly this structure:

## <section number> <section title>
### Scene <n>: <one-line purpose>
TEMPLATE: <one of: roadmap | concept_card | definition_card | formula_derivation | worked_example | comparison_table | line_chart | cashflow_timeline | misconception_split | recap>
DEFINES: <terms or symbols first defined in this scene, or "none">
SHOW: <numbered list of what appears on screen, in reveal order: text, formula lines (```latex), table rows, chart points>
SAY: <the narration, 40–120 words, natural spoken English; mark each reveal with [SHOW 1], [SHOW 2] … at the exact point where it should appear>
SOURCE: <[Book §x.y, p. NN] or HYPOTHETICAL>

Rules for the script:
- Start each section with a short "where we are / why this matters" scene (TEMPLATE: roadmap) that links to the previous section.
- Concrete situation first; then intuition; then the term; then the formula.
- Every formula is shown line by line (symbolic → substituted values → result) and each line is explained in SAY in plain words, not as a string of symbols.
- Use digits for all numbers exactly as printed in the book (my system converts them to speech).
- Include one misconception_split scene where the book or the research notes give a real misconception.
- Do not use any term before the scene that DEFINES it.

Sections:
- 15.3 The expected return (starts at PDF page 347)
- 15.4 Volatility (starts at PDF page 348)
````

## Prompt S3 — Draft script: 15.5, 15.6

````text
Write the narration script for the sections listed below, as one continuous lesson (sections are navigation points, not separate videos). Use exactly this structure:

## <section number> <section title>
### Scene <n>: <one-line purpose>
TEMPLATE: <one of: roadmap | concept_card | definition_card | formula_derivation | worked_example | comparison_table | line_chart | cashflow_timeline | misconception_split | recap>
DEFINES: <terms or symbols first defined in this scene, or "none">
SHOW: <numbered list of what appears on screen, in reveal order: text, formula lines (```latex), table rows, chart points>
SAY: <the narration, 40–120 words, natural spoken English; mark each reveal with [SHOW 1], [SHOW 2] … at the exact point where it should appear>
SOURCE: <[Book §x.y, p. NN] or HYPOTHETICAL>

Rules for the script:
- Start each section with a short "where we are / why this matters" scene (TEMPLATE: roadmap) that links to the previous section.
- Concrete situation first; then intuition; then the term; then the formula.
- Every formula is shown line by line (symbolic → substituted values → result) and each line is explained in SAY in plain words, not as a string of symbols.
- Use digits for all numbers exactly as printed in the book (my system converts them to speech).
- Include one misconception_split scene where the book or the research notes give a real misconception.
- Do not use any term before the scene that DEFINES it.

Sections:
- 15.5 The idea underlying the Black–Scholes–Merton differential equation (starts at PDF page 352)
- 15.6 Derivation of the Black–Scholes–Merton differential equation (starts at PDF page 354)
````

## Prompt S4 — Draft script: 15.7, 15.8

````text
Write the narration script for the sections listed below, as one continuous lesson (sections are navigation points, not separate videos). Use exactly this structure:

## <section number> <section title>
### Scene <n>: <one-line purpose>
TEMPLATE: <one of: roadmap | concept_card | definition_card | formula_derivation | worked_example | comparison_table | line_chart | cashflow_timeline | misconception_split | recap>
DEFINES: <terms or symbols first defined in this scene, or "none">
SHOW: <numbered list of what appears on screen, in reveal order: text, formula lines (```latex), table rows, chart points>
SAY: <the narration, 40–120 words, natural spoken English; mark each reveal with [SHOW 1], [SHOW 2] … at the exact point where it should appear>
SOURCE: <[Book §x.y, p. NN] or HYPOTHETICAL>

Rules for the script:
- Start each section with a short "where we are / why this matters" scene (TEMPLATE: roadmap) that links to the previous section.
- Concrete situation first; then intuition; then the term; then the formula.
- Every formula is shown line by line (symbolic → substituted values → result) and each line is explained in SAY in plain words, not as a string of symbols.
- Use digits for all numbers exactly as printed in the book (my system converts them to speech).
- Include one misconception_split scene where the book or the research notes give a real misconception.
- Do not use any term before the scene that DEFINES it.

Sections:
- 15.7 Risk-neutral valuation (starts at PDF page 357)
- 15.8 Black–Scholes–Merton pricing formulas (starts at PDF page 358)
````

## Prompt S5 — Draft script: 15.9, 15.10

````text
Write the narration script for the sections listed below, as one continuous lesson (sections are navigation points, not separate videos). Use exactly this structure:

## <section number> <section title>
### Scene <n>: <one-line purpose>
TEMPLATE: <one of: roadmap | concept_card | definition_card | formula_derivation | worked_example | comparison_table | line_chart | cashflow_timeline | misconception_split | recap>
DEFINES: <terms or symbols first defined in this scene, or "none">
SHOW: <numbered list of what appears on screen, in reveal order: text, formula lines (```latex), table rows, chart points>
SAY: <the narration, 40–120 words, natural spoken English; mark each reveal with [SHOW 1], [SHOW 2] … at the exact point where it should appear>
SOURCE: <[Book §x.y, p. NN] or HYPOTHETICAL>

Rules for the script:
- Start each section with a short "where we are / why this matters" scene (TEMPLATE: roadmap) that links to the previous section.
- Concrete situation first; then intuition; then the term; then the formula.
- Every formula is shown line by line (symbolic → substituted values → result) and each line is explained in SAY in plain words, not as a string of symbols.
- Use digits for all numbers exactly as printed in the book (my system converts them to speech).
- Include one misconception_split scene where the book or the research notes give a real misconception.
- Do not use any term before the scene that DEFINES it.

Sections:
- 15.9 Cumulative normal distribution function (starts at PDF page 361)
- 15.10 Warrants and employee stock options (starts at PDF page 362)
````

## Prompt S6 — Draft script: 15.11, 15.12

````text
Write the narration script for the sections listed below, as one continuous lesson (sections are navigation points, not separate videos). Use exactly this structure:

## <section number> <section title>
### Scene <n>: <one-line purpose>
TEMPLATE: <one of: roadmap | concept_card | definition_card | formula_derivation | worked_example | comparison_table | line_chart | cashflow_timeline | misconception_split | recap>
DEFINES: <terms or symbols first defined in this scene, or "none">
SHOW: <numbered list of what appears on screen, in reveal order: text, formula lines (```latex), table rows, chart points>
SAY: <the narration, 40–120 words, natural spoken English; mark each reveal with [SHOW 1], [SHOW 2] … at the exact point where it should appear>
SOURCE: <[Book §x.y, p. NN] or HYPOTHETICAL>

Rules for the script:
- Start each section with a short "where we are / why this matters" scene (TEMPLATE: roadmap) that links to the previous section.
- Concrete situation first; then intuition; then the term; then the formula.
- Every formula is shown line by line (symbolic → substituted values → result) and each line is explained in SAY in plain words, not as a string of symbols.
- Use digits for all numbers exactly as printed in the book (my system converts them to speech).
- Include one misconception_split scene where the book or the research notes give a real misconception.
- Do not use any term before the scene that DEFINES it.

Sections:
- 15.11 Implied volatilities (starts at PDF page 364)
- 15.12 Dividends (starts at PDF page 366)
````

## Prompt S7 — Draft script: chapter recap and bridge

````text
Using the same script format, write the final part of the lesson:
1. A recap scene (TEMPLATE: recap) with the 5–8 most important takeaways of the chapter, in teaching order, each with its key formula if any.
2. Two retrieval-question scenes (TEMPLATE: concept_card): ask the question, then SAY a pause cue [PAUSE 3s], then reveal and explain the answer.
3. A closing bridge scene (TEMPLATE: roadmap) explaining how this chapter prepares for Chapter 16 (Employee stock options).
4. If the appendices matter for the main lesson, add one short scene per appendix that states the result and why it matters (no full proofs).
````
