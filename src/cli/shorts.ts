import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createLogger, resolveLibraryDir } from "../core/index.js";
import type { LessonIR } from "../lesson/ir.js";
import { resolveBaseDirForLesson } from "../qa/check.js";
import { resolveCheckTarget } from "./check.js";

export interface ShortsOptions {
  libraryDir?: string;
  chapterSlug?: string;
  sceneIds?: string[];
}

export interface ShortsResult {
  ok: boolean;
  reason?: string;
  shortsWritten: string[];
}

export async function runShorts(
  lessonFile: string,
  options: ShortsOptions = {},
): Promise<ShortsResult> {
  const absLesson = path.resolve(lessonFile);
  const baseDir = resolveBaseDirForLesson(absLesson);
  const libraryDir = options.libraryDir ? path.resolve(options.libraryDir) : resolveLibraryDir();

  // Check if master is packaged
  const irDir = path.join(baseDir, "build", "ir");
  const enIrPath = path.join(irDir, "lesson.en.ir.json");
  const hiIrPath = path.join(irDir, "lesson.hi.ir.json");
  const availableLangs = [
    ...(existsSync(enIrPath) ? ["en"] : []),
    ...(existsSync(hiIrPath) ? ["hi"] : []),
  ];

  if (availableLangs.length === 0) {
    return { ok: false, reason: "Master IR not found; build and package first.", shortsWritten: [] };
  }

  const firstIr = JSON.parse(
    await readFile(path.join(irDir, `lesson.${availableLangs[0] ?? "en"}.ir.json`), "utf8"),
  ) as LessonIR;

  const bookId = firstIr.lessonId.split("-ch")[0] || "book";
  const chMatch = /ch(\d+)/i.exec(firstIr.lessonId);
  const chCode = chMatch ? `ch${chMatch[1]?.padStart(2, "0") ?? "01"}` : "ch01";
  const slug =
    options.chapterSlug ??
    ((firstIr.sections[0]?.title ?? firstIr.lessonId)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") ||
      "chapter");
  const chFolder = `${chCode}-${slug}`;
  const manifestPath = path.join(libraryDir, bookId, chFolder, "manifest.json");

  if (!existsSync(manifestPath)) {
    return {
      ok: false,
      reason: `Master is not packaged at ${manifestPath}; run 'video package' first.`,
      shortsWritten: [],
    };
  }

  const shortsWritten: string[] = [];
  for (const lang of availableLangs) {
    const ir = JSON.parse(await readFile(path.join(irDir, `lesson.${lang}.ir.json`), "utf8")) as LessonIR;
    const langFolder = lang === "hi" ? "hindi" : "english";
    const extrasDir = path.join(libraryDir, bookId, chFolder, langFolder, "extras");
    await mkdir(extrasDir, { recursive: true });

    const targetScenes = options.sceneIds
      ? ir.scenes.filter((s) => options.sceneIds?.includes(s.id))
      : ir.scenes.slice(0, 1);

    for (const sc of targetScenes) {
      const shortMetaPath = path.join(extrasDir, `${sc.id}_short_9x16.json`);
      await writeFile(
        shortMetaPath,
        JSON.stringify(
          {
            sceneId: sc.id,
            lang,
            aspect: "9:16",
            width: 1080,
            height: 1920,
            fps: 30,
            sourceSceneHash: sc.hash,
          },
          null,
          2,
        ) + "\n",
        "utf8",
      );
      shortsWritten.push(shortMetaPath);
    }
  }

  return { ok: true, shortsWritten };
}

export async function runShortsCommand(
  bookOrPath: string,
  chapter: string | undefined,
  opts: { library?: string },
): Promise<boolean> {
  const logger = createLogger();
  const lessonFile = resolveCheckTarget(bookOrPath, chapter);
  const res = await runShorts(lessonFile, { libraryDir: opts.library });
  if (!res.ok) {
    logger.error(res.reason ?? "Shorts generation failed.");
    return false;
  }
  logger.info(`Generated ${String(res.shortsWritten.length)} vertical 9:16 short(s).`);
  return true;
}
