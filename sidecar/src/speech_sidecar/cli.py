from __future__ import annotations

import argparse
import asyncio
import importlib.util
import json
import math
import os
import subprocess
import struct
import sys
import time
import wave
from pathlib import Path
from typing import Any


SAMPLE_RATE = 48000


def _available_providers() -> dict[str, bool]:
    return {
        "mock": True,
        "kokoro": importlib.util.find_spec("kokoro_onnx") is not None,
        "edge": importlib.util.find_spec("edge_tts") is not None,
        "indic-parler": importlib.util.find_spec("parler_tts") is not None,
    }


def _write_pcm16_wav(path: Path, samples: list[int], sample_rate: int = SAMPLE_RATE) -> int:
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(struct.pack(f"<{len(samples)}h", *samples))
    return round(len(samples) * 1000 / sample_rate)


def _synth_mock(seg: dict[str, Any], out_dir: Path) -> dict[str, Any]:
    text = str(seg.get("text", ""))
    words = [w for w in text.strip().split() if w]
    # Deterministic ~150 WPM duration (minimum 400 ms)
    duration_s = max(0.4, round(len(words) / 2.5, 3))
    num_samples = int(round(duration_s * SAMPLE_RATE))
    # Very quiet 220 Hz sine tail so audio is non-empty and decodable without clipping
    samples = [int(200 * math.sin(2 * math.pi * 220 * i / SAMPLE_RATE)) for i in range(num_samples)]
    seg_hash = str(seg["hash"])
    wav_path = out_dir / f"{seg_hash}.wav"
    duration_ms = _write_pcm16_wav(wav_path, samples, SAMPLE_RATE)
    return {
        "id": seg["id"],
        "hash": seg_hash,
        "audioPath": str(wav_path),
        "wavPath": str(wav_path),
        "format": "wav",
        "durationMs": duration_ms,
    }


def _synth_kokoro(req: dict[str, Any], out_dir: Path) -> list[dict[str, Any]]:
    import numpy as np  # type: ignore
    import soundfile as sf  # type: ignore
    from kokoro_onnx import Kokoro  # type: ignore

    home = Path(os.environ.get("LESSON_FORGE_HOME", str(Path.home() / ".cache" / "lesson-forge")))
    model_path = Path(req.get("modelPath") or (home / "models" / "kokoro-v1.0.onnx"))
    voices_path = Path(req.get("voicesPath") or (home / "models" / "voices-v1.0.bin"))
    kokoro = Kokoro(str(model_path), str(voices_path))
    voice = str(req.get("voice", "af_heart"))
    speed = float(req.get("rate", 1.0))

    results: list[dict[str, Any]] = []
    for seg in req["segments"]:
        samples, sr = kokoro.create(seg["text"], voice=voice, speed=speed, lang="en-us")
        if sr != SAMPLE_RATE:
            ratio = SAMPLE_RATE / sr
            new_len = int(round(len(samples) * ratio))
            x_old = np.linspace(0, 1, len(samples), endpoint=False)
            x_new = np.linspace(0, 1, new_len, endpoint=False)
            samples = np.interp(x_new, x_old, samples)
        seg_hash = str(seg["hash"])
        flac_path = out_dir / f"{seg_hash}.flac"
        wav_path = out_dir / f"{seg_hash}.wav"
        out_dir.mkdir(parents=True, exist_ok=True)
        sf.write(str(flac_path), samples, SAMPLE_RATE, format="FLAC")
        sf.write(str(wav_path), samples, SAMPLE_RATE, subtype="PCM_16")
        duration_ms = round(len(samples) * 1000 / SAMPLE_RATE)
        results.append(
            {
                "id": seg["id"],
                "hash": seg_hash,
                "audioPath": str(flac_path),
                "wavPath": str(wav_path),
                "format": "flac",
                "durationMs": duration_ms,
            }
        )
    return results


async def _edge_save_with_retry(text: str, voice: str, rate: str, dest: Path, retries: int = 3) -> None:
    import edge_tts  # type: ignore

    last_err: Exception | None = None
    for attempt in range(retries):
        try:
            communicate = edge_tts.Communicate(text, voice=voice, rate=rate)
            await communicate.save(str(dest))
            return
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            if attempt + 1 < retries:
                await asyncio.sleep(1.0 * (2**attempt))
    raise RuntimeError(f"Edge TTS failed after {retries} attempts: {last_err}")


def _synth_edge(req: dict[str, Any], out_dir: Path) -> list[dict[str, Any]]:
    voice = str(req.get("voice", "hi-IN-SwaraNeural"))
    rate_raw = req.get("rate", "+0%")
    rate = rate_raw if isinstance(rate_raw, str) else f"{int(round((float(rate_raw) - 1.0) * 100)):+d}%"
    out_dir.mkdir(parents=True, exist_ok=True)
    results: list[dict[str, Any]] = []

    async def run_all() -> None:
        for seg in req["segments"]:
            seg_hash = str(seg["hash"])
            mp3_path = out_dir / f"{seg_hash}.mp3"
            await _edge_save_with_retry(str(seg["text"]), voice, rate, mp3_path)
            ffmpeg_path = req.get("ffmpegPath")
            if not ffmpeg_path or not Path(str(ffmpeg_path)).is_file():
                raise RuntimeError("Edge TTS needs the configured ffmpeg tool to convert MP3 narration to WAV")
            wav_path = out_dir / f"{seg_hash}.wav"
            subprocess.run(
                [str(ffmpeg_path), "-y", "-i", str(mp3_path), "-ac", "1", "-ar", str(SAMPLE_RATE), "-c:a", "pcm_s16le", str(wav_path)],
                check=True,
                capture_output=True,
                text=True,
            )
            with wave.open(str(wav_path), "rb") as wf:
                duration_ms = round(wf.getnframes() * 1000 / wf.getframerate())
            mp3_path.unlink(missing_ok=True)
            results.append(
                {
                    "id": seg["id"],
                    "hash": seg_hash,
                    "audioPath": str(wav_path),
                    "wavPath": str(wav_path),
                    "format": "wav",
                    "durationMs": duration_ms,
                }
            )

    asyncio.run(run_all())
    return results


def _synth_indic_parler(req: dict[str, Any], out_dir: Path) -> list[dict[str, Any]]:
    import numpy as np  # type: ignore
    import soundfile as sf  # type: ignore
    import torch  # type: ignore
    from parler_tts import ParlerTTSForConditionalGeneration  # type: ignore
    from transformers import AutoTokenizer  # type: ignore

    device = "cuda:0" if torch.cuda.is_available() else "cpu"
    model_id = str(req.get("modelId", "ai4bharat/indic-parler-tts"))
    model = ParlerTTSForConditionalGeneration.from_pretrained(model_id, local_files_only=True).to(device)
    tokenizer = AutoTokenizer.from_pretrained(model_id, local_files_only=True)
    desc_tokenizer = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path, local_files_only=True)

    description = str(
        req.get(
            "description",
            "Divya speaks in a clear, calm, moderately paced teaching voice with close-up, noise-free audio.",
        )
    )
    seed = int(req.get("seed", 1234))
    out_dir.mkdir(parents=True, exist_ok=True)
    results: list[dict[str, Any]] = []

    for seg in req["segments"]:
        torch.manual_seed(seed)
        input_ids = desc_tokenizer(description, return_tensors="pt").input_ids.to(device)
        prompt_ids = tokenizer(str(seg["text"]), return_tensors="pt").input_ids.to(device)
        generation = model.generate(input_ids=input_ids, prompt_input_ids=prompt_ids)
        audio_arr = generation.cpu().numpy().squeeze()
        sr = int(model.config.sampling_rate)
        if sr != SAMPLE_RATE:
            new_len = int(round(len(audio_arr) * SAMPLE_RATE / sr))
            x_old = np.linspace(0, 1, len(audio_arr), endpoint=False)
            x_new = np.linspace(0, 1, new_len, endpoint=False)
            audio_arr = np.interp(x_new, x_old, audio_arr)
        seg_hash = str(seg["hash"])
        flac_path = out_dir / f"{seg_hash}.flac"
        wav_path = out_dir / f"{seg_hash}.wav"
        sf.write(str(flac_path), audio_arr, SAMPLE_RATE, format="FLAC")
        sf.write(str(wav_path), audio_arr, SAMPLE_RATE, subtype="PCM_16")
        duration_ms = round(len(audio_arr) * 1000 / SAMPLE_RATE)
        results.append(
            {
                "id": seg["id"],
                "hash": seg_hash,
                "audioPath": str(flac_path),
                "wavPath": str(wav_path),
                "format": "flac",
                "durationMs": duration_ms,
            }
        )
    return results


def cmd_info() -> int:
    payload = {
        "name": "speech-sidecar",
        "version": "0.1.0",
        "python": sys.version.split()[0],
        "providers": _available_providers(),
    }
    print(json.dumps(payload))
    return 0


def cmd_synth(use_json: bool) -> int:
    if not use_json:
        print("Only --json mode is supported", file=sys.stderr)
        return 2
    raw = sys.stdin.read()
    req = json.loads(raw)
    provider = str(req.get("provider", "mock"))
    out_dir = Path(str(req["outDir"]))
    segments = list(req.get("segments", []))

    if provider == "mock":
        results = [_synth_mock(seg, out_dir) for seg in segments]
    elif provider == "kokoro":
        results = _synth_kokoro(req, out_dir)
    elif provider == "edge":
        results = _synth_edge(req, out_dir)
    elif provider == "indic-parler":
        results = _synth_indic_parler(req, out_dir)
    else:
        print(json.dumps({"error": f"Unknown provider: {provider}"}), file=sys.stderr)
        return 2

    print(
        json.dumps(
            {
                "provider": provider,
                "voice": req.get("voice", ""),
                "timestamp": int(time.time()),
                "results": results,
            }
        )
    )
    return 0


def _wav_duration_ms(audio_path: Path) -> int:
    try:
        with wave.open(str(audio_path), "rb") as wf:
            frames = wf.getnframes()
            rate = wf.getframerate() or SAMPLE_RATE
            return round(frames * 1000 / rate)
    except Exception:  # noqa: BLE001
        return 1000


def cmd_align(use_json: bool) -> int:
    if not use_json:
        print("Only --json mode is supported", file=sys.stderr)
        return 2
    req = json.loads(sys.stdin.read())
    provider = str(req.get("provider", "mock"))
    audio_path = Path(str(req["audioPath"]))
    text = str(req.get("text", ""))
    lang = str(req.get("lang", "en"))

    if provider != "mock" and importlib.util.find_spec("faster_whisper") is not None:
        from faster_whisper import WhisperModel  # type: ignore

        model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
        segments, _ = model.transcribe(str(audio_path), language=lang, word_timestamps=True)
        words: list[dict[str, Any]] = []
        for seg in segments:
            for w in getattr(seg, "words", []) or []:
                words.append(
                    {
                        "word": str(w.word).strip(),
                        "startMs": round(float(w.start) * 1000),
                        "endMs": round(float(w.end) * 1000),
                    }
                )
        print(json.dumps({"words": words}))
        return 0

    tokens = [w for w in text.strip().split() if w]
    total_ms = max(400, _wav_duration_ms(audio_path))
    total_chars = max(1, sum(len(t) for t in tokens))
    cursor = 0
    words = []
    for idx, tok in enumerate(tokens):
        share = total_ms - cursor if idx == len(tokens) - 1 else round(total_ms * len(tok) / total_chars)
        words.append({"word": tok, "startMs": cursor, "endMs": cursor + max(50, share)})
        cursor += share
    print(json.dumps({"words": words}))
    return 0


def cmd_transcribe(use_json: bool) -> int:
    if not use_json:
        print("Only --json mode is supported", file=sys.stderr)
        return 2
    req = json.loads(sys.stdin.read())
    provider = str(req.get("provider", "mock"))
    audio_path = Path(str(req["audioPath"]))
    lang = str(req.get("lang", "en"))

    if provider != "mock" and importlib.util.find_spec("faster_whisper") is not None:
        from faster_whisper import WhisperModel  # type: ignore

        model = WhisperModel("large-v3-turbo", device="cpu", compute_type="int8")
        segments, _ = model.transcribe(str(audio_path), language=lang)
        text = " ".join(str(seg.text).strip() for seg in segments).strip()
        print(json.dumps({"text": text}))
        return 0

    print(json.dumps({"text": str(req.get("expectedText", ""))}))
    return 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="speech-sidecar")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("info")
    synth_p = sub.add_parser("synth")
    synth_p.add_argument("--json", action="store_true", dest="use_json")
    align_p = sub.add_parser("align")
    align_p.add_argument("--json", action="store_true", dest="use_json")
    transcribe_p = sub.add_parser("transcribe")
    transcribe_p.add_argument("--json", action="store_true", dest="use_json")

    args = parser.parse_args(argv)
    if args.command == "info":
        return cmd_info()
    if args.command == "synth":
        return cmd_synth(args.use_json)
    if args.command == "align":
        return cmd_align(args.use_json)
    if args.command == "transcribe":
        return cmd_transcribe(args.use_json)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
