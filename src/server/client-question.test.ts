import { describe, expect, it } from "vitest";
import { toClientQuestion } from "./attempts";

describe("toClientQuestion", () => {
  it("strips the correct answer for every type", () => {
    const types = ["mc", "scenario", "tf_justify", "signage", "ordering"] as const;

    for (const type of types) {
      const clientQuestion = toClientQuestion({
        id: "q",
        levelId: "l",
        topicId: "t",
        externalKey: "k",
        type,
        prompt: "p",
        imagePath: null,
        options: {},
        correct: { secret: true },
        sourceCitation: "s",
        active: true,
      } as never);

      expect(clientQuestion).not.toHaveProperty("correct");
      expect(JSON.stringify(clientQuestion)).not.toContain("secret");
    }
  });
});
