import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import type { Lang } from "../../lesson/ir.js";

export type LexiconMap = Record<string, string>;

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function loadLexicon(repoRoot: string, lang: Lang): Promise<LexiconMap> {
  const filePath = path.join(repoRoot, "config", "lexicon", `${lang}.yaml`);
  if (!existsSync(filePath)) {
    return {};
  }
  const raw = await readFile(filePath, "utf8");
  const parsed: unknown = parseYaml(raw);
  if (!parsed || typeof parsed !== "object") {
    return {};
  }
  const out: LexiconMap = {};
  for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
    if (typeof v === "string") {
      out[k] = v;
    }
  }
  return out;
}

export function applyLexicon(text: string, lexicon: LexiconMap): string {
  let result = text;
  // Sort longer keys first so e.g. FRAs matches before FRA
  const keys = Object.keys(lexicon).sort((a, b) => b.length - a.length);
  for (const key of keys) {
    const replacement = lexicon[key];
    if (replacement === undefined) continue;
    const re = new RegExp(`(?<![A-Za-z0-9_])${escapeRegExp(key)}(?![A-Za-z0-9_])`, "g");
    result = result.replace(re, replacement);
  }
  return result;
}
