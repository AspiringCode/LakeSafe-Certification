import { describe, it, expect } from "vitest";
import { formatVerificationText } from "./certificates";

describe("formatVerificationText", () => {
  it("uses the exact honest verification wording", () => {
    expect(
      formatVerificationText({
        nameOnCert: "Student 1",
        levelName: "LakeSafe Shoreline - Level 1",
        issuedAt: new Date("2026-06-27T00:00:00Z"),
      }),
    ).toBe(
      "A certificate record exists for Student 1, LakeSafe Shoreline - Level 1, issued 2026-06-27. This confirms a record exists under the name entered at the exam; it does not verify the identity of any individual.",
    );
  });
});
