import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import os from "node:os";
import { promisify } from "node:util";
import { resolveToolchainBin } from "./paths.js";

const execFileAsync = promisify(execFile);

export type HwVideoEncoder =
  | "h264_nvenc"
  | "h264_qsv"
  | "h264_amf"
  | "h264_videotoolbox"
  | "h264_vaapi"
  | "libx264";

export interface HardwareProfile {
  cpuCores: number;
  remotionConcurrency: number;
  remotionGl: "angle" | "egl" | "vulkan" | "swangle";
  videoEncoder: HwVideoEncoder;
  ffmpegHwAccelArgs: string[];
  ffmpegEncoderArgs: string[];
}

const ENCODER_PRIORITY: readonly HwVideoEncoder[] = [
  "h264_nvenc",
  "h264_qsv",
  "h264_amf",
  "h264_videotoolbox",
  "h264_vaapi",
  "libx264",
];

export function pickBestEncoder(availableEncodersOutput: string): HwVideoEncoder {
  for (const enc of ENCODER_PRIORITY) {
    if (availableEncodersOutput.includes(enc)) {
      return enc;
    }
  }
  return "libx264";
}

export function buildEncoderArgs(encoder: HwVideoEncoder, crf = 20): {
  hwaccel: string[];
  encode: string[];
} {
  switch (encoder) {
    case "h264_nvenc":
      return {
        hwaccel: ["-hwaccel", "cuda"],
        encode: ["-c:v", "h264_nvenc", "-preset", "p7", "-rc", "vbr", "-cq", String(crf), "-b:v", "0", "-pix_fmt", "yuv420p"],
      };
    case "h264_qsv":
      return {
        hwaccel: ["-hwaccel", "qsv"],
        encode: ["-c:v", "h264_qsv", "-global_quality", String(crf), "-look_ahead", "1", "-pix_fmt", "yuv420p"],
      };
    case "h264_amf":
      return {
        hwaccel: ["-hwaccel", "d3d11va"],
        encode: ["-c:v", "h264_amf", "-quality", "quality", "-qp_i", String(crf), "-qp_p", String(crf), "-pix_fmt", "yuv420p"],
      };
    case "h264_videotoolbox":
      return {
        hwaccel: ["-hwaccel", "videotoolbox"],
        encode: ["-c:v", "h264_videotoolbox", "-q:v", "65", "-pix_fmt", "yuv420p"],
      };
    case "h264_vaapi":
      return {
        hwaccel: ["-hwaccel", "vaapi"],
        encode: ["-c:v", "h264_vaapi", "-qp", String(crf)],
      };
    case "libx264":
    default:
      return {
        hwaccel: [],
        encode: ["-c:v", "libx264", "-preset", "slow", "-crf", String(crf), "-pix_fmt", "yuv420p"],
      };
  }
}

export function defaultRemotionGl(): HardwareProfile["remotionGl"] {
  if (process.platform === "win32" || process.platform === "darwin") {
    return "angle"; // Uses D3D11 (Intel Iris Xe / NVIDIA / AMD) on Windows and Metal on macOS
  }
  return "vulkan";
}

export async function detectHardwareProfile(crf = 20): Promise<HardwareProfile> {
  const cpuCores = Math.max(1, os.cpus().length);
  // Very high reported core counts can launch too many Chromium workers on desktops,
  // exhausting browser/pipe resources before a scene completes.
  const remotionConcurrency = Math.min(4, cpuCores);
  const remotionGl = defaultRemotionGl();

  let videoEncoder: HwVideoEncoder = "libx264";
  const ffmpegBin = resolveToolchainBin("ffmpeg");
  if (existsSync(ffmpegBin)) {
    try {
      const { stdout } = await execFileAsync(ffmpegBin, ["-hide_banner", "-encoders"]);
      videoEncoder = pickBestEncoder(stdout);
    } catch {
      videoEncoder = "libx264";
    }
  } else if (process.platform === "win32") {
    // Default preference on Windows Intel/NVIDIA/AMD hosts when ffmpeg will be installed
    videoEncoder = "h264_qsv";
  }

  const { hwaccel, encode } = buildEncoderArgs(videoEncoder, crf);
  return {
    cpuCores,
    remotionConcurrency,
    remotionGl,
    videoEncoder,
    ffmpegHwAccelArgs: hwaccel,
    ffmpegEncoderArgs: encode,
  };
}
