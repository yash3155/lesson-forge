import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { stringify as stringifyYaml } from "yaml";
import { hashCanonical, resolveChapterDir } from "../core/index.js";
import type { Lang, TemplateId } from "./ir.js";
import type {
  CalcYaml,
  FormulaYaml,
  GlossaryEntryYaml,
  LessonYaml,
  NarrationItemYaml,
  SceneYaml,
  SectionYaml,
  SourceYaml,
  TableYaml,
} from "./schema.js";

const VALID_TEMPLATES = new Set<TemplateId>([
  "title_card",
  "roadmap",
  "concept_card",
  "definition_card",
  "formula_derivation",
  "worked_example",
  "comparison_table",
  "line_chart",
  "cashflow_timeline",
  "misconception_split",
  "recap",
  "surface_3d",
]);

export const GENERATED_HEADER_PREFIX = "# generated-from: ";

export interface ScriptIssue {
  file: string;
  line: number;
  sceneRef: string;
  field: string;
  message: string;
}

export interface ParsedShowItem {
  index: number;
  line: number;
  kind: "text" | "latex" | "table_row" | "labeled";
  label?: string;
  content: string;
}

export interface ParsedScriptScene {
  sceneNumber: string;
  title: string;
  line: number;
  sectionNumber: string;
  sectionTitle: string;
  template?: string;
  templateLine?: number;
  definesRaw?: string;
  definesLine?: number;
  showItems: ParsedShowItem[];
  showLine?: number;
  sayLines: { line: number; text: string }[];
  sayLine?: number;
  sourceRaw?: string;
  sourceLine?: number;
  calcBlock?: string;
  calcLine?: number;
  columnsRaw?: string;
  columnsLine?: number;
  chartBlock?: string;
  chartLine?: number;
  cashflowBlock?: string;
  cashflowLine?: number;
  glossaryBlock?: string;
  glossaryLine?: number;
}

export interface ParsedDraftScript {
  filePath: string;
  title?: string;
  currency?: string;
  scenes: ParsedScriptScene[];
  issues: ScriptIssue[];
}

export interface ChapterDiscoveryResult {
  chapterDir: string;
  authoringLessonPath: string;
  rootLessonPath: string;
  enScriptPath: string;
  hiScriptPath: string | null;
  mode: "lesson-yaml" | "script-only" | "missing";
  isGeneratedLessonYaml: boolean;
}

function slugifyId(input: string, fallback = "item"): string {
  const cleaned = input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  if (!cleaned) return fallback;
  return /^[a-z]/.test(cleaned) ? cleaned.slice(0, 64) : `id_${cleaned}`.slice(0, 64);
}

function unwrapBackticks(text: string): string {
  const trimmed = text.trim();
  if (trimmed.startsWith("`") && trimmed.endsWith("`") && trimmed.length >= 2) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function discoverChapterInputs(
  repoRoot: string,
  book: string,
  chapter: string,
): ChapterDiscoveryResult {
  const chapterDir = resolveChapterDir(repoRoot, book, chapter);
  const authoringLessonPath = path.join(chapterDir, "authoring", "lesson.yaml");
  const rootLessonPath = path.join(chapterDir, "lesson.yaml");
  const enScriptPath = path.join(chapterDir, "inputs", "draft_script.md");
  const hiCandidate1 = path.join(chapterDir, "inputs", "draft_script.hi.md");
  const hiCandidate2 = path.join(chapterDir, "inputs", "draft_script_hi.md");
  const hiScriptPath = existsSync(hiCandidate1)
    ? hiCandidate1
    : existsSync(hiCandidate2)
      ? hiCandidate2
      : null;

  if (existsSync(authoringLessonPath)) {
    return {
      chapterDir,
      authoringLessonPath,
      rootLessonPath,
      enScriptPath,
      hiScriptPath,
      mode: "lesson-yaml",
      isGeneratedLessonYaml: false,
    };
  }
  if (existsSync(rootLessonPath)) {
    return {
      chapterDir,
      authoringLessonPath: rootLessonPath,
      rootLessonPath,
      enScriptPath,
      hiScriptPath,
      mode: "lesson-yaml",
      isGeneratedLessonYaml: false,
    };
  }
  if (existsSync(enScriptPath)) {
    return {
      chapterDir,
      authoringLessonPath,
      rootLessonPath,
      enScriptPath,
      hiScriptPath,
      mode: "script-only",
      isGeneratedLessonYaml: true,
    };
  }
  return {
    chapterDir,
    authoringLessonPath,
    rootLessonPath,
    enScriptPath,
    hiScriptPath,
    mode: "missing",
    isGeneratedLessonYaml: false,
  };
}

export async function isGeneratedLessonFile(lessonPath: string): Promise<boolean> {
  if (!existsSync(lessonPath)) return false;
  const content = await readFile(lessonPath, "utf8");
  return content.startsWith(GENERATED_HEADER_PREFIX);
}

export function parseDraftScript(markdown: string, filePath: string): ParsedDraftScript {
  const lines = markdown.split(/\r?\n/);
  const scenes: ParsedScriptScene[] = [];
  const issues: ScriptIssue[] = [];

  let chapterTitle: string | undefined;
  let currency: string | undefined;
  let sectionNumber = "1";
  let sectionTitle = "Introduction";
  let current: ParsedScriptScene | null = null;
  let mode:
    | "none"
    | "show"
    | "say"
    | "calc"
    | "chart"
    | "cashflow"
    | "glossary" = "none";
  let inLatexFence = false;
  let latexBuffer: string[] = [];
  let latexStartLine = 0;
  let latexIndex = 0;

  const flushScene = () => {
    if (current) {
      scenes.push(current);
      current = null;
    }
    mode = "none";
    inLatexFence = false;
    latexBuffer = [];
  };

  for (let idx = 0; idx < lines.length; idx++) {
    const lineNo = idx + 1;
    const raw = lines[idx] ?? "";
    const trimmed = raw.trim();

    if (inLatexFence) {
      if (trimmed.startsWith("```")) {
        if (current) {
          current.showItems.push({
            index: latexIndex,
            line: latexStartLine,
            kind: "latex",
            content: latexBuffer.join("\n").trim(),
          });
        }
        inLatexFence = false;
        latexBuffer = [];
      } else {
        latexBuffer.push(raw);
      }
      continue;
    }

    if (!current && /^#\s+(.+)$/.test(trimmed)) {
      const m = /^#\s+(.+)$/.exec(trimmed);
      if (m?.[1]) chapterTitle = m[1].trim();
      continue;
    }

    if (!current && /^CURRENCY:\s*([A-Z]{3})$/i.test(trimmed)) {
      const m = /^CURRENCY:\s*([A-Z]{3})$/i.exec(trimmed);
      if (m?.[1]) currency = m[1].toUpperCase();
      continue;
    }

    const secMatch = /^##\s+([0-9A-Za-z]+(?:\.[0-9A-Za-z]+)*)\s+(.+)$/.exec(trimmed);
    if (secMatch) {
      flushScene();
      sectionNumber = secMatch[1] ?? "1";
      sectionTitle = (secMatch[2] ?? "").trim();
      continue;
    }

    const sceneMatch = /^###\s+Scene\s+([0-9A-Za-z]+)\s*:\s*(.+)$/i.exec(trimmed);
    if (sceneMatch) {
      flushScene();
      current = {
        sceneNumber: sceneMatch[1] ?? String(scenes.length + 1),
        title: (sceneMatch[2] ?? "").trim(),
        line: lineNo,
        sectionNumber,
        sectionTitle,
        showItems: [],
        sayLines: [],
      };
      continue;
    }

    if (!current) continue;

    const templateMatch = /^TEMPLATE:\s*(.+)$/.exec(trimmed);
    if (templateMatch) {
      current.template = (templateMatch[1] ?? "").trim();
      current.templateLine = lineNo;
      mode = "none";
      continue;
    }

    const definesMatch = /^DEFINES:\s*(.+)$/.exec(trimmed);
    if (definesMatch) {
      current.definesRaw = (definesMatch[1] ?? "").trim();
      current.definesLine = lineNo;
      mode = "none";
      continue;
    }

    const columnsMatch = /^COLUMNS:\s*(.+)$/.exec(trimmed);
    if (columnsMatch) {
      current.columnsRaw = (columnsMatch[1] ?? "").trim();
      current.columnsLine = lineNo;
      mode = "none";
      continue;
    }

    if (/^SHOW:\s*$/.test(trimmed)) {
      current.showLine = lineNo;
      mode = "show";
      continue;
    }

    if (/^SAY:\s*$/.test(trimmed)) {
      current.sayLine = lineNo;
      mode = "say";
      continue;
    }

    const sayInline = /^SAY:\s+(.+)$/.exec(trimmed);
    if (sayInline) {
      current.sayLine = lineNo;
      current.sayLines.push({ line: lineNo, text: (sayInline[1] ?? "").trim() });
      mode = "say";
      continue;
    }

    const sourceMatch = /^SOURCE:\s*(.+)$/.exec(trimmed);
    if (sourceMatch) {
      current.sourceRaw = (sourceMatch[1] ?? "").trim();
      current.sourceLine = lineNo;
      mode = "none";
      continue;
    }

    if (/^CALC:\s*$/.test(trimmed)) {
      current.calcLine = lineNo;
      current.calcBlock = "";
      mode = "calc";
      continue;
    }

    if (/^CHART:\s*$/.test(trimmed)) {
      current.chartLine = lineNo;
      current.chartBlock = "";
      mode = "chart";
      continue;
    }

    if (/^CASHFLOW:\s*$/.test(trimmed)) {
      current.cashflowLine = lineNo;
      current.cashflowBlock = "";
      mode = "cashflow";
      continue;
    }

    if (/^GLOSSARY:\s*$/.test(trimmed)) {
      current.glossaryLine = lineNo;
      current.glossaryBlock = "";
      mode = "glossary";
      continue;
    }

    if (mode === "show") {
      const itemLatexStart = /^(\d+)\.\s*```latex\s*$/i.exec(trimmed);
      if (itemLatexStart) {
        inLatexFence = true;
        latexIndex = Number.parseInt(itemLatexStart[1] ?? "1", 10);
        latexStartLine = lineNo;
        latexBuffer = [];
        continue;
      }

      const itemTableMatch = /^(\d+)\.\s*Table rows?:\s*(.+)$/i.exec(trimmed);
      if (itemTableMatch) {
        current.showItems.push({
          index: Number.parseInt(itemTableMatch[1] ?? "1", 10),
          line: lineNo,
          kind: "table_row",
          content: unwrapBackticks(itemTableMatch[2] ?? ""),
        });
        continue;
      }

      const itemLabeledMatch = /^(\d+)\.\s*([^:]+):\s*(.+)$/.exec(trimmed);
      if (itemLabeledMatch) {
        const label = (itemLabeledMatch[2] ?? "").trim();
        const content = unwrapBackticks(itemLabeledMatch[3] ?? "");
        current.showItems.push({
          index: Number.parseInt(itemLabeledMatch[1] ?? "1", 10),
          line: lineNo,
          kind: label.toLowerCase() === "text" ? "text" : "labeled",
          label,
          content,
        });
        continue;
      }

      const itemPlainMatch = /^(\d+)\.\s+(.+)$/.exec(trimmed);
      if (itemPlainMatch) {
        current.showItems.push({
          index: Number.parseInt(itemPlainMatch[1] ?? "1", 10),
          line: lineNo,
          kind: "text",
          content: unwrapBackticks(itemPlainMatch[2] ?? ""),
        });
        continue;
      }
    } else if (mode === "say") {
      if (trimmed.length > 0) {
        current.sayLines.push({ line: lineNo, text: trimmed });
      }
    } else if (mode === "calc") {
      current.calcBlock = `${current.calcBlock ?? ""}${raw}\n`;
    } else if (mode === "chart") {
      current.chartBlock = `${current.chartBlock ?? ""}${raw}\n`;
    } else if (mode === "cashflow") {
      current.cashflowBlock = `${current.cashflowBlock ?? ""}${raw}\n`;
    } else if (mode === "glossary") {
      current.glossaryBlock = `${current.glossaryBlock ?? ""}${raw}\n`;
    }
  }

  flushScene();

  if (scenes.length === 0) {
    issues.push({
      file: filePath,
      line: 1,
      sceneRef: "file",
      field: "scenes",
      message:
        "No structured scenes found. Expected '### Scene <N>: <title>' blocks with TEMPLATE, SHOW, SAY, and SOURCE fields.",
    });
  }

  return { filePath, title: chapterTitle, currency, scenes, issues };
}

function splitSayToNarration(
  sayText: string,
  cueTargets: Map<number, string>,
): { items: NarrationItemYaml[]; unknownShowRefs: number[] } {
  const markerRe = /\[SHOW\s+(\d+)\]/gi;
  const items: NarrationItemYaml[] = [];
  const unknownShowRefs: number[] = [];

  let lastIndex = 0;
  let pendingCue: string | null = null;
  let match: RegExpExecArray | null;

  while ((match = markerRe.exec(sayText)) !== null) {
    const before = sayText.slice(lastIndex, match.index).trim();
    const showIdx = Number.parseInt(match[1] ?? "0", 10);
    const target = cueTargets.get(showIdx);
    if (!target) {
      unknownShowRefs.push(showIdx);
    }

    if (before.length > 0) {
      if (pendingCue) {
        items.push({ cue: pendingCue });
        pendingCue = null;
      }
      items.push({ say: before });
    }
    if (target) {
      pendingCue = target;
    }
    lastIndex = markerRe.lastIndex;
  }

  const tail = sayText.slice(lastIndex).trim();
  if (tail.length > 0) {
    if (pendingCue) {
      items.push({ cue: pendingCue });
    }
    items.push({ say: tail });
  } else if (pendingCue && items.length > 0) {
    // Attach trailing [SHOW N] before the last spoken segment so CUE-ORPHAN is avoided
    // without inventing extra narration text.
    const lastSay = items.pop();
    if (lastSay) {
      items.push({ cue: pendingCue });
      items.push(lastSay);
    }
  }

  if (items.length === 0 && sayText.trim().length > 0) {
    items.push({ say: sayText.trim() });
  }

  return { items, unknownShowRefs };
}

export function formatScriptIssues(issues: ScriptIssue[]): string {
  return issues
    .map((iss) => `${iss.file}:${String(iss.line)} (${iss.sceneRef}) [${iss.field}]: ${iss.message}`)
    .join("\n");
}

function parseKeyValLines(block: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const raw of block.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const m = /^([A-Za-z0-9_.-]+)\s*:\s*(.+)$/.exec(line);
    if (m?.[1] && m[2]) {
      out[m[1].trim()] = m[2].trim();
    }
  }
  return out;
}

export function convertScriptsToLesson(params: {
  book: string;
  chapter: string;
  enScript: ParsedDraftScript;
  hiScript?: ParsedDraftScript | null;
}): { ok: true; lesson: LessonYaml; yamlText: string; languages: Lang[] } | { ok: false; issues: ScriptIssue[] } {
  const { book, chapter, enScript, hiScript } = params;
  const issues: ScriptIssue[] = [...enScript.issues];
  if (hiScript) {
    issues.push(...hiScript.issues);
  }

  const languages: Lang[] = hiScript ? ["en", "hi"] : ["en"];
  const chapterNumMatch = /(\d+)/.exec(chapter);
  const chapterNum = chapterNumMatch ? Number.parseInt(chapterNumMatch[1] ?? "1", 10) : 1;

  if (hiScript && hiScript.scenes.length !== enScript.scenes.length) {
    issues.push({
      file: hiScript.filePath,
      line: 1,
      sceneRef: "file",
      field: "scenes",
      message: `Hindi script has ${String(hiScript.scenes.length)} scenes, expected ${String(enScript.scenes.length)} to match English script`,
    });
  }

  const sourcesMap = new Map<string, SourceYaml>();
  const glossary: GlossaryEntryYaml[] = [];
  const glossaryIds = new Set<string>();
  const calcs: Record<string, CalcYaml> = {};
  const formulas: FormulaYaml[] = [];
  const tables: TableYaml[] = [];
  const sectionsMap = new Map<string, SectionYaml>();

  for (let i = 0; i < enScript.scenes.length; i++) {
    const sc = enScript.scenes[i];
    if (!sc) continue;
    const hiSc = hiScript?.scenes[i];
    const sceneRef = `Scene ${sc.sceneNumber}: ${sc.title}`;
    const sceneId = slugifyId(`s${sc.sectionNumber}_${sc.sceneNumber}_${sc.title}`, `scene_${String(i + 1)}`);

    if (!sc.template) {
      issues.push({
        file: enScript.filePath,
        line: sc.line,
        sceneRef,
        field: "TEMPLATE",
        message: "Missing required TEMPLATE field",
      });
      continue;
    }

    const template = sc.template as TemplateId;
    if (!VALID_TEMPLATES.has(template)) {
      issues.push({
        file: enScript.filePath,
        line: sc.templateLine ?? sc.line,
        sceneRef,
        field: "TEMPLATE",
        message: `Unknown template '${sc.template}'`,
      });
      continue;
    }

    if (!sc.sourceRaw) {
      issues.push({
        file: enScript.filePath,
        line: sc.line,
        sceneRef,
        field: "SOURCE",
        message: "Missing required SOURCE citation (do not invent or omit sources)",
      });
    }

    if (sc.sayLines.length === 0) {
      issues.push({
        file: enScript.filePath,
        line: sc.sayLine ?? sc.line,
        sceneRef,
        field: "SAY",
        message: "Missing required SAY narration text",
      });
    }

    if (sc.showItems.length === 0 && template !== "title_card") {
      issues.push({
        file: enScript.filePath,
        line: sc.showLine ?? sc.line,
        sceneRef,
        field: "SHOW",
        message: "Missing required SHOW visual items",
      });
    }

    if (hiScript && hiSc) {
      if (hiSc.sayLines.length === 0) {
        issues.push({
          file: hiScript.filePath,
          line: hiSc.sayLine ?? hiSc.line,
          sceneRef,
          field: "SAY (hi)",
          message: "Missing Hindi SAY narration (refusing to duplicate English into Hindi)",
        });
      }
      if (hiSc.showItems.length === 0 && template !== "title_card") {
        issues.push({
          file: hiScript.filePath,
          line: hiSc.showLine ?? hiSc.line,
          sceneRef,
          field: "SHOW (hi)",
          message: "Missing Hindi SHOW items",
        });
      }
    }

    const sourceClean = (sc.sourceRaw ?? "").replace(/^\[|\]$/g, "").trim();
    const sourceId = slugifyId(`src_${sourceClean}`, `src_${String(i + 1)}`);
    if (sourceClean.length >= 3 && !sourcesMap.has(sourceId)) {
      sourcesMap.set(sourceId, {
        id: sourceId,
        kind: sourceClean.toLowerCase().includes("hypothetical") ? "hypothetical" : "textbook",
        ref: sourceClean,
      });
    }

    const cueTargets = new Map<number, string>();
    let props: Record<string, unknown> = {};

    if (template === "title_card") {
      props = {
        subtitle: sc.showItems[0]?.content ?? sc.title,
        chapterLabel: `Chapter ${String(chapterNum)}`,
      };
    } else if (template === "roadmap") {
      const items = sc.showItems.map((it, idx) => {
        const id = `item_${String(idx + 1)}`;
        cueTargets.set(it.index, id);
        const hiItem = hiSc?.showItems[idx];
        return {
          id,
          state: idx === 0 ? ("current" as const) : ("upcoming" as const),
          label: hiItem
            ? { en: it.content, hi: hiItem.content }
            : it.content,
        };
      });
      props = { items };
    } else if (template === "concept_card") {
      const q = sc.showItems[0];
      if (!q || sc.showItems.length < 2) {
        issues.push({
          file: enScript.filePath,
          line: sc.showLine ?? sc.line,
          sceneRef,
          field: "SHOW",
          message: "concept_card requires at least 2 SHOW items (question and answer)",
        });
      } else {
        const a = sc.showItems.slice(1).map((x) => x.content).join(" | ");
        const hiQ = hiSc?.showItems[0]?.content;
        const hiA = hiSc && hiSc.showItems.length > 1
          ? hiSc.showItems.slice(1).map((x) => x.content).join(" | ")
          : undefined;
        cueTargets.set(q.index, "question");
        for (const it of sc.showItems.slice(1)) {
          cueTargets.set(it.index, "answer");
        }
        props = {
          question: {
            id: "question",
            text: hiQ ? { en: q.content, hi: hiQ } : q.content,
          },
          answer: {
            id: "answer",
            text: hiA ? { en: a, hi: hiA } : a,
          },
        };
      }
    } else if (template === "misconception_split") {
      const mythItem = sc.showItems[0];
      if (!mythItem || sc.showItems.length < 2) {
        issues.push({
          file: enScript.filePath,
          line: sc.showLine ?? sc.line,
          sceneRef,
          field: "SHOW",
          message: "misconception_split requires at least 2 SHOW items (myth and reality)",
        });
      } else {
        const realityItems = sc.showItems.slice(1);
        const realityEn = realityItems.map((x) => x.content).join(" | ");
        const hiMyth = hiSc?.showItems[0]?.content;
        const hiReality = hiSc && hiSc.showItems.length > 1
          ? hiSc.showItems.slice(1).map((x) => x.content).join(" | ")
          : undefined;
        cueTargets.set(mythItem.index, "myth");
        for (const it of realityItems) {
          cueTargets.set(it.index, "reality");
        }
        props = {
          myth: {
            id: "myth",
            text: hiMyth ? { en: mythItem.content, hi: hiMyth } : mythItem.content,
          },
          reality: {
            id: "reality",
            text: hiReality ? { en: realityEn, hi: hiReality } : realityEn,
          },
        };
      }
    } else if (template === "definition_card") {
      const defRaw = sc.definesRaw ?? "";
      if (!defRaw || defRaw.toLowerCase() === "none") {
        issues.push({
          file: enScript.filePath,
          line: sc.definesLine ?? sc.line,
          sceneRef,
          field: "DEFINES",
          message: "definition_card requires at least one explicit term in DEFINES",
        });
      } else {
        const primaryTerm = defRaw.split(",")[0]?.trim() ?? defRaw;
        const termId = slugifyId(primaryTerm, `term_${String(i + 1)}`);
        if (!glossaryIds.has(termId)) {
          glossaryIds.add(termId);
          const defTextEn = sc.showItems[0]?.content ?? primaryTerm;
          const defTextHi = hiSc?.showItems[0]?.content;
          glossary.push({
            id: termId,
            term: primaryTerm,
            definition: defTextHi ? { en: defTextEn, hi: defTextHi } : defTextEn,
            ...(sourceClean.length >= 3 ? { source: sourceId } : {}),
          });
        }
        const items = sc.showItems.map((it, idx) => {
          const id = `item_${String(idx + 1)}`;
          cueTargets.set(it.index, id);
          const hiItem = hiSc?.showItems[idx];
          return {
            id,
            text: hiItem
              ? { en: it.content, hi: hiItem.content }
              : it.content,
          };
        });
        props = { term: termId, items };
      }
    } else if (template === "recap") {
      const points = sc.showItems.map((it, idx) => {
        const id = `point_${String(idx + 1)}`;
        cueTargets.set(it.index, id);
        const hiItem = hiSc?.showItems[idx];
        return {
          id,
          text: hiItem
            ? { en: it.content, hi: hiItem.content }
            : it.content,
        };
      });
      props = { points };
    } else if (template === "comparison_table") {
      const tableRows = sc.showItems.filter((it) => it.kind === "table_row" || it.content.includes("|"));
      if (tableRows.length === 0) {
        issues.push({
          file: enScript.filePath,
          line: sc.showLine ?? sc.line,
          sceneRef,
          field: "SHOW",
          message: "comparison_table requires explicit 'Table row: col1 | col2' items",
        });
      } else {
        const tableId = `tbl_${String(i + 1)}`;
        const parsedRows = tableRows.map((r, ri) => {
          cueTargets.set(r.index, `${tableId}.row${String(ri + 1)}`);
          return r.content.split("|").map((c) => c.trim());
        });
        const colCount = Math.max(...parsedRows.map((r) => r.length));
        const columns = sc.columnsRaw
          ? sc.columnsRaw.split("|").map((c) => c.trim())
          : Array.from({ length: colCount }, (_, ci) => `Column ${String(ci + 1)}`);
        tables.push({
          id: tableId,
          label: sc.title,
          ...(sourceClean.length >= 3 ? { source: sourceId } : {}),
          columns,
          rows: parsedRows.map((r) => {
            const padded = [...r];
            while (padded.length < columns.length) padded.push("—");
            return padded.slice(0, columns.length);
          }),
        });
        props = { table: tableId };
      }
    } else if (template === "formula_derivation") {
      const latexItems = sc.showItems.filter((it) => it.kind === "latex");
      if (latexItems.length === 0) {
        issues.push({
          file: enScript.filePath,
          line: sc.showLine ?? sc.line,
          sceneRef,
          field: "SHOW",
          message: "formula_derivation requires at least one explicit ```latex``` block in SHOW",
        });
      } else {
        const formulaId = `eq_${String(i + 1)}`;
        latexItems.forEach((it, li) => {
          cueTargets.set(it.index, `${formulaId}.line${String(li + 1)}`);
        });
        formulas.push({
          id: formulaId,
          label: sc.title,
          ...(sourceClean.length >= 3 ? { source: sourceId } : {}),
          lines: latexItems.map((it) => ({ latex: it.content })),
        });
        props = { formula: formulaId };
      }
    } else if (template === "worked_example") {
      const latexItems = sc.showItems.filter((it) => it.kind === "latex");
      if (latexItems.length === 0) {
        issues.push({
          file: enScript.filePath,
          line: sc.showLine ?? sc.line,
          sceneRef,
          field: "SHOW",
          message: "worked_example requires at least one explicit ```latex``` block in SHOW",
        });
      }
      if (!sc.calcBlock) {
        issues.push({
          file: enScript.filePath,
          line: sc.line,
          sceneRef,
          field: "CALC",
          message:
            "worked_example requires an explicit CALC: block with inputs and outputs (expr, expect); converter will not invent financial calculations or values",
        });
      } else {
        const kv = parseKeyValLines(sc.calcBlock);
        const inputsRaw = kv.inputs;
        const exprRaw = kv.expr;
        const expectRaw = kv.expect;
        if (!inputsRaw || !exprRaw || expectRaw === undefined) {
          issues.push({
            file: enScript.filePath,
            line: sc.calcLine ?? sc.line,
            sceneRef,
            field: "CALC",
            message: "CALC: block must explicitly specify inputs, expr, and expect",
          });
        } else {
          const calcId = `calc_${String(i + 1)}`;
          const formulaId = `eq_${String(i + 1)}`;
          const inputs: Record<string, { value: number }> = {};
          for (const pair of inputsRaw.split(",")) {
            const [k, v] = pair.split("=").map((s) => s.trim());
            const num = Number(v);
            if (k && Number.isFinite(num)) {
              inputs[k] = { value: num };
            }
          }
          const expectNum = Number(expectRaw);
          if (Object.keys(inputs).length === 0 || !Number.isFinite(expectNum)) {
            issues.push({
              file: enScript.filePath,
              line: sc.calcLine ?? sc.line,
              sceneRef,
              field: "CALC",
              message: "CALC: inputs and expect must be valid numbers",
            });
          } else {
            calcs[calcId] = {
              label: sc.title,
              ...(sourceClean.length >= 3 ? { source: sourceId } : {}),
              inputs,
              outputs: {
                result: { expr: exprRaw, expect: expectNum },
              },
            };
            latexItems.forEach((it, li) => {
              cueTargets.set(it.index, `${formulaId}.line${String(li + 1)}`);
            });
            formulas.push({
              id: formulaId,
              label: sc.title,
              ...(sourceClean.length >= 3 ? { source: sourceId } : {}),
              lines: latexItems.map((it) => ({ latex: it.content })),
            });
            props = { formula: formulaId, calc: calcId };
          }
        }
      }
    } else if (template === "line_chart") {
      if (!sc.chartBlock) {
        issues.push({
          file: enScript.filePath,
          line: sc.line,
          sceneRef,
          field: "CHART",
          message:
            "line_chart requires an explicit CHART: block with xLabel, yLabel, and points; converter will not invent chart data",
        });
      }
    } else if (template === "cashflow_timeline") {
      if (!sc.cashflowBlock) {
        issues.push({
          file: enScript.filePath,
          line: sc.line,
          sceneRef,
          field: "CASHFLOW",
          message:
            "cashflow_timeline requires an explicit CASHFLOW: block with time, amount, direction; converter will not invent cashflows",
        });
      }
    } else {
      issues.push({
        file: enScript.filePath,
        line: sc.line,
        sceneRef,
        field: "GRID",
        message: "surface_3d requires explicit 3D grid data in lesson.yaml",
      });
    }

    const enSayText = sc.sayLines.map((l) => l.text).join(" ");
    const enNarration = splitSayToNarration(enSayText, cueTargets);
    for (const badIdx of enNarration.unknownShowRefs) {
      issues.push({
        file: enScript.filePath,
        line: sc.sayLine ?? sc.line,
        sceneRef,
        field: "SAY",
        message: `References [SHOW ${String(badIdx)}] which is not defined in SHOW:`,
      });
    }

    let narration: NarrationItemYaml[] = enNarration.items;
    if (hiScript && hiSc) {
      const hiSayText = hiSc.sayLines.map((l) => l.text).join(" ");
      const hiNarration = splitSayToNarration(hiSayText, cueTargets);
      if (hiNarration.items.length !== enNarration.items.length) {
        issues.push({
          file: hiScript.filePath,
          line: hiSc.sayLine ?? hiSc.line,
          sceneRef,
          field: "SAY (hi)",
          message: `Hindi narration segment/cue structure (${String(hiNarration.items.length)}) does not match English (${String(enNarration.items.length)})`,
        });
      } else {
        narration = enNarration.items.map((enItem, idx) => {
          const hiItem = hiNarration.items[idx];
          if (hiItem && "say" in enItem && "say" in hiItem) {
            return {
              say: {
                en: typeof enItem.say === "string" ? enItem.say : enItem.say.en ?? "",
                hi: typeof hiItem.say === "string" ? hiItem.say : hiItem.say.hi ?? "",
              },
            };
          }
          return enItem;
        });
      }
    }

    if (narration.length === 0) {
      narration = [{ say: sc.title }];
    }

    const secId = slugifyId(`sec_${sc.sectionNumber}`, `sec_${String(i + 1)}`);
    let section = sectionsMap.get(secId);
    if (!section) {
      section = {
        id: secId,
        number: sc.sectionNumber,
        title: hiSc
          ? { en: sc.sectionTitle, hi: hiSc.sectionTitle }
          : sc.sectionTitle,
        scenes: [],
      };
      sectionsMap.set(secId, section);
    }

    const sceneObj: SceneYaml = {
      id: sceneId,
      template,
      title: hiSc ? { en: sc.title, hi: hiSc.title } : sc.title,
      ...(sourceClean.length >= 3 ? { sources: [sourceId] } : {}),
      props,
      narration,
    };
    section.scenes.push(sceneObj);
  }

  if (sourcesMap.size === 0) {
    issues.push({
      file: enScript.filePath,
      line: 1,
      sceneRef: "file",
      field: "SOURCE",
      message: "At least one explicit SOURCE citation is required",
    });
  }

  if (issues.length > 0) {
    return { ok: false, issues };
  }

  const lessonTitleEn = enScript.title ?? `${book} ${chapter}`;
  const lessonTitleHi = hiScript?.title;

  const lesson: LessonYaml = {
    schema: "lesson-forge/lesson@1",
    meta: {
      id: `${book}-${chapter}`.toLowerCase(),
      title: lessonTitleHi ? { en: lessonTitleEn, hi: lessonTitleHi } : lessonTitleEn,
      book: {
        id: book,
        chapter: chapterNum,
      },
      languages,
      currency: enScript.currency ?? "USD",
    },
    sources: [...sourcesMap.values()],
    glossary,
    ...(Object.keys(calcs).length > 0 ? { calcs } : {}),
    ...(formulas.length > 0 ? { formulas } : {}),
    ...(tables.length > 0 ? { tables } : {}),
    sections: [...sectionsMap.values()],
  };

  const scriptHash = hashCanonical({
    en: enScript.scenes.length,
    hi: hiScript?.scenes.length ?? 0,
    lesson,
  });
  const header = `${GENERATED_HEADER_PREFIX}inputs/draft_script.md (hash:${scriptHash.slice(0, 12)})\n`;
  const yamlText = header + stringifyYaml(lesson, { lineWidth: 100 });

  return { ok: true, lesson, yamlText, languages };
}

export async function prepareLessonFromChapter(params: {
  repoRoot: string;
  book: string;
  chapter: string;
}): Promise<
  | { ok: true; lessonFile: string; sourceMode: "lesson-yaml" | "script-only"; regenerated: boolean; languages?: Lang[] }
  | { ok: false; message: string; issues?: ScriptIssue[] }
> {
  const { repoRoot, book, chapter } = params;
  const discovery = discoverChapterInputs(repoRoot, book, chapter);

  if (discovery.mode === "missing") {
    return {
      ok: false,
      message: `No lesson.yaml or inputs/draft_script.md found for ${book}/${chapter} under ${discovery.chapterDir}`,
    };
  }

  if (discovery.mode === "lesson-yaml") {
    const generated = await isGeneratedLessonFile(discovery.authoringLessonPath);
    if (!generated || !existsSync(discovery.enScriptPath)) {
      return {
        ok: true,
        lessonFile: discovery.authoringLessonPath,
        sourceMode: "lesson-yaml",
        regenerated: false,
      };
    }
  }

  const enRaw = await readFile(discovery.enScriptPath, "utf8");
  const enParsed = parseDraftScript(enRaw, discovery.enScriptPath);

  let hiParsed: ParsedDraftScript | null = null;
  if (discovery.hiScriptPath && existsSync(discovery.hiScriptPath)) {
    const hiRaw = await readFile(discovery.hiScriptPath, "utf8");
    hiParsed = parseDraftScript(hiRaw, discovery.hiScriptPath);
  }

  const converted = convertScriptsToLesson({
    book,
    chapter,
    enScript: enParsed,
    hiScript: hiParsed,
  });

  if (!converted.ok) {
    return {
      ok: false,
      message: `Script validation failed with ${String(converted.issues.length)} missing or invalid field(s):\n${formatScriptIssues(converted.issues)}`,
      issues: converted.issues,
    };
  }

  if (existsSync(discovery.authoringLessonPath)) {
    const prev = await readFile(discovery.authoringLessonPath, "utf8");
    if (prev === converted.yamlText) {
      return {
        ok: true,
        lessonFile: discovery.authoringLessonPath,
        sourceMode: "script-only",
        regenerated: false,
        languages: converted.languages,
      };
    }
  }

  await mkdir(path.dirname(discovery.authoringLessonPath), { recursive: true });
  await writeFile(discovery.authoringLessonPath, converted.yamlText, "utf8");

  return {
    ok: true,
    lessonFile: discovery.authoringLessonPath,
    sourceMode: "script-only",
    regenerated: true,
    languages: converted.languages,
  };
}
