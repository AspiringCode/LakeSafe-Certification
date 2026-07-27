import { describe, it, expect } from "vitest";
import { validateLevelSeed } from "./validate";
import type { LevelSeed } from "./types";

const q = (key: string, topic = "Life jackets") => ({
  externalKey: key,
  type: "mc" as const,
  topic,
  prompt: "p",
  options: ["a", "b", "c", "d"],
  correct: { index: 0 },
  sourceCitation: "src",
});

const baseLevel = (overrides: Partial<LevelSeed> = {}): LevelSeed => ({
  slug: "shoreline",
  levelNumber: 1,
  name: "Shoreline",
  numQuestions: 2,
  timeLimitMinutes: 15,
  passPct: 0.8,
  poolMultiplier: 3,
  windowed: false,
  topics: ["Life jackets"],
  questions: [q("Q1"), q("Q2"), q("Q3"), q("Q4"), q("Q5"), q("Q6")],
  ...overrides,
});

describe("validateLevelSeed", () => {
  it("returns no errors for a valid level", () => {
    expect(validateLevelSeed(baseLevel())).toEqual([]);
  });

  it("flags an undersized pool", () => {
    const errs = validateLevelSeed(
      baseLevel({ questions: [q("Q1"), q("Q2"), q("Q3")] }),
    );
    expect(errs.some((e) => e.includes("pool"))).toBe(true);
  });

  it("flags a question topic not declared on the level", () => {
    const errs = validateLevelSeed(
      baseLevel({
        questions: [
          q("Q1", "Ghost topic"),
          q("Q2"),
          q("Q3"),
          q("Q4"),
          q("Q5"),
          q("Q6"),
        ],
      }),
    );
    expect(errs.some((e) => e.includes("topic"))).toBe(true);
  });

  it("flags duplicate external keys", () => {
    const errs = validateLevelSeed(
      baseLevel({
        questions: [q("DUP"), q("DUP"), q("Q3"), q("Q4"), q("Q5"), q("Q6")],
      }),
    );
    expect(errs.some((e) => e.includes("duplicate"))).toBe(true);
  });
});

const windowedLevelQ = (key: string, topic: string) => ({
  externalKey: key,
  type: "mc" as const,
  topic,
  prompt: "p",
  options: ["a", "b", "c", "d"],
  correct: { index: 0 },
  sourceCitation: "src",
});

const windowedLevel = (over: Partial<LevelSeed> = {}): LevelSeed => ({
  slug: "open-water",
  levelNumber: 3,
  name: "Open Water",
  numQuestions: 4,
  timeLimitMinutes: 40,
  passPct: 0.75,
  poolMultiplier: 3,
  windowed: true,
  topicWeights: { A: 2, B: 2 },
  topics: ["A", "B"],
  questions: [
    windowedLevelQ("Q1", "A"),
    windowedLevelQ("Q2", "A"),
    windowedLevelQ("Q3", "A"),
    windowedLevelQ("Q4", "B"),
    windowedLevelQ("Q5", "B"),
    windowedLevelQ("Q6", "B"),
    windowedLevelQ("Q7", "A"),
    windowedLevelQ("Q8", "A"),
    windowedLevelQ("Q9", "B"),
    windowedLevelQ("Q10", "B"),
    windowedLevelQ("Q11", "A"),
    windowedLevelQ("Q12", "B"),
  ],
  ...over,
} as LevelSeed);

describe("windowed level validation", () => {
  it("accepts a valid windowed level", () => {
    expect(validateLevelSeed(windowedLevel())).toEqual([]);
  });

  it("flags weights that do not sum to numQuestions", () => {
    const errs = validateLevelSeed(windowedLevel({ topicWeights: { A: 2, B: 1 } }));
    expect(errs.some((e) => /sum/i.test(e))).toBe(true);
  });

  it("flags a weighted topic missing from the level topics", () => {
    const errs = validateLevelSeed(windowedLevel({ topicWeights: { A: 2, Z: 2 } }));
    expect(errs.some((e) => /Z/.test(e))).toBe(true);
  });

  it("flags a topic whose question pool cannot satisfy its weight", () => {
    const errs = validateLevelSeed(
      windowedLevel({
        topicWeights: { A: 2, B: 2 },
        questions: [
          windowedLevelQ("Q1", "A"),
          windowedLevelQ("Q2", "A"),
          windowedLevelQ("Q3", "A"),
          windowedLevelQ("Q4", "A"),
          windowedLevelQ("Q5", "A"),
          windowedLevelQ("Q6", "A"),
          windowedLevelQ("Q7", "A"),
          windowedLevelQ("Q8", "A"),
          windowedLevelQ("Q9", "A"),
          windowedLevelQ("Q10", "A"),
          windowedLevelQ("Q11", "A"),
          windowedLevelQ("Q12", "B"),
        ],
      }),
    );
    expect(errs.some((e) => /B/.test(e))).toBe(true);
  });

  it("requires topicWeights when windowed is true", () => {
    const errs = validateLevelSeed(windowedLevel({ topicWeights: undefined }));
    expect(errs.some((e) => /topicWeights/i.test(e))).toBe(true);
  });
});
