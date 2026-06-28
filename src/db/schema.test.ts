import { describe, it, expect } from "vitest";
import * as schema from "./schema";

describe("schema", () => {
  it("exports all required tables", () => {
    for (const t of [
      "users",
      "levels",
      "topics",
      "questions",
      "rosters",
      "rosterMembers",
      "examSessions",
      "sessionCodes",
      "attempts",
      "certificates",
    ]) {
      expect(schema, `missing table ${t}`).toHaveProperty(t);
    }
  });
});
