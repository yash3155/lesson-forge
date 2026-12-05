# Rules for coding agents (Sonnet, Neon, others)

You are implementing one work package (WP) of `lesson-forge`. The architect reviews your diff against these rules.

## Before you write code
1. Read `docs/ARCHITECTURE.md`, `docs/LESSON_FORMAT.md`, `docs/QA_POLICY.md` and your WP in `docs/WORK_PACKAGES.md`. For anything visual, also read `skills/house-style.md` and the relevant curated skills in `skills/` (`docs/ENHANCEMENTS.md` §4). Upstream skills are advice; our contracts win.
2. Everything must work in **both English and Hindi** (ADR-012). Test with the bilingual example.
3. Implement **only** your WP. If you find a gap in another area, note it in `docs/BUILD_LOG.md`; do not fix it yourself.

## Hard rules
- **Contracts are fixed:** `schemas/*.json`, `src/lesson/ir.ts`, finding codes in `docs/QA_POLICY.md`. To change one, write `docs/proposals/<WP-id>.md` and stop.
- **No LLM calls** anywhere under `src/`. **No network** except `src/cli/setup*` and the online voice provider inside the voice stage (ADR-009). Builds must work with `--offline` once voices are frozen.
- **Never re-synthesize a frozen voice segment** and never mix voices within one language of a chapter.
- **Exact dependency versions** (`save-exact`). Every new dependency is justified in `docs/BUILD_LOG.md` (why, license, size). Prefer MIT/Apache-2.0/BSD/ISC.
- **Never modify user inputs**: `projects/**/inputs/**`, `projects/**/assets/user-provided/**`.
- **Cross-platform:** use `node:path`, never hard-code `/` or `\`; spawn binaries from the shared toolchain folder resolved by `src/core/paths.ts` (never from the repo, never from PATH); quote arguments with arrays, not shell strings.
- **Determinism:** no `Date.now()`, `Math.random()` or locale-dependent formatting in anything that feeds a hash, a frame or an audio file.
- **Numbers:** never format a number outside `src/math/format.ts`.
- **Modules import only "downward"** (ARCHITECTURE §5).
- **Keep the repo small (ADR-014):** never commit downloads, models, `node_modules`, rendered media, frozen voice (except the example's) or generated prompt output other than `prompts/research/`. Large test assets → store hashes, not files.
- **Copying from the donor** (`..\Video-Generator`, currently absent): optional; only files named in your WP; log each copy in `docs/DONOR_LOG.md`.

## Definition of done
- `npm run check` (lint + typecheck + tests) passes.
- Every "Accept" bullet of your WP is proven by a test, or by command output pasted into `docs/BUILD_LOG.md` under a heading with your WP id and date.
- New finding codes have one broken fixture each in `tests/fixtures/broken/`.
- Public functions have TSDoc only where behavior is not obvious.
