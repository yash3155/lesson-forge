import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { makeFinding, sortFindings } from "../core/index.js";
import type { Finding } from "../lesson/ir.js";
import { resolveBaseDirForLesson } from "./check.js";
import { applyWaivers, loadWaivers, type ReviewedFinding } from "./waivers.js";

export interface ReviewDelta {
  added: string[];
  resolved: string[];
  unchanged: string[];
}

export interface ReviewReport {
  lessonFile: string;
  hasBlocker: boolean;
  hasUnwaivedHighOrBlocker: boolean;
  findings: ReviewedFinding[];
  delta?: ReviewDelta;
  reportJsonPath: string;
  reportMdPath: string;
  reviewChecklistPath: string;
}

const FORBIDDEN_VISIBLE_TOKENS = ["undefined", "NaN", "\\frac", "[["];

export async function runReview(
  lessonFile: string,
  options: { delta?: boolean; languages?: string[] } = {},
): Promise<ReviewReport> {
  const absLesson = path.resolve(lessonFile);
  const baseDir = resolveBaseDirForLesson(absLesson);
  const qaDir = path.join(baseDir, "qa");
  await mkdir(qaDir, { recursive: true });

  const allFindings: Finding[] = [];

  // Gate 1: qa/check.json
  const checkPath = path.join(qaDir, "check.json");
  if (existsSync(checkPath)) {
    const data = JSON.parse(await readFile(checkPath, "utf8")) as { findings?: Finding[] };
    allFindings.push(...(data.findings ?? []));
  }

  // Gate 2 & 3 + Gate 4 checks per language
  const langs = options.languages ?? ["en", "hi"];
  for (const lang of langs) {
    const prepPath = path.join(qaDir, `prepare.${lang}.json`);
    if (existsSync(prepPath)) {
      const data = JSON.parse(await readFile(prepPath, "utf8")) as {
        findings?: Finding[];
        stills?: string[];
      };
      allFindings.push(...(data.findings ?? []));

      // OCR-TOKENS check on rendered stills
      for (const stillPath of data.stills ?? []) {
        if (!existsSync(stillPath)) continue;
        const html = await readFile(stillPath, "utf8");
        const stripped = html
          .replace(/<annotation[^>]*>[\s\S]*?<\/annotation>/g, " ")
          .replace(/<[^>]+>/g, " ");
        for (const tok of FORBIDDEN_VISIBLE_TOKENS) {
          if (stripped.includes(tok)) {
            allFindings.push(
              makeFinding({
                code: "OCR-TOKENS",
                severity: "HIGH",
                message: `Forbidden token '${tok}' visible in ${path.basename(stillPath)} (${lang})`,
                fingerprint: `OCR-TOKENS:${path.basename(stillPath)}:${lang}:${tok}`,
              }),
            );
          }
        }
      }
    }

    const buildLogPath = path.join(baseDir, "build", `build-log.${lang}.json`);
    if (existsSync(buildLogPath)) {
      const data = JSON.parse(await readFile(buildLogPath, "utf8")) as {
        findings?: Finding[];
        srtPath?: string;
        vttPath?: string;
      };
      allFindings.push(...(data.findings ?? []));

      if (data.srtPath && data.vttPath) {
        if (!existsSync(data.srtPath) || !existsSync(data.vttPath)) {
          allFindings.push(
            makeFinding({
              code: "CAPTIONS",
              severity: "BLOCKER",
              message: `Missing SRT/VTT captions for '${lang}'`,
              fingerprint: `CAPTIONS:missing:${lang}`,
            }),
          );
        }
      }
    }
  }

  const sorted = sortFindings(allFindings);
  const waivers = await loadWaivers(path.join(qaDir, "waivers.yaml"));
  const reviewed = applyWaivers(sorted, waivers);

  const reportJsonPath = path.join(qaDir, "report.json");
  const reportMdPath = path.join(qaDir, "report.md");
  const reviewChecklistPath = path.join(qaDir, "review.yaml");

  let delta: ReviewDelta | undefined;
  if (options.delta && existsSync(reportJsonPath)) {
    const prev = JSON.parse(await readFile(reportJsonPath, "utf8")) as {
      findings?: ReviewedFinding[];
    };
    const prevSet = new Set((prev.findings ?? []).map((f) => f.fingerprint));
    const currSet = new Set(reviewed.map((f) => f.fingerprint));
    delta = {
      added: [...currSet].filter((fp) => !prevSet.has(fp)),
      resolved: [...prevSet].filter((fp) => !currSet.has(fp)),
      unchanged: [...currSet].filter((fp) => prevSet.has(fp)),
    };
  }

  const hasBlocker = reviewed.some((f) => f.severity === "BLOCKER");
  const hasUnwaivedHighOrBlocker = reviewed.some(
    (f) => f.severity === "BLOCKER" || (f.severity === "HIGH" && !f.waived),
  );

  await writeFile(
    reportJsonPath,
    JSON.stringify(
      {
        lessonFile: absLesson,
        hasBlocker,
        hasUnwaivedHighOrBlocker,
        findings: reviewed,
        delta,
      },
      null,
      2,
    ) + "\n",
    "utf8",
  );

  const mdLines: string[] = [
    `# QA Report`,
    "",
    `- **Lesson:** \`${absLesson}\``,
    `- **Package blocked:** ${String(hasUnwaivedHighOrBlocker)}`,
    "",
    "## Findings",
  ];
  if (reviewed.length === 0) {
    mdLines.push("No findings.");
  } else {
    for (const f of reviewed) {
      const loc = f.location ? ` (${f.location.file}:${String(f.location.line)})` : "";
      const waiveNote = f.waived
        ? f.waivedContentChanged
          ? ` — *waived, content changed* (${f.waiverReason ?? ""})`
          : ` — *waived* (${f.waiverReason ?? ""})`
        : "";
      mdLines.push(`- **[${f.severity}] ${f.code}**${loc}: ${f.message}${waiveNote}`);
    }
  }
  await writeFile(reportMdPath, mdLines.join("\n") + "\n", "utf8");

  if (!existsSync(reviewChecklistPath)) {
    await writeFile(
      reviewChecklistPath,
      [
        "# Human QA checklist (Gate 4)",
        "accuracy: pending",
        "clarity: pending",
        "sync: pending",
        "legibility: pending",
        "",
      ].join("\n"),
      "utf8",
    );
  }

  return {
    lessonFile: absLesson,
    hasBlocker,
    hasUnwaivedHighOrBlocker,
    findings: reviewed,
    delta,
    reportJsonPath,
    reportMdPath,
    reviewChecklistPath,
  };
}
