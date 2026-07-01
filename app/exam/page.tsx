"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";
import { Field } from "@/ui/Field";
import { Input } from "@/ui/Input";

export default function ExamCodePage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function start() {
    setError("");
    setLoading(true);
    const res = await fetch("/api/attempts/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: code.trim().toUpperCase() }),
    });
    const body = await res.json();
    setLoading(false);
    if (!res.ok) {
      setError(body.error ?? "Invalid access code");
      return;
    }
    sessionStorage.setItem(
      `lakesafe-attempt:${body.attemptId}`,
      JSON.stringify(body),
    );
    router.push(`/exam/${body.attemptId}`);
  }

  return (
    <main className="min-h-screen bg-surface-base px-5 py-10 text-ink">
      <section className="mx-auto max-w-md">
        <Card tone="raised" className="space-y-5 p-6 md:p-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-brand-700">LakeSafe literacy exam</p>
            <h1 className="mt-3 font-display text-3xl font-semibold">Enter exam code</h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              Use the access code from your educator. Codes are short, single-use, and tied to the current session.
            </p>
          </div>
          {error ? (
            <p className="rounded-md border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">
              {error}
            </p>
          ) : null}
          <Field label="Access code" htmlFor="code">
            <Input
              id="code"
              className="font-mono uppercase tracking-wide"
              placeholder="ABC234"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </Field>
          <Button type="button" className="w-full" disabled={loading || !code.trim()} loading={loading} onClick={start}>
            Start exam
          </Button>
        </Card>
      </section>
    </main>
  );
}
