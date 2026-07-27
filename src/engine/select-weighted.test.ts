import { describe, it, expect } from "vitest";
import { selectWeightedQuestions } from "./select-weighted";
import type { PoolItem } from "./select";

const seededRng = (seed: number) => () => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
};

const pool: PoolItem[] = [
  ...Array.from({ length: 10 }, (_, i) => ({ id: `a${i}`, topicId: "A" })),
  ...Array.from({ length: 10 }, (_, i) => ({ id: `b${i}`, topicId: "B" })),
  ...Array.from({ length: 10 }, (_, i) => ({ id: `c${i}`, topicId: "C" })),
];

describe("selectWeightedQuestions", () => {
  it("returns exactly the requested count per topic", () => {
    const picked = selectWeightedQuestions(pool, { A: 8, B: 6, C: 4 }, seededRng(1));
    expect(picked).toHaveLength(18);
    expect(picked.filter((id) => id.startsWith("a"))).toHaveLength(8);
    expect(picked.filter((id) => id.startsWith("b"))).toHaveLength(6);
    expect(picked.filter((id) => id.startsWith("c"))).toHaveLength(4);
  });

  it("returns no duplicates", () => {
    const picked = selectWeightedQuestions(pool, { A: 8, B: 6, C: 4 }, seededRng(2));
    expect(new Set(picked).size).toBe(picked.length);
  });

  it("throws naming the topic when its pool is too small", () => {
    expect(() => selectWeightedQuestions(pool, { A: 11 }, seededRng(3)))
      .toThrow(/topic "A".*11.*10/i);
  });

  it("throws when a weighted topic has no questions at all", () => {
    expect(() => selectWeightedQuestions(pool, { Z: 1 }, seededRng(4)))
      .toThrow(/topic "Z"/i);
  });

  it("is deterministic for a fixed rng seed", () => {
    expect(selectWeightedQuestions(pool, { A: 3, B: 3 }, seededRng(9)))
      .toEqual(selectWeightedQuestions(pool, { A: 3, B: 3 }, seededRng(9)));
  });
});
