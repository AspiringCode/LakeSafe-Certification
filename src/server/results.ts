import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { attempts, certificates } from "@/db/schema";

export type TopicBreakdown = Record<string, { correct: number; total: number }>;

export type StoredResultAttempt = {
  passed: boolean | null;
  rawScore: number | null;
  questionOrder: unknown;
  topicBreakdown: unknown;
};

export type AttemptResultPayload = {
  passed: boolean;
  rawScore: number;
  total: number;
  topicBreakdown: TopicBreakdown;
  publicId: string | null;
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
  return {
    passed: attempt.passed ?? false,
    rawScore: attempt.rawScore ?? 0,
    total: order.length,
    topicBreakdown: (attempt.topicBreakdown ?? {}) as TopicBreakdown,
    publicId,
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
