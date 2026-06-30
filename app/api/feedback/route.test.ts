import { describe, expect, it } from "vitest";
import { validateFeedback } from "./validate";

describe("validateFeedback", () => {
  it("rejects empty messages", () => {
    expect(validateFeedback({ message: "  " }).ok).toBe(false);
  });

  it("accepts a real message and trims it", () => {
    const result = validateFeedback({
      message: "  the timer was confusing  ",
      context: "/exam",
    });
    expect(result).toEqual({
      ok: true,
      value: { message: "the timer was confusing", context: "/exam" },
    });
  });

  it("caps message length", () => {
    expect(validateFeedback({ message: "x".repeat(5001) }).ok).toBe(false);
  });
});
