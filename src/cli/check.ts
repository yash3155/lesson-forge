import { existsSync, statSync } from "node:fs";
import path from "node:path";
import { createLogger, formatFindingsHuman, resolveChapterDir, resolveRepoRoot } from "../core/index.js";
import { runStaticCheck } from "../qa/index.js";

export function resolveCheckTarget(target: string | undefined, chapter?: string): string {
  const repoRoot = resolveRepoRoot();
  if (!target) {
    throw new Error("Missing target: provide a lesson.yaml path, directory, or <book> <chapter>");
  }
  if (chapter) {
    const chDir = resolveChapterDir(repoRoot, target, chapter);
    const authoringYaml = path.join(chDir, "authoring", "lesson.yaml");
    if (existsSync(authoringYaml)) return authoringYaml;
    return path.join(chDir, "lesson.yaml");
  }
  const abs = path.resolve(target);
  if (existsSync(abs) && statSync(abs).isDirectory()) {
    return path.join(abs, "lesson.yaml");
  }
  return abs;
}

export async function runCheckCommand(target: string | undefined, chapter?: string): Promise<boolean> {
  const logger = createLogger();
  const lessonFile = resolveCheckTarget(target, chapter);
  const result = await runStaticCheck(lessonFile, { writeArtifacts: true });

  logger.info(`Checked: ${result.lessonFile}`);
  logger.info(`Report:  ${result.checkReportPath}`);
  if (result.irPaths.length > 0) {
    for (const irPath of result.irPaths) {
      logger.info(`IR:      ${irPath}`);
    }
  }
  logger.info(formatFindingsHuman(result.findings));

  return !result.hasBlocker;
}
