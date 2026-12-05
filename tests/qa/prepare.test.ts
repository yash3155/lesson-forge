import { existsSync } from "node:fs";
import { copyFile, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import { runPrepare } from "../../src/qa/prepare.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");

describe("WP-09 video prepare", () => {
  it("generates stills and script_preview.<lang>.md with 0 layout findings on Hull 4.2", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-prep-"));
    try {
      const tmpLesson = path.join(tmpDir, "lesson.yaml");
      await copyFile(EXAMPLE_LESSON, tmpLesson);
      const res = await runPrepare(tmpLesson);
      expect(res.hasBlocker).toBe(false);
      expect(res.reports.length).toBe(2);
      for (const r of res.reports) {
        expect(r.findings).toEqual([]);
        expect(r.stills.length).toBe(9);
        expect(existsSync(r.scriptPreviewPath)).toBe(true);
        const preview = await readFile(r.scriptPreviewPath, "utf8");
        expect(preview).toContain("## s4_2_ex4_1");
      }
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });

  it("flags LAYOUT-OVERFLOW on a deliberately overflowing scene", async () => {
    const tmpDir = await mkdtemp(path.join(os.tmpdir(), "lf-overflow-"));
    try {
      const longText = "word ".repeat(60).trim();
      const yamlContent = `schema: lesson-forge/lesson@1
meta:
  id: overflow-test
  title: { en: "Overflow", hi: "अतिप्रवाह" }
  book: { id: hull-9e, chapter: 4 }
  languages: [en, hi]
sources:
  - { id: s1, kind: textbook, ref: "Hull 9e, p. 1" }
glossary: []
sections:
  - id: sec1
    number: "1.1"
    title: { en: "Intro", hi: "परिचय" }
    scenes:
      - id: sc_overflow
        template: concept_card
        sources: [s1]
        props:
          question:
            id: q
            text: { en: "${longText}", hi: "${longText}" }
          answer:
            id: a
            text: { en: "Short answer.", hi: "संक्षिप्त उत्तर।" }
        narration:
          - cue: q
          - say: { en: "Question.", hi: "प्रश्न।" }
          - cue: a
          - say: { en: "Answer.", hi: "उत्तर।" }
`;
      const tmpLesson = path.join(tmpDir, "lesson.yaml");
      await writeFile(tmpLesson, yamlContent, "utf8");
      const res = await runPrepare(tmpLesson);
      expect(res.hasBlocker).toBe(true);
      expect(res.reports[0]?.findings.some((f) => f.code === "LAYOUT-OVERFLOW")).toBe(true);
    } finally {
      await rm(tmpDir, { recursive: true, force: true });
    }
  });
});
