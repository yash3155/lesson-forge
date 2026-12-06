# lesson-forge House Style

Our contracts (`docs/ARCHITECTURE.md`, `docs/LESSON_FORMAT.md`, `docs/QA_POLICY.md`, and template budgets) override any upstream skill guidance.

## Visual Tokens
- Resolution: `1920x1080`, `30 fps`, warm charcoal theme (`#171815` base background with `#20211D` soft center haze and `#11120F` gentle vignette, `#20211E` surface, `#262722` alt surface, `#363730` border, `#F2EFE9` primary text, `#A8A59B` secondary text, `#E2C15A` warm gold active focus/highlight, `#5EC9A7` mint/teal positive/result/reality, `#7AA8D8` muted blue inputs/data, `#A89AD8` lavender alternatives, `#E07A68` coral warning/myth, `#3A3B35` inactive progress rail).
- Layout regions: `5%` horizontal margin (`96px`), header breadcrumb + 16-segment progress rail (`288px` wide), section title with `5px` gold marker, direct-on-canvas teaching stage (`y=150..735`, `20–28px` gaps, `8–14px` radii), `POINTS TO REMEMBER` takeaway band (`y=750..930`, up to 4 hairline-separated columns from explicit scene data), and centered bottom caption zone (`120px`).
- Fonts (local `@fontsource/*` + KaTeX fonts only — never network fonts):
  - Display / prose (en): `Inter`
  - Monospace / numbers: `JetBrains Mono`
  - Devanagari (hi): `Noto Sans Devanagari` (also applied inside KaTeX `\text{}`)
- Badges:
  - `hypothetical: true` → `"Illustrative example"` / `"उदाहरण (काल्पनिक)"` badge.
  - External sources (`kind === "external"`) → `"Beyond the book"` / `"पुस्तक से बाहर"` tag.

## Determinism & Motion
- Zero `Math.random()`, `Date.now()`, or CSS transitions/animations driven by wall clock; all motion is a pure function of `frame` and `TimelineIR.cues`.
- Every scene supports `props.motion: "none"` to disable micro-motion and transitions cleanly.
- Formula glyph height at 1080p must be `>= 28px`.
