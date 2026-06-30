import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { examSessions, rosters } from "@/db/schema";

export async function resolveRosterOwner(
  rosterId: string,
): Promise<string | null> {
  const [roster] = await db
    .select({ teacherId: rosters.teacherId })
    .from(rosters)
    .where(eq(rosters.id, rosterId));
  return roster?.teacherId ?? null;
}

export async function resolveSessionOwner(
  sessionId: string,
): Promise<string | null> {
  const [row] = await db
    .select({ teacherId: rosters.teacherId })
    .from(examSessions)
    .innerJoin(rosters, eq(examSessions.rosterId, rosters.id))
    .where(eq(examSessions.id, sessionId));
  return row?.teacherId ?? null;
}

export const ownerResolvers = {
  resolveRosterOwner,
  resolveSessionOwner,
};

export async function assertOwnsRoster(
  teacherId: string,
  rosterId: string,
): Promise<void> {
  if ((await ownerResolvers.resolveRosterOwner(rosterId)) !== teacherId) {
    throw new Error("Not authorized");
  }
}

export async function assertOwnsSession(
  teacherId: string,
  sessionId: string,
): Promise<void> {
  if ((await ownerResolvers.resolveSessionOwner(sessionId)) !== teacherId) {
    throw new Error("Not authorized");
  }
}
