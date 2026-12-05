# lesson-forge House Style

Our contracts (`docs/ARCHITECTURE.md`, `docs/LESSON_FORMAT.md`, `docs/QA_POLICY.md`, and template budgets) override any upstream skill guidance.

## Visual Tokens
- Resolution: `1920x1080`, `30 fps`, dark theme (`#0B1020` background, `#121A2F` surface, `#24304D` border, `#F3F6FF` primary text, `#9FB0D0` secondary text, `#60A5FA` accent, `#34D399` positive/reality, `#F87171` warning/myth, `#FBBF24` highlight).
- Safe area: `5%` margin on all sides (`96px` horizontal, `54px` vertical). Caption zone reserved at bottom `120px`.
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
