"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/ui/Button";
import { Input } from "@/ui/Input";
import { cx } from "@/ui/classes";

type ExamCodeFormProps = {
  tone?: "light" | "dark";
  submitLabel?: string;
};

type StartAttemptResponse = {
  attemptId?: string;
  error?: string;
} & Record<string, unknown>;

export function ExamCodeForm({
  tone = "light",
  submitLabel = "Continue",
}: ExamCodeFormProps) {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const isDark = tone === "dark";

  async function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: code.trim().toUpperCase() }),
      });
      const body = (await response.json()) as StartAttemptResponse;

      if (!response.ok || !body.attemptId) {
        setError(body.error ?? "Invalid access code");
        return;
      }

      sessionStorage.setItem(
        `lakesafe-attempt:${body.attemptId}`,
        JSON.stringify(body),
      );
      router.push(`/exam/${body.attemptId}`);
    } catch {
      setError(
        "Unable to start the exam right now. Check your connection and try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      aria-label="Enter exam code"
      className="space-y-4"
      onSubmit={start}
    >
      <div className="space-y-2">
        <label
          className={cx(
            "block text-sm font-semibold",
            isDark ? "text-brand-50" : "text-ink",
          )}
          htmlFor="exam-code"
        >
          Exam code
        </label>
        <Input
          id="exam-code"
          aria-describedby={error ? "exam-code-error" : undefined}
          autoComplete="off"
          className="font-mono uppercase"
          disabled={loading}
          inputMode="text"
          invalid={Boolean(error)}
          placeholder="ABC234"
          value={code}
          onChange={(event) => setCode(event.target.value)}
        />
        {error ? (
          <p
            id="exam-code-error"
            className={cx(
              "rounded-md p-3 text-sm font-medium",
              isDark ? "bg-red-50 text-red-900" : "text-safety-red",
            )}
            role="alert"
          >
            {error}
          </p>
        ) : null}
      </div>
      <Button
        className="w-full"
        disabled={!code.trim()}
        loading={loading}
        size="lg"
        type="submit"
        variant={isDark ? "accent" : "primary"}
      >
        {submitLabel}
      </Button>
    </form>
  );
}
