import { describe, expect, it } from "vitest";
import {
  findOrCreateGoogleUser,
  getVerifiedGoogleProfile,
  type GoogleUserStore,
} from "./google";

describe("getVerifiedGoogleProfile", () => {
  it("normalizes a Google profile with a verified email", () => {
    expect(
      getVerifiedGoogleProfile({
        email: " Educator@Example.org ",
        email_verified: true,
        name: "  Jordan Lee ",
      }),
    ).toEqual({ email: "educator@example.org", name: "Jordan Lee" });
  });

  it("rejects a profile whose email was not verified by Google", () => {
    expect(
      getVerifiedGoogleProfile({
        email: "educator@example.org",
        email_verified: false,
        name: "Jordan Lee",
      }),
    ).toBeNull();
  });
});

describe("findOrCreateGoogleUser", () => {
  it("creates a teacher record for a new verified Google identity", async () => {
    const created: Array<{ email: string; name: string }> = [];
    const store: GoogleUserStore = {
      findByEmail: async () => null,
      createTeacher: async (user) => {
        created.push(user);
        return { id: "teacher-1", ...user };
      },
    };

    await expect(
      findOrCreateGoogleUser(
        { email: "educator@example.org", email_verified: true, name: "Jordan Lee" },
        store,
      ),
    ).resolves.toEqual({
      id: "teacher-1",
      email: "educator@example.org",
      name: "Jordan Lee",
    });
    expect(created).toEqual([{ email: "educator@example.org", name: "Jordan Lee" }]);
  });

  it("keeps the existing educator identity when the email already exists", async () => {
    const store: GoogleUserStore = {
      findByEmail: async () => ({
        id: "teacher-existing",
        email: "educator@example.org",
        name: "Existing Name",
      }),
      createTeacher: async () => {
        throw new Error("must not create a duplicate user");
      },
    };

    await expect(
      findOrCreateGoogleUser(
        { email: "educator@example.org", email_verified: true, name: "Google Name" },
        store,
      ),
    ).resolves.toEqual({
      id: "teacher-existing",
      email: "educator@example.org",
      name: "Existing Name",
    });
  });
});
