import { describe, expect, it } from "vitest";
import { optionOrder } from "./option-order";

const mc = { id: "q1", type: "mc" as const, options: ["A", "B", "C", "D"] };
const ordering = {
  id: "q2",
  type: "ordering" as const,
  options: { items: ["First", "Second", "Third"] },
};
const attemptIds = Array.from({ length: 4000 }, (_, i) => `attempt-${i}`);

describe("optionOrder", () => {
  it("is a stable permutation for one attempt and question", () => {
    const order = optionOrder("attempt-1", mc);
    expect(optionOrder("attempt-1", { ...mc })).toEqual(order);
    expect([...order].sort()).toEqual([0, 1, 2, 3]);
  });

  it("spreads the first authored option evenly over every position", () => {
    const counts = [0, 0, 0, 0];
    for (const id of attemptIds) counts[optionOrder(id, mc).indexOf(0)]++;
    for (const count of counts) {
      expect(count / attemptIds.length).toBeGreaterThan(0.22);
      expect(count / attemptIds.length).toBeLessThan(0.28);
    }
  });

  it("orders each question in an attempt independently", () => {
    const positions = new Set(
      Array.from({ length: 50 }, (_, i) =>
        optionOrder("attempt-1", { ...mc, id: `q${i}` }).indexOf(0),
      ),
    );
    expect(positions.size).toBe(4);
  });

  it("orders true/false reasons and never starts ordering items as authored", () => {
    const tf = {
      id: "q3",
      type: "tf_justify" as const,
      options: { verdict: ["True", "False"], reasons: ["A", "B"] },
    };
    expect([...optionOrder("attempt-1", tf)].sort()).toEqual([0, 1]);
    for (const id of attemptIds) {
      const order = optionOrder(id, ordering);
      expect([...order].sort()).toEqual([0, 1, 2]);
      expect(order).not.toEqual([0, 1, 2]);
    }
  });
});
