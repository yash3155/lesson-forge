# Lesson format (`lesson.yaml`) — draft v1

`lesson.yaml` is the **single source of truth** for one chapter video. Everything else is derived from it. The contract is in `schemas/lesson.schema.json`. Template-specific `props` are validated by each template's own Zod schema. A complete example is in `examples/hull-ch04-s4_2/lesson.yaml`.

Why YAML: LaTeX lives in single-quoted or literal (`|`) scalars, where backslashes are not escapes. That removes the "swallowed backslash" bug class entirely. JSON is used only for machine IR under `build/`.

## Languages (English + Hindi, ADR-012)

`meta.languages: [en, hi]`. Any text field may be a plain string (shared by all languages) or a map `{ en: "...", hi: "..." }`.

| Field | Must be a per-language map? |
| --- | --- |
| `say` (narration and formula lines), glossary `definition`/`unit`, section and meta `title`, scene `title`, props `text`/`label`, table `columns` with words | **Yes.** A missing language is a BLOCKER `I18N-MISSING`. |
| glossary `term`, `abbr`, `symbol`; `latex`; table cells that are only references or English terms | No. A plain string is shared, because English finance terms stay in English in Hindi lessons. |

Hindi narration: natural Hindi in Devanagari, English finance terms kept in Latin script (`zero rate`, `compounding`), numbers always as references, so the verbalizer speaks them in Hindi words.

## Top-level keys

| Key | Required | Purpose |
| --- | --- | --- |
| `schema` | ✔ | Always `lesson-forge/lesson@1`. |
| `meta` | ✔ | id, title, book/chapter, languages, voice, currency. Optional duration guidance is advisory only; there is no maximum chapter length. |
| `sources` | ✔ | Every citable source: textbook section/page, external URL, or `hypothetical`. |
| `glossary` | ✔ | Every term, acronym and symbol the learner meets: meaning, unit, pronunciation. |
| `calcs` |  | Worked numbers: typed inputs → expressions → outputs with `expect` from the source. |
| `formulas` |  | LaTeX derivations, line by line, each line with spoken text. |
| `tables` |  | Tabular data whose cells reference calcs. |
| `sections` | ✔ | Chapter sections, in order, each with ordered `scenes`. |

## Inline syntax inside text (`say`, titles, table cells)

| Syntax | Meaning | Example |
| --- | --- | --- |
| `{calc.var}` | Value, default format | `{ex4_1.Rc}` |
| `{calc.var\|fmt}` | Value with format | `{ex4_1.Rc\|pct:3}` → display `9.758%`, spoken "nine point seven five eight percent" |
| `[[term]]` | Glossary term mention (display word + pronunciation) | `[[zero_rate]]` |
| `[[term\|words]]` | Term mention with custom wording | `[[comp_freq\|compounding]]` |
| `{lit:…}` | Intentional literal number, not from a calc (years, section numbers…) | `{lit:2008}` |

Inside **LaTeX** (`latex:` fields), braces are LaTeX syntax, so values are referenced with the macro `\val{calc.var|fmt}`, for example `\frac{\val{ex4_1.Rm|num:2}}{\val{ex4_1.m|int}}`. Plain `{…}` inside LaTeX is never treated as a reference. `\val` output is LaTeX-escaped by the formatter (for example `money` emits `\$20.20`, and `pct` emits `9.758\%`).

Formats: `int`, `num:N`, `pct:N` (value is a decimal; 0.1 → 10%), `money:N` (uses `meta.currency`), `bp:N` (0.0001 → 1 bp), `raw`.

Rules enforced by `video check`:

- Any bare digit in `say` text that is not inside `{…}` → **HIGH** `NUM-LITERAL`. Use a calc reference or `{lit:…}`, for example a section label written as `{lit:4.2}`.
- A decimal, percentage or currency amount typed directly into on-screen text (props, table cells) → **MEDIUM** `NUM-LITERAL-DISPLAY`. Small integers such as `m = 2` are fine.
- A spelled-out quantity in `say` ("ten percent", "a hundred dollars") → **MEDIUM** `NUM-WORDS`. Prefer a reference so the spoken and shown values cannot drift.
- A `[[term]]` mention before the scene that `defines` it → **BLOCKER** `TERM-BEFORE-DEF`.
- An unknown reference → **BLOCKER** `REF-UNKNOWN`.

## `sources`

```yaml
sources:
  - id: hull_4_2
    kind: textbook          # textbook | external | hypothetical
    ref: "Hull 9e, §4.2, pp. 79–82"
  - id: nyfed_sofr
    kind: external
    ref: "Federal Reserve Bank of New York, SOFR transition"
    url: "https://www.newyorkfed.org/..."
```

## `glossary`

```yaml
glossary:
  - id: comp_freq
    term: "compounding frequency"
    symbol: 'm'            # LaTeX, optional
    definition: "How many times per year interest is added to the balance."
    unit: "times per year"
    say: "compounding frequency"   # optional pronunciation override (TTS only)
    source: hull_4_2
```

Every LaTeX symbol used in a formula must map to a glossary entry with a `symbol`. If it does not, the result is **BLOCKER** `SYM-UNDEFINED`.

## `calcs`

```yaml
calcs:
  ex4_2:
    label: "Example 4.2"
    source: hull_4_2          # required unless hypothetical: true
    hypothetical: false       # true → automatic on-screen "Illustrative example" badge
    inputs:
      Rc:        { value: 0.08, symbol: 'R_c' }
      m:         { value: 4,    symbol: 'm' }
      principal: { value: 1000, unit: USD }
    outputs:                  # evaluated in order; later outputs may use earlier ones
      Rm:      { expr: "m * (exp(Rc / m) - 1)", expect: 0.0808, tol: 0.00005 }
      payment: { expr: "principal * Rm / m",    expect: 20.20,  tol: 0.005 }
```

- Allowed functions: `exp log log10 sqrt abs pow min max sum`. `log` is the natural log. Evaluation uses mathjs BigNumber.
- `expect` is the value **as printed in the source**. `tol` defaults to half a unit in the last printed digit. If `|computed − expect| > tol`, the result is **BLOCKER** `CALC-MISMATCH`.
- An output without `expect` on a non-hypothetical calc → **HIGH** `CALC-UNVERIFIED`.

## `formulas`

```yaml
formulas:
  - id: eq4_3
    label: "Equation 4.3"
    source: hull_4_2
    lines:
      - latex: 'R_c = m \ln\left(1 + \frac{R_m}{m}\right)'
        say: "R c equals m times the natural log of one plus R m over m."
      - latex: 'R_c = \val{ex4_1.m|int} \ln\left(1 + \frac{\val{ex4_1.Rm|num:2}}{\val{ex4_1.m|int}}\right)'
        say: "With R m at {ex4_1.Rm|pct:0} and m equal to {ex4_1.m|int}…"
      - latex: 'R_c = \val{ex4_1.Rc|num:5}'
        say: "…R c comes out at {ex4_1.Rc|pct:3}."
```

- Each line gets the cue id `eq4_3.line1`, `eq4_3.line2`, and so on.
- KaTeX runs with `strict: "error"`. A compile failure is a **BLOCKER** `TEX-COMPILE`.
- A missing `say` is derived automatically and flagged **HIGH** `SAY-DERIVED` when the line contains `\frac`, `^`, `\sum`, `\int` or `\sqrt`.

## `tables`

```yaml
tables:
  - id: t4_1
    label: "Table 4.1"
    source: hull_4_2
    columns: ["Compounding", "Value of $100 after 1 year"]
    rows:
      - ["Annual (m = 1)", "{t4_1.annual|money:2}"]
```

Row cue ids: `t4_1.row1`, and so on.

## `sections` and `scenes`

```yaml
sections:
  - id: s4_2
    number: "4.2"
    title: "Measuring interest rates"
    scenes:
      - id: s4_2_convert
        template: formula_derivation
        sources: [hull_4_2]
        defines: [cont_rate]          # glossary ids defined (on screen + spoken) in this scene
        props: { formula: eq4_3 }     # validated by the template's Zod schema
        narration:
          - say: "How do we compare a semiannual rate with a continuous one?"
          - cue: eq4_3.line1          # shorthand for { reveal: eq4_3.line1 }
          - say: "We set both terminal values equal and solve for R c."
          - cue: { highlight: eq4_3.line1 }
          - pause: 600                # milliseconds of silence (thinking time)
```

Narration items are processed in order:

- `say:` — one **segment**, synthesized and measured on its own. It is a string, or a map per language `{ en: "...", hi: "..." }`.
- `cue:` — a visual event attached to the **start of the next `say`**. The forms are `reveal` (default), `highlight` and `clear`. Targets are a formula line, a table row or any element `id` declared in the scene's `props`.
- `pause:` — silence in milliseconds. Visuals hold.

The scene's duration is the sum of its segments and pauses plus the template's `outro` hold.
