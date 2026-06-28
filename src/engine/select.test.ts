import { describe, it, expect } from "vitest";
import { selectQuestions, type PoolItem } from "./select";

const seededRng = (seed: number) => () => {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
};

const pool: PoolItem[] = [
  ...Array.from({ length: 6 }, (_, i) => ({ id: `a${i}`, topicId: "t1" })),
  ...Array.from({ length: 6 }, (_, i) => ({ id: `b${i}`, topicId: "t2" })),
];

describe("selectQuestions", () => {
  it("selects exactly count questions", () => {
    expect(selectQuestions(pool, 4, seededRng(1))).toHaveLength(4);
  });

  it("returns no duplicates", () => {
    const got = selectQuestions(pool, 8, seededRng(2));
    expect(new Set(got).size).toBe(8);
  });

  it("balances across topics when possible", () => {
    const got = new Set(selectQuestions(pool, 4, seededRng(3)));
    const fromT1 = [...got].filter((id) => id.startsWith("a")).length;
    const fromT2 = [...got].filter((id) => id.startsWith("b")).length;
    expect(Math.abs(fromT1 - fromT2)).toBeLessThanOrEqual(1);
  });

  it("is deterministic for a fixed rng", () => {
    expect(selectQuestions(pool, 4, seededRng(7))).toEqual(
      selectQuestions(pool, 4, seededRng(7)),
    );
  });
});
