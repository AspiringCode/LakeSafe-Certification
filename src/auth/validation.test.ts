import { describe, expect, it } from "vitest";
import { validateRegistration } from "./validation";

describe("validateRegistration", () => {
  it("accepts a valid input", () => {
    const result = validateRegistration({
      email: "a@b.org",
      password: "longenough",
      name: "Mr A",
    });
    expect(result.ok).toBe(true);
  });

  it("rejects a short password", () => {
    const result = validateRegistration({
      email: "a@b.org",
      password: "short",
      name: "A",
    });
    expect(result).toEqual({
      ok: false,
      error: "Password must be at least 8 characters",
    });
  });

  it("rejects a malformed email", () => {
    expect(
      validateRegistration({
        email: "nope",
        password: "longenough",
        name: "A",
      }).ok,
    ).toBe(false);
  });

  it("rejects an empty name", () => {
    expect(
      validateRegistration({
        email: "a@b.org",
        password: "longenough",
        name: "",
      }).ok,
    ).toBe(false);
  });
});
