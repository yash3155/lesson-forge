# Open questions for the product owner

Each question lists the architect's **default assumption**. Work proceeds on the default unless you decide otherwise.

| # | Question | Default assumption | Blocks |
| --- | --- | --- | --- |
| Q1 | Is this a personal project, or one for an organization with more than 3 people? Remotion needs a paid Company License in the second case. | Personal → Remotion free license. If not, switch ADR-007 to Playwright frame capture (MIT stack). | WP-06 |
| Q2 | Which languages ship first? | English first; Hindi as the second language once spike S1 confirms voice quality. | WP-04 |
| Q3 | Voice preference: offline (Kokoro, reproducible) vs. Edge neural (arguably more natural, online, may change)? | Kokoro default; Edge opt-in and cache-only. | ADR-006 |
| Q4 | Who writes `lesson.yaml`: you by hand, or the authoring assistant from `draft_script.md` + `research_notes.md`? | Assistant drafts it; you review the generated `script_preview.md` (WP-12). | M1 |
| Q5 | Visual style: dark "chalkboard" vs. light "textbook" theme; brand colors and logo? | One dark theme, neutral, high contrast. | WP-06 |
| Q6 | Target length per chapter video? (Ch. 4 has 10 sections.) | 35–50 min, about 3–5 min per section. | PACE check |
| Q7 | Captions burned into the video, sidecar files, or both? | Sidecar SRT/VTT + optional burned-in variant. | WP-07 |
| Q8 | Does the platform need chapter markers (YouTube description timestamps)? | Yes; generate `chapters.txt`. | WP-10 |
| Q9 | Should practice questions or end-of-chapter quizzes be part of the video? | Not in v1; recap only. | Scope |
| Q10 | Where will it run besides this Windows machine (Mac, Linux, CI)? | Windows + macOS; Linux via CI/container. | WP-11 |
