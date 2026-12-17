import { and, eq, inArray } from "drizzle-orm";
import { generatePublicId } from "@/cert/id";
import type { Response } from "@/content/types";
import { db } from "@/db/client";
import {
  attempts,
  certificates,
  examSessions,
  levels,
  questions as questionsTable,
  rosterMembers,
  sessionCodes,
  topics,
  users,
} from "@/db/schema";
import { selectQuestions } from "@/engine/select";
import { didPass, scoreAttempt, type ScorableQuestion } from "@/engine/score";
import { computeExpiry, effectiveSubmitTime } from "@/engine/timer";
import { finalizeWindowedScoring } from "./window-attempts";

export type ClientQuestion = {
  id: string;
  type: Response["type"];
  prompt: string;
  imagePath: string | null;
  options: unknown;
};

export type AttemptResult = {
  rawScore: number;
  total: number;
  topicBreakdown: Record<string, { correct: number; total: number }>;
  passed: boolean;
  autoSubmitted: boolean;
  publicId: string | null;
};

export type LiveAttempt = {
  id: string;
  status: "in_progress" | "submitted";
} | null;

type QuestionRow = typeof questionsTable.$inferSelect;

export function assertSessionAcceptsStarts(session: { status: string }): void {
  if (session.status !== "open") {
    throw new Error("This exam session is closed. Ask your educator for a new code.");
  }
}

export function redemptionDecision(
  code: { used: boolean },
  live: LiveAttempt,
):
  | { action: "resume"; attemptId: string }
  | { action: "start" }
  | { action: "reject"; reason: string } {
  if (live && live.status === "in_progress") {
    return { action: "resume", attemptId: live.id };
  }
  if (code.used) {
    return { action: "reject", reason: "Code already used" };
  }
  return { action: "start" };
}

export function toClientQuestion(question: QuestionRow): ClientQuestion {
  return {
    id: question.id,
    type: question.type,
    prompt: question.prompt,
    imagePath: question.imagePath,
    options: question.options,
  };
}

export function finalizeScoring(
  attempt: {
    responses: Record<string, Response>;
    expiresAt: Date;
    submittedAt: Date | null;
  },
  qs: ScorableQuestion[],
  level: { passPct: number; name: string; slug: string },
  now: Date,
) {
  const { autoSubmitted } = effectiveSubmitTime(
    attempt.expiresAt,
    attempt.submittedAt,
    now,
  );
  const { rawScore, topicBreakdown } = scoreAttempt(qs, attempt.responses);
  const total = qs.length;
  return {
    rawScore,
    total,
    topicBreakdown,
    passed: didPass(rawScore, total, level.passPct),
    autoSubmitted,
  };
}

export async function startAttempt(
  code: string,
): Promise<{
  attemptId: string;
  questions: ClientQuestion[];
  expiresAt: string;
  responses: Record<string, Response>;
}> {
  const [codeRow] = await db
    .select()
    .from(sessionCodes)
    .where(eq(sessionCodes.code, code));
  if (!codeRow) throw new Error("Invalid access code");

  const existing = await db
    .select()
    .from(attempts)
    .where(eq(attempts.rosterMemberId, codeRow.rosterMemberId));
  const live = existing.find(
    (a) => a.sessionId === codeRow.sessionId && a.status === "in_progress",
  );
  const decision = redemptionDecision(codeRow, live ?? null);
  if (decision.action === "reject") {
    throw new Error(decision.reason);
  }

  let attempt = live;
  if (decision.action === "start") {
    const [session] = await db
      .select()
      .from(examSessions)
      .where(eq(examSessions.id, codeRow.sessionId));
    if (!session) throw new Error("Exam session not found");
    assertSessionAcceptsStarts(session);

    const [claimed] = await db
      .update(sessionCodes)
      .set({ used: true })
      .where(and(eq(sessionCodes.id, codeRow.id), eq(sessionCodes.used, false)))
      .returning({ id: sessionCodes.id });
    if (!claimed) {
      throw new Error("Code already used");
    }

    const [level] = await db
      .select()
      .from(levels)
      .where(eq(levels.id, session.levelId));
    if (!level) throw new Error("Level not found");

    const pool = await db
      .select()
      .from(questionsTable)
      .where(eq(questionsTable.levelId, level.id));

    const order = selectQuestions(
      pool.map((q) => ({ id: q.id, topicId: q.topicId })),
      level.numQuestions,
      Math.random,
    );
    const startedAt = new Date();
    [attempt] = await db
      .insert(attempts)
      .values({
        sessionId: codeRow.sessionId,
        rosterMemberId: codeRow.rosterMemberId,
        levelId: level.id,
        startedAt,
        expiresAt: computeExpiry(startedAt, level.timeLimitMinutes),
        questionOrder: order,
        responses: {},
      })
      .returning();
  }
  if (!attempt) {
    throw new Error("Attempt not found");
  }

  const [session] = await db
    .select()
    .from(examSessions)
    .where(eq(examSessions.id, codeRow.sessionId));
  if (!session) throw new Error("Exam session not found");
  const [level] = await db
    .select()
    .from(levels)
    .where(eq(levels.id, session.levelId));
  if (!level) throw new Error("Level not found");
  const pool = await db
    .select()
    .from(questionsTable)
    .where(eq(questionsTable.levelId, level.id));

  const order = attempt.questionOrder as string[];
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
    responses: attempt.responses as Record<string, Response>,
  };
}

export async function saveResponses(
  attemptId: string,
  responses: Record<string, Response>,
): Promise<void> {
  await db.update(attempts).set({ responses }).where(eq(attempts.id, attemptId));
}

export async function submitAttempt(
  attemptId: string,
  now: Date = new Date(),
): Promise<AttemptResult> {
  const [attempt] = await db
    .select()
    .from(attempts)
    .where(eq(attempts.id, attemptId));
  if (!attempt) throw new Error("Attempt not found");

  const [level] = await db
    .select()
    .from(levels)
    .where(eq(levels.id, attempt.levelId));
  if (!level) throw new Error("Level not found");

  const order = attempt.questionOrder as string[];
  const rows = await db
    .select()
    .from(questionsTable)
    .where(inArray(questionsTable.id, order));
  const topicRows = await db
    .select()
    .from(topics)
    .where(eq(topics.levelId, level.id));
  const topicName = new Map(topicRows.map((t) => [t.id, t.name]));

  const qs: ScorableQuestion[] = order.map((id) => {
    const q = rows.find((r) => r.id === id);
    if (!q) throw new Error(`Question ${id} not found`);
    return {
      id: q.id,
      type: q.type,
      topicName: topicName.get(q.topicId)!,
      correct: q.correct,
    };
  });

  if (attempt.windowId) {
    const result = finalizeWindowedScoring(
      {
        responses: attempt.responses as Record<string, Response>,
        expiresAt: attempt.expiresAt,
        submittedAt: attempt.submittedAt,
      },
      qs,
      { passPct: level.passPct, name: level.name, slug: level.slug },
      now,
    );

    await db
      .update(attempts)
      .set({
        status: "submitted",
        submittedAt: now,
        rawScore: result.rawScore,
        topicBreakdown: result.topicBreakdown,
        band: result.band,
        passed: result.certified,
      })
      .where(eq(attempts.id, attemptId));

    let publicId: string | null = null;
    if (result.certified) {
      if (!attempt.userId) throw new Error("Windowed attempt missing user");
      const [user] = await db.select().from(users).where(eq(users.id, attempt.userId));
      if (!user) throw new Error("User not found");
      publicId = generatePublicId();
      await db.insert(certificates).values({
        attemptId,
        publicId,
        nameOnCert: user.name,
        levelSlug: level.slug,
        levelName: level.name,
        band: result.band,
        bandLabel: result.bandLabel,
      });
    }

    return {
      rawScore: result.rawScore,
      total: result.total,
      topicBreakdown: result.topicBreakdown,
      passed: result.certified,
      autoSubmitted: result.autoSubmitted,
      publicId,
    };
  }

  const result = finalizeScoring(
    {
      responses: attempt.responses as Record<string, Response>,
      expiresAt: attempt.expiresAt,
      submittedAt: attempt.submittedAt,
    },
    qs,
    { passPct: level.passPct, name: level.name, slug: level.slug },
    now,
  );

  await db
    .update(attempts)
    .set({
      status: "submitted",
      submittedAt: now,
      rawScore: result.rawScore,
      topicBreakdown: result.topicBreakdown,
      passed: result.passed,
    })
    .where(eq(attempts.id, attemptId));

  let publicId: string | null = null;
  if (result.passed) {
    if (!attempt.rosterMemberId) throw new Error("Roster member not found");
    const [member] = await db
      .select()
      .from(rosterMembers)
      .where(eq(rosterMembers.id, attempt.rosterMemberId));
    if (!member) throw new Error("Roster member not found");
    publicId = generatePublicId();
    await db.insert(certificates).values({
      attemptId,
      publicId,
      nameOnCert: member.displayLabel,
      levelSlug: level.slug,
      levelName: level.name,
    });
  }

  return { ...result, publicId };
}
