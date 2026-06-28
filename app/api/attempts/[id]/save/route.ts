import { NextResponse } from "next/server";
import { saveResponses } from "@/server/attempts";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const { responses } = await req.json();
  await saveResponses(id, responses ?? {});
  return NextResponse.json({ ok: true });
}
