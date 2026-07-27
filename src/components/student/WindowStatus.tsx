"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Badge } from "@/ui/Badge";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";

export type WindowStatusState =
  | { kind: "open"; windowName: string; closesAt: string }
  | { kind: "closed"; nextOpensAt: string }
  | { kind: "attempted"; nextOpensAt: string };

type WindowStatusProps = {
  state: WindowStatusState;
  levelSlug?: string;
};

export function WindowStatus({ state, levelSlug = "open-water" }: WindowStatusProps) {
  const router = useRouter();
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const start = async () => {
    setStarting(true);
    setError(null);
    try {
      const res = await fetch("/api/window-attempts/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ levelSlug }),
      });
      const data = (await res.json()) as { attemptId?: string; error?: string };
      if (!res.ok || !data.attemptId) {
        setError(data.error ?? "Unable to start the exam right now.");
        setStarting(false);
        return;
      }
      sessionStorage.setItem(`lakesafe-attempt:${data.attemptId}`, JSON.stringify(data));
      router.push(`/exam/${data.attemptId}`);
    } catch {
      setError("Unable to start the exam right now.");
      setStarting(false);
    }
  };

  if (state.kind === "open") {
    return (
      <Card tone="plain" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-brand-700">
              Testing window open
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold">{state.windowName}</h2>
          </div>
          <Badge tone="success">Closes {state.closesAt}</Badge>
        </div>
        <p className="text-sm leading-6 text-ink-soft">
          This testing window is currently open. You may start your certification exam now.
        </p>
        {error ? <p className="text-sm font-semibold text-red-800">{error}</p> : null}
        <Button type="button" onClick={() => void start()} loading={starting}>
          Start exam
        </Button>
      </Card>
    );
  }

  if (state.kind === "attempted") {
    return (
      <Card tone="plain" className="space-y-3">
        <h2 className="font-display text-2xl font-semibold">Attempt recorded</h2>
        <p className="text-sm leading-6 text-ink-soft">
          You have already attempted this window. You may attempt again during the next window,
          opening {state.nextOpensAt}.
        </p>
      </Card>
    );
  }

  return (
    <Card tone="plain" className="space-y-3">
      <h2 className="font-display text-2xl font-semibold">No window open</h2>
      <p className="text-sm leading-6 text-ink-soft">
        Certification for Open Water is only offered during scheduled testing windows. The next
        window opens {state.nextOpensAt}.
      </p>
    </Card>
  );
}
