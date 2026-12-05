import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { parse as parseYaml } from "yaml";
import type { Lang } from "../../lesson/ir.js";

export type TtsProviderName = "kokoro" | "edge" | "indic-parler" | "mock";

export interface VoiceProfile {
  provider: TtsProviderName;
  voice: string;
  rate?: number | string;
  online: boolean;
  speaker?: string;
  seed?: number;
  description?: string;
}

export interface LangVoiceConfig {
  primary: VoiceProfile;
  fallback?: VoiceProfile;
}

export type VoicesConfig = Record<Lang, LangVoiceConfig>;

export interface TimingDefaults {
  cueLeadMs: number;
  segmentGapMs: number;
  sceneIntroMs: number;
  sceneOutroMs: number;
  maxCharsPerLine: number;
  maxLines: number;
}

export async function loadVoicesConfig(repoRoot: string): Promise<VoicesConfig> {
  const filePath = path.join(repoRoot, "config", "voices.yaml");
  if (!existsSync(filePath)) {
    return {};
  }
  const raw = await readFile(filePath, "utf8");
  return (parseYaml(raw) as VoicesConfig | null) ?? {};
}

export async function loadTimingDefaults(repoRoot: string): Promise<TimingDefaults> {
  const filePath = path.join(repoRoot, "config", "defaults.yaml");
  const defaults: TimingDefaults = {
    cueLeadMs: 150,
    segmentGapMs: 180,
    sceneIntroMs: 400,
    sceneOutroMs: 600,
    maxCharsPerLine: 42,
    maxLines: 2,
  };
  if (!existsSync(filePath)) return defaults;
  const raw = await readFile(filePath, "utf8");
  const parsed = parseYaml(raw) as {
    timing?: Partial<TimingDefaults>;
    captions?: { maxCharsPerLine?: number; maxLines?: number };
  } | null;
  return {
    cueLeadMs: parsed?.timing?.cueLeadMs ?? defaults.cueLeadMs,
    segmentGapMs: parsed?.timing?.segmentGapMs ?? defaults.segmentGapMs,
    sceneIntroMs: parsed?.timing?.sceneIntroMs ?? defaults.sceneIntroMs,
    sceneOutroMs: parsed?.timing?.sceneOutroMs ?? defaults.sceneOutroMs,
    maxCharsPerLine: parsed?.captions?.maxCharsPerLine ?? defaults.maxCharsPerLine,
    maxLines: parsed?.captions?.maxLines ?? defaults.maxLines,
  };
}
