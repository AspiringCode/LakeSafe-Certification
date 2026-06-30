import { describe, expect, it, vi } from "vitest";
import * as authz from "./authz";

describe("authz guards", () => {
  it("throws for non-owner roster", async () => {
    vi.spyOn(authz.ownerResolvers, "resolveRosterOwner").mockResolvedValue(
      "teacher-B",
    );
    await expect(authz.assertOwnsRoster("teacher-A", "r1")).rejects.toThrow(
      "Not authorized",
    );
  });

  it("resolves for owner roster", async () => {
    vi.spyOn(authz.ownerResolvers, "resolveRosterOwner").mockResolvedValue(
      "teacher-A",
    );
    await expect(authz.assertOwnsRoster("teacher-A", "r1")).resolves.toBeUndefined();
  });

  it("throws for non-owner session", async () => {
    vi.spyOn(authz.ownerResolvers, "resolveSessionOwner").mockResolvedValue(
      "teacher-B",
    );
    await expect(authz.assertOwnsSession("teacher-A", "s1")).rejects.toThrow(
      "Not authorized",
    );
  });
});
