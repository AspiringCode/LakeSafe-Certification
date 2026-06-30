"use server";

import { eq } from "drizzle-orm";
import { assertOwnsRoster, assertOwnsSession } from "@/server/authz";
import { db } from "@/db/client";
import {
  examSessions,
  sessionCodes,
  rosterMembers,
  rosters,
} from "@/db/schema";
import { generateAccessCode } from "./codes";

export async function startSession(
  teacherId: string,
  rosterId: string,
  levelId: string,
): Promise<{
  sessionId: string;
  codes: { memberId: string; label: string; code: string }[];
}> {
  await assertOwnsRoster(teacherId, rosterId);

  const [session] = await db
    .insert(examSessions)
    .values({ rosterId, levelId })
    .returning();
  const members = await db
    .select()
    .from(rosterMembers)
    .where(eq(rosterMembers.rosterId, rosterId));

  const codeRows = members.map((m) => ({
    sessionId: session.id,
    rosterMemberId: m.id,
    code: generateAccessCode(),
  }));
  if (codeRows.length) {
    await db.insert(sessionCodes).values(codeRows);
  }

  return {
    sessionId: session.id,
    codes: codeRows.map((c) => ({
      memberId: c.rosterMemberId,
      code: c.code,
      label: members.find((m) => m.id === c.rosterMemberId)!.displayLabel,
    })),
  };
}

export async function setSessionStatus(
  teacherId: string,
  sessionId: string,
  status: "open" | "closed",
): Promise<void> {
  await assertOwnsSession(teacherId, sessionId);

  await db.update(examSessions).set({ status }).where(eq(examSessions.id, sessionId));
}
