# Work packages (implementation plan for sub-agents)

The architect owns contracts (`schemas/`, the IR types below, ARCHITECTURE, DECISIONS) and reviews every work package (WP) before merge. Sub-agents implement exactly one WP at a time, following `AGENTS.md`.

Suggested agent per WP: **Sonnet** = Claude Sonnet 5.5 (careful TypeScript, logic, tests). **Neon** = Gemini 4 Neon (visual/front-end, multilingual, media experiments). These are suggestions; any capable agent can take any WP.

## Milestones

| Milestone | WPs | Demo that proves it |
| --- | --- | --- |
| **M1 — Static correctness** | WP-00, 01, 02, 03, 08a | `video check examples/hull-ch04-s4_2` passes. Every file in `tests/fixtures/broken/` fails with exactly its expected code. |
| **M2 — First section video** | S1, WP-04, 05, 06, 07, 09 | `video build` renders the §4.2 sample. Editing one `say` rebuilds one scene only. |
| **M3 — Full chapter, reviewed, packaged** | WP-08b, 10, 11, 12 | Full Hull Ch. 4 (10 sections) from `projects/hull-9e/chapters/ch04/inputs/` → packaged output, golden tests in CI. |

## Dependency graph

| WP | Needs |
| --- | --- |
| WP-00 | — |
| WP-01 | WP-00 |
| WP-02 | WP-01 |
| WP-03 | WP-02 |
| WP-08a | WP-01, WP-02, WP-03 |
| S1 (spike) | — (start on day 1) |
| WP-04 | WP-03, S1 |
| WP-05 | WP-04 |
| WP-06 | WP-01 |
| WP-09 | WP-06 |
| WP-07 | WP-05, WP-06, WP-09 |
| WP-08b | WP-07 |
| WP-10 | WP-08b |
| WP-11 | WP-10 |
| WP-12 | WP-08a only |

After WP-01 merges, WP-02, WP-06 and S1 can run **in parallel**.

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
- **Build:** `src/speech/text/`: display → spoken text: number formats per locale (en, hi), units, `[[term]]` → glossary `say`/term, lexicon (`config/lexicon/<lang>.yaml`) whole-word replacement, sentence splitting, NUM-LITERAL/NUM-WORDS/LEXICON/PACE findings.
- **Accept:** golden table tests (≥ 60 cases per language) e.g. `{ex4_1.Rc|pct:3}` → "nine point seven five eight percent"; "LIBOR" → lexicon form; no digits remain in spoken text.

## WP-08a `video check` command & findings report — *Sonnet*
- **Build:** wires WP-01..03 + template budgets (stub budgets until WP-06) into `video check <path|book chapter>`; prints a grouped human report and writes `build/ir/lesson.<lang>.ir.json` and `qa/check.json`; exit code 1 on BLOCKER.
- **Accept:** M1 demo.

## S1 Spike: TTS bake-off — *Neon* (time-boxed: 1 day)
- **Do:** Synthesize the §4.2 sample's spoken segments with Kokoro (en `af_heart`, `am_michael`; hi `hf_alpha`, `hm_omega`), Piper, and Edge (reference only). Measure: RTF on this laptop (CPU), segment-join naturalness, mispronunciations, determinism (same input → identical WAV hash?).
- **Deliver:** `docs/spikes/S1_TTS.md` with a recommendation and sample WAVs in `session` storage (not committed). Architect updates ADR-006.

## WP-04 Speech sidecar & TTS cache — *Neon*
- **Build:** `sidecar/` (Python, `uv` project, locked): `speech-sidecar synth --json` (batch of segments → WAV 48 kHz mono + measured duration), `info`, later `transcribe`. Node `src/speech/tts/` provider interface, `kokoro` + `mock` providers, cache keyed by (spoken text, voice, rate, model revision, lock hash).
- **Accept:** synth of all sample segments offline; second run is 100 % cache hits; the mock provider gives deterministic durations for CI.

## WP-05 Timeline, captions, chapter markers — *Sonnet*
- **Build:** segments + measured durations + inter-segment gap (config) + template intro/outro holds → `TimelineIR` (integer frames, rounding drift carried forward, never accumulated); cue frame = segment start − lead (150 ms, clamped to the scene start); SRT/VTT from display text (≤ 42 chars × 2 lines, split at clause boundaries); `chapters.txt`.
- **Accept:** total frames = Σ durations within 1 frame; property test: no cue outside its scene; captions cover every speech segment.

## WP-06 Renderer & template kit v1 — *Neon*
- **Build:** `src/render/` `Renderer` interface + Remotion adapter; theme tokens (1 dark theme, `@fontsource` fonts only); KaTeX component; reveal/highlight/clear driven by `TimelineIR.cues`; the 11 templates in `schemas/lesson.schema.json`, each with Zod props, **budgets**, `finalState`, and a stable `templateVersion`; "Illustrative example" badge; "Beyond the book" tag for external sources.
- **Accept:** Remotion Studio shows every template with the example's props; budgets exported for WP-08a; no network fonts; deterministic frames (render the same frame twice → identical PNG hash).
- **Donor:** `..\Video-Generator\src\remotion\`, `src\theme\`, `docs\DECISIONS.md` D-017.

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
- **Build:** refuses on unwaived BLOCKER/HIGH; copies mp4, srt/vtt, `chapters.txt`, `sources.json` (from `sources` + per-scene usage), QA report into `output/`; writes a `manifest.json` with every input hash and the toolchain lock hash.
- **Accept:** a re-run with no changes is a no-op; manifest reproduces the build.

## WP-11 Golden tests, CI, setup/bundle, container — *Sonnet*
- **Build:** `video setup` (all downloads in TOOLCHAIN, checksums, proxy, `--bundle`/`--from`), golden render test of the sample (mock TTS for CI, Kokoro locally), GitHub Actions matrix (windows, macos, ubuntu), optional Dockerfile.
- **Accept:** fresh clone → `npm ci && video setup && video build examples/...` with the network disabled after setup.

## WP-12 Authoring assistant (outside build path) — *Sonnet*
- **Build:** `prompts/author_lesson.md`: a prompt that turns `inputs/draft_script.md` + `inputs/research_notes.md` + chapter map into `authoring/lesson.yaml`, iterating against `video check` until there are 0 BLOCKERs; `video import-map` converting `chapter_map.md` → `chapter-map.json`.
- **Accept:** produces a full Ch. 4 `lesson.yaml` from `projects/hull-9e/chapters/ch04/inputs/` that passes `video check`; the human-readable `script_preview.md` is reviewed by the product owner.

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
