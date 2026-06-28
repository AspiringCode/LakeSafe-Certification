import { describe, it, expect } from "vitest";
import { finalizeScoring } from "./attempts";

describe("finalizeScoring", () => {
  const level = { passPct: 0.6, name: "Shoreline", slug: "shoreline" };
  const questions = [
    { id: "a", type: "mc" as const, topicName: "T", correct: { index: 0 } },
    { id: "b", type: "mc" as const, topicName: "T", correct: { index: 1 } },
  ];

  it("scores, applies pass, and reports auto-submit on timeout", () => {
    const r = finalizeScoring(
      {
        responses: {
          a: { type: "mc", index: 0 },
          b: { type: "mc", index: 0 },
        },
        expiresAt: new Date("2026-06-27T10:15:00Z"),
        submittedAt: null,
      },
      questions,
      level,
      new Date("2026-06-27T10:30:00Z"),
    );
    expect(r.rawScore).toBe(1);
    expect(r.passed).toBe(false);
    expect(r.autoSubmitted).toBe(true);
    expect(r.total).toBe(2);
  });
});
