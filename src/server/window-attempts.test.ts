import { describe, it, expect } from "vitest";
import { finalizeWindowedScoring } from "./window-attempts";

const level = { passPct: 0.75, name: "Open Water", slug: "open-water" };

const questions = Array.from({ length: 40 }, (_, i) => ({
  id: `q${i}`, type: "mc" as const, topicName: i < 20 ? "A" : "B", correct: { index: 0 },
}));

const answerFirst = (n: number) =>
  Object.fromEntries(questions.slice(0, n).map((q) => [q.id, { type: "mc" as const, index: 0 }]));

describe("finalizeWindowedScoring", () => {
  it("awards band 5 and certifies at 36/40", () => {
    const r = finalizeWindowedScoring(
      { responses: answerFirst(36), expiresAt: new Date("2026-07-04T11:00:00Z"), submittedAt: new Date("2026-07-04T10:30:00Z") },
      questions, level, new Date("2026-07-04T10:30:00Z"),
    );
    expect(r.rawScore).toBe(36);
    expect(r.band).toBe(5);
    expect(r.bandLabel).toBe("Distinguished");
    expect(r.certified).toBe(true);
  });

  it("awards band 3 and certifies at exactly 30/40", () => {
    const r = finalizeWindowedScoring(
      { responses: answerFirst(30), expiresAt: new Date("2026-07-04T11:00:00Z"), submittedAt: new Date("2026-07-04T10:30:00Z") },
      questions, level, new Date("2026-07-04T10:30:00Z"),
    );
    expect(r.band).toBe(3);
    expect(r.certified).toBe(true);
  });

  it("does not certify at 29/40", () => {
    const r = finalizeWindowedScoring(
      { responses: answerFirst(29), expiresAt: new Date("2026-07-04T11:00:00Z"), submittedAt: new Date("2026-07-04T10:30:00Z") },
      questions, level, new Date("2026-07-04T10:30:00Z"),
    );
    expect(r.band).toBe(2);
    expect(r.certified).toBe(false);
    expect(r.bandLabel).toBe("Not yet certified");
  });

  it("auto-submits when past expiry", () => {
    const r = finalizeWindowedScoring(
      { responses: answerFirst(30), expiresAt: new Date("2026-07-04T11:00:00Z"), submittedAt: null },
      questions, level, new Date("2026-07-04T11:30:00Z"),
    );
    expect(r.autoSubmitted).toBe(true);
  });
});
