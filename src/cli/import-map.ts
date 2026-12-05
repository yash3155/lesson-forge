import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createLogger, resolveRepoRoot } from "../core/index.js";

export interface ChapterMapSection {
  number: string;
  title: string;
  pdfPage?: number;
}

export interface ChapterMapChapter {
  chapter: number;
  title: string;
  sections: ChapterMapSection[];
}

export interface ChapterMapJson {
  book: string;
  chapters: ChapterMapChapter[];
}

export function parseChapterMapMarkdown(book: string, markdown: string): ChapterMapJson {
  const chapters: ChapterMapChapter[] = [];
  let current: ChapterMapChapter | null = null;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    const chMatch = /^####\s+Chapter\s+(\d+)\.\s+(.+)$/.exec(line);
    if (chMatch) {
      current = {
        chapter: Number.parseInt(chMatch[1] ?? "0", 10),
        title: (chMatch[2] ?? "").trim(),
        sections: [],
      };
      chapters.push(current);
      continue;
    }

    if (current) {
      const secMatch = /^-\s+([0-9]+(?:\.[0-9]+)*)\s+(.+?)(?:\s+[—-]\s+PDF\s+p\.\s*(\d+))?$/.exec(
        line,
      );
      if (secMatch) {
        current.sections.push({
          number: secMatch[1] ?? "",
          title: (secMatch[2] ?? "").trim(),
          pdfPage: secMatch[3] ? Number.parseInt(secMatch[3], 10) : undefined,
        });
      }
    }
  }

  return { book, chapters };
}

export async function runImportMap(book: string): Promise<{ outPath: string; chapterCount: number }> {
  const logger = createLogger();
  const repoRoot = resolveRepoRoot();
  const mdPath = path.join(repoRoot, "projects", book, "chapter_map.md");
  const outPath = path.join(repoRoot, "projects", book, "chapter-map.json");
  const md = await readFile(mdPath, "utf8");
  const parsed = parseChapterMapMarkdown(book, md);
  await writeFile(outPath, JSON.stringify(parsed, null, 2) + "\n", "utf8");
  logger.info(`Imported ${String(parsed.chapters.length)} chapters -> ${outPath}`);
  return { outPath, chapterCount: parsed.chapters.length };
}
