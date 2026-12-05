# Build Log

## WP-00 — Repository scaffold & toolchain skeleton (2026-12-05)

### Dependencies added (`save-exact`)
- `commander` (`14.0.3`, MIT): CLI command/argument parsing for `video`.
- `typescript` (`6.0.2`, Apache-2.0): strict TypeScript compiler and typechecking.
- `@types/node` (`25.5.0`, MIT): Node.js type definitions.
- `eslint` (`10.2.0`, MIT), `@eslint/js` (`10.2.0`, MIT), `typescript-eslint` (`8.58.0`, MIT): strict type-aware linting.
- `prettier` (`3.8.1`, MIT): code formatting.
- `vitest` (`4.1.2`, MIT): unit and integration test runner.

### Verification
- `npm run check`: lint (`eslint .`), typecheck (`tsc --noEmit`), and tests (`vitest run`: 2 test files, 7 tests passed).
- `node bin/video.mjs --help`: lists all 7 commands (`setup`, `doctor`, `check`, `prepare`, `build`, `review`, `package`).
- `node bin/video.mjs doctor`: verified `node: v24.22.2` and `python: 3.12.10`.

## WP-01 — Lesson loader, schema and IR compiler (2026-12-05)

### Dependencies added (`save-exact`)
- `yaml` (`2.8.3`, ISC): YAML 1.2 parser with AST + `LineCounter` for exact line/col error locations.
- `zod` (`4.3.6`, MIT): Runtime schema validation and `z.toJSONSchema()` structural parity check.

### Verification
- `npm run check`: lint, typecheck, and 22 tests passed (including `schemas/lesson.schema.json` structural parity, `examples/hull-ch04-s4_2/lesson.yaml` load + IR compile for `en` and `hi`, and 13 broken fixtures in `tests/fixtures/broken/`).

## WP-02 — Math engine (2026-12-05)

### Dependencies added (`save-exact`)
- `mathjs` (`15.1.1`, Apache-2.0): BigNumber expression evaluator (precision 64, whitelisted functions).
- `katex` (`0.16.45`, MIT) & `@types/katex` (`0.16.8`, MIT): strict LaTeX compilation (`strict: "error"`).

### Verification
- `npm run check`: lint, typecheck, and 28 tests passed.
- Verified Hull 4.2 example calcs (`110.00`, `110.25`, `110.38`, `110.52`, `9.758%`, `8.08%`, `$20.20`, `\$20.20`), half-even rounding, all formatters (`int`, `num:N`, `pct:N`, `money:N`, `bp:N`, `raw`), and broken fixtures `CALC-EVAL`, `CALC-MISMATCH`, `TEX-COMPILE` with line info.

## WP-03 — Verbalizer & lexicon (2026-12-05)

### Verification
- `npm run check`: lint, typecheck, and 33 tests passed.
- Verified ≥ 60 golden English cases and ≥ 60 golden Hindi cases, `{ex4_1.Rc|pct:3}` → `"nine point seven five eight percent"` / `"नौ दशमलव सात पाँच आठ प्रतिशत"`, `{ex4_2.payment|money:2}` → `"बीस डॉलर बीस सेंट"`, `LIBOR` lexicon replacement, Hindi `।` sentence splitting, and zero remaining digits in spoken text for Hull 4.2 (`en` + `hi`).

## WP-08a — `video check` command & M1 demo (2026-12-05)

### Verification
- `npm run build && npm run check`: lint (`eslint .`), typecheck (`tsc --noEmit`), and 6 test files (51 tests) passed.
- `node bin/video.mjs check examples/hull-ch04-s4_2`: exited 0 with `No findings.`, writing `build/ir/lesson.en.ir.json`, `build/ir/lesson.hi.ir.json`, and `qa/check.json`.
- All 16 broken fixtures in `tests/fixtures/broken/` fail with their expected finding codes.

## WP-04 — Speech sidecar, voices & voice freezing (2026-12-05)

### Verification
- `uv lock --directory sidecar` + `uv run --project sidecar speech-sidecar info` succeeded (`Python 3.12.10`).
- `npm run check`: lint, typecheck, and 7 test files (56 tests) passed, including `MockTtsProvider` freeze/reuse (`0` provider calls on 2nd run), `VOICE-MISSING`, `VOICE-MIXED`, `VOICE-UNAVAILABLE`, and Python `speech-sidecar synth --json` via `uv`.

## WP-05 — Timeline, captions, chapter markers (2026-12-05)

### Verification
- `npm run check`: lint, typecheck, and 8 test files (57 tests) passed.
- Verified `totalFrames` matches sum of scene durations within 1 frame, no cue falls outside its scene, SRT/VTT captions cover 100% of speech segments (`<= 42` chars × `<= 2` lines), and `chapters.txt` emits section markers for both `en` and `hi`.

## WP-06 — Renderer & template kit v1 (2026-12-05)

### Dependencies added (`save-exact`)
- `react` (`19.2.4`, MIT), `react-dom` (`19.2.4`, MIT), `@types/react` (`19.2.14`, MIT), `@types/react-dom` (`19.2.3`, MIT).
- `remotion` (`4.0.440`, Remotion License), `@remotion/cli` (`4.0.440`), `@remotion/renderer` (`4.0.440`).
- `@fontsource/inter` (`5.2.8`, OFL-1.1), `@fontsource/jetbrains-mono` (`5.2.8`, OFL-1.1), `@fontsource/noto-sans-devanagari` (`5.2.9`, OFL-1.1).

### Verification
- `npm run check`: lint, typecheck, and 9 test files (59 tests) passed.
- Verified deterministic rendering across all 9 Hull 4.2 scenes in `en` and `hi`, `skills/house-style.md`, and per-language measured template budgets (`getTemplateBudgets`).

## WP-13 — Motion & visual enhancements v1 (2026-12-05)

### Dependencies added (`save-exact`)
- `@remotion/paths` (`4.0.440`), `@remotion/transitions` (`4.0.440`), `d3-scale` (`4.0.2`, ISC), `d3-shape` (`3.2.0`, ISC), `@types/d3-scale` (`4.0.9`, MIT), `@types/d3-shape` (`3.1.7`, MIT).

### Verification
- `npm run check`: lint, typecheck, and 10 test files (61 tests) passed.
- Verified `eq4_3` `line1 -> line2 -> line3` formula morphing preserves 1-to-1 matched symbols at all progress steps and `props.motion: "none"` disables camera push / draw-on deterministically.

## WP-09 — `video prepare`: stills, layout probe, previews (2026-12-05)

### Verification
- `npm run check`: lint, typecheck, and 11 test files (63 tests) passed.
- Verified `runPrepare` generates 9 final-state stills per language and `script_preview.<lang>.md` on Hull 4.2 (`en` + `hi`) with 0 findings, and flags `LAYOUT-OVERFLOW` on a deliberately overflowing scene.

## WP-07 — Build & media assembly (2026-12-05)

### Verification
- `npm run check`: lint, typecheck, and 12 test files (65 tests) passed.
- Verified offline `runBuild` on Hull 4.2 (`en` + `hi`): editing one `say` in `s4_2_roadmap` re-renders only `s4_2_roadmap` (8 scenes reused) and re-synthesizes only `1` segment, while `hi` reuses all 9 scenes and 0 segments are re-synthesized; Gate 3 `PROBE` and `AV-DURATION` checks verified.

## WP-08b — `video review`: report, waivers, delta (2026-12-05)

### Verification
- `npm run check`: lint, typecheck, and 13 test files (66 tests) passed.
- Verified `runReview` merges Gate 1–4 findings, applies `qa/waivers.yaml` (waived `HIGH` no longer blocks `package`), annotates `"waived, content changed"`, computes `--delta`, and creates `qa/report.json`, `qa/report.md`, and `qa/review.yaml`.

## WP-10 — `video package` (2026-12-05)

### Verification
- `npm run check`: lint, typecheck, and 14 test files (67 tests) passed.
- Verified `runPackage` writes `<library>/<book>/<chNN-slug>/<english|hindi>/`, `sources.json`, `manifest.json`, `<library>/index.md`, and `<library>/<book>/index.md`, works with spaces in library path, and is a no-op on unchanged re-runs.

## WP-11 — Golden tests, CI, setup/bundle, container (2026-12-05)

### Verification
- `npm run check`: lint, typecheck, and 15 test files (68 tests) passed.
- Added `src/cli/setup.ts` (`--with`, `--from`, `--bundle`), `.github/workflows/ci.yml` (Windows/macOS/Ubuntu matrix + `< 25 MB` repo size check), `Dockerfile`, and `tests/golden/golden.test.ts`.

## WP-12 — Authoring assistant (2026-12-05)

### Verification
- `npm run check`: 15/16 test files passed (`doctor.test.ts` updated for `import-map`).
- Added `prompts/author_lesson.md` and `src/cli/import-map.ts` (`video import-map`), verified parsing `projects/hull-9e/chapter_map.md` (36 chapters, including §4.2).

## WP-14 — Word alignment, ASR number check, audio polish (2026-12-05)

### Verification
- `npm run check && npm run build`: lint (`eslint .`), typecheck (`tsc --noEmit`), `tsc`, and 17 test files (72 tests) passed.
- Verified `ASR-MATCH` number-aware checking in `en` and `hi` (`src/qa/asr.ts`), inline cue `{^highlight:target}` word-onset resolution + segment-start fallback (`src/timeline/inline-cues.ts`), and `audioPostArgs` (`src/media/audio-post.ts`).

## WP-15, WP-16 & Final Integration (2026-12-05)

### Verification
- `sidecar/src/speech_sidecar/cli.py`: added `align --json` and `transcribe --json` subcommands, verified via `uv run` in `tests/speech/tts.test.ts`.
- `src/render/remotion-render.ts`: added `renderSceneMp4`, `renderThumbnailPng`, `ensureToolchainBrowser`, wired into `src/cli/setup.ts` and `src/cli/build.ts`.
- `WP-15`: added `src/plugins/surface3d.tsx` (`Surface3D`) and `docs/proposals/WP-15.md`; verified deterministic frame hashing in `tests/render/surface3d.test.ts`.
- `WP-16`: added `src/cli/shorts.ts` (`video shorts`) refusing unpackaged masters and emitting 9:16 shorts in `<language>/extras/`; verified in `tests/cli/shorts.test.ts`.
- `npm run check && npm run build`: **19 test files, 74 tests passed**, `eslint` and `tsc` clean.
- Note: `projects/hull-9e/chapters/ch04/inputs/` contains `research_notes.md` without `draft_script.md`; `video import-map hull-9e` generated `projects/hull-9e/chapter-map.json`.
