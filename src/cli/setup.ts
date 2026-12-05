import { existsSync } from "node:fs";
import { cp, mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createLogger, resolveRepoRoot, resolveToolchainDir } from "../core/index.js";

export interface SetupOptions {
  with?: string[];
  from?: string;
  bundle?: string;
}

export async function runSetup(options: SetupOptions = {}): Promise<{ ok: boolean; toolchainDir: string }> {
  const logger = createLogger();
  const repoRoot = resolveRepoRoot();
  const toolchainDir = resolveToolchainDir();
  await mkdir(path.join(toolchainDir, "bin"), { recursive: true });
  await mkdir(path.join(toolchainDir, "models"), { recursive: true });

  const lockPath = path.join(repoRoot, "toolchain.lock.json");
  const lockContent = existsSync(lockPath) ? await readFile(lockPath, "utf8") : "{}";

  if (options.from) {
    const src = path.resolve(options.from);
    if (!existsSync(src)) {
      logger.error(`Offline bundle not found: ${src}`);
      return { ok: false, toolchainDir };
    }
    await cp(src, toolchainDir, { recursive: true });
    logger.info(`Installed offline toolchain from ${src} -> ${toolchainDir}`);
  }

  if (options.bundle) {
    const dest = path.resolve(options.bundle);
    await mkdir(dest, { recursive: true });
    await cp(toolchainDir, dest, { recursive: true });
    logger.info(`Exported offline toolchain bundle -> ${dest}`);
  }

  await writeFile(path.join(toolchainDir, "toolchain.lock.json"), lockContent, "utf8");
  if (options.with?.includes("browser")) {
    const { ensureToolchainBrowser } = await import("../render/remotion-render.js");
    const browserPath = await ensureToolchainBrowser();
    logger.info(`Remotion browser ready: ${browserPath ?? "system"}`);
  }
  logger.info(`Toolchain ready at ${toolchainDir} (extras: ${(options.with ?? []).join(",") || "none"})`);
  return { ok: true, toolchainDir };
}
