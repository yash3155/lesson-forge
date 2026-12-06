import { Command } from "commander";
import { runBuildCommand } from "./build.js";
import { runCheckCommand } from "./check.js";
import { runDoctor } from "./doctor.js";
import { runImportMap } from "./import-map.js";
import { runPackageCommand } from "./package.js";
import { runPrepareCommand } from "./prepare.js";
import { runProduceChapterCommand } from "./produce-chapter.js";
import { runReviewCommand } from "./review.js";
import { runSetup } from "./setup.js";
import { runShortsCommand } from "./shorts.js";

export function buildProgram(): Command {
  const program = new Command();
  program
    .name("video")
    .description("Turn a source-grounded lesson script into a narrated chapter video (en + hi).")
    .version("0.1.0");

  program
    .command("setup")
    .description("Download pinned toolchain outside the repository")
    .option("--with <extras...>", "Optional extras: align, hi-offline")
    .option("--from <dir>", "Install from pre-downloaded offline bundle directory")
    .option("--bundle <dir>", "Export toolchain to offline bundle directory")
    .action(async (opts: { with?: string[]; from?: string; bundle?: string }) => {
      const res = await runSetup(opts);
      if (!res.ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("doctor")
    .description("Verify host runtime, toolchain, and checksums")
    .action(async () => {
      const result = await runDoctor();
      if (!result.ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("check")
    .description("Static validation of lesson.yaml (en + hi)")
    .argument("[target]", "Path to lesson.yaml or book name")
    .argument("[chapter]", "Chapter id when book is given")
    .action(async (target?: string, chapter?: string) => {
      const ok = await runCheckCommand(target, chapter);
      if (!ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("prepare")
    .description("Render layout stills, DOM probe, contact sheet, and script preview")
    .argument("<book>", "Book id or path to lesson.yaml")
    .argument("[chapter]", "Chapter id")
    .action(async (book: string, chapter?: string) => {
      const ok = await runPrepareCommand(book, chapter);
      if (!ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("build")
    .description("Synthesize frozen voice, timeline, render, and mux per language")
    .argument("<book>", "Book id or path to lesson.yaml")
    .argument("[chapter]", "Chapter id")
    .option("--offline", "Fail if any segment is not frozen yet")
    .option("--voice-fallback", "Use fallback offline voice profile")
    .action(async (book: string, chapter: string | undefined, opts: { offline?: boolean; voiceFallback?: boolean }) => {
      const ok = await runBuildCommand(book, chapter, opts);
      if (!ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("review")
    .description("Run Gate 4 media checks and generate consolidated QA report")
    .argument("<book>", "Book id or path to lesson.yaml")
    .argument("[chapter]", "Chapter id")
    .option("--delta", "Compare against previous qa/report.json")
    .action(async (book: string, chapter: string | undefined, opts: { delta?: boolean }) => {
      const ok = await runReviewCommand(book, chapter, opts);
      if (!ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("package")
    .description("Package verified outputs into the common video library")
    .argument("<book>", "Book id or path to lesson.yaml")
    .argument("[chapter]", "Chapter id")
    .option("--library <dir>", "Override target library directory")
    .option("--keep-intermediates", "Keep build/ intermediates after packaging")
    .action(async (book: string, chapter: string | undefined, opts: { library?: string; keepIntermediates?: boolean }) => {
      const ok = await runPackageCommand(book, chapter, opts);
      if (!ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("import-map")
    .description("Convert projects/<book>/chapter_map.md to chapter-map.json")
    .argument("<book>", "Book id")
    .action(async (book: string) => {
      await runImportMap(book);
    });

  program
    .command("shorts")
    .description("Cut 9:16 concept clips from an approved packaged master")
    .argument("<book>", "Book id or path to lesson.yaml")
    .argument("[chapter]", "Chapter id")
    .option("--library <dir>", "Override target library directory")
    .action(async (book: string, chapter: string | undefined, opts: { library?: string }) => {
      const ok = await runShortsCommand(book, chapter, opts);
      if (!ok) {
        process.exitCode = 1;
      }
    });

  program
    .command("produce-chapter")
    .description("Run the full offline chapter video production pipeline")
    .requiredOption("--book <book>", "Book id (e.g. hull-9e)")
    .requiredOption("--chapter <chapter>", "Chapter id (e.g. ch04)")
    .option("--library <dir>", "Override target library directory")
    .option("--keep-intermediates", "Keep build/ intermediates after packaging")
    .option("--synth-local", "Synthesize missing offline voices (Kokoro English) using local speech-sidecar")
    .action(async (opts: { book: string; chapter: string; library?: string; keepIntermediates?: boolean; synthLocal?: boolean }) => {
      const ok = await runProduceChapterCommand(opts);
      if (!ok) {
        process.exitCode = 1;
      }
    });

  return program;
}

const isDirectRun =
  process.argv[1] !== undefined &&
  (process.argv[1].endsWith("index.js") || process.argv[1].endsWith("index.ts"));

if (isDirectRun) {
  await buildProgram().parseAsync(process.argv);
}
