# lesson-forge

Turn a **source-grounded lesson script** into a **complete, narrated, formula-accurate chapter video in English and Hindi**, reproducibly, on any personal computer after a one-time dependency download.

> **Personal-use project.** Built for one person producing study videos on their own machine. Third-party components keep their own licenses; see [`docs/THIRD_PARTY.md`](docs/THIRD_PARTY.md).
>
> Status: **architecture / brainstorming phase**. No production code yet. Implementation is split into work packages for sub-agents; see [`docs/WORK_PACKAGES.md`](docs/WORK_PACKAGES.md).

## The idea in one paragraph

Most "AI video" pipelines generate content and then run long lists of QA checks after the fact. They then loop: rewriting, re-rendering and re-checking. `lesson-forge` inverts that. The author writes **one typed lesson file** (`lesson.yaml`) in which narration, formulas, calculations, definitions, visual cues and sources live **together**. Every number that is spoken or shown is **computed** from declared inputs and cross-checked against the textbook value. Every visual cue is placed **at a narration boundary**, and timing comes from **measured audio**, not estimates. Every template **rejects content that will not fit** before anything renders. The build needs no LLM and uses pinned tools. Voices are the best available per language: Kokoro `af_heart` (English, offline) and Microsoft `hi-IN-SwaraNeural` (Hindi). Each sentence is voiced **once and frozen**, so a voice service changing later cannot alter a finished video. Most "QA issues" therefore become **compile errors** that are caught in seconds by `video check`, instead of defects found in a finished video.

## Produce a chapter video from the command line (macOS and Windows)

No IDE, editor, or GUI is required. Every step below works from Terminal on macOS (Apple Silicon `darwin-arm64` or Intel `darwin-x64`) or Command Prompt on Windows (`win32-x64`) using a keyboard and screen reader.

1. Confirm you are in the `lesson-forge` repository root directory (the folder containing `package.json`).
2. Ensure Node.js 22 LTS (or `>=22 <27`) is installed and local npm dependencies (`node_modules`) are present.
3. Ensure `dist/` is compiled by running `npm run build` once after cloning or updating source files.
4. Provision the offline toolchain outside the repository once per machine before running production:
   - On Windows (`win32-x64`), `ffmpeg`, `ffprobe`, and Remotion's Chrome Headless Shell must exist in `%LOCALAPPDATA%\lesson-forge` (or `node_modules\.remotion`).
   - On macOS (`darwin-arm64` or `darwin-x64`), a fresh Mac cannot render without prerequisites. Note that `toolchain.lock.json` currently has `"items": {}` and does not yet include macOS download entries. Before running offline production on a Mac:
     1. Place macOS `ffmpeg` and `ffprobe` binaries (matching `darwin-arm64` or `darwin-x64`) in `~/Library/Caches/lesson-forge/bin/` and make them executable (`chmod +x ~/Library/Caches/lesson-forge/bin/ffmpeg ~/Library/Caches/lesson-forge/bin/ffprobe`), **or** install a Mac-compatible offline bundle with `node ./bin/video.mjs setup --from <offline-bundle-dir>`.
     2. Place Remotion's `chrome-headless-shell` (`mac-arm64` or `mac-x64`) in `~/Library/Caches/lesson-forge/browser/chrome-headless-shell/<version>/` (or run `node ./bin/video.mjs setup --with browser` once while online, or set `REMOTION_BROWSER_EXECUTABLE`).
5. Ensure the chapter has frozen voice segments under `projects/<book>/chapters/<chapter>/voice/en/` (and `voice/hi/` if producing Hindi). Production is offline by default and will not synthesize or download audio.
   - If you are on a fresh Mac without copied `voice/en/` files, install the local Python speech sidecar once (`uv sync --project sidecar --extra kokoro` with the Kokoro model in `~/Library/Caches/lesson-forge/models/`), then pass `--synth-local` so English Kokoro voices are synthesized and frozen **100% locally** without any network or AI calls:
     `./scripts/produce-chapter-mac.sh hull-9e ch04 --synth-local`
6. Run the single production command, replacing `<book>` and `<chapter>` with your target project (for example `hull-9e` and `ch04`):

```text
npm run produce:chapter -- --book hull-9e --chapter ch04
```

On macOS Terminal, you can also use the wrapper script (make it executable once with `chmod +x scripts/produce-chapter-mac.sh`):

```text
./scripts/produce-chapter-mac.sh hull-9e ch04
```

### Step-by-step macOS dependency check and run (Terminal)

Run these numbered commands in Terminal from the `lesson-forge` folder to verify every Mac dependency before running the script:

1. Confirm you are in the repository root (`package.json` exists):
   `ls package.json`
2. Check your Mac architecture (`arm64` for Apple Silicon or `x86_64` for Intel) and Node.js version (must be `v22.x` to `v26.x`):
   `uname -m && node -v`
3. Check that local npm packages and the compiled CLI exist (if `dist/` is missing, build it offline with `npm run build`):
   `ls -d node_modules dist/src/cli/index.js`
4. Check that macOS `ffmpeg` and `ffprobe` are installed and executable in the shared Mac toolchain folder:
   `~/Library/Caches/lesson-forge/bin/ffmpeg -version && ~/Library/Caches/lesson-forge/bin/ffprobe -version`
5. Check that Remotion's Chrome Headless Shell for macOS exists locally (or `REMOTION_BROWSER_EXECUTABLE` is set):
   `ls ~/Library/Caches/lesson-forge/browser/chrome-headless-shell` (or `ls node_modules/.remotion/chrome-headless-shell`)
6. Check that your chapter has either `authoring/lesson.yaml` or `inputs/draft_script.md`, plus frozen English voice files:
   `ls projects/<book>/chapters/<chapter>/inputs/draft_script.md projects/<book>/chapters/<chapter>/voice/en/voice.lock.json`
   *(If you also want Hindi output, verify `inputs/draft_script.hi.md` and `voice/hi/voice.lock.json` exist too.)*
7. Make the Mac wrapper script executable once and run it for your chapter:
   `chmod +x scripts/produce-chapter-mac.sh && ./scripts/produce-chapter-mac.sh <book> <chapter>`

7. Read the plain-text stage log. It prints your detected platform and architecture (for example `Platform: darwin-arm64` or `Platform: win32-x64`), then runs Stages 0 through 8 in order:
   - Stage 0: Offline preflight (Node, dependencies, `toolchain.lock.json`, `ffmpeg`, `ffprobe`, Remotion browser)
   - Stage 1: Locate and validate chapter script (`authoring/lesson.yaml` or `inputs/draft_script.md`, plus optional `inputs/draft_script.hi.md`)
   - Stage 2: Prepare machine-readable lesson data
   - Stage 3: Run static checks
   - Stage 4: Prepare layouts and verify safe areas
   - Stage 5: Build timeline and verify frozen voice segments
   - Stage 6: Render and mux chapter video
   - Stage 7: Run media review and package result
   - Stage 8: Output paths (prints `Output (en): <path>` and, if Hindi is present, `Output (hi): <path>`)
8. Locate your finished videos in the common library folder (default `~/Videos/lesson-forge-library/<book>/<chNN-slug>/english/` and `hindi/`).
9. Resume after a failure by fixing only the reported missing prerequisite, missing script field, or missing voice segment, then re-run the exact same command. Existing caches (`build/cache`, `build/scenes`, frozen `voice/`, and `manifest.json`) are reused automatically so only changed stages rebuild.

## Minimal script-only format (`inputs/draft_script.md`)

If a chapter does not yet have `authoring/lesson.yaml`, place an English script at `projects/<book>/chapters/<chapter>/inputs/draft_script.md` (and an optional Hindi script at `inputs/draft_script.hi.md`). Each scene must declare explicit fields; the converter never invents financial facts, calculations, values, sources, or Hindi translations:

1. Start sections with `## <number> <section title>`.
2. Start each scene with `### Scene <N>: <scene title>`.
3. Add `TEMPLATE: <template_id>` (for example `concept_card`, `definition_card`, `formula_derivation`, `worked_example`, `comparison_table`, `misconception_split`, `roadmap`, `recap`).
4. Add `DEFINES: <comma-separated terms or none>`.
5. Add `SHOW:` followed by numbered visual items (`1. Text: ...`, `1. Question: ...`, `1. Table row: col1 | col2`, or `1. \`\`\`latex ... \`\`\``).
6. For `worked_example` scenes, add a `CALC:` block with explicit `inputs:`, `expr:`, and `expect:`.
7. Add `SAY:` followed by the spoken narration using `[SHOW 1]`, `[SHOW 2]` cue markers.
8. Add `SOURCE: [<citation>]` on every scene.

## User-facing flow

```text
# 0. Research (manual, once per chapter): open prompts/research/<book>/chNN-<slug>.md,
#    paste its prompts into NotebookLM (or any RAG), save answers to projects/<book>/chapters/chNN/inputs/
video setup                         # once per machine: download pinned toolchain OUTSIDE the project
video doctor                        # verify toolchain + checksums, offline
video check   <book> <chapter>      # static validation of lesson.yaml (en + hi) — no audio, no render (seconds)
video prepare <book> <chapter>      # layout stills + storyboard preview + script preview (no audio)
video build   <book> <chapter>      # voice (frozen) + timeline + render + mux, per language, incremental
video review  <book> <chapter>      # one consolidated QA report + contact sheet
video package <book> <chapter>      # → <library>/<book>/<chNN-slug>/english|hindi/
```

All finished videos land in **one common library folder** (default `~/Videos/lesson-forge-library`), organised as book → chapter → `english` / `hindi`. The git repository stays around **20 MB**: Remotion's browser, ffmpeg, voice models and videos are downloaded or written **outside** the project (see `docs/TOOLCHAIN.md` → *Disk footprint*).

No command silently runs past the stage you ask for.

## Repository map

| Path | What |
| --- | --- |
| `docs/ARCHITECTURE.md` | **Start here.** System design, principles, data flow, module boundaries. |
| `docs/LESSON_FORMAT.md` | The `lesson.yaml` authoring format (the single source of truth). |
| `docs/QA_POLICY.md` | Gates, what blocks, what is advisory, waivers. |
| `docs/TOOLCHAIN.md` | "Download once, run anywhere": pinning, offline, proxy, upgrades. |
| `docs/TEACHING_STANDARD.md` | Pedagogy rules and how the format enforces them. |
| `docs/ENHANCEMENTS.md` | Video-improvement plugins: verdict on the 15 tools from the reference image, and the roadmap. |
| `docs/THIRD_PARTY.md` | Licenses and personal-use notes. |
| `docs/DECISIONS.md` | Architecture decision records (ADRs). |
| `docs/WORK_PACKAGES.md` | Implementation plan, split for sub-agents, with acceptance criteria. |
| `docs/OPEN_QUESTIONS.md` | Items still open for the product owner. |
| `docs/reference/` | Original blueprint and inputs that shaped this design. |
| `schemas/lesson.schema.json` | Contract for `lesson.yaml` (draft v1). |
| `config/` | Defaults, voices (`voices.yaml`) and pronunciation lexicons (en, hi). |
| `examples/` | Worked bilingual (en + hi) example lesson (Hull 9e §4.2), used as the first fixture. |
| `projects/<book>/` | Real book/chapter workspaces (inputs → authoring → voice → build). |
| `prompts/research/<book>/` | **Copy-paste NotebookLM / RAG prompt packs, one per chapter** (all 36 Hull chapters). |
| `tools/gen_research_prompts.py` | Regenerates the prompt packs from any chapter map (stdlib Python). |
| `AGENTS.md` | Rules every coding sub-agent must follow. |
