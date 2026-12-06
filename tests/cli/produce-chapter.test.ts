import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buildProgram } from "../../src/cli/index.js";
import { runOfflinePreflight } from "../../src/cli/preflight.js";
import { runProduceChapter, runProduceChapterCommand } from "../../src/cli/produce-chapter.js";
import { hashCanonical, resolveRepoRoot } from "../../src/core/index.js";
import { compileLessonToIR } from "../../src/lesson/compiler.js";
import { loadLessonFile } from "../../src/lesson/loader.js";
import { convertScriptsToLesson, parseDraftScript } from "../../src/lesson/script-converter.js";
import { createMathBridge } from "../../src/math/index.js";
import { createVerbalizerBridge, loadLexicon } from "../../src/speech/text/index.js";
import { MockTtsProvider, loadVoicesConfig, runVoiceStage } from "../../src/speech/tts/index.js";

const REPO_ROOT = resolveRepoRoot();

const VALID_EN_SCRIPT = `# Chapter 1: Test Lesson
CURRENCY: USD

## 1.1 Basics
### Scene 1: What is a derivative?
TEMPLATE: concept_card
DEFINES: derivative
SHOW:
1. Question: What is a financial contract whose value depends on an underlying variable?
2. Answer: A derivative is a contract whose value derives from another variable.
SAY:
Suppose we want to understand a derivative [SHOW 1]. A derivative derives its value from an underlying variable [SHOW 2].
SOURCE: [Hull §1.1, p. 1]
`;

const VALID_HI_SCRIPT = `# Chapter 1: Hindi Test
CURRENCY: USD

## 1.1 Basics
### Scene 1: Derivative kya hai?
TEMPLATE: concept_card
DEFINES: derivative
SHOW:
1. Question: Derivative kya hai?
2. Answer: Derivative ek contract hai.
SAY:
Derivative ko samajhte hain [SHOW 1]. Derivative ek contract hai [SHOW 2].
SOURCE: [Hull §1.1, p. 1]
`;

async function createTempProjectFixture(params: {
  book: string;
  chapter: string;
  enScript: string;
  hiScript?: string;
  freezeVoices?: boolean;
}): Promise<{ root: string; toolchainDir: string; libraryDir: string }> {
  const root = await mkdtemp(path.join(os.tmpdir(), "lf-produce-test-"));
  const toolchainDir = path.join(root, ".toolchain");
  const libraryDir = path.join(root, ".library");
  const chDir = path.join(root, "projects", params.book, "chapters", params.chapter);
  await mkdir(path.join(chDir, "inputs"), { recursive: true });
  await mkdir(path.join(root, "node_modules", "remotion"), { recursive: true });
  await mkdir(path.join(root, "node_modules", "@remotion", "renderer"), { recursive: true });
  for (const pkg of ["katex", "mathjs", "yaml", "zod"]) {
    await mkdir(path.join(root, "node_modules", pkg), { recursive: true });
  }
  await writeFile(
    path.join(root, "package.json"),
    JSON.stringify({ name: "lesson-forge", version: "0.1.0" }),
    "utf8",
  );
  await writeFile(
    path.join(root, "toolchain.lock.json"),
    JSON.stringify({ lockVersion: 1, node: ">=22 <27", items: {} }),
    "utf8",
  );

  await mkdir(path.join(root, "config", "lexicon"), { recursive: true });
  for (const rel of [
    path.join("config", "voices.yaml"),
    path.join("config", "timing.yaml"),
    path.join("config", "lexicon", "en.yaml"),
    path.join("config", "lexicon", "hi.yaml"),
  ]) {
    const src = path.join(REPO_ROOT, rel);
    if (existsSync(src)) {
      await writeFile(path.join(root, rel), await readFile(src, "utf8"), "utf8");
    }
  }

  const enPath = path.join(chDir, "inputs", "draft_script.md");
  await writeFile(enPath, params.enScript, "utf8");
  if (params.hiScript) {
    await writeFile(path.join(chDir, "inputs", "draft_script.hi.md"), params.hiScript, "utf8");
  }

  if (params.freezeVoices) {
    const enParsed = parseDraftScript(params.enScript, enPath);
    const hiParsed = params.hiScript
      ? parseDraftScript(params.hiScript, path.join(chDir, "inputs", "draft_script.hi.md"))
      : null;
    const conv = convertScriptsToLesson({
      book: params.book,
      chapter: params.chapter,
      enScript: enParsed,
      hiScript: hiParsed,
    });
    if (!conv.ok) throw new Error("Fixture script invalid");
    const tmpYaml = path.join(chDir, "authoring", "lesson.yaml");
    await mkdir(path.dirname(tmpYaml), { recursive: true });
    await writeFile(tmpYaml, conv.yamlText, "utf8");

    const loaded = await loadLessonFile(tmpYaml);
    if (!loaded.lesson) throw new Error("Failed to load fixture lesson");

    const math = createMathBridge(tmpYaml, loaded.locator);
    const lexicons = {
      en: await loadLexicon(root, "en"),
      hi: await loadLexicon(root, "hi"),
    };
    const verbalizer = createVerbalizerBridge(lexicons);
    const provider = new MockTtsProvider();
    const voicesCfg = await loadVoicesConfig(root);

    for (const lang of conv.languages) {
      const ir = compileLessonToIR(loaded.lesson, {
        lang,
        toolchainLockHash: hashCanonical({ lockVersion: 1 }),
        math,
        verbalizer,
      });
      const baseProfile = voicesCfg[lang]?.primary ?? {
        provider: "mock",
        voice: `mock_${lang}`,
        online: false,
      };
      await runVoiceStage({
        chapterDir: chDir,
        ir,
        profile: { ...baseProfile, online: false },
        provider,
        offline: false,
      });
    }
    await rm(path.join(chDir, "authoring"), { recursive: true, force: true });
  }

  return { root, toolchainDir, libraryDir };
}

describe("produce:chapter CLI", () => {
  it("registers produce-chapter subcommand with --book and --chapter", () => {
    const program = buildProgram();
    const cmd = program.commands.find((c) => c.name() === "produce-chapter");
    expect(cmd).toBeDefined();
    const optFlags = cmd?.options.map((o) => o.long) ?? [];
    expect(optFlags).toContain("--book");
    expect(optFlags).toContain("--chapter");
  });

  it("fails cleanly when --book or --chapter is missing", async () => {
    const ok = await runProduceChapterCommand({ book: "hull-9e" });
    expect(ok).toBe(false);
  });

  it("detects missing ffmpeg, ffprobe, and Remotion browser in offline preflight", async () => {
    const fx = await createTempProjectFixture({
      book: "test-book",
      chapter: "ch01",
      enScript: VALID_EN_SCRIPT,
    });
    try {
      const pre = await runOfflinePreflight({
        repoRoot: fx.root,
        toolchainDir: fx.toolchainDir,
        platform: "darwin",
        arch: "arm64",
        nodeVersion: "22.11.0",
        requireLockEntries: true,
      });
      expect(pre.ok).toBe(false);
      expect(pre.platformArch).toBe("darwin-arm64");
      expect(pre.supportedPlatform).toBe(true);
      const items = pre.issues.map((i) => i.item);
      expect(items).toContain("ffmpeg");
      expect(items).toContain("ffprobe");
      expect(items).toContain("remotion-browser");
      expect(items).toContain("toolchain.lock.json:darwin-arm64");
    } finally {
      await rm(fx.root, { recursive: true, force: true });
    }
  });

  it("stops at Stage 1 when chapter inputs are missing", async () => {
    const fx = await createTempProjectFixture({
      book: "hull-9e",
      chapter: "ch01",
      enScript: VALID_EN_SCRIPT,
    });
    try {
      const logs: string[] = [];
      const res = await runProduceChapter({
        book: "hull-9e",
        chapter: "ch99",
        repoRoot: fx.root,
        toolchainDir: fx.toolchainDir,
        skipMediaPreflight: true,
        log: (l) => logs.push(l),
      });
      expect(res.ok).toBe(false);
      expect(res.failedStage).toBe("Stage 1: Locate and validate chapter script");
      expect(logs.some((l) => l.includes("Stage 0: Offline preflight - passed"))).toBe(true);
    } finally {
      await rm(fx.root, { recursive: true, force: true });
    }
  });

  it("stops at Stage 2 with missing fields when worked_example lacks explicit CALC", async () => {
    const incompleteScript = `# Chapter 4: Test
## 4.2 Measuring rates
### Scene 1: Worked example without calc
TEMPLATE: worked_example
DEFINES: none
SHOW:
1. \`\`\`latex
R_c = m \\ln(1 + R_m / m)
\`\`\`
SAY:
Let's compute the continuous rate [SHOW 1].
SOURCE: [Hull §4.2, p. 81]
`;
    const fx = await createTempProjectFixture({
      book: "hull-9e",
      chapter: "ch04",
      enScript: incompleteScript,
    });
    try {
      const res = await runProduceChapter({
        book: "hull-9e",
        chapter: "ch04",
        repoRoot: fx.root,
        toolchainDir: fx.toolchainDir,
        skipMediaPreflight: true,
      });
      expect(res.ok).toBe(false);
      expect(res.failedStage).toBe("Stage 2: Prepare machine-readable lesson data");
      expect(res.error).toContain("[CALC]");
      expect(res.error).toContain("will not invent financial calculations");
    } finally {
      await rm(fx.root, { recursive: true, force: true });
    }
  });

  it("stops at Stage 5 before rendering when frozen voices are missing", async () => {
    const fx = await createTempProjectFixture({
      book: "hull-9e",
      chapter: "ch01",
      enScript: VALID_EN_SCRIPT,
      freezeVoices: false,
    });
    try {
      const res = await runProduceChapter({
        book: "hull-9e",
        chapter: "ch01",
        repoRoot: fx.root,
        toolchainDir: fx.toolchainDir,
        library: fx.libraryDir,
        skipMediaPreflight: true,
        renderMp4: false,
      });
      expect(res.ok).toBe(false);
      expect(res.failedStage).toBe("Stage 5: Build timeline and verify frozen voice segments");
      expect(res.error).toContain("voice:en");
    } finally {
      await rm(fx.root, { recursive: true, force: true });
    }
  });

  it("produces English-only output from English script and reuses cache on rerun", async () => {
    const fx = await createTempProjectFixture({
      book: "test-book",
      chapter: "ch01",
      enScript: VALID_EN_SCRIPT,
      freezeVoices: true,
    });
    try {
      const logs1: string[] = [];
      const res1 = await runProduceChapter({
        book: "test-book",
        chapter: "ch01",
        repoRoot: fx.root,
        toolchainDir: fx.toolchainDir,
        library: fx.libraryDir,
        skipMediaPreflight: true,
        renderMp4: false,
        log: (l) => logs1.push(l),
      });
      expect(res1.ok).toBe(true);
      expect(res1.languagesProduced).toEqual(["en"]);
      expect(res1.outputPaths.en).toBeDefined();
      expect(res1.outputPaths.hi).toBeUndefined();
      expect(logs1.some((l) => l.includes("Stage 8: Output paths"))).toBe(true);
      expect(logs1.some((l) => l.includes(`Output (en): ${res1.outputPaths.en ?? ""}`))).toBe(true);

      const logs2: string[] = [];
      const res2 = await runProduceChapter({
        book: "test-book",
        chapter: "ch01",
        repoRoot: fx.root,
        toolchainDir: fx.toolchainDir,
        library: fx.libraryDir,
        skipMediaPreflight: true,
        renderMp4: false,
        log: (l) => logs2.push(l),
      });
      expect(res2.ok).toBe(true);
      expect(res2.languagesProduced).toEqual(["en"]);
      expect(logs2.some((l) => l.includes("regenerated=false"))).toBe(true);
      expect(logs2.some((l) => l.includes("up-to-date cache hit"))).toBe(true);
    } finally {
      await rm(fx.root, { recursive: true, force: true });
    }
  });

  it("produces both English and Hindi when valid Hindi script is present", async () => {
    const fx = await createTempProjectFixture({
      book: "test-book",
      chapter: "ch02",
      enScript: VALID_EN_SCRIPT,
      hiScript: VALID_HI_SCRIPT,
      freezeVoices: true,
    });
    try {
      const res = await runProduceChapter({
        book: "test-book",
        chapter: "ch02",
        repoRoot: fx.root,
        toolchainDir: fx.toolchainDir,
        library: fx.libraryDir,
        skipMediaPreflight: true,
        renderMp4: false,
      });
      expect(res.ok).toBe(true);
      expect(res.languagesProduced).toEqual(["en", "hi"]);
      expect(res.outputPaths.en).toBeDefined();
      expect(res.outputPaths.hi).toBeDefined();
    } finally {
      await rm(fx.root, { recursive: true, force: true });
    }
  });
});
