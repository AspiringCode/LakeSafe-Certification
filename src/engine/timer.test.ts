import { describe, it, expect } from "vitest";
import { computeExpiry, isExpired, effectiveSubmitTime } from "./timer";

const t0 = new Date("2026-06-27T10:00:00Z");

describe("timer", () => {
  it("computes expiry from limit", () => {
    expect(computeExpiry(t0, 15).toISOString()).toBe(
      "2026-06-27T10:15:00.000Z",
    );
  });

  it("detects expiry", () => {
    const exp = computeExpiry(t0, 15);
    expect(isExpired(exp, new Date("2026-06-27T10:14:59Z"))).toBe(false);
    expect(isExpired(exp, new Date("2026-06-27T10:15:01Z"))).toBe(true);
  });

  it("auto-submits at expiry when no manual submit", () => {
    const exp = computeExpiry(t0, 15);
    const r = effectiveSubmitTime(
      exp,
      null,
      new Date("2026-06-27T10:20:00Z"),
    );
    expect(r.autoSubmitted).toBe(true);
    expect(r.time).toEqual(exp);
  });

  it("honors an on-time manual submit", () => {
    const exp = computeExpiry(t0, 15);
    const submitted = new Date("2026-06-27T10:10:00Z");
    const r = effectiveSubmitTime(exp, submitted, submitted);
    expect(r.autoSubmitted).toBe(false);
    expect(r.time).toEqual(submitted);
  });
});
