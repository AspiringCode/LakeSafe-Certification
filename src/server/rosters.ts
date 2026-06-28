"use server";

import { db } from "@/db/client";
import { rosters, rosterMembers } from "@/db/schema";

export async function createRoster(
  teacherId: string,
  name: string,
  labels: string[],
): Promise<{ rosterId: string }> {
  const [roster] = await db.insert(rosters).values({ teacherId, name }).returning();
  const cleanedLabels = labels.map((label) => label.trim()).filter(Boolean);
  if (cleanedLabels.length) {
    await db.insert(rosterMembers).values(
      cleanedLabels.map((displayLabel) => ({
        rosterId: roster.id,
        displayLabel,
      })),
    );
  }
  return { rosterId: roster.id };
}
