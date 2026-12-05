import { createLogger } from "../core/index.js";
import { runReview } from "../qa/review.js";
import { resolveCheckTarget } from "./check.js";

export async function runReviewCommand(
  bookOrPath: string,
  chapter: string | undefined,
  opts: { delta?: boolean },
): Promise<boolean> {
  const logger = createLogger();
  const lessonFile = resolveCheckTarget(bookOrPath, chapter);
  const res = await runReview(lessonFile, { delta: opts.delta });
  logger.info(`QA Report: ${res.reportMdPath}`);
  logger.info(`Findings:  ${String(res.findings.length)} (blocked=${String(res.hasUnwaivedHighOrBlocker)})`);
  return !res.hasUnwaivedHighOrBlocker;
}
