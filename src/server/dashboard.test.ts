import { describe, it, expect } from "vitest";
import { assertTeacherOwnsSession } from "./dashboard";

describe("assertTeacherOwnsSession", () => {
  it("allows access when the session roster belongs to the teacher", () => {
    expect(() =>
      assertTeacherOwnsSession(
        { id: "s1", rosterId: "r1" },
        { id: "r1", teacherId: "t1" },
        "t1",
      ),
    ).not.toThrow();
  });

  it("rejects access for another teacher", () => {
    expect(() =>
      assertTeacherOwnsSession(
        { id: "s1", rosterId: "r1" },
        { id: "r1", teacherId: "other" },
        "t1",
      ),
    ).toThrow("Session not found or not owned by teacher");
  });
});
