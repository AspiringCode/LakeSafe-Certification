import { describe, expect, it } from "vitest";
import { redemptionDecision } from "./attempts";

describe("redemptionDecision", () => {
  it("resumes an existing in-progress attempt", () => {
    const decision = redemptionDecision(
      { used: true },
      { id: "a1", status: "in_progress" },
    );
    expect(decision).toEqual({ action: "resume", attemptId: "a1" });
  });

  it("rejects a used code with no live attempt", () => {
    expect(redemptionDecision({ used: true }, null)).toEqual({
      action: "reject",
      reason: "Code already used",
    });
  });

  it("starts a fresh attempt for an unused code", () => {
    expect(redemptionDecision({ used: false }, null)).toEqual({
      action: "start",
    });
  });
});
