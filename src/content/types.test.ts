import { describe, it, expect } from "vitest";
import { QuestionSeedSchema } from "./types";

describe("QuestionSeedSchema", () => {
  it("accepts a valid mc question", () => {
    const q = {
      externalKey: "L1-Q001",
      type: "mc",
      topic: "Life jackets",
      prompt: "When should a life jacket be worn?",
      options: [
        "Always near open water",
        "Only when swimming far",
        "Never",
        "Only on boats",
      ],
      correct: { index: 0 },
      sourceCitation: "WA State Parks",
    };
    expect(QuestionSeedSchema.parse(q).externalKey).toBe("L1-Q001");
  });

  it("rejects mc with out-of-range correct index", () => {
    const q = {
      externalKey: "L1-Q002",
      type: "mc",
      topic: "X",
      prompt: "p",
      options: ["a", "b", "c", "d"],
      correct: { index: 9 },
      sourceCitation: "src",
    };
    expect(() => QuestionSeedSchema.parse(q)).toThrow();
  });

  it("requires imagePath for signage", () => {
    const q = {
      externalKey: "L1-Q003",
      type: "signage",
      topic: "Signage",
      prompt: "What does this sign mean?",
      options: ["No swimming", "Deep water", "Boats only", "Life jackets"],
      correct: { index: 0 },
      sourceCitation: "src",
    };
    expect(() => QuestionSeedSchema.parse(q)).toThrow();
  });

  it("validates ordering correct is a permutation of item indices", () => {
    const bad = {
      externalKey: "L3-Q004",
      type: "ordering",
      topic: "Rescue",
      prompt: "Order the steps",
      options: { items: ["Call", "Throw", "Row", "Go"] },
      correct: { order: [0, 1, 1, 3] },
      sourceCitation: "src",
    };
    expect(() => QuestionSeedSchema.parse(bad)).toThrow();
  });
});
