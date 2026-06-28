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

type AttemptPayload = {
  attemptId: string;
  questions: ClientQuestion[];
  expiresAt: string;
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
    if (stored) setPayload(JSON.parse(stored) as AttemptPayload);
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
      <main className="min-h-screen bg-slate-50 p-6">
        <section className="mx-auto max-w-xl border border-slate-300 bg-white p-6">
          <h1 className="mb-2 text-xl font-bold">Attempt details not found</h1>
          <a className="text-sky-800 underline" href="/exam">
            Re-enter exam code
          </a>
        </section>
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
    switch (question.type) {
      case "mc":
        return (
          <McQuestion
            question={question}
            value={value}
            onChange={updateResponse}
          />
        );
      case "scenario":
        return (
          <ScenarioQuestion
            question={question}
            value={value}
            onChange={updateResponse}
          />
        );
      case "signage":
        return (
          <SignageQuestion
            question={question}
            value={value}
            onChange={updateResponse}
          />
        );
      case "tf_justify":
        return (
          <TfJustifyQuestion
            question={question}
            value={value}
            onChange={updateResponse}
          />
        );
      case "ordering":
        return (
          <OrderingQuestion
            question={question}
            value={value}
            onChange={updateResponse}
          />
        );
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-950 sm:p-6">
      <section className="mx-auto max-w-4xl">
        <header className="mb-4 flex flex-wrap items-center justify-between gap-3 border border-slate-300 bg-white p-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
              Water-safety literacy exam
            </p>
            <h1 className="text-xl font-bold">
              Question {index + 1} of {payload.questions.length}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">
              {answered}/{payload.questions.length} answered
            </span>
            <CountdownTimer expiresAt={payload.expiresAt} onExpire={submit} />
          </div>
        </header>

        <div className="border border-slate-300 bg-white p-5">
          {renderQuestion()}
        </div>

        <footer className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-slate-600">
            {saving === "saving" ? "Saving..." : saving === "saved" ? "Saved" : ""}
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              className="border border-slate-300 bg-white px-4 py-2 disabled:text-slate-400"
              disabled={index === 0}
              onClick={() => setIndex((i) => Math.max(0, i - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className="border border-slate-300 bg-white px-4 py-2 disabled:text-slate-400"
              disabled={index === payload.questions.length - 1}
              onClick={() =>
                setIndex((i) => Math.min(payload.questions.length - 1, i + 1))
              }
            >
              Next
            </button>
            <button
              type="button"
              className="bg-sky-800 px-4 py-2 font-semibold text-white"
              onClick={submit}
            >
              Submit
            </button>
          </div>
        </footer>
      </section>
    </main>
  );
}
