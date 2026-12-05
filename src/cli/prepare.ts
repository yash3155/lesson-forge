import { createLogger, formatFindingsHuman } from "../core/index.js";
import { runPrepare } from "../qa/prepare.js";
import { resolveCheckTarget } from "./check.js";

export async function runPrepareCommand(bookOrPath: string, chapter?: string): Promise<boolean> {
  const logger = createLogger();
  const lessonFile = resolveCheckTarget(bookOrPath, chapter);
  const result = await runPrepare(lessonFile);

  for (const r of result.reports) {
    logger.info(`Prepared [${r.lang}]: ${String(r.stills.length)} stills, preview -> ${r.scriptPreviewPath}`);
    if (r.findings.length > 0) {
      logger.info(formatFindingsHuman(r.findings));
    }
  }
  return !result.hasBlocker;
}
