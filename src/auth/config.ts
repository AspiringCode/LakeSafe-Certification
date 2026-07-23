import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import type { NextAuthConfig } from "next-auth";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import {
  findOrCreateGoogleUser,
  type GoogleUserStore,
} from "./google";
import { verifyPassword } from "./password";

const googleUserStore: GoogleUserStore = {
  async findByEmail(email) {
    const [user] = await db
      .select({ id: users.id, email: users.email, name: users.name })
      .from(users)
      .where(eq(users.email, email));
    return user ?? null;
  },
  async createTeacher({ email, name }) {
    const [created] = await db
      .insert(users)
      .values({ email, name, role: "teacher" })
      .onConflictDoNothing({ target: users.email })
      .returning({ id: users.id, email: users.email, name: users.name });

    if (created) return created;

    const existing = await this.findByEmail(email);
    if (!existing) throw new Error("Could not provision Google educator account");
    return existing;
  },
};

const providers: NextAuthConfig["providers"] = [
  Credentials({
    credentials: { email: {}, password: {} },
    authorize: async (creds) => {
      const email = creds?.email as string;
      const password = creds?.password as string;
      if (!email || !password) return null;

      const [u] = await db.select().from(users).where(eq(users.email, email));
      if (!u?.passwordHash || !(await verifyPassword(password, u.passwordHash))) {
        return null;
      }

      return { id: u.id, email: u.email, name: u.name };
    },
  }),
];

if (process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET) {
  providers.push(
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  );
}

export const authConfig: NextAuthConfig = {
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  trustHost: true,
  providers,
  callbacks: {
    signIn: async ({ user, account, profile }) => {
      if (account?.provider !== "google") return true;

      const educator = await findOrCreateGoogleUser(profile, googleUserStore);
      if (!educator) return false;

      user.id = educator.id;
      user.email = educator.email;
      user.name = educator.name;
      return true;
    },
    session: ({ session, token }) => {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
};
