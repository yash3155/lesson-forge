# Open questions for the product owner

## Resolved (5 Dec 2026)

| # | Question | Decision |
| --- | --- | --- |
| Q1 | Licensing | **Personal use.** Remotion's free license covers individuals on their own machines; see `docs/THIRD_PARTY.md` (ADR-007). |
| Q2 | Languages | **English + Hindi** from v1, both first-class (ADR-012). |
| Q3 | Voices | Chosen by the architect: en Kokoro `af_heart` (offline); hi Edge `hi-IN-SwaraNeural`, synthesized once and frozen, with Indic Parler-TTS as the offline fallback (ADR-006). No voice spike needed. |
| Q11 | Use more video-improvement tools? | Yes, through plugin points (ADR-013, `docs/ENHANCEMENTS.md`). |

## Still open (work proceeds on the default)

| # | Question | Default assumption | Blocks |
| --- | --- | --- | --- |
| Q4 | Who writes `lesson.yaml`: you by hand, or the authoring assistant from `draft_script.md` + `research_notes.md`? | The assistant drafts it (en + hi); you review `script_preview.<lang>.md` (WP-12). | M1 → M3 |
| Q5 | Visual style: dark "chalkboard" vs. light "textbook" theme; brand colors or logo? | One dark theme, neutral, high contrast. | WP-06 |
| Q6 | Target length per chapter video? (Ch. 4 has 10 sections.) | 35–50 min in English, about 3–5 min per section; Hindi about 10–20 % longer. | PACE check |
| Q7 | Captions burned into the video, sidecar files, or both? | Sidecar SRT/VTT + optional burned-in variant. | WP-07 |
| Q8 | Chapter markers (YouTube timestamps)? | Yes; generate `chapters.<lang>.txt`. | WP-10 |
| Q9 | Practice questions or quizzes in the video? | Not in v1; recap only. | Scope |
| Q10 | Machines besides this Windows laptop? | Windows + macOS; Linux via CI. | WP-11 |
| Q12 | Female or male narrator? | Female for both (`af_heart`, `SwaraNeural`). Male alternatives are listed in `config/voices.yaml`. | — |
| Q13 | Background music bed? | Off by default; can be enabled per chapter (E7). | WP-14 |
