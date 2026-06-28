import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import { hashPassword } from "@/auth/password";

export async function POST(req: Request) {
  const { email, password, name, orgName } = await req.json();
  if (!email || !password || !name) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  const [existing] = await db.select().from(users).where(eq(users.email, email));
  if (existing) {
    return NextResponse.json(
      { error: "Email already registered" },
      { status: 409 },
    );
  }

  await db.insert(users).values({
    email,
    name,
    orgName: orgName ?? null,
    passwordHash: await hashPassword(password),
    role: "teacher",
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
