import { describe, it, expect } from "vitest";
import { assertAdmin, validateWindowInput } from "./admin-windows";

describe("assertAdmin", () => {
  it("throws for a teacher", () => {
    expect(() => assertAdmin({ user: { id: "u1", role: "teacher" } })).toThrow("Not authorized");
  });
  it("throws when unauthenticated", () => {
    expect(() => assertAdmin(null)).toThrow("Not authorized");
  });
  it("allows an admin", () => {
    expect(() => assertAdmin({ user: { id: "u1", role: "admin" } })).not.toThrow();
  });
});

describe("validateWindowInput", () => {
  it("rejects a close date before the open date", () => {
    const r = validateWindowInput({
      name: "May 2027", levelId: "l1", questionSetId: "qs1",
      opensAt: "2027-05-10", closesAt: "2027-05-01",
    });
    expect(r).toEqual({ ok: false, error: "Close date must be after the open date" });
  });
  it("requires a question set", () => {
    const r = validateWindowInput({
      name: "May 2027", levelId: "l1", questionSetId: "",
      opensAt: "2027-05-01", closesAt: "2027-05-10",
    });
    expect(r.ok).toBe(false);
  });
  it("accepts a valid window", () => {
    const r = validateWindowInput({
      name: "May 2027", levelId: "l1", questionSetId: "qs1",
      opensAt: "2027-05-01", closesAt: "2027-05-10",
    });
    expect(r.ok).toBe(true);
  });
});
