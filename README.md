# lesson-forge

Turn a **source-grounded lesson script** into a **complete, narrated, formula-accurate chapter video in English and Hindi**, reproducibly, on any personal computer after a one-time dependency download.

> **Personal-use project.** Built for one person producing study videos on their own machine. Third-party components keep their own licenses; see [`docs/THIRD_PARTY.md`](docs/THIRD_PARTY.md).
>
> Status: **architecture / brainstorming phase**. No production code yet. Implementation is split into work packages for sub-agents; see [`docs/WORK_PACKAGES.md`](docs/WORK_PACKAGES.md).

## The idea in one paragraph

Most "AI video" pipelines generate content and then run long lists of QA checks after the fact. They then loop: rewriting, re-rendering and re-checking. `lesson-forge` inverts that. The author writes **one typed lesson file** (`lesson.yaml`) in which narration, formulas, calculations, definitions, visual cues and sources live **together**. Every number that is spoken or shown is **computed** from declared inputs and cross-checked against the textbook value. Every visual cue is placed **at a narration boundary**, and timing comes from **measured audio**, not estimates. Every template **rejects content that will not fit** before anything renders. The build needs no LLM and uses pinned tools. Voices are the best available per language: Kokoro `af_heart` (English, offline) and Microsoft `hi-IN-SwaraNeural` (Hindi). Each sentence is voiced **once and frozen**, so a voice service changing later cannot alter a finished video. Most "QA issues" therefore become **compile errors** that are caught in seconds by `video check`, instead of defects found in a finished video.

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
