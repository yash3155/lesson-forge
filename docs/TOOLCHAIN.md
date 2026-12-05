# Toolchain — "download once, run anywhere"

## Requirements on the host

Only two things must be installed by hand:

| Tool | Version | Why |
| --- | --- | --- |
| Node.js | 22 LTS (`.nvmrc`); ≥ 22 accepted | orchestration, rendering |
| Python | 3.11–3.12 | speech sidecar (TTS/ASR) |

Everything else is fetched by `video setup` into `./.toolchain/` (git-ignored), with pinned versions and SHA-256 checksums recorded in `toolchain.lock.json`.

## What `video setup` downloads

| Item | Pinned by | Notes |
| --- | --- | --- |
| npm dependencies | `package-lock.json` + `npm ci` | exact versions only (`save-exact=true`) |
| Chrome Headless Shell | Remotion's `ensureBrowser()` at the pinned Remotion version | rendering |
| ffmpeg + ffprobe | static binaries (pinned build, checksum) | assembly, probing, loudnorm |
| `uv` | pinned release | creates `.toolchain/py` venv from `sidecar/uv.lock` |
| Kokoro-82M ONNX model + `af_heart` / `am_michael` voices | Hugging Face revision hash + checksum | English TTS (offline) |
| `edge-tts` (Python package, exact version) | `sidecar/uv.lock` | Hindi TTS (online, used only for segments not yet frozen) |
| Indic Parler-TTS (optional, about 3.8 GB) | revision hash + checksum | Offline Hindi fallback; `video setup --with hi-offline` |
| faster-whisper `large-v3-turbo` (optional) | revision hash + checksum | Word alignment + ASR number check (E4); `video setup --with align` |
| Fonts | npm `@fontsource/*` (Inter, JetBrains Mono, Noto Sans Devanagari) + KaTeX fonts | never system fonts |

After `setup`, **every build command works with the network unplugged** except for one case: voicing *new or edited* Hindi segments with the online voice. Once a segment is voiced it is frozen into the project (`voice/<lang>/`) and never needs the network again. `video build --offline` enforces this. `video doctor` checks presence, versions and checksums, and makes a 1-second TTS plus a 1-frame render smoke test.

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
