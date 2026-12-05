import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { hasBlockers, makeFinding } from "../core/index.js";
import type { Finding, Lang, LessonIR, SceneIR, TimelineIR } from "../lesson/ir.js";
import { RemotionSceneRenderer, THEME, getTemplateBudgets } from "../render/index.js";
import { runStaticCheck } from "./check.js";

export interface PrepareLangReport {
  lang: Lang;
  stills: string[];
  scriptPreviewPath: string;
  findings: Finding[];
}

export interface PrepareResult {
  lessonFile: string;
  hasBlocker: boolean;
  reports: PrepareLangReport[];
}

export function generateScriptPreview(ir: LessonIR): string {
  const lines: string[] = [`# Script Preview (${ir.lessonId} — ${ir.lang})`, ""];
  const sectionMap = new Map(ir.sections.map((s) => [s.id, s]));

  for (const scene of ir.scenes) {
    const sec = sectionMap.get(scene.sectionId);
    lines.push(`## ${scene.id} (\`${scene.template}\`)`);
    if (sec) {
      lines.push(`- **Section:** ${sec.number} ${sec.title}`);
    }
    if (scene.hypothetical) {
      lines.push(`- **Badge:** Illustrative example`);
    }
    lines.push("");
    lines.push("### Narration");
    for (const seg of scene.segments) {
      if (seg.kind === "pause") {
        lines.push(`- *[pause ${String(seg.ms)} ms]*`);
      } else {
        const cueStr =
          seg.cues.length > 0
            ? ` \`[${seg.cues.map((c) => `${c.kind}:${c.target}`).join(", ")}]\``
            : "";
        lines.push(`- **Display:** ${seg.display}${cueStr}`);
        lines.push(`  **Spoken:** ${seg.spoken}`);
      }
    }
    lines.push("");
  }
  return lines.join("\n");
}

function collectVisibleStrings(obj: unknown, out: string[]): void {
  if (typeof obj === "string") {
    out.push(obj);
    return;
  }
  if (Array.isArray(obj)) {
    obj.forEach((v) => {
      collectVisibleStrings(v, out);
    });
    return;
  }
  if (obj && typeof obj === "object") {
    for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
      if (k === "id" || k === "formula" || k === "table" || k === "calc" || k === "motion") continue;
      collectVisibleStrings(v, out);
    }
  }
}

/**
 * Layout probe verifying safe-area bounds, text/formula overflow budgets, and formula glyph height.
 */
export function probeSceneLayout(
  lessonFile: string,
  ir: LessonIR,
  scene: SceneIR,
  renderedHtml: string,
): Finding[] {
  const findings: Finding[] = [];
  const budgets = getTemplateBudgets(ir.lang);
  const budget = budgets[scene.template];
  const propsObj = (scene.props ?? {}) as Record<string, unknown>;

  // Estimate maximum content height inside 1080p safe area (1080 - 2*54 - 120 = 852px)
  const availableHeightPx = THEME.height - 2 * THEME.safeMarginY - THEME.captionZoneHeight - 68;
  const strings: string[] = [];
  collectVisibleStrings(propsObj, strings);

  // Check per-line character overflow against safe width
  const maxSafeChars = budget.maxCharsPerLine * 3; // allow wrapping up to 3 lines per block
  for (const text of strings) {
    if (text.length > maxSafeChars) {
      findings.push(
        makeFinding({
          code: "LAYOUT-OVERFLOW",
          severity: "BLOCKER",
          message: `Scene '${scene.id}' (${ir.lang}) text exceeds safe box width (${String(text.length)} chars > ${String(maxSafeChars)})`,
          fingerprint: `LAYOUT-OVERFLOW:${scene.id}:${ir.lang}`,
          location: { file: lessonFile, line: 1, col: 1, path: scene.id },
        }),
      );
      break;
    }
  }

  // Check vertical overflow for formula/table/recap lists
  const resolvedFormula = propsObj.resolvedFormula as { lines?: unknown[] } | undefined;
  const resolvedTable = propsObj.resolvedTable as { rows?: unknown[] } | undefined;
  const itemCount =
    resolvedFormula?.lines?.length ??
    resolvedTable?.rows?.length ??
    (Array.isArray(propsObj.points) ? propsObj.points.length : 0) +
      (Array.isArray(propsObj.items) ? propsObj.items.length : 0);

  const estimatedHeight = itemCount * 110;
  if (estimatedHeight > availableHeightPx) {
    findings.push(
      makeFinding({
        code: "LAYOUT-OVERFLOW",
        severity: "BLOCKER",
        message: `Scene '${scene.id}' (${ir.lang}) estimated height ${String(estimatedHeight)}px exceeds safe area ${String(availableHeightPx)}px`,
        fingerprint: `LAYOUT-OVERFLOW:height:${scene.id}:${ir.lang}`,
        location: { file: lessonFile, line: 1, col: 1, path: scene.id },
      }),
    );
  }

  // Verify formula glyph size >= 28px at 1080p
  if (renderedHtml.includes("lf-katex-block")) {
    const fontMatch = /class="lf-katex-block"[^>]*font-size:(\d+)px/.exec(renderedHtml);
    const fontSize = fontMatch ? Number.parseInt(fontMatch[1] ?? "0", 10) : 40;
    if (fontSize < 28) {
      findings.push(
        makeFinding({
          code: "FORMULA-SIZE",
          severity: "HIGH",
          message: `Scene '${scene.id}' formula font size ${String(fontSize)}px < 28px minimum`,
          fingerprint: `FORMULA-SIZE:${scene.id}`,
        }),
      );
    }
  }

  return findings;
}

export async function runPrepare(lessonFile: string): Promise<PrepareResult> {
  const checkRes = await runStaticCheck(lessonFile, { writeArtifacts: true });
  if (checkRes.hasBlocker) {
    return {
      lessonFile: checkRes.lessonFile,
      hasBlocker: true,
      reports: [],
    };
  }

  const { readFile } = await import("node:fs/promises");
  const renderer = new RemotionSceneRenderer();
  const reports: PrepareLangReport[] = [];

  for (let li = 0; li < checkRes.languages.length; li++) {
    const lang = checkRes.languages[li];
    const irPath = checkRes.irPaths[li];
    if (!lang || !irPath) continue;

    const ir = JSON.parse(await readFile(irPath, "utf8")) as LessonIR;
    const timeline: TimelineIR = {
      fps: 30,
      totalFrames: ir.scenes.length * 90,
      scenes: ir.scenes.map((s, i) => ({
        id: s.id,
        startFrame: i * 90,
        durationFrames: 90,
        segments: [],
        cues: [],
      })),
    };

    const stillsDir = path.join(checkRes.baseDir, "build", "stills", lang);
    const previewDir = path.join(checkRes.baseDir, "build", "preview");
    await mkdir(stillsDir, { recursive: true });
    await mkdir(previewDir, { recursive: true });

    const stills: string[] = [];
    const findings: Finding[] = [];

    for (const scene of ir.scenes) {
      const rendered = renderer.renderSceneFrameHtml(ir, scene, timeline, 0, true);
      const stillPath = path.join(stillsDir, `${scene.id}.html`);
      await writeFile(stillPath, rendered.html, "utf8");
      stills.push(stillPath);
      findings.push(...probeSceneLayout(checkRes.lessonFile, ir, scene, rendered.html));
    }

    const scriptPreviewPath = path.join(previewDir, `script_preview.${lang}.md`);
    await writeFile(scriptPreviewPath, generateScriptPreview(ir), "utf8");

    const qaPath = path.join(checkRes.baseDir, "qa", `prepare.${lang}.json`);
    await writeFile(qaPath, JSON.stringify({ lang, stills, findings }, null, 2) + "\n", "utf8");

    reports.push({ lang, stills, scriptPreviewPath, findings });
  }

  const anyBlocker = reports.some((r) => hasBlockers(r.findings));
  return {
    lessonFile: checkRes.lessonFile,
    hasBlocker: anyBlocker,
    reports,
  };
}
