"use client";

import { useState } from "react";

type FeedbackLinkProps = {
  context: string;
};

export function FeedbackLink({ context }: FeedbackLinkProps) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError("");
    setDone(false);
    setLoading(true);
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, context }),
    });
    setLoading(false);
    if (!res.ok) {
      const body = (await res.json()) as { error?: string };
      setError(body.error ?? "Could not send feedback");
      return;
    }
    setDone(true);
    setMessage("");
    setOpen(false);
  }

  return (
    <div className="mt-4">
      <button
        type="button"
        className="text-sm text-sky-800 underline"
        onClick={() => setOpen((value) => !value)}
      >
        Send feedback
      </button>
      {open ? (
        <div className="mt-3 space-y-3 border border-slate-300 bg-white p-4">
          <label className="block">
            <span className="block text-sm font-medium">What should we fix?</span>
            <textarea
              className="mt-1 w-full border border-slate-300 p-3"
              rows={4}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          </label>
          {error ? (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              className="bg-sky-800 px-4 py-2 text-sm font-semibold text-white disabled:bg-slate-400"
              disabled={loading}
              onClick={submit}
            >
              {loading ? "Sending..." : "Send"}
            </button>
            <button
              type="button"
              className="border border-slate-300 px-4 py-2 text-sm"
              onClick={() => setOpen(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : null}
      {done ? <p className="mt-2 text-sm text-slate-700">Feedback sent.</p> : null}
    </div>
  );
}
