import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { resolveToolchainBin, resolveToolchainDir } from "../../core/index.js";
import type { VoiceProfile } from "./config.js";

export interface SynthSegmentInput {
  id: string;
  text: string;
  hash: string;
}

export interface SynthSegmentOutput {
  id: string;
  hash: string;
  audioPath: string;
  wavPath: string;
  format: string;
  durationMs: number;
}

export interface TtsProvider {
  readonly name: string;
  synthesizeBatch(
    profile: VoiceProfile,
    outDir: string,
    segments: readonly SynthSegmentInput[],
  ): Promise<SynthSegmentOutput[]>;
}

/**
 * Deterministic in-process mock TTS provider for CI and unit tests.
 * Generates valid 48 kHz mono 16-bit PCM WAV files with ~150 WPM duration.
 */
export class MockTtsProvider implements TtsProvider {
  readonly name = "mock";
  public callCount = 0;

  async synthesizeBatch(
    _profile: VoiceProfile,
    outDir: string,
    segments: readonly SynthSegmentInput[],
  ): Promise<SynthSegmentOutput[]> {
    this.callCount += 1;
    await mkdir(outDir, { recursive: true });
    const sampleRate = 48000;
    const results: SynthSegmentOutput[] = [];

    for (const seg of segments) {
      const words = seg.text.trim().split(/\s+/).filter(Boolean).length;
      const durationSec = Math.max(0.4, Math.round((words / 2.5) * 1000) / 1000);
      const numSamples = Math.round(durationSec * sampleRate);
      const dataBytes = numSamples * 2;
      const buf = Buffer.alloc(44 + dataBytes);

      // RIFF header
      buf.write("RIFF", 0);
      buf.writeUInt32LE(36 + dataBytes, 4);
      buf.write("WAVE", 8);
      buf.write("fmt ", 12);
      buf.writeUInt32LE(16, 16); // PCM chunk size
      buf.writeUInt16LE(1, 20); // PCM format
      buf.writeUInt16LE(1, 22); // mono
      buf.writeUInt32LE(sampleRate, 24);
      buf.writeUInt32LE(sampleRate * 2, 28); // byte rate
      buf.writeUInt16LE(2, 32); // block align
      buf.writeUInt16LE(16, 34); // bits per sample
      buf.write("data", 36);
      buf.writeUInt32LE(dataBytes, 40);

      for (let i = 0; i < numSamples; i++) {
        const sample = Math.round(200 * Math.sin((2 * Math.PI * 220 * i) / sampleRate));
        buf.writeInt16LE(sample, 44 + i * 2);
      }

      const wavPath = path.join(outDir, `${seg.hash}.wav`);
      await writeFile(wavPath, buf);
      results.push({
        id: seg.id,
        hash: seg.hash,
        audioPath: wavPath,
        wavPath,
        format: "wav",
        durationMs: Math.round((numSamples * 1000) / sampleRate),
      });
    }
    return results;
  }
}

/**
 * Python `speech-sidecar` provider over JSON stdin/stdout.
 */
export class SidecarTtsProvider implements TtsProvider {
  readonly name = "sidecar";

  constructor(
    private readonly sidecarBin: string,
    private readonly sidecarArgsPrefix: readonly string[] = [],
  ) {}

  async synthesizeBatch(
    profile: VoiceProfile,
    outDir: string,
    segments: readonly SynthSegmentInput[],
  ): Promise<SynthSegmentOutput[]> {
    const payload = JSON.stringify({
      provider: profile.provider,
      voice: profile.voice || profile.speaker || "",
      rate: profile.rate ?? 1.0,
      speaker: profile.speaker,
      seed: profile.seed,
      description: profile.description,
      ffmpegPath: resolveToolchainBin("ffmpeg"),
      outDir,
      segments,
    });

    const stdout = await new Promise<string>((resolve, reject) => {
      const child = spawn(this.sidecarBin, [...this.sidecarArgsPrefix, "synth", "--json"], {
        stdio: ["pipe", "pipe", "pipe"],
        env: {
          ...process.env,
          LESSON_FORGE_HOME: resolveToolchainDir(),
          PYTHONUTF8: "1",
          PYTHONIOENCODING: "utf-8",
        },
      });
      let out = "";
      let err = "";
      child.stdout.on("data", (d: Buffer) => {
        out += d.toString("utf8");
      });
      child.stderr.on("data", (d: Buffer) => {
        err += d.toString("utf8");
      });
      child.on("error", reject);
      child.on("close", (code) => {
        if (code !== 0) {
          reject(new Error(`speech-sidecar exited with ${String(code)}: ${err}`));
        } else {
          resolve(out);
        }
      });
      child.stdin.write(payload);
      child.stdin.end();
    });

    const parsed = JSON.parse(stdout) as { results: SynthSegmentOutput[] };
    return parsed.results;
  }
}
