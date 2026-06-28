import { NextResponse } from "next/server";
import { startAttempt } from "@/server/attempts";

export async function POST(req: Request) {
  const { code } = await req.json();
  try {
    return NextResponse.json(await startAttempt(code));
  } catch (e) {
    return NextResponse.json(
      { error: (e as Error).message },
      { status: 400 },
    );
  }
}
