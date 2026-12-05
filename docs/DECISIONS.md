# Architecture decisions

Format: context → decision → consequences. Status: **Accepted** unless marked otherwise. A sub-agent that needs to deviate proposes a new ADR; it does not silently change behavior.

## ADR-001 New clean repository; OpenLectern is a donor only
- Context: The donor (`..\Video-Generator`) works but carries 49 checks, an LLM repair loop and 15 stages.
- Decision: Start clean. Copy individual **files** from the donor only when a work package names them. Record each copy in `docs/DONOR_LOG.md` with the source path and the changes made.
- Consequences: Smaller surface; proven pieces (Remotion conventions, ffmpeg wrappers, KaTeX setup, backslash lessons) are reused deliberately.
- Update (5 Dec 2026): the donor folder is **no longer present** at `..\Video-Generator`. All specifications in this repository are self-contained. "Donor" lines in work packages are optional hints, used only if a copy of OpenLectern is available.

## ADR-002 Correct by construction over post-hoc QA
- Decision: Numbers are computed, formulas are data, timing is measured and templates have budgets (ARCHITECTURE §3). QA confirms; it does not drive rewrites.
- Consequences: The authoring format is stricter; the reward is that most defects surface in `video check` within seconds.

## ADR-003 YAML as the authored format, JSON for IR
- Decision: `lesson.yaml` is authored; `build/ir/*.json` is generated. LaTeX lives in single-quoted or literal YAML scalars.
- Consequences: Eliminates the swallowed-backslash bug class; line numbers from the YAML parser feed findings.

## ADR-004 TypeScript/Node core + Python speech sidecar
- Context: The best offline multilingual TTS (Kokoro-82M, including Hindi via espeak-ng G2P) and ASR (faster-whisper) are Python-native. Rendering (Remotion/KaTeX) is JS-native.
- Decision: Node ≥ 22 core. A Python ≥ 3.11 sidecar, pinned through `uv.lock`, exposes `synth`, `transcribe` and `info` via JSON over stdin/stdout.
- Consequences: Two runtimes, but a narrow and testable boundary. `setup` installs both.

## ADR-005 Segment-level TTS; cues at segment boundaries
- Decision: Synthesize each `say` segment separately, measure its duration, and build the timeline from the sums. Do not depend on word-boundary events.
- Consequences: Frame-exact sync with **any** TTS provider (including offline ones without timestamps). Prosody resets at segment joins; this is mitigated by joining segments with a natural 120–250 ms gap that is part of the measured timeline.

## ADR-006 Voices: best quality per language, synthesized once, frozen forever
- Context: The project is for personal use, so voice **quality** wins. Research (Dec 2026):
  - English: Kokoro-82M `af_heart` is Kokoro's top-graded voice (A). It is offline, Apache-2.0 and deterministic, with quality close to cloud neural voices.
  - Hindi: Kokoro's four Hindi voices are graded **C**, trained on 1–10 h of data, which is not good enough. Microsoft Edge neural voices (`hi-IN-SwaraNeural`, `hi-IN-MadhurNeural`) are the best freely usable Hindi voices. They also pronounce English finance terms inside Hindi sentences naturally ("zero rate", "LIBOR"). However, the service is unofficial and online, and it **broke on 10 Oct 2026** when Microsoft moved the endpoint (fixed in `edge-tts` 7.4.x).
  - Offline Hindi alternative: AI4Bharat **Indic Parler-TTS** (Apache-2.0, 0.94 B parameters, named Hindi speakers, CPU-capable but slow; seed for repeatability).
- Decision:

  | Language | Primary voice | Offline fallback |
  | --- | --- | --- |
  | en | Kokoro `af_heart` (offline) | Kokoro `am_michael` |
  | hi | Edge `hi-IN-SwaraNeural` via `edge-tts` (pinned) | Indic Parler-TTS, fixed speaker + seed |

- **Voice freezing:** every synthesized segment is stored in `projects/<book>/chapters/<ch>/voice/<lang>/<hash>.wav`, together with `voice.lock.json` (text hash → file, provider, voice, provider version). This folder is part of the project, not the throwaway cache. Rebuilds **never** re-synthesize a frozen segment. An online outage or a voice change therefore cannot alter an existing video, and only new or edited sentences need the network.
- If the online provider fails, the voice stage stops with `VOICE-UNAVAILABLE`, naming the fallback command (`--voice-fallback`). It never switches voices silently in the middle of a chapter.
- Status: **Accepted.** No voice spike is required. The product owner can change voices in `config/voices.yaml`.

## ADR-007 Renderer: Remotion behind a `Renderer` interface
- Context: Remotion is proven in the donor (React, KaTeX, deterministic frames, bundled browser). Its license is free only for individuals and organizations with ≤ 3 people; larger companies need a paid Company License.
- Decision: Use Remotion v4 (pinned) for v1. Templates are pure `(props, frame, cues) → JSX` with no Remotion-specific logic beyond a thin adapter, so an alternative renderer (Playwright frame capture, HyperFrames or Motion Canvas) can replace it.
- Status: **Accepted.** lesson-forge is a **personal-use** project. Remotion's Free License covers individuals running it on their own machines. Anyone using it inside an organization with more than 3 people must check Remotion's terms themselves (see `docs/THIRD_PARTY.md`). The renderer interface stays, so a different renderer can be added later without touching templates' logic.

## ADR-008 Per-scene render + single narration mix
- Decision: Render scenes separately with identical encoder settings; concat-demux with stream copy. Mix narration as one continuous track; mux once.
- Consequences: Incremental rebuilds; no audio pops at joins.

## ADR-009 No LLM in the build path; network only in `setup` and the voice stage
- Decision: `check…package` never call an LLM. The only network use is `video setup` (downloads) and the **voice stage** of `video build`, and only for segments that are not yet frozen with an online voice (ADR-006). `video build --offline` guarantees zero network use and fails with `VOICE-MISSING` instead. The authoring assistant (WP-12) is a separate tool whose output must pass `video check` like hand-written YAML.

## ADR-010 Bounded QA with persistent waivers
- Decision: Four gates, fixed severities, waivers by fingerprint, one correction batch (QA_POLICY).

## ADR-011 Pinned toolchain with golden-render regression tests
- Decision: `toolchain.lock.json` with checksums; golden tests guard every upgrade (TOOLCHAIN).

## ADR-012 v1 scope: English and Hindi, both first-class
- Decision: Every lesson declares `languages: [en, hi]`. A missing `hi` text anywhere it is needed is a **BLOCKER** (`I18N-MISSING`). Each language is a separate full-length video sharing calcs, formulas, cues and visuals.
- Hindi conventions (applied by the verbalizer and templates, not by the author):
  - Narration is natural Hindi in Devanagari. Standard **English finance terms stay in English** (Latin script) the way Indian finance is usually taught: write `zero rate` inside the Hindi sentence instead of forcing a Devanagari transliteration. The glossary gives a Hindi explanation on first definition.
  - On-screen digits are Western (0–9); math symbols and LaTeX are identical across languages.
  - Spoken numbers use Hindi words ("नौ दशमलव सात पाँच आठ प्रतिशत"). Money is spoken in the lesson currency ("बीस डॉलर बीस सेंट"). Indian digit grouping (lakh/crore) is used only when `meta.currency` is INR.
  - Fonts: Noto Sans Devanagari for Hindi text, including inside KaTeX `\text{}`. Caption line limits are measured in rendered width, not characters.
  - Pacing: Hindi may run longer than English. Chapter duration is adaptive and has no fixed target or maximum; preserve equivalent teaching depth in both languages without padding either version.

## ADR-013 Enhancement plugins are optional and stage-scoped
- Decision: Third-party tools (including the 15 repositories from the reference image) integrate only through the plugin points in `docs/ENHANCEMENTS.md`. Each plugin is opt-in per chapter or per scene, pinned, and has its own QA. If a plugin is missing or fails, the core video still builds, without that enhancement and with a reported finding.

## ADR-014 Storage: small repo, shared toolchain, one common video library
- Decision:
  - The **git repository** holds only source, docs, prompts, lessons and tiny fixtures (target < 25 MB).
  - **Heavy downloads** (Chrome Headless Shell, ffmpeg, Python env, Kokoro/ASR/Indic models) go to a per-user toolchain folder **outside** the project (`paths.toolchain`, `LESSON_FORGE_HOME`), shared by all projects and never committed. `node_modules` stays in the project folder (required by Node) but is git-ignored.
  - **Finished videos** go to one common library folder outside the project: `<library>/<book>/<chNN-slug>/<english|hindi>/`.
  - **Frozen voice** is stored in the provider's native compressed format (Edge MP3 as received; Kokoro as FLAC 24 kHz) and git-ignored; it is resampled to 48 kHz only inside the throwaway `build/`.
  - Build intermediates are deleted after a successful package (`build.keepIntermediates: false`); the render cache is capped (`build.maxCacheGB`).
- Consequences: Cloning or backing up the project stays small. Re-running `video setup` on a new machine restores the toolchain. The library can live on any drive.
