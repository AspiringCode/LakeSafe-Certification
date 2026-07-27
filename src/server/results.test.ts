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
      band: null,
      bandLabel: null,
    });
    expect(JSON.stringify(payload)).not.toContain("correctAnswers");
  });

  it("includes the band and label for windowed attempts", () => {
    const payload = toResultPayload(
      {
        passed: null,
        rawScore: 18,
        questionOrder: Array.from({ length: 20 }, (_, i) => `q${i}`),
        topicBreakdown: { Currents: { correct: 9, total: 10 } },
        band: 5,
      },
      "LS-7K9F-2M4Q",
    );

    expect(payload.band).toBe(5);
    expect(payload.bandLabel).toBe("Distinguished");
  });
});
