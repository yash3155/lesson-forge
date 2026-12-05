export type Lang = string; // "en", "hi"

export type TemplateId =
  | "title_card"
  | "roadmap"
  | "concept_card"
  | "definition_card"
  | "formula_derivation"
  | "worked_example"
  | "comparison_table"
  | "line_chart"
  | "cashflow_timeline"
  | "misconception_split"
  | "recap"
  | "surface_3d";

export interface SourceIR {
  id: string;
  kind: "textbook" | "external" | "hypothetical";
  ref: string;
  url?: string;
  rights?: string;
}

export interface GlossaryIR {
  id: string;
  term: string;
  abbr?: string;
  symbol?: string;
  definition: string;
  unit?: string;
  say?: string;
  source?: string;
}

export interface LessonIR {
  irVersion: 1;
  lessonId: string;
  lang: Lang;
  toolchainLockHash: string;
  sources: SourceIR[];
  values: Record<string, ValueIR>; // key "calcId.var"
  glossary: Record<string, GlossaryIR>;
  sections: { id: string; number: string; title: string; sceneIds: string[] }[];
  scenes: SceneIR[];
}

export interface ValueIR {
  exact: string; /* BigNumber decimal string */
  unit?: string;
  hypothetical: boolean;
  sourceId?: string;
}

export interface SceneIR {
  id: string;
  sectionId: string;
  template: TemplateId;
  templateVersion: string;
  props: unknown; // fully resolved: refs substituted, LaTeX already \val-expanded
  hypothetical: boolean; // any referenced calc is hypothetical -> badge
  segments: SegmentIR[];
  hash: string; // sha256 over canonical JSON of everything above + theme + fonts
}

export type SegmentIR =
  | { kind: "speech"; id: string; display: string; spoken: string; cues: CueIR[]; hash: string }
  | { kind: "pause"; id: string; ms: number; cues: CueIR[] };

export interface CueIR {
  kind: "reveal" | "highlight" | "clear";
  target: string;
}

export interface TimelineIR {
  fps: 30;
  totalFrames: number;
  scenes: {
    id: string;
    startFrame: number;
    durationFrames: number;
    segments: { id: string; startFrame: number; durationFrames: number; audio?: string }[];
    cues: (CueIR & { frame: number })[];
  }[];
}

export interface Finding {
  code: string;
  severity: "BLOCKER" | "HIGH" | "MEDIUM" | "LOW";
  message: string;
  fingerprint: string;
  location?: { file: string; line: number; col: number; path: string };
}
