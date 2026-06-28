import type { Response } from "@/content/types";

export type ScorableQuestion = {
  id: string;
  type: Response["type"];
  topicName: string;
  correct: unknown;
};

export function isCorrect(
  q: ScorableQuestion,
  response: Response | undefined,
): boolean {
  if (!response || response.type !== q.type) return false;

  switch (q.type) {
    case "mc":
    case "scenario":
    case "signage": {
      const c = q.correct as { index: number };
      return (
        response.type !== "tf_justify" &&
        response.type !== "ordering" &&
        response.index === c.index
      );
    }
    case "tf_justify": {
      const c = q.correct as {
        verdict: "True" | "False";
        reasonIndex: number;
      };
      return (
        response.type === "tf_justify" &&
        response.verdict === c.verdict &&
        response.reasonIndex === c.reasonIndex
      );
    }
    case "ordering": {
      const c = q.correct as { order: number[] };
      return (
        response.type === "ordering" &&
        response.order.length === c.order.length &&
        response.order.every((v, i) => v === c.order[i])
      );
    }
  }
}

export function scoreAttempt(
  questions: ScorableQuestion[],
  responses: Record<string, Response>,
): {
  rawScore: number;
  topicBreakdown: Record<string, { correct: number; total: number }>;
} {
  let rawScore = 0;
  const topicBreakdown: Record<string, { correct: number; total: number }> = {};

  for (const q of questions) {
    const t = (topicBreakdown[q.topicName] ??= { correct: 0, total: 0 });
    t.total += 1;
    if (isCorrect(q, responses[q.id])) {
      rawScore += 1;
      t.correct += 1;
    }
  }

  return { rawScore, topicBreakdown };
}

export function didPass(
  rawScore: number,
  total: number,
  passPct: number,
): boolean {
  if (total === 0) return false;
  return rawScore / total >= passPct;
}
