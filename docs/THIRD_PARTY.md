# Third-party components and usage terms

lesson-forge is intended for **personal use**: one person producing lesson videos on their own computer. Every third-party component keeps its own license. If you use lesson-forge in any other setting, such as inside a company, for clients or as a hosted service, check each license yourself.

| Component | Role | License / terms | Note for personal use |
| --- | --- | --- | --- |
| Remotion | Renderer | Remotion License: free for individuals and teams of ≤ 3; a Company License is required otherwise | Free for personal use. |
| KaTeX | Formula typesetting | MIT | — |
| mathjs | Calc evaluation | Apache-2.0 | — |
| ffmpeg (static build) | Media assembly | LGPL/GPL, depending on build | Use as an external binary only. |
| Kokoro-82M | English TTS | Apache-2.0 (weights) | — |
| edge-tts → Microsoft Edge Read Aloud service | Hindi TTS | Unofficial open-source client (`rany2/edge-tts`; check its current license when pinning) for a Microsoft online service | Unofficial: it may change or stop without notice. Personal, non-commercial use only. Frozen audio protects finished videos (ADR-006). |
| Indic Parler-TTS (AI4Bharat) | Offline Hindi fallback | Apache-2.0 | — |
| faster-whisper / Whisper models | Optional ASR QA | MIT | — |
| Fonts: Inter, JetBrains Mono, Noto Sans Devanagari | Typography | SIL OFL 1.1 | — |
| Enhancement plugins | See `docs/ENHANCEMENTS.md` | Per plugin | Each plugin lists its license before adoption. |

Textbook content: lessons cite and paraphrase the book for **personal study**. Do not publish verbatim book text, figures or tables without permission from the rights holder.
