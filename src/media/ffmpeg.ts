import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { makeFinding, resolveToolchainBin } from "../core/index.js";
import type { Finding, LessonIR, TimelineIR } from "../lesson/ir.js";

const execFileAsync = promisify(execFile);

export function concatScenesArgs(concatListPath: string, outMp4: string): string[] {
  return ["-y", "-f", "concat", "-safe", "0", "-i", concatListPath, "-c", "copy", outMp4];
}

export function loudnormMeasureArgs(inWav: string, targetLufs = -16, truePeak = -1): string[] {
  return [
    "-i",
    inWav,
    "-af",
    `loudnorm=I=${String(targetLufs)}:TP=${String(truePeak)}:LRA=11:print_format=json`,
    "-f",
    "null",
    "-",
  ];
}

export function loudnormApplyArgs(
  inWav: string,
  outWav: string,
  stats: {
    input_i: string;
    input_tp: string;
    input_lra: string;
    input_thresh: string;
    target_offset: string;
  },
  targetLufs = -16,
  truePeak = -1,
): string[] {
  return [
    "-y",
    "-i",
    inWav,
    "-af",
    `loudnorm=I=${String(targetLufs)}:TP=${String(truePeak)}:LRA=11:measured_I=${stats.input_i}:measured_TP=${stats.input_tp}:measured_LRA=${stats.input_lra}:measured_thresh=${stats.input_thresh}:offset=${stats.target_offset}:linear=true`,
    "-ar",
    "48000",
    "-ac",
    "2",
    outWav,
  ];
}

export function muxVideoAudioArgs(videoMp4: string, audioWav: string, outMp4: string): string[] {
  return [
    "-y",
    "-i",
    videoMp4,
    "-i",
    audioWav,
    "-c:v",
    "copy",
    "-c:a",
    "aac",
    "-ar",
    "48000",
    "-ac",
    "2",
    "-b:a",
    "192k",
    "-movflags",
    "+faststart",
    outMp4,
  ];
}

export interface MediaProbeInfo {
  videoCodec: string;
  pixFmt: string;
  width: number;
  height: number;
  fps: number;
  videoDurationMs: number;
  audioCodec: string;
  sampleRate: number;
  channels: number;
  audioDurationMs: number;
}

export function validateGate3Media(filePath: string, probe: MediaProbeInfo): Finding[] {
  const findings: Finding[] = [];
  if (
    probe.videoCodec !== "h264" ||
    probe.pixFmt !== "yuv420p" ||
    probe.width !== 1920 ||
    probe.height !== 1080 ||
    Math.abs(probe.fps - 30) > 0.1
  ) {
    findings.push(
      makeFinding({
        code: "PROBE",
        severity: "BLOCKER",
        message: `Video stream mismatch on ${path.basename(filePath)}: ${probe.videoCodec}/${probe.pixFmt}/${String(probe.width)}x${String(probe.height)}@${String(probe.fps)}`,
        fingerprint: `PROBE:video:${path.basename(filePath)}`,
      }),
    );
  }
  if (probe.audioCodec !== "aac" || probe.sampleRate !== 48000 || probe.channels !== 2) {
    findings.push(
      makeFinding({
        code: "PROBE",
        severity: "BLOCKER",
        message: `Audio stream mismatch on ${path.basename(filePath)}: ${probe.audioCodec}/${String(probe.sampleRate)}Hz/${String(probe.channels)}ch`,
        fingerprint: `PROBE:audio:${path.basename(filePath)}`,
      }),
    );
  }
  const diffMs = Math.abs(probe.videoDurationMs - probe.audioDurationMs);
  if (diffMs >= 100) {
    findings.push(
      makeFinding({
        code: "AV-DURATION",
        severity: "BLOCKER",
        message: `A/V duration mismatch ${String(diffMs)} ms (>= 100 ms)`,
        fingerprint: `AV-DURATION:${path.basename(filePath)}`,
      }),
    );
  }
  return findings;
}

export function hasFfmpegToolchain(): boolean {
  return existsSync(resolveToolchainBin("ffmpeg")) && existsSync(resolveToolchainBin("ffprobe"));
}

export async function runFfmpeg(args: readonly string[]): Promise<{ stdout: string; stderr: string }> {
  const bin = resolveToolchainBin("ffmpeg");
  return execFileAsync(bin, [...args]);
}

/**
 * Pure-TS deterministic 48 kHz stereo PCM16 WAV mixer for narration tracks.
 * Places each frozen WAV segment at its exact timeline frame offset.
 */
export async function mixNarrationWav(
  _ir: LessonIR,
  timeline: TimelineIR,
  audioPaths: Record<string, string>,
  outWavPath: string,
): Promise<{ outWavPath: string; durationMs: number }> {
  const sampleRate = 48000;
  const totalSamples = Math.max(1, Math.round((timeline.totalFrames * sampleRate) / timeline.fps));
  const stereo = new Int16Array(totalSamples * 2);

  for (const sceneTL of timeline.scenes) {
    for (const segTL of sceneTL.segments) {
      if (!segTL.audio || !existsSync(segTL.audio)) continue;
      let wavPath = segTL.audio;
      if (!wavPath.toLowerCase().endsWith(".wav")) {
        const parsedAudioPath = path.parse(wavPath);
        const pairedWavPath = path.join(parsedAudioPath.dir, `${parsedAudioPath.name}.wav`);
        if (existsSync(pairedWavPath)) {
          wavPath = pairedWavPath;
        } else {
          const decodedDir = path.join(path.dirname(outWavPath), "decoded-segments");
          wavPath = path.join(decodedDir, `${parsedAudioPath.name}.wav`);
          if (!existsSync(wavPath)) {
            await mkdir(decodedDir, { recursive: true });
            await runFfmpeg([
              "-y",
              "-i",
              segTL.audio,
              "-vn",
              "-ac",
              "1",
              "-ar",
              String(sampleRate),
              "-c:a",
              "pcm_s16le",
              wavPath,
            ]);
          }
        }
      }

      const raw = await readFile(wavPath);
      if (raw.length <= 44) continue;
      const startSample = Math.round((segTL.startFrame * sampleRate) / timeline.fps);
      const pcmBytes = raw.subarray(44);
      const monoCount = Math.floor(pcmBytes.length / 2);

      for (let i = 0; i < monoCount; i++) {
        const targetSample = startSample + i;
        if (targetSample >= totalSamples) break;
        const val = pcmBytes.readInt16LE(i * 2);
        stereo[targetSample * 2] = val;
        stereo[targetSample * 2 + 1] = val;
      }
    }
  }

  const dataBytes = stereo.length * 2;
  const out = Buffer.alloc(44 + dataBytes);
  out.write("RIFF", 0);
  out.writeUInt32LE(36 + dataBytes, 4);
  out.write("WAVE", 8);
  out.write("fmt ", 12);
  out.writeUInt32LE(16, 16);
  out.writeUInt16LE(1, 20);
  out.writeUInt16LE(2, 22); // stereo
  out.writeUInt32LE(sampleRate, 24);
  out.writeUInt32LE(sampleRate * 4, 28);
  out.writeUInt16LE(4, 32);
  out.writeUInt16LE(16, 34);
  out.write("data", 36);
  out.writeUInt32LE(dataBytes, 40);
  Buffer.from(stereo.buffer, stereo.byteOffset, stereo.byteLength).copy(out, 44);

  await mkdir(path.dirname(outWavPath), { recursive: true });
  await writeFile(outWavPath, out);
  return {
    outWavPath,
    durationMs: Math.round((totalSamples * 1000) / sampleRate),
  };
}
