import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { db } from "@/db/client";
import { feedback } from "@/db/schema";
import { validateFeedback } from "./validate";

export async function POST(req: Request) {
  const body = (await req.json()) as {
    message?: string;
    context?: string;
  };
  const validated = validateFeedback(body);
  if (!validated.ok) {
    return NextResponse.json({ error: validated.error }, { status: 400 });
  }

  const session = await auth();
  await db.insert(feedback).values({
    userId: session?.user?.id ?? null,
    message: validated.value.message,
    context: validated.value.context,
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
