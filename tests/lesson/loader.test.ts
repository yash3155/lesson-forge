import { readFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { resolveRepoRoot } from "../../src/core/paths.js";
import {
  compileLessonToIR,
  exportLessonJsonSchema,
  loadLessonFile,
  validateLessonSemantics,
} from "../../src/lesson/index.js";

const REPO_ROOT = resolveRepoRoot();
const EXAMPLE_LESSON = path.join(REPO_ROOT, "examples", "hull-ch04-s4_2", "lesson.yaml");
const BROKEN_DIR = path.join(REPO_ROOT, "tests", "fixtures", "broken");

async function checkFixture(filename: string) {
  const filePath = path.join(BROKEN_DIR, filename);
  const loaded = await loadLessonFile(filePath);
  if (!loaded.lesson) {
    return loaded.findings;
  }
  return [
    ...loaded.findings,
    ...validateLessonSemantics(filePath, loaded.lesson, loaded.locator),
  ];
}

describe("WP-01 Lesson loader, schema, and IR compiler", () => {
  it("exports a JSON schema structurally matching schemas/lesson.schema.json", async () => {
    const committedRaw = await readFile(path.join(REPO_ROOT, "schemas", "lesson.schema.json"), "utf8");
    const committed = JSON.parse(committedRaw) as {
      required: string[];
      properties: Record<string, unknown>;
    };
    const exported = exportLessonJsonSchema() as {
      required: string[];
      properties: Record<string, unknown>;
    };

    expect(new Set(exported.required)).toEqual(new Set(committed.required));
    expect(Object.keys(exported.properties).sort()).toEqual(
      Object.keys(committed.properties).sort(),
    );
  });

  it("loads the bilingual Hull 4.2 example lesson with zero findings and compiles IR for en and hi", async () => {
    const loaded = await loadLessonFile(EXAMPLE_LESSON);
    expect(loaded.findings).toEqual([]);
    expect(loaded.lesson).not.toBeNull();
    if (!loaded.lesson) return;

    const semFindings = validateLessonSemantics(EXAMPLE_LESSON, loaded.lesson, loaded.locator);
    expect(semFindings).toEqual([]);

    const irEn = compileLessonToIR(loaded.lesson, { lang: "en", toolchainLockHash: "dev" });
    const irHi = compileLessonToIR(loaded.lesson, { lang: "hi", toolchainLockHash: "dev" });

    expect(irEn.irVersion).toBe(1);
    expect(irEn.scenes.length).toBe(9);
    expect(irHi.scenes.length).toBe(9);
    expect(irEn.scenes[0]?.segments[0]?.kind).toBe("speech");
    expect(irHi.scenes[0]?.segments[0]?.kind).toBe("speech");
  });

  it.each([
    ["01-schema-missing-meta.yaml", "SCHEMA", 1],
    ["02-schema-bad-template.yaml", "SCHEMA", 16],
    ["03-schema-bad-props.yaml", "SCHEMA", 18],
    ["04-i18n-missing-hi.yaml", "I18N-MISSING", 19],
    ["05-id-dup-scene.yaml", "ID-DUP", 19],
    ["06-id-dup-source.yaml", "ID-DUP", 9],
    ["07-ref-unknown-calc.yaml", "REF-UNKNOWN", 18],
    ["08-ref-unknown-cue.yaml", "REF-UNKNOWN", 18],
    ["09-ref-unknown-term.yaml", "REF-UNKNOWN", 18],
    ["10-term-before-def.yaml", "TERM-BEFORE-DEF", 23],
    ["11-sym-undefined.yaml", "SYM-UNDEFINED", 14],
    ["12-cue-orphan-trailing.yaml", "CUE-ORPHAN", 33],
    ["13-cue-orphan-unrevealed.yaml", "CUE-ORPHAN", 26],
  ])("broken fixture %s produces %s at line %i", async (filename, expectedCode, expectedLine) => {
    const findings = await checkFixture(filename);
    const match = findings.find((f) => f.code === expectedCode);
    expect(match, `Expected ${expectedCode} in ${JSON.stringify(findings)}`).toBeDefined();
    expect(match?.location?.line).toBe(expectedLine);
  });
});
