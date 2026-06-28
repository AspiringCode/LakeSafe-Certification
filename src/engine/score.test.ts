import { describe, it, expect } from "vitest";
import {
  isCorrect,
  scoreAttempt,
  didPass,
  type ScorableQuestion,
} from "./score";

describe("isCorrect", () => {
  it("mc: matches the correct index", () => {
    const q: ScorableQuestion = {
      id: "1",
      type: "mc",
      topicName: "T",
      correct: { index: 2 },
    };
    expect(isCorrect(q, { type: "mc", index: 2 })).toBe(true);
    expect(isCorrect(q, { type: "mc", index: 1 })).toBe(false);
  });

  it("tf_justify: requires BOTH verdict and reason", () => {
    const q: ScorableQuestion = {
      id: "2",
      type: "tf_justify",
      topicName: "T",
      correct: { verdict: "True", reasonIndex: 1 },
    };
    expect(
      isCorrect(q, { type: "tf_justify", verdict: "True", reasonIndex: 1 }),
    ).toBe(true);
    expect(
      isCorrect(q, { type: "tf_justify", verdict: "True", reasonIndex: 0 }),
    ).toBe(false);
    expect(
      isCorrect(q, { type: "tf_justify", verdict: "False", reasonIndex: 1 }),
    ).toBe(false);
  });

  it("ordering: all-or-nothing exact sequence", () => {
    const q: ScorableQuestion = {
      id: "3",
      type: "ordering",
      topicName: "T",
      correct: { order: [0, 1, 2, 3] },
    };
    expect(isCorrect(q, { type: "ordering", order: [0, 1, 2, 3] })).toBe(
      true,
    );
    expect(isCorrect(q, { type: "ordering", order: [0, 1, 3, 2] })).toBe(
      false,
    );
  });

  it("treats a missing response as incorrect", () => {
    const q: ScorableQuestion = {
      id: "4",
      type: "mc",
      topicName: "T",
      correct: { index: 0 },
    };
    expect(isCorrect(q, undefined)).toBe(false);
  });
});

describe("scoreAttempt + didPass", () => {
  const qs: ScorableQuestion[] = [
    { id: "a", type: "mc", topicName: "Rescue", correct: { index: 0 } },
    { id: "b", type: "mc", topicName: "Rescue", correct: { index: 1 } },
    { id: "c", type: "mc", topicName: "Signage", correct: { index: 2 } },
  ];

  it("computes raw score and per-topic breakdown", () => {
    const r = scoreAttempt(qs, {
      a: { type: "mc", index: 0 },
      b: { type: "mc", index: 9 },
      c: { type: "mc", index: 2 },
    });
    expect(r.rawScore).toBe(2);
    expect(r.topicBreakdown).toEqual({
      Rescue: { correct: 1, total: 2 },
      Signage: { correct: 1, total: 1 },
    });
  });

  it("applies pass percentage", () => {
    expect(didPass(2, 3, 0.6)).toBe(true);
    expect(didPass(2, 3, 0.75)).toBe(false);
  });
});
