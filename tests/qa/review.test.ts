import { existsSync } from "node:fs";
import { copyFile, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { runReview } from "../../src/qa/review.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-08b video review, waivers, and delta", () => {
  it("waives HIGH findings, annotates changed-content waivers, and computes delta", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-review-"));
    try {
      const tmpLesson = path.join(tmpDir, "lesson.yaml");
      await copyFile(EXAMPLE_LESSON, tmpLesson);
      const qaDir = path.join(tmpDir, "qa");
      await mkdir(qaDir, { recursive: true });

      // Seed a HIGH finding in check.json
      await writeFile(
        path.join(qaDir, "check.json"),
        JSON.stringify({
          findings: [
            {
              code: "NUM-LITERAL",
              severity: "HIGH",
              message: "Bare digit 42 in narration",
              fingerprint: "NUM-LITERAL:s1:seg0:en",
            },
          ],
        }),
        "utf8",
      );

      const unwaived = await runReview(tmpLesson);
      expect(unwaived.hasUnwaivedHighOrBlocker).toBe(true);
      expect(existsSync(unwaived.reviewChecklistPath)).toBe(true);

      // Add waiver with old contentHash to trigger "waived, content changed"
      await writeFile(
        path.join(qaDir, "waivers.yaml"),
        [
          '- fingerprint: "NUM-LITERAL:s1:seg0:en"',
          '  reason: "Intentional section reference"',
          '  by: "YA"',
          '  date: 2026-12-05',
          '  contentHash: "old_hash_value"',
        ].join("\n"),
        "utf8",
      );

      const waived = await runReview(tmpLesson, { delta: true });
      expect(waived.hasUnwaivedHighOrBlocker).toBe(false);
      expect(waived.findings[0]?.waived).toBe(true);
      expect(waived.findings[0]?.waivedContentChanged).toBe(true);
      const md = await readFile(waived.reportMdPath, "utf8");
      expect(md).toContain("waived, content changed");
      expect(waived.delta?.unchanged).toEqual(["NUM-LITERAL:s1:seg0:en"]);
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });
});
