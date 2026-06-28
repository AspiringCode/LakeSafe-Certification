"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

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
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <section className="mx-auto max-w-md border border-slate-300 bg-white p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-800">
          LakeSafe literacy exam
        </p>
        <h1 className="mb-6 text-2xl font-bold">Enter exam code</h1>
        {error ? <p className="mb-4 text-sm text-red-700">{error}</p> : null}
        <input
          className="mb-4 w-full border border-slate-300 p-3 font-mono uppercase"
          placeholder="ABC234"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button
          type="button"
          className="w-full bg-sky-800 p-3 font-semibold text-white disabled:bg-slate-400"
          disabled={loading || !code.trim()}
          onClick={start}
        >
          {loading ? "Starting..." : "Start exam"}
        </button>
      </section>
    </main>
  );
}
