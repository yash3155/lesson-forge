import type { Finding } from "../lesson/ir.js";

export type Severity = Finding["severity"];
export type FindingLocation = NonNullable<Finding["location"]>;

const SEVERITY_ORDER: Record<Severity, number> = {
  BLOCKER: 0,
  HIGH: 1,
  MEDIUM: 2,
  LOW: 3,
};

export function makeFinding(params: {
  code: string;
  severity: Severity;
  message: string;
  fingerprint?: string;
  location?: FindingLocation;
}): Finding {
  const locPart = params.location
    ? `${params.location.file}:${String(params.location.line)}:${params.location.path}`
    : "global";
  return {
    code: params.code,
    severity: params.severity,
    message: params.message,
    fingerprint: params.fingerprint ?? `${params.code}:${locPart}`,
    location: params.location,
  };
}

export function hasBlockers(findings: readonly Finding[]): boolean {
  return findings.some((f) => f.severity === "BLOCKER");
}

export function hasHighOrBlocker(findings: readonly Finding[]): boolean {
  return findings.some((f) => f.severity === "BLOCKER" || f.severity === "HIGH");
}

export function sortFindings(findings: readonly Finding[]): Finding[] {
  return [...findings].sort((a, b) => {
    const sevDiff = SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity];
    if (sevDiff !== 0) return sevDiff;
    const codeDiff = a.code.localeCompare(b.code);
    if (codeDiff !== 0) return codeDiff;
    return a.fingerprint.localeCompare(b.fingerprint);
  });
}

export function formatFindingsHuman(findings: readonly Finding[]): string {
  if (findings.length === 0) {
    return "No findings.";
  }
  const sorted = sortFindings(findings);
  return sorted
    .map((f) => {
      const loc = f.location ? ` (${f.location.file}:${String(f.location.line)})` : "";
      return `[${f.severity}] ${f.code}${loc}: ${f.message}`;
    })
    .join("\n");
}
