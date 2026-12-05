import { existsSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { runStaticCheck } from "../../src/qa/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");
const BROKEN_DIR = path.join(REPO_ROOT, "tests", "fixtures", "broken");

describe("WP-08a video check & M1 demo", () => {
  it("passes static check on Hull 4.2 example for both en and hi with 0 findings", async () => {
    const result = await runStaticCheck(EXAMPLE_LESSON, { writeArtifacts: false });
    expect(result.hasBlocker).toBe(false);
    expect(result.findings).toEqual([]);
    expect(result.languages).toEqual(["en", "hi"]);
  });

  it("writes check.json and per-language IR files when writeArtifacts is enabled", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-check-"));
    try {
      const { copyFile } = await import("node:fs/promises");
      const tmpLesson = path.join(tmpDir, "lesson.yaml");
      await copyFile(EXAMPLE_LESSON, tmpLesson);
      const result = await runStaticCheck(tmpLesson, { writeArtifacts: true });
      expect(result.hasBlocker).toBe(false);
      expect(existsSync(result.checkReportPath)).toBe(true);
      expect(result.irPaths.length).toBe(2);
      for (const p of result.irPaths) {
        expect(existsSync(p)).toBe(true);
      }
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it.each([
    ["01-schema-missing-meta.yaml", "SCHEMA"],
    ["02-schema-bad-template.yaml", "SCHEMA"],
    ["03-schema-bad-props.yaml", "SCHEMA"],
    ["04-i18n-missing-hi.yaml", "I18N-MISSING"],
    ["05-id-dup-scene.yaml", "ID-DUP"],
    ["06-id-dup-source.yaml", "ID-DUP"],
    ["07-ref-unknown-calc.yaml", "REF-UNKNOWN"],
    ["08-ref-unknown-cue.yaml", "REF-UNKNOWN"],
    ["09-ref-unknown-term.yaml", "REF-UNKNOWN"],
    ["10-term-before-def.yaml", "TERM-BEFORE-DEF"],
    ["11-sym-undefined.yaml", "SYM-UNDEFINED"],
    ["12-cue-orphan-trailing.yaml", "CUE-ORPHAN"],
    ["13-cue-orphan-unrevealed.yaml", "CUE-ORPHAN"],
    ["14-calc-eval.yaml", "CALC-EVAL"],
    ["15-calc-mismatch.yaml", "CALC-MISMATCH"],
    ["16-tex-compile.yaml", "TEX-COMPILE"],
  ])("broken fixture %s fails with %s", async (filename, expectedCode) => {
    const file = path.join(BROKEN_DIR, filename);
    const result = await runStaticCheck(file, { writeArtifacts: false });
    expect(result.hasBlocker || result.findings.some((f) => f.severity === "HIGH")).toBe(true);
    expect(result.findings.some((f) => f.code === expectedCode)).toBe(true);
  });
});
