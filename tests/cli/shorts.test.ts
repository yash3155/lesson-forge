import { existsSync } from "node:fs";
import { copyFile, mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { runBuild } from "../../src/cli/build.js";
import { runPackage } from "../../src/cli/package.js";
import { runShorts } from "../../src/cli/shorts.js";
import { resolveRepoRoot } from "../../src/core/paths.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-16 video shorts", () => {
  it("refuses when master is not packaged, and generates 9:16 shorts after packaging", async () => {
    const tmpWork = await mkdtemp(path.join(os.tmpdir(), "lf-shorts-work-"));
    const tmpLib = await mkdtemp(path.join(os.tmpdir(), "lf-shorts-lib-"));
    try {
      const tmpLesson = path.join(tmpWork, "lesson.yaml");
      await copyFile(EXAMPLE_LESSON, tmpLesson);

      await runBuild(tmpLesson, { offline: true });

      const refused = await runShorts(tmpLesson, {
        libraryDir: tmpLib,
        chapterSlug: "interest-rates",
      });
      expect(refused.ok).toBe(false);

      const pkg = await runPackage(tmpLesson, {
        libraryDir: tmpLib,
        chapterSlug: "interest-rates",
        keepIntermediates: true,
      });
      expect(pkg.ok).toBe(true);

      const ok = await runShorts(tmpLesson, {
        libraryDir: tmpLib,
        chapterSlug: "interest-rates",
      });
      expect(ok.ok).toBe(true);
      expect(ok.shortsWritten.length).toBe(2);
      for (const f of ok.shortsWritten) {
        expect(existsSync(f)).toBe(true);
        expect(f).toContain("extras");
      }
    } finally {
      await rm(tmpWork, { recursive: true, force: true });
      await rm(tmpLib, { recursive: true, force: true });
    }
  });
});
