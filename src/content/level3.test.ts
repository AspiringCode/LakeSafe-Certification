import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import { LevelSeedSchema } from "./types";
import { validateLevelSeed } from "./validate";

describe("level-3 seed", () => {
  const seed = LevelSeedSchema.parse(
    parse(readFileSync(path.join(process.cwd(), "content", "levels", "level-3.yaml"), "utf8")),
  );

  it("passes validation", () => {
    expect(validateLevelSeed(seed, { checkImages: true })).toEqual([]);
  });

  it("is windowed with weights summing to 40", () => {
    expect(seed.windowed).toBe(true);
    expect(Object.values(seed.topicWeights!).reduce((a, b) => a + b, 0)).toBe(40);
  });

  it("has a 3x pool per topic", () => {
    const counts = new Map<string, number>();
    for (const q of seed.questions) counts.set(q.topic, (counts.get(q.topic) ?? 0) + 1);
    for (const [topic, weight] of Object.entries(seed.topicWeights!)) {
      expect(counts.get(topic) ?? 0, `topic ${topic}`).toBeGreaterThanOrEqual(weight * 3);
    }
  });

  it("gives every question a source citation", () => {
    for (const q of seed.questions) expect(q.sourceCitation.trim().length).toBeGreaterThan(0);
  });

  it("uses all five question types", () => {
    const types = new Set(seed.questions.map((q) => q.type));
    for (const t of ["mc", "scenario", "tf_justify", "signage", "ordering"]) {
      expect(types.has(t as never), `missing type ${t}`).toBe(true);
    }
  });
});
