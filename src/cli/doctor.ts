import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createLogger, resolveLibraryDir, resolveRepoRoot, resolveToolchainDir } from "../core/index.js";

const execFileAsync = promisify(execFile);

export interface DoctorCheckResult {
  name: string;
  ok: boolean;
  detail: string;
}

export function checkNodeVersion(version: string = process.versions.node): DoctorCheckResult {
  const major = Number.parseInt(version.split(".")[0] ?? "0", 10);
  const ok = major >= 22 && major < 27;
  return {
    name: "node",
    ok,
    detail: ok ? `v${version} (supported >=22 <27)` : `v${version} (expected >=22 <27)`,
  };
}

export function parsePythonVersion(output: string): { major: number; minor: number; raw: string } | null {
  const match = /Python\s+(\d+)\.(\d+)\.(\d+)/.exec(output.trim());
  if (!match) return null;
  const major = Number.parseInt(match[1] ?? "0", 10);
  const minor = Number.parseInt(match[2] ?? "0", 10);
  return { major, minor, raw: `${match[1] ?? "0"}.${match[2] ?? "0"}.${match[3] ?? "0"}` };
}

export async function checkPythonVersion(): Promise<DoctorCheckResult> {
  const candidates = process.platform === "win32" ? ["python", "python3"] : ["python3", "python"];
  for (const bin of candidates) {
    try {
      const { stdout, stderr } = await execFileAsync(bin, ["--version"]);
      const parsed = parsePythonVersion(`${stdout}\n${stderr}`);
      if (parsed) {
        const ok = parsed.major === 3 && (parsed.minor === 11 || parsed.minor === 12);
        return {
          name: "python",
          ok,
          detail: ok
            ? `${parsed.raw} via ${bin} (supported 3.11–3.12)`
            : `${parsed.raw} via ${bin} (expected 3.11–3.12)`,
        };
      }
    } catch {
      // try next candidate
    }
  }
  return {
    name: "python",
    ok: false,
    detail: "Python 3.11–3.12 not found",
  };
}

export async function runDoctor(): Promise<{ ok: boolean; checks: DoctorCheckResult[] }> {
  const logger = createLogger();
  const checks = [checkNodeVersion(), await checkPythonVersion()];
  const ok = checks.every((c) => c.ok);

  logger.info(`repo:      ${resolveRepoRoot()}`);
  logger.info(`toolchain: ${resolveToolchainDir()}`);
  logger.info(`library:   ${resolveLibraryDir()}`);
  for (const c of checks) {
    const badge = c.ok ? "OK  " : "FAIL";
    logger.info(`[${badge}] ${c.name}: ${c.detail}`);
  }
  return { ok, checks };
}
