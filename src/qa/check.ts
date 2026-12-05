import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  hashFile,
  hasBlockers,
  resolveRepoRoot,
  sortFindings,
} from "../core/index.js";
import {
  compileLessonToIR,
  loadLessonFile,
  validateLessonSemantics,
  type Finding,
  type Lang,
} from "../lesson/index.js";
import {
  createMathBridge,
  evaluateCalcs,
  validateLessonLatex,
} from "../math/index.js";
import {
  createVerbalizerBridge,
  loadLexicon,
  validateLessonSpeech,
  type LexiconMap,
} from "../speech/text/index.js";
import { checkTemplateBudgets } from "./budgets.js";

export interface StaticCheckResult {
  lessonFile: string;
  baseDir: string;
  findings: Finding[];
  hasBlocker: boolean;
  languages: Lang[];
  irPaths: string[];
  checkReportPath: string;
}

export function resolveBaseDirForLesson(lessonFile: string): string {
  const dir = path.dirname(lessonFile);
  if (path.basename(dir) === "authoring") {
    return path.dirname(dir);
  }
  return dir;
}

export async function runStaticCheck(
  lessonFile: string,
  options: { writeArtifacts?: boolean } = {},
): Promise<StaticCheckResult> {
  const absLesson = path.resolve(lessonFile);
  const baseDir = resolveBaseDirForLesson(absLesson);
  const writeArtifacts = options.writeArtifacts ?? true;
  const repoRoot = resolveRepoRoot(baseDir);

  const loaded = await loadLessonFile(absLesson);
  const findings: Finding[] = [...loaded.findings];
  const irPaths: string[] = [];
  let languages: Lang[] = [];

  if (loaded.lesson) {
    const lesson = loaded.lesson;
    languages = lesson.meta.languages;

    const lexicons: Record<Lang, LexiconMap> = {};
    for (const lang of languages) {
      lexicons[lang] = await loadLexicon(repoRoot, lang);
    }

    findings.push(...validateLessonSemantics(absLesson, lesson, loaded.locator));

    const { values, findings: calcFindings } = evaluateCalcs(absLesson, lesson, loaded.locator);
    findings.push(...calcFindings);
    findings.push(...validateLessonLatex(absLesson, lesson, values, loaded.locator));
    findings.push(...validateLessonSpeech(absLesson, lesson, lexicons, loaded.locator));
    findings.push(...checkTemplateBudgets(absLesson, lesson, loaded.locator));

    const sorted = sortFindings(findings);
    const blocked = hasBlockers(sorted);

    const qaDir = path.join(baseDir, "qa");
    const checkReportPath = path.join(qaDir, "check.json");

    if (writeArtifacts) {
      await mkdir(qaDir, { recursive: true });
      await writeFile(
        checkReportPath,
        JSON.stringify(
          {
            lessonFile: absLesson,
            hasBlocker: blocked,
            counts: {
              BLOCKER: sorted.filter((f) => f.severity === "BLOCKER").length,
              HIGH: sorted.filter((f) => f.severity === "HIGH").length,
              MEDIUM: sorted.filter((f) => f.severity === "MEDIUM").length,
              LOW: sorted.filter((f) => f.severity === "LOW").length,
            },
            findings: sorted,
          },
          null,
          2,
        ) + "\n",
        "utf8",
      );

      if (!blocked) {
        const lockPath = path.join(repoRoot, "toolchain.lock.json");
        const lockHash = existsSync(lockPath) ? await hashFile(lockPath) : "dev";
        const irDir = path.join(baseDir, "build", "ir");
        await mkdir(irDir, { recursive: true });

        const math = createMathBridge(absLesson, loaded.locator);
        const verbalizer = createVerbalizerBridge(lexicons);

        for (const lang of languages) {
          const ir = compileLessonToIR(lesson, {
            lang,
            toolchainLockHash: lockHash,
            math,
            verbalizer,
          });
          const irPath = path.join(irDir, `lesson.${lang}.ir.json`);
          await writeFile(irPath, JSON.stringify(ir, null, 2) + "\n", "utf8");
          irPaths.push(irPath);
        }
      }
    }

    return {
      lessonFile: absLesson,
      baseDir,
      findings: sorted,
      hasBlocker: blocked,
      languages,
      irPaths,
      checkReportPath,
    };
  }

  const sorted = sortFindings(findings);
  const qaDir = path.join(baseDir, "qa");
  const checkReportPath = path.join(qaDir, "check.json");
  if (writeArtifacts) {
    await mkdir(qaDir, { recursive: true });
    await writeFile(
      checkReportPath,
      JSON.stringify({ lessonFile: absLesson, hasBlocker: true, findings: sorted }, null, 2) + "\n",
      "utf8",
    );
  }

  return {
    lessonFile: absLesson,
    baseDir,
    findings: sorted,
    hasBlocker: true,
    languages,
    irPaths,
    checkReportPath,
  };
}
