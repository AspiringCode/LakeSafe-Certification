"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function VerifyPage() {
  const router = useRouter();
  const [publicId, setPublicId] = useState("");

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-slate-950">
      <section className="mx-auto max-w-md border border-slate-300 bg-white p-6">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sky-800">
          Public verification
        </p>
        <h1 className="mb-6 text-2xl font-bold">Verify a certificate record</h1>
        <input
          className="mb-4 w-full border border-slate-300 p-3 font-mono uppercase"
          placeholder="LS-7K9F-2M4Q"
          value={publicId}
          onChange={(e) => setPublicId(e.target.value)}
        />
        <button
          type="button"
          className="w-full bg-sky-800 p-3 font-semibold text-white disabled:bg-slate-400"
          disabled={!publicId.trim()}
          onClick={() => router.push(`/verify/${publicId.trim().toUpperCase()}`)}
        >
          Verify record
        </button>
      </section>
    </main>
  );
}
