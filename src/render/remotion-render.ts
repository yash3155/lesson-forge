import { existsSync } from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import {
  ensureBrowser,
  openBrowser,
  renderMedia,
  renderStill,
  selectComposition,
  type HeadlessBrowser,
} from "@remotion/renderer";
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

export async function openSceneBrowser(crf = 20): Promise<HeadlessBrowser> {
  const hw = await detectHardwareProfile(crf);
  const browserExecutable = process.env.REMOTION_BROWSER_EXECUTABLE || undefined;
  return openBrowser("chrome", {
    ...(browserExecutable ? { browserExecutable } : {}),
    chromiumOptions: {
      gl: hw.remotionGl,
      enableMultiProcessOnLinux: true,
    },
  });
}

export async function renderSceneMp4(params: {
  ir: LessonIR;
  timeline: TimelineIR;
  sceneIndex: number;
  outMp4Path: string;
  crf?: number;
  puppeteerInstance?: HeadlessBrowser;
}): Promise<void> {
  const { ir, timeline, sceneIndex, outMp4Path, crf = 20, puppeteerInstance } = params;
  const sceneTL = timeline.scenes[sceneIndex];
  if (!sceneTL) {
    throw new Error(`Scene index ${String(sceneIndex)} not found in timeline`);
  }
  const hw = await detectHardwareProfile(crf);
  const serveUrl = await getRemotionBundleUrl();
  const inputProps = { ir, timeline };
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
    ...(puppeteerInstance ? { puppeteerInstance } : {}),
    ...(!puppeteerInstance && browserExecutable ? { browserExecutable } : {}),
  });

  await renderMedia({
    composition,
    serveUrl,
    codec: "h264",
    pixelFormat: "yuv420p",
    concurrency: Math.min(2, hw.remotionConcurrency),
    hardwareAcceleration: "if-possible",
    chromiumOptions,
    ...(puppeteerInstance ? { puppeteerInstance } : {}),
    ...(!puppeteerInstance && browserExecutable ? { browserExecutable } : {}),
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
