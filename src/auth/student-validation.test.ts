import { describe, it, expect } from "vitest";
import { validateStudentRegistration } from "./student-validation";

const base = { email: "s@school.org", password: "longenough", name: "Sam", ageConfirmed: true };

describe("validateStudentRegistration", () => {
  it("accepts a valid registration", () => {
    const r = validateStudentRegistration(base);
    expect(r.ok).toBe(true);
  });

  it("refuses without the 14+ attestation", () => {
    const r = validateStudentRegistration({ ...base, ageConfirmed: false });
    expect(r).toEqual({ ok: false, error: "You must confirm you are 14 or older to register" });
  });

  it("refuses a short password", () => {
    expect(validateStudentRegistration({ ...base, password: "short" }).ok).toBe(false);
  });

  it("refuses a malformed email", () => {
    expect(validateStudentRegistration({ ...base, email: "nope" }).ok).toBe(false);
  });

  it("refuses an empty name", () => {
    expect(validateStudentRegistration({ ...base, name: "  " }).ok).toBe(false);
  });

  it("normalizes email to lowercase and trims the name", () => {
    const r = validateStudentRegistration({ ...base, email: "  S@School.ORG ", name: " Sam " });
    if (!r.ok) throw new Error("expected ok");
    expect(r.value.email).toBe("s@school.org");
    expect(r.value.name).toBe("Sam");
  });
});
