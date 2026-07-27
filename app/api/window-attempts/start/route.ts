import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { auth } from "@/auth";
import { db } from "@/db/client";
import { users } from "@/db/schema";
import { startWindowAttempt } from "@/server/window-attempts";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [user] = await db.select().from(users).where(eq(users.id, session.user.id));
  if (!user || user.role !== "student") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = (await req.json()) as { levelSlug?: string };
  const levelSlug = body.levelSlug;
  if (!levelSlug) {
    return NextResponse.json({ error: "levelSlug is required" }, { status: 400 });
  }

  try {
    const result = await startWindowAttempt(session.user.id, levelSlug);
    return NextResponse.json(result, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";
    if (message === "window_closed") {
      return NextResponse.json(
        { error: "This testing window is not currently open." },
        { status: 409 },
      );
    }
    if (message === "already_attempted") {
      return NextResponse.json(
        { error: "You have already attempted this testing window." },
        { status: 409 },
      );
    }
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
