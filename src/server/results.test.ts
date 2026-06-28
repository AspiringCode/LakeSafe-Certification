import { describe, it, expect } from "vitest";
import { toResultPayload, topicSlug } from "./results";

describe("results helpers", () => {
  it("creates stable resource anchors from topic names", () => {
    expect(topicSlug("Signs and Symbols")).toBe("signs-and-symbols");
    expect(topicSlug("Cold-water shock basics")).toBe(
      "cold-water-shock-basics",
    );
  });

  it("does not expose correct answers in the result payload", () => {
    const payload = toResultPayload(
      {
        passed: true,
        rawScore: 2,
        questionOrder: ["q1", "q2", "q3"],
        topicBreakdown: { Signage: { correct: 1, total: 1 } },
      },
      "LS-7K9F-2M4Q",
    );

    expect(payload).toEqual({
      passed: true,
      rawScore: 2,
      total: 3,
      topicBreakdown: { Signage: { correct: 1, total: 1 } },
      publicId: "LS-7K9F-2M4Q",
    });
    expect(JSON.stringify(payload)).not.toContain("correctAnswers");
  });
});
