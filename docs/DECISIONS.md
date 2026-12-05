# Architecture decisions

Format: context → decision → consequences. Status: **Accepted** unless marked otherwise. A sub-agent that needs to deviate proposes a new ADR; it does not silently change behavior.

## ADR-001 New clean repository; OpenLectern is a donor only
- Context: The donor (`..\Video-Generator`) works but carries 49 checks, an LLM repair loop and 15 stages.
- Decision: Start clean. Copy individual **files** from the donor only when a work package names them. Record each copy in `docs/DONOR_LOG.md` with the source path and the changes made.
- Consequences: Smaller surface; proven pieces (Remotion conventions, ffmpeg wrappers, KaTeX setup, backslash lessons) are reused deliberately.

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

## ADR-006 Default TTS: Kokoro-82M (offline); Edge TTS optional and cache-only
- Context: Online voices change without notice and have unclear terms of use for automation.
- Decision: Default is Kokoro (Apache-2.0 weights) via the sidecar. Piper is the fallback. Edge TTS is opt-in; in the build path it only reads the cache, and synthesis happens in an explicit `video voice --online` step.
- Status: **Proposed — confirm after spike S1** (quality in en and hi).

## ADR-007 Renderer: Remotion behind a `Renderer` interface
- Context: Remotion is proven in the donor (React, KaTeX, deterministic frames, bundled browser). Its license is free only for individuals and organizations with ≤ 3 people; larger companies need a paid Company License.
- Decision: Use Remotion v4 (pinned) for v1. Templates are pure `(props, frame, cues) → JSX` with no Remotion-specific logic beyond a thin adapter, so an alternative renderer (Playwright frame capture, HyperFrames or Motion Canvas) can replace it.
- Status: **Proposed — confirm license eligibility** (see OPEN_QUESTIONS Q1).

## ADR-008 Per-scene render + single narration mix
- Decision: Render scenes separately with identical encoder settings; concat-demux with stream copy. Mix narration as one continuous track; mux once.
- Consequences: Incremental rebuilds; no audio pops at joins.

## ADR-009 No LLM and no network in the build path
- Decision: `check…package` are deterministic and offline. The authoring assistant (WP-12) is a separate tool whose output must pass `video check` like hand-written YAML.

## ADR-010 Bounded QA with persistent waivers
- Decision: Four gates, fixed severities, waivers by fingerprint, one correction batch (QA_POLICY).

## ADR-011 Pinned toolchain with golden-render regression tests
- Decision: `toolchain.lock.json` with checksums; golden tests guard every upgrade (TOOLCHAIN).
