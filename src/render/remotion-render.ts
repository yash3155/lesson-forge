import { existsSync } from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { ensureBrowser, renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { detectHardwareProfile, resolveRepoRoot, resolveToolchainDir } from "../core/index.js";
import type { LessonIR, TimelineIR } from "../lesson/ir.js";

let cachedServeUrl: string | null = null;

export async function getRemotionBundleUrl(): Promise<string> {
  if (cachedServeUrl) return cachedServeUrl;
  const repoRoot = resolveRepoRoot();
  const distEntry = path.join(repoRoot, "dist", "src", "render", "remotion", "index.js");
  const srcEntry = path.join(repoRoot, "src", "render", "remotion", "index.ts");
  const entryPoint = existsSync(distEntry) ? distEntry : srcEntry;
  cachedServeUrl = await bundle({
    entryPoint,
    webpackOverride: (config) => ({
      ...config,
      resolve: {
        ...config.resolve,
        extensionAlias: {
          ".js": [".ts", ".tsx", ".js"],
          ".jsx": [".tsx", ".jsx"],
        },
      },
    }),
  });
  return cachedServeUrl;
}

export async function ensureToolchainBrowser(): Promise<string | null> {
  const toolchainDir = resolveToolchainDir();
  process.env.REMOTION_CACHE_DIR = path.join(toolchainDir, "browser");
  const res = await ensureBrowser({ logLevel: "warn" });
  return "path" in res && typeof res.path === "string" ? res.path : null;
}

export async function renderSceneMp4(params: {
  ir: LessonIR;
  timeline: TimelineIR;
  sceneIndex: number;
  outMp4Path: string;
  crf?: number;
}): Promise<void> {
  const { ir, timeline, sceneIndex, outMp4Path, crf = 20 } = params;
  const sceneTL = timeline.scenes[sceneIndex];
  if (!sceneTL) {
    throw new Error(`Scene index ${String(sceneIndex)} not found in timeline`);
  }
  const hw = await detectHardwareProfile(crf);
  const serveUrl = await getRemotionBundleUrl();
  const inputProps = { ir, timeline };
  const chromiumOptions = {
    gl: process.platform === "win32" ? "swangle" as const : hw.remotionGl,
    enableMultiProcessOnLinux: true,
  };
  const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || undefined;
  const composition = await selectComposition({
    serveUrl,
    id: "LessonVideo",
    inputProps,
    chromiumOptions,
    ...(browserExecutable ? { browserExecutable } : {}),
  });

  await renderMedia({
    composition,
    serveUrl,
    codec: "h264",
    pixelFormat: "yuv420p",
    concurrency: Math.min(2, hw.remotionConcurrency),
    hardwareAcceleration: "disable",
    chromiumOptions,
    ...(browserExecutable ? { browserExecutable } : {}),
    outputLocation: outMp4Path,
    inputProps,
    frameRange: [sceneTL.startFrame, sceneTL.startFrame + sceneTL.durationFrames - 1],
  });
}

export async function renderThumbnailPng(params: {
  ir: LessonIR;
  timeline: TimelineIR;
  frame?: number;
  outPngPath: string;
}): Promise<void> {
  const { ir, timeline, frame = 0, outPngPath } = params;
  const hw = await detectHardwareProfile();
  const serveUrl = await getRemotionBundleUrl();
  const inputProps = { ir, timeline, finalState: true };
  const chromiumOptions = {
    gl: hw.remotionGl,
    enableMultiProcessOnLinux: true,
  };
  const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || undefined;
  const composition = await selectComposition({
    serveUrl,
    id: "LessonVideo",
    inputProps,
    chromiumOptions,
    ...(browserExecutable ? { browserExecutable } : {}),
  });

  await renderStill({
    composition,
    serveUrl,
    output: outPngPath,
    frame,
    chromiumOptions,
    ...(browserExecutable ? { browserExecutable } : {}),
    inputProps,
  });
}
