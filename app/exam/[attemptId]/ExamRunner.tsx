"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";
import { CountdownTimer } from "@/components/CountdownTimer";
import { McQuestion } from "@/components/questions/McQuestion";
import { OrderingQuestion } from "@/components/questions/OrderingQuestion";
import { ScenarioQuestion } from "@/components/questions/ScenarioQuestion";
import { SignageQuestion } from "@/components/questions/SignageQuestion";
import { TfJustifyQuestion } from "@/components/questions/TfJustifyQuestion";
import { optionOrder } from "@/engine/option-order";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";

type AttemptPayload = {
  attemptId: string;
  questions: ClientQuestion[];
  expiresAt: string;
  responses?: Record<string, Response>;
};

export function ExamRunner({ attemptId }: { attemptId: string }) {
  const router = useRouter();
  const [payload, setPayload] = useState<AttemptPayload | null>(null);
  const [responses, setResponses] = useState<Record<string, Response>>({});
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState<"idle" | "saving" | "saved">("idle");
  const submitted = useRef(false);

  const storageKey = `lakesafe-attempt:${attemptId}`;
  const responseKey = `${storageKey}:responses`;

  useEffect(() => {
    const stored = sessionStorage.getItem(storageKey);
    if (stored) {
      const attempt = JSON.parse(stored) as AttemptPayload;
      setPayload(attempt);
      if (attempt.responses) setResponses(attempt.responses);
    }
    const savedResponses = sessionStorage.getItem(responseKey);
    if (savedResponses) {
      setResponses(JSON.parse(savedResponses) as Record<string, Response>);
    }
  }, [responseKey, storageKey]);

  const save = useCallback(
    async (next: Record<string, Response>) => {
      setSaving("saving");
      sessionStorage.setItem(responseKey, JSON.stringify(next));
      await fetch(`/api/attempts/${attemptId}/save`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ responses: next }),
      });
      setSaving("saved");
    },
    [attemptId, responseKey],
  );

  useEffect(() => {
    if (!payload) return;
    const id = window.setTimeout(() => void save(responses), 5000);
    return () => window.clearTimeout(id);
  }, [payload, responses, save]);

  const submit = useCallback(async () => {
    if (submitted.current) return;
    submitted.current = true;
    await save(responses);
    await fetch(`/api/attempts/${attemptId}/submit`, { method: "POST" });
    router.push(`/exam/${attemptId}/result`);
  }, [attemptId, responses, router, save]);

  const question = payload?.questions[index];
  const answered = useMemo(() => Object.keys(responses).length, [responses]);

  if (!payload) {
    return (
      <main className="min-h-screen bg-surface-base p-6 text-ink">
        <Card tone="raised" className="mx-auto max-w-xl">
          <h1 className="mb-2 font-display text-2xl font-semibold">Attempt details not found</h1>
          <a className="font-semibold text-brand-800 underline underline-offset-4" href="/exam">
            Re-enter exam code
          </a>
        </Card>
      </main>
    );
  }

  const updateResponse = (r: Response) => {
    const next = { ...responses, [question!.id]: r };
    setResponses(next);
    void save(next);
  };

  const renderQuestion = () => {
    if (!question) return null;
    const value = responses[question.id];
    const order = optionOrder(attemptId, question);
    switch (question.type) {
      case "mc":
        return (
          <McQuestion
            key={question.id}
            question={question}
            order={order}
            value={value}
            onChange={updateResponse}
          />
        );
      case "scenario":
        return (
          <ScenarioQuestion
            key={question.id}
            question={question}
            order={order}
            value={value}
            onChange={updateResponse}
          />
        );
      case "signage":
        return (
          <SignageQuestion
            key={question.id}
            question={question}
            order={order}
            value={value}
            onChange={updateResponse}
          />
        );
      case "tf_justify":
        return (
          <TfJustifyQuestion
            key={question.id}
            question={question}
            order={order}
            value={value}
            onChange={updateResponse}
          />
        );
      case "ordering":
        return (
          <OrderingQuestion
            key={question.id}
            question={question}
            order={order}
            value={value}
            onChange={updateResponse}
          />
        );
    }
  };

  return (
    <main className="min-h-screen bg-surface-base p-4 text-ink sm:p-6">
      <section className="mx-auto max-w-5xl">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-brand-100 bg-surface-raised p-4 shadow-low">
          <h1 className="font-display text-2xl font-semibold">
            Question {index + 1} of {payload.questions.length}
          </h1>
          <div className="flex flex-wrap items-center gap-3">
            <Badge tone="brand">
              {answered}/{payload.questions.length} answered
            </Badge>
            <CountdownTimer expiresAt={payload.expiresAt} onExpire={submit} />
          </div>
        </header>

        <Card tone="plain" className="p-5 md:p-7">
          {renderQuestion()}
        </Card>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="min-h-6 text-sm font-medium text-ink-soft" aria-live="polite">
            {saving === "saving" ? "Saving..." : saving === "saved" ? "Saved" : ""}
          </span>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              Previous
            </Button>
            <Button
              type="button"
              variant="secondary"
              disabled={index === payload.questions.length - 1}
              onClick={() =>
                setIndex((i) => Math.min(payload.questions.length - 1, i + 1))
              }
            >
              Next
            </Button>
            <Button
              type="button"
              onClick={submit}
            >
              Submit
            </Button>
          </div>
        </footer>
      </section>
    </main>
  );
}
