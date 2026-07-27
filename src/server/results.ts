import { and, asc, eq, gt } from "drizzle-orm";
import { db } from "@/db/client";
import { attempts, certificates, testingWindows } from "@/db/schema";
import { bandLabel as computeBandLabel } from "@/engine/bands";
import type { Band } from "@/engine/bands";

export type TopicBreakdown = Record<string, { correct: number; total: number }>;

export type StoredResultAttempt = {
  passed: boolean | null;
  rawScore: number | null;
  questionOrder: unknown;
  topicBreakdown: unknown;
  band?: number | null;
};

export type AttemptResultPayload = {
  passed: boolean;
  rawScore: number;
  total: number;
  topicBreakdown: TopicBreakdown;
  publicId: string | null;
  band: number | null;
  bandLabel: string | null;
};

export function topicSlug(topic: string): string {
  return topic
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function toResultPayload(
  attempt: StoredResultAttempt,
  publicId: string | null,
): AttemptResultPayload {
  const order = Array.isArray(attempt.questionOrder) ? attempt.questionOrder : [];
  const band = attempt.band ?? null;
  return {
    passed: attempt.passed ?? false,
    rawScore: attempt.rawScore ?? 0,
    total: order.length,
    topicBreakdown: (attempt.topicBreakdown ?? {}) as TopicBreakdown,
    publicId,
    band,
    bandLabel: band !== null ? computeBandLabel(band as Band) : null,
  };
}

export async function getAttemptResult(
  attemptId: string,
): Promise<AttemptResultPayload | null> {
  const [attempt] = await db
    .select()
    .from(attempts)
    .where(eq(attempts.id, attemptId));
  if (!attempt || attempt.status !== "submitted") return null;

  const [cert] = await db
    .select()
    .from(certificates)
    .where(eq(certificates.attemptId, attemptId));

  return toResultPayload(attempt, cert?.publicId ?? null);
}

export async function getNextWindowOpenDate(
  levelId: string,
): Promise<Date | null> {
  const [next] = await db
    .select({ opensAt: testingWindows.opensAt })
    .from(testingWindows)
    .where(and(eq(testingWindows.levelId, levelId), gt(testingWindows.opensAt, new Date())))
    .orderBy(asc(testingWindows.opensAt))
    .limit(1);
  return next?.opensAt ?? null;
}

/**
 * For a windowed attempt that did not certify, find the next testing
 * window's opening date for the attempt's level. Returns null for
 * non-windowed attempts or when no future window is scheduled.
 */
export async function getNextWindowOpenDateForAttempt(
  attemptId: string,
): Promise<Date | null> {
  const [attempt] = await db
    .select({ levelId: attempts.levelId })
    .from(attempts)
    .where(eq(attempts.id, attemptId));
  if (!attempt) return null;
  return getNextWindowOpenDate(attempt.levelId);
}
