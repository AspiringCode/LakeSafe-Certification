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

  it("includes the band when present", () => {
    expect(
      formatVerificationText({
        nameOnCert: "Sam Rivera",
        levelName: "LakeSafe Open Water - Level 3",
        issuedAt: new Date("2026-07-04T00:00:00Z"),
        band: 5,
        bandLabel: "Distinguished",
      }),
    ).toBe(
      "A certificate record exists for Sam Rivera, LakeSafe Open Water - Level 3, issued 2026-07-04, Band 5 — Distinguished. This confirms a record exists under the name entered at the exam; it does not verify the identity of any individual.",
    );
  });
});
