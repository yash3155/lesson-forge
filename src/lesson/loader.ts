import { readFile } from "node:fs/promises";
import { LineCounter, isMap, isSeq, parseDocument, type Document, type Node } from "yaml";
import { makeFinding } from "../core/index.js";
import type { Finding, TemplateId } from "./ir.js";
import { lessonSchema, templatePropsSchemas, type LessonYaml } from "./schema.js";

export interface SourceLocator {
  locate(pathSegments: readonly (string | number)[]): { line: number; col: number; path: string };
}

export interface LoadedLesson {
  file: string;
  lesson: LessonYaml | null;
  findings: Finding[];
  locator: SourceLocator;
}

function findNodeAtPath(doc: Document, segments: readonly (string | number)[]): Node | null {
  let current: unknown = doc.contents;
  for (const seg of segments) {
    if (isMap(current)) {
      const pair = current.items.find((p) => {
        const keyNode = p.key as { value?: unknown } | null;
        return keyNode?.value === seg;
      });
      if (!pair) return null;
      current = pair.value ?? pair.key;
    } else if (isSeq(current) && typeof seg === "number") {
      if (seg < 0 || seg >= current.items.length) return null;
      current = current.items[seg];
    } else {
      return null;
    }
  }
  return (current as Node | null) ?? null;
}

export function formatYamlPath(segments: readonly (string | number)[]): string {
  return segments.map((s) => (typeof s === "number" ? `[${String(s)}]` : s)).join(".");
}

export function createLocator(
  doc: Document,
  lineCounter: LineCounter,
): SourceLocator {
  return {
    locate(segments: readonly (string | number)[]) {
      const pathStr = formatYamlPath(segments);
      for (let len = segments.length; len >= 0; len--) {
        const node = findNodeAtPath(doc, segments.slice(0, len));
        if (node && Array.isArray(node.range)) {
          const pos = lineCounter.linePos(node.range[0]);
          return { line: pos.line, col: pos.col, path: pathStr };
        }
      }
      return { line: 1, col: 1, path: pathStr };
    },
  };
}

export function parseLessonText(file: string, text: string): LoadedLesson {
  const lineCounter = new LineCounter();
  const doc = parseDocument(text, { lineCounter });
  const locator = createLocator(doc, lineCounter);
  const findings: Finding[] = [];

  for (const err of doc.errors) {
    const pos = lineCounter.linePos(err.pos[0]);
    findings.push(
      makeFinding({
        code: "SCHEMA",
        severity: "BLOCKER",
        message: `YAML syntax error: ${err.message}`,
        location: { file, line: pos.line, col: pos.col, path: "" },
      }),
    );
  }
  if (findings.length > 0) {
    return { file, lesson: null, findings, locator };
  }

  const raw: unknown = doc.toJS();
  const parsed = lessonSchema.safeParse(raw);
  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const segments = issue.path.filter(
        (p): p is string | number => typeof p === "string" || typeof p === "number",
      );
      const loc = locator.locate(segments);
      findings.push(
        makeFinding({
          code: "SCHEMA",
          severity: "BLOCKER",
          message: `${loc.path || "root"}: ${issue.message}`,
          location: { file, ...loc },
        }),
      );
    }
    return { file, lesson: null, findings, locator };
  }

  // Validate template-specific props
  const lesson = parsed.data;
  lesson.sections.forEach((sec, secIdx) => {
    sec.scenes.forEach((scene, sceneIdx) => {
      const templateId: TemplateId = scene.template;
      const propSchema = templatePropsSchemas[templateId];
      const propResult = propSchema.safeParse(scene.props ?? {});
      if (!propResult.success) {
        for (const issue of propResult.error.issues) {
          const basePath: (string | number)[] = ["sections", secIdx, "scenes", sceneIdx, "props"];
          const extra = issue.path.filter(
            (p): p is string | number => typeof p === "string" || typeof p === "number",
          );
          const loc = locator.locate([...basePath, ...extra]);
          findings.push(
            makeFinding({
              code: "SCHEMA",
              severity: "BLOCKER",
              message: `Template '${templateId}' props invalid at ${loc.path}: ${issue.message}`,
              location: { file, ...loc },
            }),
          );
        }
      }
    });
  });

  if (findings.length > 0) {
    return { file, lesson: null, findings, locator };
  }

  return { file, lesson, findings, locator };
}

export async function loadLessonFile(file: string): Promise<LoadedLesson> {
  const text = await readFile(file, "utf8");
  return parseLessonText(file, text);
}
