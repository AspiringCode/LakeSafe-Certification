import { describe, it, expect } from "vitest";
import { computeBand, bandLabel, certifies } from "./bands";

describe("computeBand", () => {
  it("maps every boundary correctly", () => {
    expect(computeBand(100)).toBe(5);
    expect(computeBand(90)).toBe(5);
    expect(computeBand(89.9)).toBe(4);
    expect(computeBand(80)).toBe(4);
    expect(computeBand(79.9)).toBe(3);
    expect(computeBand(75)).toBe(3);
    expect(computeBand(74.9)).toBe(2);
    expect(computeBand(60)).toBe(2);
    expect(computeBand(59.9)).toBe(1);
    expect(computeBand(0)).toBe(1);
  });

  it("matches the documented raw-score table at 40 questions", () => {
    const pct = (raw: number) => (raw / 40) * 100;
    expect(computeBand(pct(36))).toBe(5);
    expect(computeBand(pct(35))).toBe(4);
    expect(computeBand(pct(32))).toBe(4);
    expect(computeBand(pct(31))).toBe(3);
    expect(computeBand(pct(30))).toBe(3);
    expect(computeBand(pct(29))).toBe(2);
    expect(computeBand(pct(24))).toBe(2);
    expect(computeBand(pct(23))).toBe(1);
  });
});

describe("bandLabel and certifies", () => {
  it("labels each band", () => {
    expect(bandLabel(5)).toBe("Distinguished");
    expect(bandLabel(4)).toBe("Proficient");
    expect(bandLabel(3)).toBe("Certified");
    expect(bandLabel(2)).toBe("Not yet certified");
    expect(bandLabel(1)).toBe("Not yet certified");
  });

  it("certifies only at band 3 or higher", () => {
    expect(certifies(5)).toBe(true);
    expect(certifies(4)).toBe(true);
    expect(certifies(3)).toBe(true);
    expect(certifies(2)).toBe(false);
    expect(certifies(1)).toBe(false);
  });
});
