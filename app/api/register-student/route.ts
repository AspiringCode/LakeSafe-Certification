import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import { hashPassword } from "@/auth/password";
import { validateStudentRegistration } from "@/auth/student-validation";

export async function POST(req: Request) {
  const body = (await req.json()) as {
    email?: string;
    password?: string;
    name?: string;
    ageConfirmed?: boolean;
  };
  const validated = validateStudentRegistration(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }
  const { email, password, name } = validated.value;

  const [existing] = await db.select().from(users).where(eq(users.email, email));
  if (existing) {
    return NextResponse.json(
      { error: "Could not create account with those details" },
      { status: 409 },
    );
  }

  await db.insert(users).values({
    email,
    name,
    passwordHash: await hashPassword(password),
    role: "student",
    ageConfirmedAt: new Date(),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
