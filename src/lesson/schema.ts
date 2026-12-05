import { z } from "zod";
import type { TemplateId } from "./ir.js";

export const idSchema = z
  .string()
  .regex(/^[a-z][a-z0-9_]*$/)
  .max(64);

export const varNameSchema = z
  .string()
  .regex(/^[A-Za-z][A-Za-z0-9_]*$/)
  .max(32);

export const langSchema = z.string().regex(/^[a-z]{2}(-[A-Z]{2})?$/);

export const localizedTextSchema = z.union([
  z.string().min(1),
  z
    .record(langSchema, z.string().min(1))
    .refine((obj) => Object.keys(obj).length >= 1, { error: "At least one language required" }),
]);

export type LocalizedText = z.infer<typeof localizedTextSchema>;

export const voiceOverrideSchema = z
  .object({
    provider: z.enum(["kokoro", "edge", "indic-parler", "mock"]),
    voice: z.string(),
    rate: z.number().min(0.5).max(2).optional(),
  })
  .strict();

export const metaSchema = z
  .object({
    id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
    title: localizedTextSchema,
    book: z
      .object({
        id: z.string().regex(/^[a-z0-9][a-z0-9-]*$/),
        title: z.string().optional(),
        edition: z.number().int().min(1).optional(),
        chapter: z.number().int().min(0),
      })
      .strict(),
    languages: z.array(langSchema).min(1),
    currency: z
      .string()
      .regex(/^[A-Z]{3}$/)
      .default("USD")
      .optional(),
    // Backward-compatible soft estimate only; never enforce a chapter runtime cap.
    targetMinutes: z.number().positive().optional(),
    voice: z.record(langSchema, voiceOverrideSchema).optional(),
  })
  .strict();

export const sourceSchema = z
  .object({
    id: idSchema,
    kind: z.enum(["textbook", "external", "hypothetical"]),
    ref: z.string().min(3),
    url: z.url().optional(),
    rights: z.string().optional(),
  })
  .strict();

export const glossaryEntrySchema = z
  .object({
    id: idSchema,
    term: localizedTextSchema,
    abbr: z.string().optional(),
    symbol: z.string().optional(),
    definition: localizedTextSchema,
    unit: localizedTextSchema.optional(),
    say: localizedTextSchema.optional(),
    source: idSchema.optional(),
  })
  .strict();

export const calcInputSchema = z
  .object({
    value: z.number(),
    unit: z.string().optional(),
    symbol: z.string().optional(),
  })
  .strict();

export const calcOutputSchema = z
  .object({
    expr: z.string().min(1),
    expect: z.number().optional(),
    tol: z.number().positive().optional(),
    unit: z.string().optional(),
    symbol: z.string().optional(),
  })
  .strict();

export const calcSchema = z
  .object({
    label: z.string().optional(),
    source: idSchema.optional(),
    hypothetical: z.boolean().default(false).optional(),
    inputs: z.record(varNameSchema, calcInputSchema),
    outputs: z.record(varNameSchema, calcOutputSchema),
  })
  .strict()
  .refine((c) => c.hypothetical === true || c.source !== undefined, {
    error: "Non-hypothetical calc must specify a source",
    path: ["source"],
  });

export const formulaLineSchema = z
  .object({
    latex: z.string().min(1),
    say: localizedTextSchema.optional(),
    note: localizedTextSchema.optional(),
  })
  .strict();

export const formulaSchema = z
  .object({
    id: idSchema,
    label: z.string().optional(),
    source: idSchema.optional(),
    lines: z.array(formulaLineSchema).min(1),
  })
  .strict();

export const tableSchema = z
  .object({
    id: idSchema,
    label: z.string().optional(),
    source: idSchema.optional(),
    columns: z.array(localizedTextSchema).min(1),
    rows: z.array(z.array(localizedTextSchema).min(1)).min(1),
  })
  .strict();

export const cueTargetSchema = z.string().regex(/^[a-z][a-z0-9_]*(\.[a-z][a-z0-9_]*)*$/);

export const cueObjectSchema = z.union([
  z.object({ reveal: cueTargetSchema }).strict(),
  z.object({ highlight: cueTargetSchema }).strict(),
  z.object({ clear: cueTargetSchema }).strict(),
]);

export const narrationItemSchema = z.union([
  z.object({ say: localizedTextSchema }).strict(),
  z.object({ cue: z.union([cueTargetSchema, cueObjectSchema]) }).strict(),
  z.object({ pause: z.number().int().min(100).max(10000) }).strict(),
]);

export const templateEnum = z.enum([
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

export const sceneSchema = z
  .object({
    id: idSchema,
    template: templateEnum,
    title: localizedTextSchema.optional(),
    sources: z.array(idSchema).optional(),
    defines: z.array(idSchema).optional(),
    props: z.record(z.string(), z.unknown()).optional(),
    narration: z.array(narrationItemSchema).min(1),
  })
  .strict();

export const sectionSchema = z
  .object({
    id: idSchema,
    number: z.string().regex(/^[0-9A-Za-z]+(\.[0-9A-Za-z]+)*$/),
    title: localizedTextSchema,
    scenes: z.array(sceneSchema).min(1),
  })
  .strict();

export const lessonSchema = z
  .object({
    schema: z.literal("lesson-forge/lesson@1"),
    meta: metaSchema,
    sources: z.array(sourceSchema).min(1),
    glossary: z.array(glossaryEntrySchema),
    calcs: z.record(idSchema, calcSchema).optional(),
    formulas: z.array(formulaSchema).optional(),
    tables: z.array(tableSchema).optional(),
    sections: z.array(sectionSchema).min(1),
  })
  .strict();

export type LessonYaml = z.infer<typeof lessonSchema>;
export type SourceYaml = z.infer<typeof sourceSchema>;
export type GlossaryEntryYaml = z.infer<typeof glossaryEntrySchema>;
export type CalcYaml = z.infer<typeof calcSchema>;
export type FormulaYaml = z.infer<typeof formulaSchema>;
export type TableYaml = z.infer<typeof tableSchema>;
export type SectionYaml = z.infer<typeof sectionSchema>;
export type SceneYaml = z.infer<typeof sceneSchema>;
export type NarrationItemYaml = z.infer<typeof narrationItemSchema>;

// Template-specific props schemas
const labeledItemSchema = z
  .object({
    id: idSchema,
    text: localizedTextSchema,
    latex: z.string().optional(),
  })
  .strict();

export const templatePropsSchemas: Record<TemplateId, z.ZodType> = {
  title_card: z
    .object({
      subtitle: localizedTextSchema.optional(),
      chapterLabel: localizedTextSchema.optional(),
    })
    .strict(),
  roadmap: z
    .object({
      items: z
        .array(
          z
            .object({
              id: idSchema,
              state: z.enum(["done", "current", "upcoming"]),
              label: localizedTextSchema,
            })
            .strict(),
        )
        .min(1),
    })
    .strict(),
  concept_card: z
    .object({
      question: labeledItemSchema,
      answer: labeledItemSchema,
    })
    .strict(),
  definition_card: z
    .object({
      term: idSchema,
      items: z.array(labeledItemSchema).optional(),
    })
    .strict(),
  formula_derivation: z
    .object({
      formula: idSchema,
      motion: z.enum(["default", "none"]).optional(),
    })
    .strict(),
  worked_example: z
    .object({
      formula: idSchema,
      calc: idSchema,
      motion: z.enum(["default", "none"]).optional(),
    })
    .strict(),
  comparison_table: z
    .object({
      table: idSchema,
    })
    .strict(),
  line_chart: z
    .object({
      title: localizedTextSchema.optional(),
      xLabel: localizedTextSchema,
      yLabel: localizedTextSchema,
      series: z
        .array(
          z
            .object({
              id: idSchema,
              label: localizedTextSchema,
              points: z.array(z.tuple([z.union([z.number(), z.string()]), z.union([z.number(), z.string()])])),
            })
            .strict(),
        )
        .min(1),
      motion: z.enum(["default", "none"]).optional(),
    })
    .strict(),
  cashflow_timeline: z
    .object({
      events: z
        .array(
          z
            .object({
              id: idSchema,
              time: localizedTextSchema,
              amount: localizedTextSchema,
              direction: z.enum(["in", "out"]),
            })
            .strict(),
        )
        .min(1),
      motion: z.enum(["default", "none"]).optional(),
    })
    .strict(),
  misconception_split: z
    .object({
      myth: labeledItemSchema,
      reality: labeledItemSchema,
    })
    .strict(),
  recap: z
    .object({
      points: z.array(labeledItemSchema).min(1),
    })
    .strict(),
  surface_3d: z
    .object({
      title: localizedTextSchema.optional(),
      xLabel: localizedTextSchema,
      yLabel: localizedTextSchema,
      zLabel: localizedTextSchema,
      grid: z.array(z.array(z.number()).min(2)).min(2),
      motion: z.enum(["default", "none"]).optional(),
    })
    .strict(),
};

export function exportLessonJsonSchema(): Record<string, unknown> {
  return z.toJSONSchema(lessonSchema, { target: "draft-2020-12" });
}
