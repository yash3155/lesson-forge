# Architecture

Owner: main architect. Implementers: sub-agents (see `WORK_PACKAGES.md`). Changes to anything in this file or in `schemas/` require an ADR in `DECISIONS.md`.

## 1. Goal and non-goals

**Goal.** Given a chapter's lesson script (plus its research/source packet), produce one whole-chapter teaching video that:

- states only source-grounded facts and computes every number correctly;
- shows each formula, legibly, **when** it is spoken about, revealing it step by step;
- pronounces every term, acronym, symbol and number correctly;
- never overflows, overlaps or clips on screen;
- rebuilds only what changed when the script changes;
- produces the **same output** on Windows, macOS and Linux after a one-time `video setup`.

**Non-goals (v1).**

- Researching or writing the lesson. The script comes from you (NotebookLM/Gemini + review). An optional *authoring assistant* (WP-12) converts the draft into `lesson.yaml`, but it lives **outside** the build path.
- Avatar/talking-head video. Music beds and Shorts are optional enhancements (`docs/ENHANCEMENTS.md`); Shorts are made only from an approved master.
- Supporting every motion/3D skill pack. Optional modules come later, one at a time (see blueprint table).

## 2. Why the previous approach kept producing QA issues

Lessons from the donor project (`..\Video-Generator`, OpenLectern):

| Symptom | Root cause | Fix in this design |
| --- | --- | --- |
| Spoken number ≠ on-screen number ≠ textbook | Numbers typed in several places (script, formula, chart, captions) | **Numbers are computed once** in `calcs` and *referenced* everywhere (P2). |
| Formula appears seconds late / early | Cue times estimated from text or word-boundary events from an online TTS | **Cues sit at segment boundaries**; timing = measured audio duration (P4). |
| Swallowed LaTeX backslashes (`\t`, `\f`…) | LaTeX inside JSON strings | Authoring in **YAML literal blocks**; JSON only as machine IR (P3). |
| Text overflow found only after render | Templates accept any content | **Templates declare budgets**; violations fail `check` (P5). |
| Mispronounced LIBOR, `bp`, `e^{-rT}` | TTS fed raw display text | Separate **display text** and **spoken text** via a verbalizer + lexicon (P3). |
| Endless repair loops | LLM in the build + heuristic rubrics as blockers | **No LLM in build**; heuristics are advisory; human waivers persist (P6, P7). |
| "Works on my machine", silent drift | Floating versions, online voices, system fonts | **Pinned toolchain + checksums + golden render tests** (P6). |
| Whole chapter re-rendered for a one-word fix | Monolithic render | **Scene-level content hashes**, per-scene render chunks (P8). |

## 3. Core principles (the "correct by construction" contract)

- **P1 — Single source of truth.** `lesson.yaml` (+ `sources.yaml`) is the only authored artifact. Storyboard, timeline, captions, chapter markers, script preview and the source manifest are all derived from it. Derived files are never hand-edited.
- **P2 — Numbers are computed, never typed.** Each worked example is a `calc` with typed inputs, a `mathjs` expression per output and an `expect` value with tolerance that comes from the source. Narration, formulas, tables and charts reference values as `{ex4_1.Rc|pct:3}`. If the computed value disagrees with `expect`, the build blocks. A literal digit in narration that is not a reference is flagged. It must be a reference or explicitly marked `literal`.
- **P3 — Formulas and speech are data.** A formula is LaTeX lines (a derivation) plus an authored or derived *speakable* form for each line. On-screen text and spoken text are produced by two separate renderers from the same value. A lexicon maps acronyms and symbols to pronunciations per language.
- **P4 — Timing is measured, never estimated.** Narration is split into **segments** at every cue. Each segment is synthesized separately, its real duration is measured, and the timeline is the sum of those durations. A cue therefore fires *exactly* when its segment starts, minus a configurable lead (default 150 ms), so visuals appear just before they are spoken. No word-timestamp guessing is required.
- **P5 — Templates enforce their own limits.** Each scene template declares a typed props schema plus budgets: max lines, characters per line, formula width in em, table rows and columns, and minimum font px at 1080p. `check` measures text with the real pinned fonts and fails over-budget content. `prepare` confirms the layout with a DOM probe on real stills.
- **P6 — Deterministic, offline-first build.** `check → package` never calls an LLM. The only network use after `setup` is synthesizing *new or edited* segments with an online voice (Hindi, ADR-006). Every synthesized segment is then **frozen** into the project, so rebuilds are offline and the audio never changes underneath you. Tool versions, fonts, browser, TTS models and voice files are pinned and checksummed in `toolchain.lock.json`. The same inputs, the same frozen voice and the same lock produce the same frames, apart from encoder byte-level noise, which is checked via frame hashes.
- **P7 — Bounded QA.** Most checks run statically, in milliseconds. Only a few check rendered media. Findings have a fixed severity. BLOCKER/HIGH must be fixed or **waived by a human** with a reason. Waivers are keyed by a finding fingerprint and persist across rebuilds. There is no automatic rewrite loop.
- **P8 — Incremental by content hash.** Every derived artifact is cached under the hash of its exact inputs: text, voice, model hash, template version, theme and fonts. Editing one scene re-synthesizes and re-renders only that scene, then concatenates.

## 4. Data flow

```text
 (outside build — human / optional authoring assistant)
 inputs/research_notes.md ─┐
 inputs/draft_script.md  ──┼──► authoring/lesson.yaml  +  authoring/sources.yaml
 chapter-map.json        ──┘            │
                                        ▼
 ───────────────────────────── BUILD PATH (offline, deterministic) ─────────────────────────────
  [check]   load YAML → validate schema → resolve refs → evaluate calcs → compile KaTeX
            → verbalize → measure text vs template budgets → coverage/dependency checks
            → build/ir/lesson.ir.json                               (Gate 1: static)
  [prepare] render "final-state" still per scene → DOM layout probe → contact sheet
            → script_preview.md (what will be spoken, per scene)   (Gate 2: layout)
  [build]   voice stage: per segment & language → frozen wav? reuse : synthesize + freeze (voice.lock.json)
            → measure → loudness-normalize → (optional) word alignment
            → timeline.json (frame-exact) → per-scene render (cached) → concat
            → narration track mix → mux → captions (from text, timed by segments)
                                                                    (Gate 3: audio/media)
  [review]  ffprobe, black/freeze detect, A/V duration, optional ASR back-check, OCR
            → qa/report.json + report.md + contact sheet + waivers applied  (Gate 4)
  [package] <library>/<book>/<chNN-slug>/<english|hindi>/  video, captions, chapter markers, thumbnail, QA report
            <library>/<book>/<chNN-slug>/  sources.json + manifest.json (shared by both languages)
```

## 5. Module boundaries (`src/`)

TypeScript (Node ≥ 22) for orchestration and rendering. The speech engine is a small **Python sidecar**, pinned via `uv`, because the chosen voices (Kokoro for English, `edge-tts` and Indic Parler-TTS for Hindi) and the ASR/alignment engine (faster-whisper) are Python-native. The two runtimes talk through one JSON-over-stdio CLI contract, never through shared state.

| Module | Responsibility | Depends on |
| --- | --- | --- |
| `core/` | paths, content hashing, cache store, findings model, logger, errors | — |
| `lesson/` | YAML load (with source positions), Zod schema, reference resolver, IR compiler | core |
| `math/` | calc evaluation (mathjs, fixed precision), expect/tolerance, KaTeX strict compile, placeholder substitution, number formatting (display + spoken, per locale) | core |
| `speech/text/` | verbalizer: display text → spoken text (numbers, units, symbols, lexicon, LaTeX speakables) | math |
| `speech/tts/` | provider interface; `kokoro` (en, offline), `edge` (hi, online), `indic-parler` (hi, offline fallback), `mock`; **voice store** (frozen segments + `voice.lock.json`) | core |
| `timeline/` | segments + measured durations → frame-exact timeline; captions; chapter markers | speech, lesson |
| `render/` | renderer interface; `remotion` implementation; theme tokens; templates; KaTeX component; layout probe | lesson, timeline |
| `media/` | ffmpeg/ffprobe wrappers: concat, mix, loudnorm, mux, probe, blackdetect/freezedetect, contact sheet | core |
| `qa/` | check registry, gates, waivers, report (json/md), delta report | all |
| `cli/` | `setup doctor check prepare build review package` | all |
| `sidecar/` (Python) | `speech-sidecar synth|align|transcribe|info` | — |
| `plugins/` | optional enhancements at fixed plugin points (`docs/ENHANCEMENTS.md`) | per point |

Rule: modules only import "downward" in this table. `render/` never computes numbers, and `speech/` never reads YAML.

## 6. Key mechanisms

### 6.1 Calcs and number references

```yaml
calcs:
  ex4_1:
    source: hull-4.2
    inputs:  { Rm: { value: 0.10 }, m: { value: 2 } }
    outputs: { Rc: { expr: "m * log(1 + Rm / m)", expect: 0.09758, tol: 1e-5 } }
```

- Evaluated with mathjs `BigNumber` at precision 64. `log` means natural log. The allowed function list is fixed.
- Reference syntax: `{calcId.var|format}`. Formats include `pct:3`, `money:2`, `num:4` and `int`. Each format has a **display** renderer (`9.758%`) and a **spoken** renderer per locale ("nine point seven five eight percent").
- Rounding is defined once, half-even, at format time. Displayed values are rounded from the computed full-precision value, never re-typed.
- `hypothetical: true` calcs get an on-screen "Illustrative example" badge automatically.

### 6.2 Formulas

- `lines:` is a derivation. Line 1 is symbolic, the next lines substitute values through the `\val{ex4_1.Rm|num:2}` macro, and the last line is the result.
- Each line has a `say:` (spoken) text. If it is omitted, the verbalizer derives one from the LaTeX and marks it `derived`. Derived speech for any line containing `\frac`, an exponent or a `\sum` is a HIGH finding until it is authored or approved. This keeps "decoding spoken symbols" off the learner.
- Every symbol used in a formula must exist in `glossary` with meaning and unit, and it must be **defined before or in the scene** where the formula first appears.
- KaTeX compiles in `strict: "error"` with a fixed macro set. Formula width is measured, in em at the template font size, against the template budget.

### 6.3 Narration segments and cues

```yaml
narration:
  - say: "Let's convert ten percent with semiannual compounding into a continuous rate."
  - cue: eq4_3.line1
  - say: "We use equation four point three."
  - cue: eq4_3.line2
  - say: "Substitute R m equals {ex4_1.Rm|pct:0} and m equals {ex4_1.m|int}."
```

- `say` blocks are segments. `cue` items attach to the **start of the next segment**.
- A segment may be split further only at sentence boundaries, for natural prosody. Cues never move.
- Caption cues are generated from the display form of the same segments, using the measured durations. There is no ASR in the caption path.

### 6.4 Templates (render layer)

Each template has a version, Zod props, budgets, `final-state` (all elements visible, used for layout stills) and a pure `(props, frame, cues) → JSX` function. The v1 set is deliberately small:

`title_card`, `roadmap` (where we are), `concept_card`, `definition_card`, `formula_derivation`, `worked_example`, `comparison_table`, `line_chart`, `cashflow_timeline`, `misconception_split`, `recap`.

A scene picks one template. Anything that does not fit a template is a template request for the architect, not an inline hack.

### 6.5 Caching

`cache/<kind>/<sha256>.<ext>`, where the key is the canonical JSON of the inputs plus the tool and model versions from `toolchain.lock.json`. Kinds include `still`, `scene-video` and `katex`. The cache is safe to delete. **Voice audio is not cache:** it is frozen per project in `voice/<lang>/` with `voice.lock.json` (ADR-006), so a chapter rebuilt years later uses the identical voice even if the TTS model or online service changes.

### 6.6 Rendering and assembly

- Render each scene to an intermediate file (`build/scenes/<sceneId>.<hash>.mp4`) with identical encoder settings. Concatenate with the ffmpeg concat demuxer (stream copy).
- Mix the narration track separately as one continuous WAV, normalized to −16 LUFS integrated and ≤ −1 dBTP, then mux it once. This avoids audio pops at scene joins.
- Output: H.264 High, yuv420p, 1920×1080, 30 fps, AAC 48 kHz stereo, faststart.

## 7. Multilingual: English + Hindi (ADR-012)

- Every lesson ships in **en and hi**. Narrated and on-screen prose is a per-language map (`say: { en: "...", hi: "..." }`). Calcs, formulas, LaTeX, cues and visuals are shared, so the teaching depth is structurally identical. A missing translation is a BLOCKER.
- Hindi narration keeps standard English finance terms in English (Hinglish, as finance is taught in India). Spoken numbers use Hindi words; on-screen digits stay 0–9.
- Number and unit verbalization, lexicon (`config/lexicon/<lang>.yaml`), voice (`config/voices.yaml`) and fonts (Noto Sans Devanagari for hi) are defined per locale.
- Each language is a separate full-length build. Text-free visuals share the render cache.

## 8. Enhancements

The image's tools, plus better alternatives, plug in at fixed plugin points. Highest-impact first: formula morphing, annotation layer, animated charts, scene transitions, word-level alignment, and audio polish. 3D, Shorts and the alternative renderer come later. All of them are optional, pinned and individually QA'd. See `docs/ENHANCEMENTS.md`.

## 9. Where things live (ADR-014)

```text
lesson-forge/                               ← git repo, ≈ 20 MB
  projects/<book>/chapter_map.md
  projects/<book>/chapters/chNN/
    inputs/       research_notes.md, draft_script.md   (from prompts/research/<book>/chNN-*.md)
    authoring/    lesson.yaml                          (single source of truth, en + hi)
    voice/        en/*.flac, hi/*.mp3, voice.lock.json (frozen narration; git-ignored)
    build/        throwaway intermediates              (git-ignored, auto-cleaned)
  prompts/research/<book>/chNN-<slug>.md      copy-paste NotebookLM / RAG prompt packs

<toolchain>  (outside; e.g. %LOCALAPPDATA%\lesson-forge)  browser, ffmpeg, Python env, models

<library>    (outside; default ~/Videos/lesson-forge-library) ← ONE common folder for all finished videos
  index.md                                    all books
  hull-9e/
    index.md                                  chapter list, durations, both languages
    ch04-interest-rates/
      english/
        hull-9e_ch04_interest-rates_en.mp4
        hull-9e_ch04_interest-rates_en.srt / .vtt
        chapters_en.txt  thumbnail_en.png  qa_report_en.md
      hindi/
        hull-9e_ch04_interest-rates_hi.mp4
        hull-9e_ch04_interest-rates_hi.srt / .vtt
        chapters_hi.txt  thumbnail_hi.png  qa_report_hi.md
      sources.json   manifest.json            shared by both languages
```

File names repeat book, chapter and language, so a file stays identifiable when it is copied out of the library. Shorts and extras (E8, E9) go to `<language>/extras/`.
