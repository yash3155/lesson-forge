import { existsSync } from "node:fs";
import { copyFile, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { runBuild } from "../../src/cli/build.js";
import { runPackage } from "../../src/cli/package.js";
import { resolveRepoRoot } from "../../src/core/paths.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-10 video package", () => {
  it("packages en + hi into a library path with spaces and is a no-op on re-run", async () => {
    const tmpWork = await mkdtemp(path.join(os.tmpdir(), "lf-pkg-work-"));
    const tmpLib = await mkdtemp(path.join(os.tmpdir(), "lf library space "));
    try {
      const tmpLesson = path.join(tmpWork, "lesson.yaml");
      await copyFile(EXAMPLE_LESSON, tmpLesson);

      const built = await runBuild(tmpLesson, { offline: true });
      expect(built.hasBlocker).toBe(false);

      const pkg1 = await runPackage(tmpLesson, {
        libraryDir: tmpLib,
        chapterSlug: "interest-rates",
        keepIntermediates: true,
      });
      expect(pkg1.ok).toBe(true);
      expect(pkg1.noop).toBe(false);
      expect(existsSync(pkg1.manifestPath)).toBe(true);
      expect(existsSync(path.join(tmpLib, "index.md"))).toBe(true);
      expect(existsSync(path.join(pkg1.chapterLibraryDir, "english", "hull-9e_ch04_interest-rates_en.srt"))).toBe(true);
      expect(existsSync(path.join(pkg1.chapterLibraryDir, "hindi", "hull-9e_ch04_interest-rates_hi.srt"))).toBe(true);
      expect(existsSync(path.join(pkg1.chapterLibraryDir, "sources.json"))).toBe(true);

      // Second run with no changes -> no-op
      const pkg2 = await runPackage(tmpLesson, {
        libraryDir: tmpLib,
        chapterSlug: "interest-rates",
      });
      expect(pkg2.ok).toBe(true);
      expect(pkg2.noop).toBe(true);
    } finally {
      await rm(tmpWork, { recursive: true, force: true });
      await rm(tmpLib, { recursive: true, force: true });
    }
  });
});
