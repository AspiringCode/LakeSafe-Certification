import { and, eq } from "drizzle-orm";
import { db } from "@/db/client";
import {
  attempts,
  levels,
  questions as questionsTable,
  testingWindows,
  topics,
} from "@/db/schema";
import { scoreAttempt, type ScorableQuestion } from "@/engine/score";
import { effectiveSubmitTime } from "@/engine/timer";
import { computeBand, bandLabel, certifies } from "@/engine/bands";
import { computeExpiry } from "@/engine/timer";
import { canStartAttempt, isWindowOpen } from "@/engine/windows";
import { selectWeightedQuestions } from "@/engine/select-weighted";
import type { Response } from "@/content/types";
import { toClientQuestion, type ClientQuestion } from "./attempts";

export function finalizeWindowedScoring(
  attempt: { responses: Record<string, Response>; expiresAt: Date; submittedAt: Date | null },
  qs: ScorableQuestion[],
  level: { passPct: number; name: string; slug: string },
  now: Date,
) {
  const { autoSubmitted } = effectiveSubmitTime(attempt.expiresAt, attempt.submittedAt, now);
  const { rawScore, topicBreakdown } = scoreAttempt(qs, attempt.responses);
  const total = qs.length;
  const percentage = total === 0 ? 0 : (rawScore / total) * 100;
  const band = computeBand(percentage);
  return {
    rawScore, total, percentage, band,
    bandLabel: bandLabel(band),
    certified: certifies(band),
    topicBreakdown, autoSubmitted,
  };
}

const UNIQUE_VIOLATION = "23505";

export async function startWindowAttempt(
  userId: string,
  levelSlug: string,
  now: Date = new Date(),
): Promise<{ attemptId: string; questions: ClientQuestion[]; expiresAt: string }> {
  const [level] = await db.select().from(levels).where(eq(levels.slug, levelSlug));
  if (!level || !level.windowed) {
    throw new Error("Level not found or not windowed");
  }

  const windows = await db
    .select()
    .from(testingWindows)
    .where(eq(testingWindows.levelId, level.id));
  const window = windows.find((w) => isWindowOpen(w, now));
  if (!window) {
    throw new Error("window_closed");
  }

  const [priorAttempt] = await db
    .select()
    .from(attempts)
    .where(and(eq(attempts.windowId, window.id), eq(attempts.userId, userId)));

  const decision = canStartAttempt(window, priorAttempt ?? null, now);
  if (!decision.allowed) {
    throw new Error(decision.reason === "already_attempted" ? "already_attempted" : "window_closed");
  }

  if (!window.questionSetId) {
    throw new Error("Testing window has no question set");
  }
  const pool = await db
    .select()
    .from(questionsTable)
    .where(eq(questionsTable.questionSetId, window.questionSetId));

  const topicRows = await db.select().from(topics).where(eq(topics.levelId, level.id));
  const topicIdByName = new Map(topicRows.map((t) => [t.name, t.id]));

  const nameKeyedWeights = (level.topicWeights ?? {}) as Record<string, number>;
  const idKeyedWeights: Record<string, number> = {};
  for (const [topicName, weight] of Object.entries(nameKeyedWeights)) {
    const topicId = topicIdByName.get(topicName);
    if (!topicId) {
      throw new Error(`Unknown topic "${topicName}" in level topicWeights`);
    }
    idKeyedWeights[topicId] = weight;
  }

  const order = selectWeightedQuestions(
    pool.map((q) => ({ id: q.id, topicId: q.topicId })),
    idKeyedWeights,
    Math.random,
  );

  let attempt;
  try {
    [attempt] = await db
      .insert(attempts)
      .values({
        windowId: window.id,
        userId,
        levelId: level.id,
        expiresAt: computeExpiry(now, level.timeLimitMinutes),
        questionOrder: order,
        responses: {},
      })
      .returning();
  } catch (err: unknown) {
    const code = (err as { code?: string })?.code;
    if (code === UNIQUE_VIOLATION) {
      throw new Error("already_attempted");
    }
    throw err;
  }
  if (!attempt) {
    throw new Error("Failed to create attempt");
  }

  const qById = new Map(pool.map((q) => [q.id, q]));
  const clientQuestions: ClientQuestion[] = order.map((id) => {
    const q = qById.get(id);
    if (!q) throw new Error(`Question ${id} not found`);
    return toClientQuestion(q);
  });

  return {
    attemptId: attempt.id,
    questions: clientQuestions,
    expiresAt: attempt.expiresAt.toISOString(),
  };
}
