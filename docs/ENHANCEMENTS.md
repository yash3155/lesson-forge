# Enhancements — making the video better, safely

The core pipeline already produces a **correct** video. Enhancements make it more **engaging and polished** without putting correctness at risk (ADR-013). Every enhancement is a plugin with a fixed stage, a pinned version, a license and its own QA. If a plugin is missing or fails, the chapter still builds without that enhancement and the report includes a finding.

## 1. Plugin points

| Plugin point | Runs in | What a plugin may do | What it may **never** do |
| --- | --- | --- | --- |
| `agent-skill` | Development only | Give coding sub-agents expert guidance (motion design, Remotion, ffmpeg, Three.js) | Run in the build |
| `scene-template` | render | Add a new template (e.g. 3D surface, animated chart) with Zod props, budgets and `finalState` | Compute numbers or change narration |
| `motion` | render | Transitions, formula morphs, annotation effects, camera moves | Delay a cue by more than 1 frame |
| `alignment` | build (after voice) | Word-level timestamps from frozen audio | Change audio |
| `audio-post` | build | Deterministic ffmpeg filter chains (EQ, de-ess, music-bed ducking) | Change loudness targets |
| `qa-check` | review | Extra checks with registered finding codes | Rewrite content |
| `post-production` | after package | Shorts, thumbnails, alternate aspect ratios — **from the approved master only** | Touch the master |
| `asset-ingest` | before check | Bring user-licensed media into `assets/user-provided/` with source and license recorded | Bypass access controls, use unlicensed media |

Plugin manifest (`plugins/<id>/plugin.yaml`): `id, version, upstream (url + commit), license, point, enabledByDefault, findings[], failurePolicy`.

## 2. Verdict on the 15 repositories in the reference image (verified Dec 2026)

| # | Repo | License | What it really is | Verdict | Where it fits |
| --- | --- | --- | --- | --- | --- |
| 01 | `yt-dlp/yt-dlp` | Unlicense | Media download CLI | **Optional** (`asset-ingest`, off) | Only for media you have the rights to; source and license recorded. |
| 02 | `openai/whisper` | MIT | Original ASR | **Replace** with `SYSTRAN/faster-whisper` (MIT, faster, same models) | `alignment` + `qa-check` (E4) |
| 03 | `kajisho5/ffmpeg-skill` | MIT | Agent skill + MCP over ffmpeg | **Adopt as agent-skill** | Guidance for WP-07 sub-agents; the build still calls ffmpeg deterministically. |
| 04 | `ychol-kr/claude-ffmpeg-skill` | — | **Does not exist** (404) | Reject | — |
| 05 | `kurbaitaev/ghost-editor` | MIT | Talking-head reel editor | Reject | Wrong format (talking-head shorts). |
| 06 | `AgriciDaniel/claude-shorts` | MIT | Long → shorts clipper, Remotion captions | **Optional** (`post-production`, later) | Shorts from the approved master; reuse caption-style ideas. |
| 07 | `CloudAI-X/threejs-skills` | MIT | Three.js agent skills | **Optional agent-skill** | Only with the 3D template (E5). |
| 08 | `impertio-studio/threejs-claude-skill-package` | — | **Does not exist** (404) | Reject | — |
| 09 | `iart-ai/motion-skills` | MIT | 56 skills: explainers, data-viz, kinetic type, Remotion, Manim | **Adopt as agent-skill** (primary motion guidance) | WP-06 / WP-13 template motion design |
| 10 | `Barty-Bart/motion-graphics` | No clear license | Motion-graphics skills | Read for inspiration only | Do not copy text or code. |
| 11 | `mattypark/Motion-graphics-skill` | No license | Small motion skill | Read for inspiration only | Do not copy. |
| 12 | `LPengYang/MotionClone` | MIT | GPU diffusion motion-transfer research | Reject | Wrong category; heavy GPU; non-deterministic. |
| 13 | `Bujiazi/MotionClone` | — | **Does not exist**; duplicate of #12 | Reject | — |
| 14 | `heygen-com/hyperframes` | Apache-2.0 | HTML/CSS/GSAP → MP4 renderer ("Remotion alternative") | **Optional alternative renderer** | Second `Renderer` implementation if Remotion terms ever matter; GSAP motion ideas. |
| 15 | `zhuyansen/awesome-claude-video-skills` | No clear license | Index of ~180 video skills | **Discovery only** | Every candidate goes through the vetting checklist (§5). |

**Not in the image, but better than most of it:** the **official Remotion agent skills** (`remotion-dev/skills`, maintained by the Remotion team, installed with `npx remotion skills add`). This is the primary `agent-skill` for anyone writing templates.

## 3. Enhancement roadmap (ranked by learner impact)

| ID | Enhancement | Point | Why it improves the video | Tools | Phase |
| --- | --- | --- | --- | --- | --- |
| **E1** | **Formula morphing**: each derivation line morphs into the next (symbols slide to their new places, substituted numbers fade in) instead of a hard cut | motion | The learner *sees* substitution happen; this is the core of formula teaching | KaTeX `\htmlId` tokens + Remotion interpolation; Manim-style "transform matching" ideas from #09 | v1 (WP-13) |
| **E2** | **Annotation layer**: underline, circle, arrow and "callout" effects on formula terms and table cells, driven by `highlight` cues | motion | Directs attention exactly where the narrator is | Remotion `@remotion/paths` (draw-on SVG) | v1 (WP-13) |
| **E3** | **Animated charts**: line, bar and cash-flow charts that draw on, with axes that label themselves; zero curve and forward curve in Ch. 4 | scene-template | Curves and cash flows are central to the chapter | `d3-scale`, `d3-shape` (ISC) + `@remotion/paths` | v1 (WP-13) |
| **E4** | **Word-level alignment** of frozen audio | alignment | (a) **In-sentence cues**: highlight `R_m` the moment the word is spoken; (b) karaoke-style word highlight in captions; (c) ASR QA that checks every spoken number in **en and hi** | `faster-whisper` `large-v3-turbo` (CPU int8) in the sidecar | v1.1 (WP-14) |
| **E5** | **3D scenes** only where space helps: term-structure surface (rate × maturity × time), and later volatility surfaces (Ch. 20) and trees | scene-template | Some ideas are genuinely 3D | `@remotion/three` + #07 skills | v2 (WP-15) |
| **E6** | **Scene transitions & micro-motion**: consistent section transitions, subtle camera push on static scenes (no freeze), staggered reveals | motion | Professional feel; prevents "dead" frames | `@remotion/transitions` + #09 guidance | v1 (WP-13) |
| **E7** | **Audio polish**: high-pass, gentle de-ess, room-tone bed, optional royalty-free music bed with sidechain ducking at −28 LUFS under speech | audio-post | TTS sounds more natural and less "dry" | ffmpeg `highpass`, `deesser`, `sidechaincompress`; #03 guidance | v1.1 (WP-14) |
| **E8** | **Thumbnails + chapter title cards** auto-generated per language | post-production | Ready-to-upload look | Remotion `renderStill` | v1.1 |
| **E9** | **Shorts** (60–90 s concept clips, vertical 9:16) from the approved master | post-production | Revision snippets | #06 ideas + own Remotion 9:16 layout | v2 |
| **E10** | **Alternative renderer** prototype | renderer | Insurance against renderer changes | #14 HyperFrames | v2, only if needed |

Inline in-sentence cue syntax enabled by E4 (v1.1, backwards compatible): `"Put in {^highlight:eq4_3.line2} R m equal to …"`. The cue fires at the aligned timestamp of the next word. Without alignment it falls back to the segment start, so the video is still correct.

## 4. Project-owned skills folder

`skills/` holds a **small curated subset** copied from upstream, each with provenance (`SOURCE.md`: repo, commit, license, date reviewed):

```text
skills/
  remotion/        ← remotion-dev/skills (official)
  motion-design/   ← selected skills from iart-ai/motion-skills (explainer, data-viz, kinetic typography)
  ffmpeg/          ← kajisho5/ffmpeg-skill (guidance only)
  threejs/         ← CloudAI-X/threejs-skills (only when WP-15 starts)
  house-style.md   ← our rules that override all of the above (theme tokens, timing, budgets, determinism)
```

Rule for sub-agents: read `skills/house-style.md` first. Upstream skills are advice. Our contracts (ARCHITECTURE, budgets, determinism) win any conflict.

## 5. Vetting checklist (any new tool or skill)

1. License is permissive (MIT/Apache/BSD/ISC/OFL) or the tool is used read-only for inspiration.
2. Read every script before any agent executes it: no network calls, telemetry, credential access or `curl | sh`.
3. Pin to a commit or exact version; record it in `toolchain.lock.json` or `SOURCE.md`.
4. It must be deterministic for the build path (fixed seeds, no wall clock), or confined to `post-production`.
5. It must fit an existing plugin point; otherwise propose an ADR.
6. The golden test still passes with the plugin **off** and **on**.
