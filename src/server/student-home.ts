import { and, eq, inArray, isNotNull } from "drizzle-orm";
import { db } from "@/db/client";
import { attempts, certificates, levels, testingWindows } from "@/db/schema";
import { isWindowOpen } from "@/engine/windows";
import type { WindowStatusState } from "@/components/student/WindowStatus";

async function loadWindowedLevel() {
  const [bySlug] = await db.select().from(levels).where(eq(levels.slug, "open-water"));
  if (bySlug) return bySlug;

  // Level 3 seed content (Task 11) hasn't landed yet in some environments; fall
  // back to whichever level is flagged windowed rather than hardcoding the slug.
  const [windowedLevel] = await db.select().from(levels).where(eq(levels.windowed, true));
  return windowedLevel ?? null;
}

export async function getStudentHome(userId: string) {
  const level = await loadWindowedLevel();

  if (!level) {
    return {
      levelSlug: null as string | null,
      windowState: { kind: "closed", nextOpensAt: "TBD" } satisfies WindowStatusState,
      pastAttempts: [] as Array<{
        id: string;
        levelName: string;
        band: number | null;
        certificatePublicId: string | null;
      }>,
    };
  }

  const windows = await db
    .select()
    .from(testingWindows)
    .where(eq(testingWindows.levelId, level.id));

  const now = new Date();
  const openWindow = windows.find((w) => isWindowOpen(w, now));

  const futureWindows = windows
    .filter((w) => w.opensAt.getTime() > now.getTime())
    .sort((a, b) => a.opensAt.getTime() - b.opensAt.getTime());
  const nextOpensAt = futureWindows[0]?.opensAt.toISOString().slice(0, 10) ?? "TBD";

  let windowState: WindowStatusState;
  if (openWindow) {
    const [priorAttempt] = await db
      .select()
      .from(attempts)
      .where(and(eq(attempts.windowId, openWindow.id), eq(attempts.userId, userId)));

    windowState = priorAttempt
      ? { kind: "attempted", nextOpensAt }
      : {
          kind: "open",
          windowName: openWindow.name,
          closesAt: openWindow.closesAt.toISOString().slice(0, 10),
        };
  } else {
    windowState = { kind: "closed", nextOpensAt };
  }

  const attemptRows = await db
    .select()
    .from(attempts)
    .where(and(eq(attempts.userId, userId), isNotNull(attempts.windowId)));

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
  const certByAttemptId = new Map(certRows.map((c) => [c.attemptId, c]));

  const attemptLevelIds = [...new Set(attemptRows.map((a) => a.levelId))];
  const attemptLevelRows = attemptLevelIds.length
    ? await db.select().from(levels).where(inArray(levels.id, attemptLevelIds))
    : [];
  const levelById = new Map(attemptLevelRows.map((l) => [l.id, l]));

  const pastAttempts = attemptRows.map((a) => {
    const cert = certByAttemptId.get(a.id);
    return {
      id: a.id,
      levelName: levelById.get(a.levelId)?.name ?? level.name,
      band: a.band,
      certificatePublicId: cert?.publicId ?? null,
    };
  });

  return {
    levelSlug: level.slug,
    windowState,
    pastAttempts,
  };
}
