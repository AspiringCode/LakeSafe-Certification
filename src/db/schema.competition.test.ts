import { describe, it, expect } from "vitest";
import * as schema from "./schema";

describe("competition layer schema", () => {
  it("exports the new tables", () => {
    expect(schema).toHaveProperty("questionSets");
    expect(schema).toHaveProperty("testingWindows");
  });

  it("adds student to the user role enum", () => {
    expect(schema.userRole.enumValues).toContain("student");
  });

  it("keeps existing tables intact", () => {
    for (const t of ["users", "levels", "topics", "questions", "attempts", "certificates"]) {
      expect(schema).toHaveProperty(t);
    }
  });
});
