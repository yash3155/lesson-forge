# Work packages (implementation plan for sub-agents)

The architect owns contracts (`schemas/`, the IR types below, ARCHITECTURE, DECISIONS) and reviews every work package (WP) before merge. Sub-agents implement exactly one WP at a time, following `AGENTS.md`.

Suggested agent per WP: **Sonnet** = Claude Sonnet 5.5 (careful TypeScript, logic, tests). **Neon** = Gemini 4 Neon (visual/front-end, multilingual, media experiments). These are suggestions; any capable agent can take any WP.

## Milestones

| Milestone | WPs | Demo that proves it |
| --- | --- | --- |
| **M1 — Static correctness (en + hi)** | WP-00, 01, 02, 03, 08a | `video check examples/hull-ch04-s4_2` passes for **both** languages. Every file in `tests/fixtures/broken/` fails with exactly its expected code. |
| **M2 — First section video (en + hi)** | WP-04, 05, 06, 07, 09, 13 | `video build` renders the §4.2 sample in English and Hindi with formula morphing, annotations and transitions. Editing one `say` rebuilds one scene and re-voices one segment only. |
| **M3 — Full chapter, reviewed, packaged** | WP-08b, 10, 11, 12, 14 | Full Hull Ch. 4 (10 sections, en + hi) from `projects/hull-9e/chapters/ch04/inputs/` → packaged output with word-aligned captions and ASR number check; golden tests in CI. |
| **M4 — Optional extras** | WP-15, 16 | 3D term-structure scene; Shorts from the approved master. |

## Dependency graph

| WP | Needs |
| --- | --- |
| WP-00 | — |
| WP-01 | WP-00 |
| WP-02 | WP-01 |
| WP-03 | WP-02 |
| WP-08a | WP-01, WP-02, WP-03 |
| WP-04 | WP-03 |
| WP-05 | WP-04 |
| WP-06 | WP-01 |
| WP-13 | WP-06 |
| WP-09 | WP-06 |
| WP-07 | WP-05, WP-06, WP-09 |
| WP-08b | WP-07 |
| WP-14 | WP-04, WP-05 |
| WP-10 | WP-08b |
| WP-11 | WP-10 |
| WP-12 | WP-08a only |
| WP-15 | WP-06 |
| WP-16 | WP-10 |

After WP-01 merges, WP-02 and WP-06 can run **in parallel**; after WP-06, WP-13 and WP-09 can run in parallel.

---

## Shared contract: compiled IR (`src/lesson/ir.ts`) — owned by the architect

```ts
export type Lang = string;                       // "en", "hi"
export interface LessonIR {
  irVersion: 1;
  lessonId: string;
  lang: Lang;
  toolchainLockHash: string;
  sources: SourceIR[];
  values: Record<string, ValueIR>;               // key "calcId.var"
  glossary: Record<string, GlossaryIR>;
  sections: { id: string; number: string; title: string; sceneIds: string[] }[];
  scenes: SceneIR[];
}
export interface ValueIR { exact: string; /* BigNumber decimal string */ unit?: string; hypothetical: boolean; sourceId?: string }
export interface SceneIR {
  id: string; sectionId: string;
  template: TemplateId; templateVersion: string;
  props: unknown;                                // fully resolved: refs substituted, LaTeX already \val-expanded
  hypothetical: boolean;                         // any referenced calc is hypothetical → badge
  segments: SegmentIR[];
  hash: string;                                  // sha256 over canonical JSON of everything above + theme + fonts
}
export type SegmentIR =
  | { kind: "speech"; id: string; display: string; spoken: string; cues: CueIR[]; hash: string }
  | { kind: "pause";  id: string; ms: number; cues: CueIR[] };
export interface CueIR { kind: "reveal" | "highlight" | "clear"; target: string }
export interface TimelineIR {
  fps: 30; totalFrames: number;
  scenes: { id: string; startFrame: number; durationFrames: number;
            segments: { id: string; startFrame: number; durationFrames: number; audio?: string }[];
            cues: (CueIR & { frame: number })[] }[];
}
export interface Finding { code: string; severity: "BLOCKER" | "HIGH" | "MEDIUM" | "LOW";
  message: string; fingerprint: string; location?: { file: string; line: number; col: number; path: string } }
```

---

## WP-00 Repository scaffold & toolchain skeleton — *Sonnet*
- **Build:** `package.json` (ESM, exact versions), `tsconfig` (strict), ESLint, Prettier, Vitest, `.nvmrc` (22), `bin/video.mjs` → `src/cli/index.ts` (commander) with stub commands; `src/core/` (paths, `hashCanonical()`, file cache, `Finding` utils, logger); `toolchain.lock.json` skeleton; `video doctor` that checks Node/Python versions.
- **Accept:** `npm ci && npm run check` is green on Windows; `video --help` lists the 7 commands; unit tests for canonical hashing (key order independence, number normalization).

## WP-01 Lesson loader, schema and IR compiler (no math yet) — *Sonnet*
- **Build:** YAML load with source positions (`yaml` package, `LineCounter`); Zod schemas mirroring `schemas/lesson.schema.json` with `z.toJSONSchema()` export and a test that the exported schema matches the committed one structurally; reference resolver (ids, `[[term]]`, `{calc.var|fmt}`, `\val{}`, cue targets, sources); compile to `LessonIR` with placeholder values (math plugged in through an interface).
- **Accept:** example lesson loads; `tests/fixtures/broken/` contains ≥ 12 fixtures (one per BLOCKER code in Gate 1 that this WP owns: SCHEMA, ID-DUP, REF-UNKNOWN, TERM-BEFORE-DEF, SYM-UNDEFINED, CUE-ORPHAN…), each producing exactly its code with the correct YAML line.

## WP-02 Math engine — *Sonnet*
- **Build:** `src/math/`: mathjs BigNumber evaluator (precision 64, whitelist functions, ordered outputs), `expect`/`tol` verification, formatters `int num:N pct:N money:N bp:N raw` × targets `display | latex | spoken(lang)`, half-even rounding, KaTeX strict compile with fixed macros (`\val` expansion happens before compile).
- **Accept:** example calcs reproduce 110.00/110.25/110.38/110.52, 9.758 %, 8.08 %, $20.20; property tests for formatters; KaTeX failures map to TEX-COMPILE with line info; `money` in LaTeX emits `\$`.
- **Donor:** `..\Video-Generator\src\math\` (backslash repair is *not* needed; KaTeX config is useful).

## WP-03 Verbalizer & lexicon — *Sonnet (en)*, *Neon (hi)*
- **Build:** `src/speech/text/`: display → spoken text: number formats per locale (en, hi — Hindi number words incl. decimals, percent, currency per ADR-012), units, `[[term]]` → glossary `say`/term, lexicon (`config/lexicon/<lang>.yaml`) whole-word replacement, sentence splitting (Hindi `।` aware), I18N-MISSING/NUM-LITERAL/NUM-WORDS/LEXICON/PACE findings.
- **Accept:** golden table tests (≥ 60 cases per language), e.g. `{ex4_1.Rc|pct:3}` → en "nine point seven five eight percent" / hi "नौ दशमलव सात पाँच आठ प्रतिशत"; `{ex4_2.payment|money:2}` → hi "बीस डॉलर बीस सेंट"; "LIBOR" → lexicon form; no digits remain in spoken text in either language.

## WP-08a `video check` command & findings report — *Sonnet*
- **Build:** wires WP-01..03 + template budgets (stub budgets until WP-06) into `video check <path|book chapter>`; prints a grouped human report and writes `build/ir/lesson.<lang>.ir.json` and `qa/check.json`; exit code 1 on BLOCKER.
- **Accept:** M1 demo.

## WP-04 Speech sidecar, voices & voice freezing — *Neon*
- **Build:** `sidecar/` (Python, `uv` project, locked): `speech-sidecar synth --json` (batch of segments → WAV 48 kHz mono + measured duration) and `info`. Providers exactly as in ADR-006 / `config/voices.yaml`: `kokoro` (en `af_heart`), `edge` (hi `hi-IN-SwaraNeural`, pinned `edge-tts`, retry with backoff), `indic-parler` (hi offline fallback, fixed speaker + seed; optional download), `mock`. Node `src/speech/tts/`: provider interface + **voice store**: `projects/<book>/chapters/<ch>/voice/<lang>/<sha>.<flac|mp3>` (native provider format, ADR-014) + `voice.lock.json`; frozen segments are never re-synthesized; findings VOICE-UNAVAILABLE / VOICE-MISSING (`--offline`).
- **Accept:** synth of all sample segments in en (offline) and hi (online once); a second run makes **zero** provider calls; `--offline` passes after freezing; the mock provider gives deterministic durations for CI; switching `hi` to `indic-parler` works offline.
- **Donor:** `..\Video-Generator\src\tts\` (Edge proxy handling, D-005/D-006/D-013).

## WP-05 Timeline, captions, chapter markers — *Sonnet*
- **Build:** segments + measured durations + inter-segment gap (config) + template intro/outro holds → `TimelineIR` (integer frames, rounding drift carried forward, never accumulated); cue frame = segment start − lead (150 ms, clamped to the scene start); SRT/VTT from display text (≤ 42 chars × 2 lines, split at clause boundaries); `chapters.txt`.
- **Accept:** total frames = Σ durations within 1 frame; property test: no cue outside its scene; captions cover every speech segment.

## WP-06 Renderer & template kit v1 — *Neon*
- **Build:** `src/render/` `Renderer` interface + Remotion adapter; theme tokens (1 dark theme, `@fontsource` fonts only, Noto Sans Devanagari for hi incl. KaTeX `\text{}`); KaTeX component; reveal/highlight/clear driven by `TimelineIR.cues`; the 11 templates in `schemas/lesson.schema.json`, each with Zod props, **budgets measured per language**, `finalState`, and a stable `templateVersion`; "Illustrative example" badge; "Beyond the book" tag for external sources. Install the curated `skills/` (ENHANCEMENTS §4) first and follow `skills/house-style.md`.
- **Accept:** Remotion Studio shows every template with the example's props **in en and hi**; budgets exported for WP-08a; no network fonts; deterministic frames (render the same frame twice → identical PNG hash).
- **Donor:** `..\Video-Generator\src\remotion\`, `src\theme\`, `docs\DECISIONS.md` D-017.

## WP-13 Motion & visual enhancements v1 (E1, E2, E3, E6) — *Neon*
- **Build:** `skills/` curated folder with `SOURCE.md` provenance (remotion-dev/skills, iart-ai/motion-skills subset, kajisho5/ffmpeg-skill) + `skills/house-style.md`; **formula morphing** between derivation lines (KaTeX `\htmlId` tokens, matched by symbol; unmatched tokens fade); **annotation layer** (underline/circle/arrow via `@remotion/paths`) for `highlight` cues on formula symbols and table cells; **animated charts** template `line_chart` + `cashflow_timeline` (d3-scale/d3-shape, draw-on); section **transitions** (`@remotion/transitions`) and subtle camera push on static scenes.
- **Accept:** §4.2 sample: eq4_3 line1→line2→line3 morphs with no frame where a symbol is duplicated or missing; every enhancement can be switched off per scene (`props.motion: none`) and the golden test passes both ways; motion never moves a cue by more than 1 frame.

## WP-09 `video prepare`: stills, layout probe, previews — *Neon*
- **Build:** render the final-state still per scene; in-browser DOM probe (bounding boxes vs. safe area / caption zone / each other, glyph height of formulas, contrast); contact sheet PNG; `script_preview.md` (scene → what is shown + exactly what is spoken).
- **Accept:** a deliberately overflowing fixture fails LAYOUT-OVERFLOW; the sample passes.

## WP-07 Build & media assembly — *Sonnet*
- **Build:** `video build`: TTS (WP-04) → timeline (WP-05) → per-scene render (cached by `SceneIR.hash` + timeline slice) → concat demuxer → narration mix (gaps, pauses) → loudnorm (two-pass) → mux → captions. Gate 3 checks.
- **Accept:** sample renders end-to-end offline; edit one `say` → exactly one scene re-renders and one segment re-synthesizes (asserted from the build log); PROBE and AV-DURATION pass.
- **Donor:** `..\Video-Generator\src\render\` ffmpeg wrappers.

## WP-08b `video review`: report, waivers, delta — *Sonnet*
- **Build:** Gate 4 checks (black/freeze, captions, optional ASR via sidecar `transcribe` with number-aware matching, optional OCR); merge all gate findings; waivers; `qa/report.json` + `report.md` grouped by scene with YAML line links; `--delta` against the previous report; `qa/review.yaml` human checklist template.
- **Accept:** waived HIGH no longer blocks `package`; a changed-content waiver is annotated.

## WP-10 `video package` — *Sonnet*
- **Build:** refuses on unwaived BLOCKER/HIGH; writes into the **common library** (ADR-014, ARCHITECTURE §9): `<library>/<book>/<chNN-slug>/<english|hindi>/` with `<book>_<chNN>_<slug>_<lang>.mp4`, `.srt`, `.vtt`, `chapters_<lang>.txt`, `thumbnail_<lang>.png`, `qa_report_<lang>.md`; chapter-level `sources.json` + `manifest.json` (every input hash, frozen-voice lock hash, toolchain lock hash); regenerates `<library>/index.md` and `<library>/<book>/index.md`; deletes build intermediates unless `build.keepIntermediates`.
- **Accept:** packaging en then hi produces exactly the tree in ARCHITECTURE §9; a re-run with no changes is a no-op; the library path may be on another drive (absolute path, spaces in path).

## WP-11 Golden tests, CI, setup/bundle, container — *Sonnet*
- **Build:** `video setup` (all downloads in TOOLCHAIN into the shared toolchain folder **outside** the repo, including pointing Remotion's browser download there; checksums, proxy, `--with align|hi-offline`, `--bundle`/`--from`), golden render test of the sample (mock TTS for CI, Kokoro locally), GitHub Actions matrix (windows, macos, ubuntu), optional Dockerfile; a CI check that the git repo stays < 25 MB.
- **Accept:** fresh clone → `npm ci && video setup && video build examples/... --offline` succeeds with the network disabled after setup (using the committed frozen voice of the sample for hi).

## WP-12 Authoring assistant (outside build path) — *Sonnet*
- **Build:** `prompts/author_lesson.md`: a prompt that turns `inputs/draft_script.md` + `inputs/research_notes.md` (both produced with the prompt packs in `prompts/research/<book>/`, whose headings it can rely on) + chapter map into a **bilingual** `authoring/lesson.yaml`. It writes English first, then natural Hindi following ADR-012 conventions. Calcs take their `expect` values from the research notes' **Fact register**. It iterates against `video check` until there are 0 BLOCKERs; `video import-map` converts `chapter_map.md` → `chapter-map.json`.
- **Accept:** produces a full Ch. 4 `lesson.yaml` (en + hi) from `projects/hull-9e/chapters/ch04/inputs/` that passes `video check`; the human-readable `script_preview.<lang>.md` files are reviewed by the product owner.

## WP-14 Word alignment, ASR number check, audio polish (E4, E7) — *Sonnet*
- **Build:** sidecar `align` + `transcribe` with faster-whisper `large-v3-turbo` (int8, CPU; pinned revision; optional download); alignment JSON stored next to each frozen segment; inline cue syntax `{^highlight:target}` (fires at the next word's timestamp, falls back to the segment start); karaoke-style active-word caption option; ASR-MATCH with **number-aware matching in en and hi**; `audio-post` chain (high-pass, de-ess, optional ducked music bed).
- **Accept:** in the sample, a deliberately wrong spoken number (mock voice that says a different value) is caught by ASR-MATCH; inline cues land within ±2 frames of the word onset; loudness targets still pass with audio-post on.

## WP-15 3D scene template (E5, optional) — *Neon*
- **Build:** `surface_3d` template with `@remotion/three` (deterministic camera path, no physics, no random), driven by calc-generated grids only; `skills/threejs/` from CloudAI-X/threejs-skills.
- **Accept:** a term-structure surface for Ch. 4 renders deterministically (same frame → same hash) and passes the layout probe.

## WP-16 Shorts & thumbnails (E8, E9, optional) — *Neon*
- **Build:** `video shorts` cuts 60–90 s concept clips **from the approved master's IR** (re-rendered in 9:16 with the same frozen audio, not cropped); thumbnails per language via `renderStill`. Ideas from AgriciDaniel/claude-shorts; no code copied without review.
- **Accept:** refuses to run if the master is not packaged; every short passes Gate 3 checks.

---

## Prompt template for delegating a WP

```text
You are implementing <WP-id> of the lesson-forge project at C:\Users\YVMU\source\repos\lesson-forge.
Read, in order: AGENTS.md, docs/ARCHITECTURE.md, docs/LESSON_FORMAT.md, docs/QA_POLICY.md,
and the <WP-id> section of docs/WORK_PACKAGES.md. Implement only that WP.
Contracts in schemas/ and src/lesson/ir.ts are fixed; if you believe one must change, stop and
write the proposal to docs/proposals/<WP-id>.md instead of changing it.
Done = every "Accept" bullet demonstrated by an automated test or a command whose output you paste
into docs/BUILD_LOG.md. Run `npm run check` before finishing. Do not add dependencies beyond those
the WP names without justifying them in BUILD_LOG.md.
```
