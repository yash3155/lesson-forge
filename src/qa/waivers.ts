import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { parse as parseYaml } from "yaml";
import { hashString } from "../core/index.js";
import type { Finding } from "../lesson/ir.js";

export interface WaiverEntry {
  fingerprint: string;
  reason: string;
  by: string;
  date: string;
  contentHash?: string;
}

export interface ReviewedFinding extends Finding {
  waived: boolean;
  waiverReason?: string;
  waivedContentChanged?: boolean;
  contentHash: string;
}

export async function loadWaivers(waiversPath: string): Promise<WaiverEntry[]> {
  if (!existsSync(waiversPath)) return [];
  const raw = await readFile(waiversPath, "utf8");
  const parsed: unknown = parseYaml(raw);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(
    (item): item is WaiverEntry =>
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as Record<string, unknown>).fingerprint === "string",
  );
}

export function applyWaivers(
  findings: readonly Finding[],
  waivers: readonly WaiverEntry[],
): ReviewedFinding[] {
  const byFp = new Map(waivers.map((w) => [w.fingerprint, w]));
  return findings.map((f) => {
    const contentHash = hashString(`${f.code}:${f.message}`);
    const waiver = byFp.get(f.fingerprint);
    // BLOCKERs can never be waived (QA_POLICY.md)
    if (!waiver || f.severity === "BLOCKER") {
      return { ...f, waived: false, contentHash };
    }
    const contentChanged =
      waiver.contentHash !== undefined && waiver.contentHash !== contentHash;
    return {
      ...f,
      waived: true,
      waiverReason: waiver.reason,
      waivedContentChanged: contentChanged,
      contentHash,
    };
  });
}
