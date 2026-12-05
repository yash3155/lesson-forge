# New Modular Chapter Video Project — Blueprint

## Purpose

Build a separate, clean project that turns manually prepared, source-grounded chapter material into one clear video lesson for the entire chapter. Use the existing OpenLectern repository only as a donor/reference for proven components; do not treat it as the new project's home and do not copy its complexity wholesale.

The user manually gathers material from NotebookLM/Gemini web UI and supplies the research packet and draft script. The new project validates and organizes those inputs, prepares the scene/visual/audio data, renders on request, and gives one consolidated review report. Keep the workflow modular so a change in research, narration, visuals, audio, or rendering only rebuilds what depends on that change.

## Learning and video requirements

- Make one coherent whole-chapter lesson. Section numbers are navigation points within the lesson, not separate videos.
- For each new concept, orient the learner: where we are, why the concept matters, what problem it solves, and how it connects to what came before and what comes next.
- Start with a concrete situation or example. Explain the intuition before introducing unfamiliar terminology, abbreviations, or notation.
- Define each term, symbol, unit, and convention when it first matters. Never assume that a beginner already understands terms such as zero rate, LIBOR, par yield, or RM.
- Explain formulas from the underlying relationship. Show a clean, readable formula on screen as the narrator explains it; reveal symbols, substitutions, and calculations in sync. Do not make the learner decode a string of spoken symbols without a matching visual.
- Work calculations step by step, with assumptions, units, compounding conventions, and arithmetic checked. Label hypothetical examples. Ground textbook claims in the supplied book/source notes and keep external context distinct.
- Keep the scene connected to the spoken teaching: the relevant value, diagram, timeline, or formula should appear before or when it is discussed, not several seconds later.
- Preserve equivalent teaching depth in every requested language, with natural localized phrasing rather than literal symbol-by-symbol translation.

## Suggested project layout

```text
new-video-project/
  README.md
  AGENTS.md
  package.json
  config/
    defaults.json
    schemas/
  docs/
    WORKFLOW.md
    TEACHING_STANDARD.md
    QA_POLICY.md
    TOOLCHAIN.md
  src/
    cli/
    ingest/
    validate/
    authoring/
    audio/
    render/
    qa/
    packaging/
  skills/
    motion-design/
    threejs/
    ffmpeg/
  projects/
    <book-id>/
      chapter-map.json
      chapters/
        ch01/
          inputs/
            research_notes.md
            research_sources.json
            draft_script.md
          authoring/
            lesson_spec.json
            teaching_script.json
            storyboard.json
          assets/
            user-provided/
            generated/
          build/
            audio/
            scenes/
          qa/
            report.json
            report.md
          output/
            chapter_video_<language>.mp4
```

Keep inputs, generated intermediates, and final outputs separate. Never overwrite the user's research, draft, or original media. Store source URLs, book section/page references, and rights notes with the source packet.

## Chapter workflow

1. **Project setup** — Read the chapter map and project configuration. Confirm the assigned chapter sections, edition, language, aspect ratio, output location, and whether rendering is requested. Treat any explicitly supplied duration as a soft estimate only; by default, let the lesson run as long as needed for clear teaching, without padding or a chapter-length cap.
2. **Manual research handoff** — The user saves the NotebookLM/Gemini research packet and draft script under that chapter's `inputs/`. Keep source links and book page/section references with claims. Missing or contradictory facts are flagged rather than guessed.
3. **One-pass input audit** — Check scope, citations, definitions, formula assumptions, example calculations, units, terminology, and coverage across the full chapter. Return one grouped report of missing or conflicting items.
4. **Normalize to lesson data** — Convert the approved source notes and draft into a typed lesson specification and scene-ready teaching script. Preserve the user's approved meaning; do not rewrite it repeatedly to satisfy stylistic heuristics.
5. **Plan visuals and timing** — Create a storyboard and visual cues aligned to the narration. Use simple diagrams and charts by default; add custom 3D only when it helps explain a real spatial or mechanical idea.
6. **Freeze content for production** — Save a content/version fingerprint. If the user wants to inspect the script or storyboard, stop here. Do not synthesize audio or render before the requested approval point.
7. **Build audio and scenes** — Synthesize speech, align cues, prepare visuals, and cache each output by its actual inputs. An unchanged chapter section/scene should not be rebuilt when another scene changes.
8. **Render the chapter master** — Use one chosen primary renderer. Produce the complete chapter video in one continuous lesson, with optional language variants as separate full-length files.
9. **One consolidated review** — Review the rendered chapter as a learner experience and inspect content grounding, math, narration, formula legibility, timing, captions, visual layout, audio, and file integrity in one report.
10. **One correction batch** — Fix confirmed blockers and high-impact learner-facing issues together, rebuild only affected outputs, and issue a delta report. Medium/low heuristic findings are advisory; they do not trigger repeated repair loops unless confirmed as real problems.
11. **Package** — Place the final video, captions, chapter markers, source manifest, and QA report in the chapter's output folder. Create shorts only when separately requested and only from the approved master.

## Minimal commands to aim for

The exact command names can be chosen during implementation. Keep the user-facing flow short and predictable:

```text
video check <book> <chapter>       # validate inputs and local tools; no rendering
video prepare <book> <chapter>     # produce lesson data, script, storyboard, and preview assets
video build <book> <chapter>       # audio and final chapter video, only when requested
video review <book> <chapter>      # one consolidated QA report
video package <book> <chapter>     # package approved deliverables
```

The default command should never silently run the entire pipeline through rendering. Show the planned outputs and stop at the requested stage.

## QA policy: keep it useful and bounded

### Stop the build for

- Invalid or missing required input/schema fields.
- Missing source support for a material factual or financial claim.
- Incorrect formula, assumptions, units, or checked arithmetic.
- Missing chapter section coverage or a broken instructional dependency.
- Narration that changes the meaning or omits a key explanation.
- Formula/visual absent, unreadable, or materially out of sync with the explanation.
- Corrupt, incomplete, silent, or otherwise unusable output media.

### Report without automatically blocking for

- A heuristic style preference that does not confuse the learner.
- A medium or low warning not confirmed by reviewing the actual output.
- Optional improvements that do not change correctness, comprehension, accessibility, or technical usability.

Use automated checks for deterministic facts (schemas, arithmetic, file validity, duration, cue bounds, loudness, missing captions). Use a single human-facing review for teaching quality and learner comprehension. Do not make the system rewrite a script just because an automated rubric disagrees with a valid teaching choice.

## Tool roles from the reference image

The image is a menu of different types of tools, not one stack that should all run at once. Use the relevant capability for a concrete need and keep overlapping tools optional.

| Image item | Intended role in the new project | Adoption rule |
| --- | --- | --- |
| `yt-dlp` | Retrieve user-selected media for which the project owner has reuse rights | Optional asset-ingest adapter. Save source URL and rights/ license note. No access-control bypassing or unlicensed reuse. |
| OpenAI Whisper | Speech-to-text for transcript, caption, and narration comparison | Optional local transcription/QA adapter. Run only on generated or authorized audio. |
| FFmpeg Skill (first entry) | Agent guidance and utilities for FFmpeg media work | Review and selectively adapt useful commands; the core project should call FFmpeg deterministically. |
| Claude FFmpeg Skill (second entry) | Another agent workflow for FFmpeg | Alternative reference; do not install both overlapping skills by default. |
| Ghost Editor | Optional manual editing/review interface | Evaluate only after the chapter master pipeline works. Keep it outside the critical build path. |
| Claude Shorts | Optional short-form repurposing | Post-production only, after approval of the whole chapter. Never make shorts the default chapter output. |
| Three.js Skills (entry 7) | Guidance for 3D/WebGL scenes | Optional visual module for concepts where 3D materially aids understanding. |
| Three.js Skills (entry 8) | A second Three.js skill pack | Compare with entry 7 and select one only if needed; avoid duplicated skill instructions. |
| Motion Skills (entry 9) | General motion-design craft | Prefer a small curated project-owned set of rules that fits the chosen renderer. |
| Motion Skills (entry 10) | Another motion-graphics pack | Candidate/reference only; adopt a specific skill when it fills a known gap. |
| Motion Skills (entry 11) | Another motion-graphics pack | Candidate/reference only; do not load every motion pack for every task. |
| MotionClone (entry 12, as shown) | Motion transfer from a reference | Isolated experiment only; use only if reference-motion transfer becomes a real requirement. |
| MotionClone (entry 13) | Another MotionClone listing/implementation | Verify the exact repository from the image before adoption; keep separate from normal rendering. |
| HyperFrames | Alternative HTML-to-video/editor workflow | Prototype separately against a representative lesson. Do not run alongside the main renderer unless it proves a measured advantage. |
| Awesome Skills | Index for discovering skills | Discovery only. Review each candidate's code, license, maintenance, platform needs, and data behavior before adoption. |

The screenshot is not precise enough to establish every repository URL. Verify the exact repository names from the image before installing any item. Do not assume that a skill pack is a runtime dependency or that “free” means unrestricted commercial use.

## Recommended implementation order

1. Create the clean project skeleton and a written input/output contract.
2. Implement input schemas and the one-pass research/script audit.
3. Implement chapter-wide lesson/script/storyboard conversion, keeping source references attached to claims and formulas.
4. Add one renderer and one visual component system; reuse only proven, portable components from OpenLectern.
5. Add audio generation, caching, and local transcription QA.
6. Add one consolidated QA report and one correction/delta cycle.
7. Prototype optional modules (Three.js, yt-dlp, editor, shorts, HyperFrames, motion-transfer) only when there is a clear chapter use case.

Do not start by importing all 15 repositories. First make the simplest complete whole-chapter pipeline reliable; then add optional modules one at a time without making them mandatory for ordinary chapters.

