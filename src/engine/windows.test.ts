import { describe, it, expect } from "vitest";
import { isWindowOpen, canStartAttempt } from "./windows";

const w = {
  opensAt: new Date("2026-07-01T00:00:00Z"),
  closesAt: new Date("2026-07-07T23:59:59Z"),
  status: "open" as const,
};

describe("isWindowOpen", () => {
  it("is open inside the range", () => {
    expect(isWindowOpen(w, new Date("2026-07-04T12:00:00Z"))).toBe(true);
  });
  it("is closed before and after", () => {
    expect(isWindowOpen(w, new Date("2026-06-30T23:59:59Z"))).toBe(false);
    expect(isWindowOpen(w, new Date("2026-07-08T00:00:01Z"))).toBe(false);
  });
  it("is closed when explicitly closed regardless of dates", () => {
    expect(isWindowOpen({ ...w, status: "closed" }, new Date("2026-07-04T12:00:00Z"))).toBe(false);
  });
});

describe("canStartAttempt", () => {
  const inside = new Date("2026-07-04T12:00:00Z");
  it("allows a first attempt inside an open window", () => {
    expect(canStartAttempt(w, null, inside)).toEqual({ allowed: true });
  });
  it("rejects a second attempt in the same window", () => {
    expect(canStartAttempt(w, { id: "a1" }, inside)).toEqual({
      allowed: false, reason: "already_attempted",
    });
  });
  it("rejects when the window is not open", () => {
    expect(canStartAttempt(w, null, new Date("2026-07-09T00:00:00Z"))).toEqual({
      allowed: false, reason: "window_closed",
    });
  });
  it("reports window_closed before already_attempted when both apply", () => {
    expect(canStartAttempt(w, { id: "a1" }, new Date("2026-07-09T00:00:00Z"))).toEqual({
      allowed: false, reason: "window_closed",
    });
  });
});
