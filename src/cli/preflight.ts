import { existsSync, readdirSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { resolveToolchainBin, resolveToolchainDir } from "../core/index.js";
import type { LessonIR } from "../lesson/ir.js";
import type { VoiceLockFile } from "../speech/tts/store.js";

export type SupportedPlatformArch = "darwin-arm64" | "darwin-x64" | "win32-x64";

export interface PreflightIssue {
  item: string;
  detail: string;
  remediation: string;
}

export interface PreflightResult {
  ok: boolean;
  platformArch: string;
  supportedPlatform: boolean;
  nodeVersion: string;
  toolchainDir: string;
  browserPath: string | null;
  toolchainLockHasPlatformEntries: boolean;
  issues: PreflightIssue[];
}

export function getPlatformArch(
  platform: NodeJS.Platform = process.platform,
  arch: string = process.arch,
): string {
  return `${platform}-${arch}`;
}

export function isSupportedPlatformArch(platformArch: string): platformArch is SupportedPlatformArch {
  return (
    platformArch === "darwin-arm64" ||
    platformArch === "darwin-x64" ||
    platformArch === "win32-x64"
  );
}

function getRemotionBrowserPlatformFolder(platformArch: string): string | null {
  switch (platformArch) {
    case "win32-x64":
      return "win64";
    case "darwin-arm64":
      return "mac-arm64";
    case "darwin-x64":
      return "mac-x64";
    default:
      return null;
  }
}

function getRemotionBrowserExeName(platform: NodeJS.Platform): string {
  return platform === "win32" ? "chrome-headless-shell.exe" : "chrome-headless-shell";
}

export function findOfflineRemotionBrowser(params: {
  repoRoot: string;
  toolchainDir?: string;
  platform?: NodeJS.Platform;
  arch?: string;
}): string | null {
  const platform = params.platform ?? process.platform;
  const arch = params.arch ?? process.arch;
  const platformArch = getPlatformArch(platform, arch);
  const toolchainDir = params.toolchainDir ?? resolveToolchainDir();

  const envBrowser = process.env.REMOTION_BROWSER_EXECUTABLE?.trim();
  if (envBrowser && existsSync(envBrowser)) {
    return envBrowser;
  }

  const platFolder = getRemotionBrowserPlatformFolder(platformArch);
  const exeName = getRemotionBrowserExeName(platform);
  if (!platFolder) return null;

  const searchRoots = [
    path.join(toolchainDir, "browser", "chrome-headless-shell"),
    path.join(params.repoRoot, "node_modules", ".remotion", "chrome-headless-shell"),
  ];

  for (const root of searchRoots) {
    if (!existsSync(root)) continue;
    try {
      const versions = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory());
      for (const ver of versions) {
        const direct = path.join(root, ver.name, platFolder, exeName);
        if (existsSync(direct)) {
          return direct;
        }
        const nested = path.join(root, ver.name, platFolder, `chrome-headless-shell-${platFolder}`, exeName);
        if (existsSync(nested)) {
          return nested;
        }
      }
    } catch {
      // ignore unreadable dirs
    }
  }

  return null;
}

export async function runOfflinePreflight(params: {
  repoRoot: string;
  toolchainDir?: string;
  platform?: NodeJS.Platform;
  arch?: string;
  nodeVersion?: string;
  requireLockEntries?: boolean;
  skipBrowserCheck?: boolean;
  skipFfmpegCheck?: boolean;
}): Promise<PreflightResult> {
  const platform = params.platform ?? process.platform;
  const arch = params.arch ?? process.arch;
  const platformArch = getPlatformArch(platform, arch);
  const supportedPlatform = isSupportedPlatformArch(platformArch);
  const nodeVersion = params.nodeVersion ?? process.versions.node;
  const toolchainDir = params.toolchainDir ?? resolveToolchainDir();
  const issues: PreflightIssue[] = [];

  if (!supportedPlatform) {
    issues.push({
      item: `platform:${platformArch}`,
      detail: `Unsupported OS/architecture '${platformArch}'. Supported targets: darwin-arm64, darwin-x64, win32-x64.`,
      remediation: "Run on Apple Silicon macOS (darwin-arm64), Intel macOS (darwin-x64), or Windows x64 (win32-x64).",
    });
  }

  const major = Number.parseInt(nodeVersion.split(".")[0] ?? "0", 10);
  if (!(major >= 22 && major < 27)) {
    issues.push({
      item: "node",
      detail: `Node.js v${nodeVersion} is outside supported range >=22 <27.`,
      remediation: "Install Node.js 22 LTS (see .nvmrc) before running production.",
    });
  }

  const requiredPackages = ["remotion", "@remotion/renderer", "katex", "mathjs", "yaml", "zod"];
  const nodeModulesDir = path.join(params.repoRoot, "node_modules");
  if (!existsSync(nodeModulesDir)) {
    issues.push({
      item: "node_modules",
      detail: `Missing project dependencies directory at ${nodeModulesDir}`,
      remediation: "Provision node_modules offline (e.g. copy from an initialized workspace or run npm ci in an online setup step outside production).",
    });
  } else {
    for (const pkg of requiredPackages) {
      const pkgPath = path.join(nodeModulesDir, ...pkg.split("/"));
      if (!existsSync(pkgPath)) {
        issues.push({
          item: `dependency:${pkg}`,
          detail: `Missing local npm dependency '${pkg}' at ${pkgPath}`,
          remediation: "Restore node_modules from your offline setup bundle.",
        });
      }
    }
  }

  // Check toolchain.lock.json for platform entries without inventing versions/checksums
  let toolchainLockHasPlatformEntries = false;
  const lockPath = path.join(params.repoRoot, "toolchain.lock.json");
  if (!existsSync(lockPath)) {
    issues.push({
      item: "toolchain.lock.json",
      detail: `Missing ${lockPath}`,
      remediation: "Restore toolchain.lock.json from the repository.",
    });
  } else {
    try {
      const lockJson = JSON.parse(await readFile(lockPath, "utf8")) as {
        items?: Record<string, { platforms?: Record<string, unknown> }>;
      };
      const items = lockJson.items ?? {};
      const itemKeys = Object.keys(items);
      toolchainLockHasPlatformEntries =
        itemKeys.length > 0 &&
        itemKeys.some((k) => Boolean(items[k]?.platforms?.[platformArch]));
      if (params.requireLockEntries && !toolchainLockHasPlatformEntries) {
        issues.push({
          item: `toolchain.lock.json:${platformArch}`,
          detail: `toolchain.lock.json has no pinned tool entries for '${platformArch}'.`,
          remediation:
            "Populate real pinned tool entries and checksums in toolchain.lock.json for this platform, or copy a compatible offline toolchain bundle with 'video setup --from <bundle-dir>'.",
        });
      }
    } catch (err) {
      issues.push({
        item: "toolchain.lock.json",
        detail: `Invalid JSON in ${lockPath}: ${String(err)}`,
        remediation: "Fix or restore toolchain.lock.json.",
      });
    }
  }

  // Check ffmpeg and ffprobe in shared toolchain dir
  if (!params.skipFfmpegCheck) {
    const ffmpegBin =
      toolchainDir === resolveToolchainDir()
        ? resolveToolchainBin("ffmpeg")
        : path.join(toolchainDir, "bin", platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
    const ffprobeBin =
      toolchainDir === resolveToolchainDir()
        ? resolveToolchainBin("ffprobe")
        : path.join(toolchainDir, "bin", platform === "win32" ? "ffprobe.exe" : "ffprobe");

    if (!existsSync(ffmpegBin)) {
      issues.push({
        item: "ffmpeg",
        detail: `Missing ffmpeg binary at ${ffmpegBin}`,
        remediation: `Copy a ${platformArch}-compatible offline toolchain bundle using: node ./bin/video.mjs setup --from <offline-bundle-dir>`,
      });
    }
    if (!existsSync(ffprobeBin)) {
      issues.push({
        item: "ffprobe",
        detail: `Missing ffprobe binary at ${ffprobeBin}`,
        remediation: `Copy a ${platformArch}-compatible offline toolchain bundle using: node ./bin/video.mjs setup --from <offline-bundle-dir>`,
      });
    }
  }

  // Check Remotion browser offline (never call ensureBrowser)
  const browserPath = findOfflineRemotionBrowser({
    repoRoot: params.repoRoot,
    toolchainDir,
    platform,
    arch,
  });
  if (!params.skipBrowserCheck && !browserPath) {
    issues.push({
      item: "remotion-browser",
      detail: `Missing Remotion Chrome Headless Shell for '${platformArch}' under ${path.join(toolchainDir, "browser")} or ${path.join(params.repoRoot, "node_modules", ".remotion")}`,
      remediation: `Copy a ${platformArch}-compatible browser cache into ${path.join(toolchainDir, "browser")} via 'node ./bin/video.mjs setup --from <offline-bundle-dir>' or set REMOTION_BROWSER_EXECUTABLE.`,
    });
  }

  return {
    ok: issues.length === 0,
    platformArch,
    supportedPlatform,
    nodeVersion,
    toolchainDir,
    browserPath,
    toolchainLockHasPlatformEntries,
    issues,
  };
}

export async function checkChapterFrozenVoices(
  baseDir: string,
  irPaths: string[],
): Promise<{ ok: boolean; issues: PreflightIssue[]; languagesChecked: string[] }> {
  const issues: PreflightIssue[] = [];
  const languagesChecked: string[] = [];

  for (const irPath of irPaths) {
    if (!existsSync(irPath)) {
      issues.push({
        item: "lesson-ir",
        detail: `Missing compiled IR file: ${irPath}`,
        remediation: "Run static check (Stage 3) to generate IR before building.",
      });
      continue;
    }

    const ir = JSON.parse(await readFile(irPath, "utf8")) as LessonIR;
    languagesChecked.push(ir.lang);

    const speechSegments = ir.scenes.flatMap((s) =>
      s.segments.filter((seg): seg is Extract<typeof seg, { kind: "speech" }> => seg.kind === "speech"),
    );

    if (speechSegments.length === 0) continue;

    const langDir = path.join(baseDir, "voice", ir.lang);
    const lockPath = path.join(langDir, "voice.lock.json");

    if (!existsSync(lockPath)) {
      issues.push({
        item: `voice:${ir.lang}`,
        detail: `Missing frozen voice lockfile at ${lockPath} (${String(speechSegments.length)} speech segments needed).`,
        remediation: `Provision frozen '${ir.lang}' voice segments at ${langDir} (copy from a pre-voiced workspace or run 'node ./bin/video.mjs build <book> <chapter>' once on an online/TTS-enabled machine).`,
      });
      continue;
    }

    const lock = JSON.parse(await readFile(lockPath, "utf8")) as VoiceLockFile;
    let missingCount = 0;
    const sampleMissing: string[] = [];

    for (const seg of speechSegments) {
      const entry = lock.segments[seg.hash];
      if (!entry || !existsSync(path.join(langDir, entry.file))) {
        missingCount += 1;
        if (sampleMissing.length < 3) {
          sampleMissing.push(`${seg.id} (${seg.hash.slice(0, 8)})`);
        }
      }
    }

    if (missingCount > 0) {
      issues.push({
        item: `voice:${ir.lang}`,
        detail: `Missing ${String(missingCount)} of ${String(speechSegments.length)} frozen '${ir.lang}' voice segment(s) in ${langDir} (e.g. ${sampleMissing.join(", ")}).`,
        remediation: `Provision the missing frozen '${ir.lang}' audio segments into ${langDir} before offline production.`,
      });
    }
  }

  return { ok: issues.length === 0, issues, languagesChecked };
}
