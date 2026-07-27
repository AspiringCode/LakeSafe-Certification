import { z } from "zod";

const base = {
  externalKey: z.string().min(1),
  topic: z.string().min(1),
  prompt: z.string().min(1),
  sourceCitation: z.string().min(1),
  imagePath: z.string().optional(),
};

const isPermutation = (arr: number[]) => {
  const n = arr.length;
  const seen = new Set(arr);
  return (
    seen.size === n &&
    arr.every((x) => Number.isInteger(x) && x >= 0 && x < n)
  );
};

const optionSelect = z
  .object({
    ...base,
    type: z.enum(["mc", "scenario"]),
    options: z.array(z.string()).length(4),
    correct: z.object({ index: z.number().int().min(0) }),
  })
  .refine((q) => q.correct.index < q.options.length, {
    message: "correct.index out of range",
  });

const signage = z
  .object({
    ...base,
    type: z.literal("signage"),
    options: z.array(z.string()).min(2).max(4),
    correct: z.object({ index: z.number().int().min(0) }),
  })
  .refine((q) => !!q.imagePath, { message: "signage requires imagePath" })
  .refine((q) => q.correct.index < q.options.length, {
    message: "correct.index out of range",
  });

const tfJustify = z
  .object({
    ...base,
    type: z.literal("tf_justify"),
    options: z.object({
      verdict: z.tuple([z.literal("True"), z.literal("False")]),
      reasons: z.array(z.string()).min(2),
    }),
    correct: z.object({
      verdict: z.enum(["True", "False"]),
      reasonIndex: z.number().int().min(0),
    }),
  })
  .refine((q) => q.correct.reasonIndex < q.options.reasons.length, {
    message: "reasonIndex out of range",
  });

const ordering = z
  .object({
    ...base,
    type: z.literal("ordering"),
    options: z.object({ items: z.array(z.string()).min(2) }),
    correct: z.object({ order: z.array(z.number().int()) }),
  })
  .refine(
    (q) =>
      q.correct.order.length === q.options.items.length &&
      isPermutation(q.correct.order),
    { message: "ordering correct must be a permutation of item indices" },
  );

export const QuestionSeedSchema = z.union([
  optionSelect,
  signage,
  tfJustify,
  ordering,
]);

export const LevelSeedSchema = z.object({
  slug: z.string().min(1),
  levelNumber: z.number().int().positive(),
  name: z.string().min(1),
  numQuestions: z.number().int().positive(),
  timeLimitMinutes: z.number().int().positive(),
  passPct: z.number().min(0).max(1),
  poolMultiplier: z.number().min(1).default(3),
  windowed: z.boolean().default(false),
  topicWeights: z.record(z.string(), z.number().int().positive()).optional(),
  topics: z.array(z.string().min(1)).min(1),
  questions: z.array(QuestionSeedSchema).min(1),
});

export type QuestionSeed = z.infer<typeof QuestionSeedSchema>;
export type LevelSeed = z.infer<typeof LevelSeedSchema>;

export type Response =
  | { type: "mc" | "scenario" | "signage"; index: number }
  | { type: "tf_justify"; verdict: "True" | "False"; reasonIndex: number }
  | { type: "ordering"; order: number[] };
