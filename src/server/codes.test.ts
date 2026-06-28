import { describe, it, expect } from "vitest";
import { generateAccessCode } from "./codes";

describe("generateAccessCode", () => {
  it("is 6 unambiguous uppercase alnum chars", () => {
    for (let i = 0; i < 100; i++) {
      expect(generateAccessCode()).toMatch(/^[A-HJ-NP-Z2-9]{6}$/);
    }
  });
});
