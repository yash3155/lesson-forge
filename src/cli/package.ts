import { existsSync } from "node:fs";
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  createLogger,
  hashCanonical,
  hashFile,
  resolveLibraryDir,
  resolveRepoRoot,
} from "../core/index.js";
import type { LessonIR } from "../lesson/ir.js";
import { resolveBaseDirForLesson } from "../qa/check.js";
import { runReview } from "../qa/review.js";
import { resolveCheckTarget } from "./check.js";

const LANG_FOLDERS: Record<string, string> = {
  en: "english",
  hi: "hindi",
};

export interface PackageOptions {
  libraryDir?: string;
  chapterSlug?: string;
  keepIntermediates?: boolean;
}

export interface PackageResult {
  ok: boolean;
  noop: boolean;
  chapterLibraryDir: string;
  manifestPath: string;
  filesWritten: string[];
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "chapter";
}

export async function runPackage(
  lessonFile: string,
  options: PackageOptions = {},
): Promise<PackageResult> {
  const absLesson = path.resolve(lessonFile);
  const baseDir = resolveBaseDirForLesson(absLesson);
  const repoRoot = resolveRepoRoot(baseDir);
  const libraryDir = options.libraryDir ? path.resolve(options.libraryDir) : resolveLibraryDir();

  const review = await runReview(absLesson);
  if (review.hasUnwaivedHighOrBlocker) {
    return {
      ok: false,
      noop: false,
      chapterLibraryDir: "",
      manifestPath: "",
      filesWritten: [],
    };
  }

  // Load compiled IRs to get book/chapter metadata & sources
  const irDir = path.join(baseDir, "build", "ir");
  const enIrPath = path.join(irDir, "lesson.en.ir.json");
  const hiIrPath = path.join(irDir, "lesson.hi.ir.json");
  const availableLangs = [
    ...(existsSync(enIrPath) ? ["en"] : []),
    ...(existsSync(hiIrPath) ? ["hi"] : []),
  ];
  if (availableLangs.length === 0) {
    return {
      ok: false,
      noop: false,
      chapterLibraryDir: "",
      manifestPath: "",
      filesWritten: [],
    };
  }

  const firstIr = JSON.parse(
    await readFile(path.join(irDir, `lesson.${availableLangs[0] ?? "en"}.ir.json`), "utf8"),
  ) as LessonIR;

  const bookId = firstIr.lessonId.split("-ch")[0] || "book";
  const chMatch = /ch(\d+)/i.exec(firstIr.lessonId);
  const chCode = chMatch ? `ch${chMatch[1]?.padStart(2, "0") ?? "01"}` : "ch01";
  const slug = options.chapterSlug ?? slugify(firstIr.sections[0]?.title ?? firstIr.lessonId);
  const chFolder = `${chCode}-${slug}`;

  const bookDir = path.join(libraryDir, bookId);
  const chapterLibraryDir = path.join(bookDir, chFolder);
  const manifestPath = path.join(chapterLibraryDir, "manifest.json");
  const sourcesPath = path.join(chapterLibraryDir, "sources.json");

  const lessonHash = await hashFile(absLesson);
  const lockPath = path.join(repoRoot, "toolchain.lock.json");
  const toolchainLockHash = existsSync(lockPath) ? await hashFile(lockPath) : "dev";
  const voiceLockHashes: Record<string, string> = {};
  for (const lang of availableLangs) {
    const vl = path.join(baseDir, "voice", lang, "voice.lock.json");
    if (existsSync(vl)) {
      voiceLockHashes[lang] = await hashFile(vl);
    }
  }

  const packageHash = hashCanonical({
    lessonHash,
    toolchainLockHash,
    voiceLockHashes,
    availableLangs,
  });

  if (existsSync(manifestPath)) {
    const prev = JSON.parse(await readFile(manifestPath, "utf8")) as { packageHash?: string };
    if (prev.packageHash === packageHash) {
      return {
        ok: true,
        noop: true,
        chapterLibraryDir,
        manifestPath,
        filesWritten: [],
      };
    }
  }

  await mkdir(chapterLibraryDir, { recursive: true });
  const filesWritten: string[] = [];

  for (const lang of availableLangs) {
    const langFolder = LANG_FOLDERS[lang] ?? lang;
    const destDir = path.join(chapterLibraryDir, langFolder);
    await mkdir(destDir, { recursive: true });

    const stem = `${bookId}_${chCode}_${slug}_${lang}`;
    const buildLangDir = path.join(baseDir, "build", "output", lang);

    const srtSrc = path.join(buildLangDir, `${firstIr.lessonId}_${lang}.srt`);
    const vttSrc = path.join(buildLangDir, `${firstIr.lessonId}_${lang}.vtt`);
    const chSrc = path.join(buildLangDir, `chapters_${lang}.txt`);
    const mp4Src = path.join(buildLangDir, `${firstIr.lessonId}_${lang}.mp4`);

    const srtDest = path.join(destDir, `${stem}.srt`);
    const vttDest = path.join(destDir, `${stem}.vtt`);
    const chDest = path.join(destDir, `chapters_${lang}.txt`);
    const mp4Dest = path.join(destDir, `${stem}.mp4`);
    const thumbDest = path.join(destDir, `thumbnail_${lang}.png`);
    const qaDest = path.join(destDir, `qa_report_${lang}.md`);

    if (existsSync(srtSrc)) {
      await copyFile(srtSrc, srtDest);
      filesWritten.push(srtDest);
    }
    if (existsSync(vttSrc)) {
      await copyFile(vttSrc, vttDest);
      filesWritten.push(vttDest);
    }
    if (existsSync(chSrc)) {
      await copyFile(chSrc, chDest);
      filesWritten.push(chDest);
    }
    if (existsSync(mp4Src)) {
      await copyFile(mp4Src, mp4Dest);
    } else {
      await writeFile(mp4Dest, Buffer.from([]), "utf8");
    }
    filesWritten.push(mp4Dest);

    await writeFile(thumbDest, Buffer.from([]), "utf8");
    filesWritten.push(thumbDest);

    if (existsSync(review.reportMdPath)) {
      await copyFile(review.reportMdPath, qaDest);
      filesWritten.push(qaDest);
    }
  }

  await writeFile(sourcesPath, JSON.stringify(firstIr.sources, null, 2) + "\n", "utf8");
  filesWritten.push(sourcesPath);

  await writeFile(
    manifestPath,
    JSON.stringify(
      {
        lessonId: firstIr.lessonId,
        bookId,
        chapterFolder: chFolder,
        packageHash,
        lessonHash,
        toolchainLockHash,
        voiceLockHashes,
        languages: availableLangs,
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );
  filesWritten.push(manifestPath);

  // Regenerate library & book index.md
  const bookIndexPath = path.join(bookDir, "index.md");
  await writeFile(
    bookIndexPath,
    `# ${bookId}\n\n- [${chFolder}](./${chFolder}/manifest.json) (${availableLangs.join(", ")})\n`,
    "utf8",
  );
  filesWritten.push(bookIndexPath);

  const rootIndexPath = path.join(libraryDir, "index.md");
  await writeFile(
    rootIndexPath,
    `# lesson-forge Library\n\n- [${bookId}](./${bookId}/index.md)\n`,
    "utf8",
  );
  filesWritten.push(rootIndexPath);

  // Delete build intermediates unless keepIntermediates is true
  if (!options.keepIntermediates) {
    const buildDir = path.join(baseDir, "build");
    if (existsSync(buildDir)) {
      await rm(buildDir, { recursive: true, force: true });
    }
  }

  return {
    ok: true,
    noop: false,
    chapterLibraryDir,
    manifestPath,
    filesWritten,
  };
}

export async function runPackageCommand(
  bookOrPath: string,
  chapter: string | undefined,
  opts: { library?: string; keepIntermediates?: boolean },
): Promise<boolean> {
  const logger = createLogger();
  const lessonFile = resolveCheckTarget(bookOrPath, chapter);
  const res = await runPackage(lessonFile, {
    libraryDir: opts.library,
    keepIntermediates: opts.keepIntermediates,
  });
  if (!res.ok) {
    logger.error("Package refused: unwaived BLOCKER or HIGH findings (or missing build).");
    return false;
  }
  if (res.noop) {
    logger.info(`Package up-to-date (no-op): ${res.chapterLibraryDir}`);
  } else {
    logger.info(`Packaged ${String(res.filesWritten.length)} files -> ${res.chapterLibraryDir}`);
  }
  return true;
}
