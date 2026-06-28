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
