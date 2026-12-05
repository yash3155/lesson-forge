import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { parseChapterMapMarkdown } from "../../src/cli/import-map.js";
import { resolveRepoRoot } from "../../src/core/paths.js";

const REPO_ROOT = resolveRepoRoot();

describe("WP-12 Authoring assistant & import-map", () => {
  it("parses projects/hull-9e/chapter_map.md into structured chapter-map.json", async () => {
    const md = await readFile(path.join(REPO_ROOT, "projects", "hull-9e", "chapter_map.md"), "utf8");
    const parsed = parseChapterMapMarkdown("hull-9e", md);
    expect(parsed.book).toBe("hull-9e");
    expect(parsed.chapters.length).toBe(36);
    const ch4 = parsed.chapters.find((c) => c.chapter === 4);
    expect(ch4).toBeDefined();
    expect(ch4?.sections.some((s) => s.number === "4.2")).toBe(true);
  });
});
