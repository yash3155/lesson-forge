# Toolchain — "download once, run anywhere"

## Requirements on the host

Only two things must be installed by hand:

| Tool | Version | Why |
| --- | --- | --- |
| Node.js | 22 LTS (`.nvmrc`); ≥ 22 accepted | orchestration, rendering |
| Python | 3.11–3.12 | speech sidecar (TTS/ASR) |

Everything else is fetched by `video setup` into the **shared per-user toolchain folder outside the project** (`paths.toolchain`; Windows `%LOCALAPPDATA%\lesson-forge`, macOS `~/Library/Caches/lesson-forge`, Linux `~/.cache/lesson-forge`; override with `LESSON_FORGE_HOME`), with pinned versions and SHA-256 checksums recorded in `toolchain.lock.json` (ADR-014).

## What `video setup` downloads

| Item | Pinned by | Notes |
| --- | --- | --- |
| npm dependencies | `package-lock.json` + `npm ci` | exact versions only (`save-exact=true`) |
| Chrome Headless Shell | Remotion's `ensureBrowser()` at the pinned Remotion version | rendering |
| ffmpeg + ffprobe | static binaries (pinned build, checksum) | assembly, probing, loudnorm |
| `uv` | pinned release | creates `.toolchain/py` venv from `sidecar/uv.lock` |
| Kokoro-82M ONNX model + `af_heart` / `am_michael` voices | Hugging Face revision hash + checksum | English TTS (offline), run with `kokoro-onnx` + `onnxruntime` (no PyTorch, which keeps the Python env small) |
| `edge-tts` (Python package, exact version) | `sidecar/uv.lock` | Hindi TTS (online, used only for segments not yet frozen) |
| Indic Parler-TTS (optional, about 3.8 GB) | revision hash + checksum | Offline Hindi fallback; `video setup --with hi-offline` |
| faster-whisper `large-v3-turbo` (optional) | revision hash + checksum | Word alignment + ASR number check (E4); `video setup --with align` |
| Fonts | npm `@fontsource/*` (Inter, JetBrains Mono, Noto Sans Devanagari) + KaTeX fonts | never system fonts |

After `setup`, **every build command works with the network unplugged** except for one case: voicing *new or edited* Hindi segments with the online voice. Once a segment is voiced it is frozen into the project (`voice/<lang>/`) and never needs the network again. `video build --offline` enforces this. `video doctor` checks presence, versions and checksums, and makes a 1-second TTS plus a 1-frame render smoke test.

## Disk footprint (estimates after all work packages)

Approximate figures for planning; actual sizes depend on pinned versions.

| Where | What | Approx. size | In git? |
| --- | --- | --- | --- |
| Project repository | source, docs, prompts, lessons (`lesson.yaml`), research inputs, tests, small golden hashes, example frozen voice | **10–25 MB** | ✔ |
| Project folder, ignored | `node_modules` (Remotion, React, KaTeX, mathjs, TypeScript, Vitest, ESLint) | 400–600 MB | ✖ |
| Project folder, ignored | `build/` intermediates per chapter while building (deleted after package) | 0.5–2 GB temporarily | ✖ |
| Project folder, ignored | frozen voice per chapter (en FLAC 24 kHz ≈ 30–40 MB; hi MP3 ≈ 15–25 MB) | ≈ 50–65 MB per chapter; ≈ 2 GB for all 36 chapters | ✖ |
| Shared toolchain (outside) | Chrome Headless Shell 150–250 MB, ffmpeg 80–130 MB, Python env with onnxruntime + edge-tts 150–250 MB, Kokoro model + voices 330 MB | **≈ 0.7–1.0 GB required** | ✖ |
| Shared toolchain (outside), optional | faster-whisper `large-v3-turbo` (E4) | +0.8–1.6 GB | ✖ |
| Shared toolchain (outside), optional | Indic Parler-TTS + PyTorch CPU (offline Hindi fallback) | +4–5.5 GB | ✖ |
| Library (outside) | finished 1080p video, about 40–50 min per chapter per language, CRF 20 | ≈ 0.3–0.7 GB per chapter per language; ≈ 25–50 GB for the whole book in en + hi | ✖ |

So the **project itself stays around 20 MB in git** (about 0.5 GB on disk with `node_modules`). Remotion's browser, ffmpeg, models and videos never enter the project or git. To save space: raise `video.crf` to 23 (about 30–40 % smaller videos), skip the optional models, and keep `build.keepIntermediates: false`.

## `toolchain.lock.json` (shape)

```json
{
  "lockVersion": 1,
  "node": ">=22 <27",
  "items": {
    "ffmpeg":         { "version": "7.1", "platforms": { "win32-x64": { "url": "…", "sha256": "…" }, "darwin-arm64": { … }, "linux-x64": { … } } },
    "kokoro-model":   { "revision": "<hf-commit>", "files": { "kokoro-v1.0.onnx": "sha256…", "voices-v1.0.bin": "sha256…" } },
    "whisper-model":  { "optional": true, "revision": "<hf-commit>", "files": { … } }
  }
}
```

The lock's hash is part of every cache key, so a toolchain upgrade invalidates exactly the affected cache entries.

## Corporate proxy / restricted networks

- `setup` honors `HTTPS_PROXY`, `HTTP_PROXY`, `NO_PROXY` and `NODE_EXTRA_CA_CERTS`.
- `video setup --from <folder|zip>` installs from a pre-downloaded **offline bundle**, created with `video setup --bundle out.zip` on a machine that has internet access. Checksums are verified the same way.

## Upgrading anything (the "things keep changing" defense)

1. Change one pinned item (for example the Remotion version).
2. `video doctor` → `npm test` → **golden test** (`tests/golden/`): render the fixture lesson and compare per-scene frame hashes (exact) and SSIM (≥ 0.995) against committed references, and audio duration per segment (±1 %).
3. Any diff → inspect, then either reject the upgrade or re-baseline the goldens in the same commit, with an ADR line.

Never upgrade more than one pinned item per commit.

## Optional: container

A `Dockerfile` (WP-11) provides the same toolchain for CI and for "it must be bit-identical" builds. It is not required on a desktop.
