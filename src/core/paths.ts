import { existsSync } from "node:fs";
import os from "node:os";
import path from "node:path";

/**
 * Walk upward from `startDir` to locate the repository root (the directory containing `package.json`).
 */
export function resolveRepoRoot(startDir: string = process.cwd()): string {
  let current = path.resolve(startDir);
  for (;;) {
    if (existsSync(path.join(current, "package.json"))) {
      return current;
    }
    const parent = path.dirname(current);
    if (parent === current) {
      return path.resolve(startDir);
    }
    current = parent;
  }
}

/**
 * Shared per-user toolchain folder outside the repository (ADR-014).
 */
export function resolveToolchainDir(): string {
  const override = process.env.LESSON_FORGE_HOME?.trim();
  if (override) {
    return path.resolve(override);
  }
  const platform = process.platform;
  if (platform === "win32") {
    const localAppData = process.env.LOCALAPPDATA?.trim() || path.join(os.homedir(), "AppData", "Local");
    return path.join(localAppData, "lesson-forge");
  }
  if (platform === "darwin") {
    return path.join(os.homedir(), "Library", "Caches", "lesson-forge");
  }
  const xdgCache = process.env.XDG_CACHE_HOME?.trim() || path.join(os.homedir(), ".cache");
  return path.join(xdgCache, "lesson-forge");
}

/**
 * Common library folder for finished packaged videos (ADR-014).
 */
export function resolveLibraryDir(): string {
  const override = process.env.LESSON_FORGE_LIBRARY?.trim();
  if (override) {
    return path.resolve(override);
  }
  return path.join(os.homedir(), "Videos", "lesson-forge-library");
}

/**
 * Resolve an executable inside the shared toolchain bin directory (never from repo or PATH).
 */
export function resolveToolchainBin(name: string): string {
  const exe = process.platform === "win32" && !name.endsWith(".exe") ? `${name}.exe` : name;
  return path.join(resolveToolchainDir(), "bin", exe);
}

/**
 * Resolve a chapter directory under `projects/<book>/chapters/<chapter>`.
 */
export function resolveChapterDir(repoRoot: string, book: string, chapter: string): string {
  return path.join(repoRoot, "projects", book, "chapters", chapter);
}
