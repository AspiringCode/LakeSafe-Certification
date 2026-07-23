export type GoogleUser = {
  id: string;
  email: string;
  name: string;
};

export type GoogleUserStore = {
  findByEmail(email: string): Promise<GoogleUser | null>;
  createTeacher(user: Omit<GoogleUser, "id">): Promise<GoogleUser>;
};

export function getVerifiedGoogleProfile(
  profile: unknown,
): Omit<GoogleUser, "id"> | null {
  if (typeof profile !== "object" || profile === null) return null;

  const value = profile as Record<string, unknown>;
  if (value.email_verified !== true || typeof value.email !== "string") {
    return null;
  }

  const email = value.email.trim().toLowerCase();
  if (!email) return null;

  const name = typeof value.name === "string" ? value.name.trim() : "";
  return { email, name: name || "LakeSafe educator" };
}

export async function findOrCreateGoogleUser(
  profile: unknown,
  store: GoogleUserStore,
): Promise<GoogleUser | null> {
  const googleUser = getVerifiedGoogleProfile(profile);
  if (!googleUser) return null;

  // Intentional "trust the verified IdP" account linking: a Google sign-in
  // with a verified email matching an existing (e.g. password-based)
  // educator account signs in as that account, with no additional check.
  // Safe because getVerifiedGoogleProfile above already requires
  // email_verified === true.
  const existing = await store.findByEmail(googleUser.email);
  return existing ?? store.createTeacher(googleUser);
}
