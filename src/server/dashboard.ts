import { eq, inArray } from "drizzle-orm";
import { db } from "@/db/client";
import { assertOwnsSession } from "@/server/authz";
import {
  attempts,
  certificates,
  examSessions,
  levels,
  rosterMembers,
  rosters,
  sessionCodes,
} from "@/db/schema";

export function assertTeacherOwnsSession(
  session: { id: string; rosterId: string } | undefined,
  roster: { id: string; teacherId: string } | undefined,
  teacherId: string,
): void {
  if (!session || !roster || roster.teacherId !== teacherId) {
    throw new Error("Session not found or not owned by teacher");
  }
}

export async function getTeacherOverview(teacherId: string) {
  const rosterRows = await db
    .select()
    .from(rosters)
    .where(eq(rosters.teacherId, teacherId));
  const rosterIds = rosterRows.map((r) => r.id);

  const memberRows = rosterIds.length
    ? await db
        .select()
        .from(rosterMembers)
        .where(inArray(rosterMembers.rosterId, rosterIds))
    : [];
  const sessionRows = rosterIds.length
    ? await db
        .select()
        .from(examSessions)
        .where(inArray(examSessions.rosterId, rosterIds))
    : [];
  const levelRows = await db.select().from(levels);
  const attemptRows = sessionRows.length
    ? await db
        .select()
        .from(attempts)
        .where(
          inArray(
            attempts.sessionId,
            sessionRows.map((s) => s.id),
          ),
        )
    : [];

  const levelById = new Map(levelRows.map((l) => [l.id, l]));
  return {
    rosters: rosterRows.map((r) => ({
      id: r.id,
      name: r.name,
      memberCount: memberRows.filter((m) => m.rosterId === r.id).length,
    })),
    levels: levelRows.map((l) => ({ id: l.id, name: l.name })),
    sessions: sessionRows.map((s) => {
      const theseAttempts = attemptRows.filter((a) => a.sessionId === s.id);
      return {
        id: s.id,
        rosterId: s.rosterId,
        status: s.status,
        createdAt: s.createdAt,
        levelName: levelById.get(s.levelId)?.name ?? "Unknown level",
        attempts: theseAttempts.length,
        passes: theseAttempts.filter((a) => a.passed).length,
      };
    }),
  };
}

export async function getSessionResults(teacherId: string, sessionId: string) {
  await assertOwnsSession(teacherId, sessionId);

  const [session] = await db
    .select()
    .from(examSessions)
    .where(eq(examSessions.id, sessionId));
  if (!session) {
    throw new Error("Not authorized");
  }
  const [roster] = await db
    .select()
    .from(rosters)
    .where(eq(rosters.id, session.rosterId));
  if (!roster) {
    throw new Error("Not authorized");
  }

  const [level] = await db
    .select()
    .from(levels)
    .where(eq(levels.id, session.levelId));
  const members = await db
    .select()
    .from(rosterMembers)
    .where(eq(rosterMembers.rosterId, session.rosterId));
  const codes = await db
    .select()
    .from(sessionCodes)
    .where(eq(sessionCodes.sessionId, sessionId));
  const attemptRows = await db
    .select()
    .from(attempts)
    .where(eq(attempts.sessionId, sessionId));
  const certRows = attemptRows.length
    ? await db
        .select()
        .from(certificates)
        .where(
          inArray(
            certificates.attemptId,
            attemptRows.map((a) => a.id),
          ),
        )
    : [];

  return {
    session: {
      id: session.id,
      rosterId: session.rosterId,
      levelId: session.levelId,
      levelName: level?.name ?? "Unknown level",
      rosterName: roster.name,
      status: session.status,
    },
    rows: members.map((member) => {
      const code = codes.find((c) => c.rosterMemberId === member.id);
      const attempt = attemptRows.find((a) => a.rosterMemberId === member.id);
      const cert = attempt
        ? certRows.find((c) => c.attemptId === attempt.id)
        : undefined;
      return {
        memberId: member.id,
        label: member.displayLabel,
        code: code?.code ?? "",
        status: attempt?.status ?? "not_started",
        score:
          attempt?.rawScore === null || attempt?.rawScore === undefined
            ? null
            : attempt.rawScore,
        passed: attempt?.passed ?? null,
        certificatePublicId: cert?.publicId ?? null,
      };
    }),
  };
}
