"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { PublicSiteShell } from "@/components/public/PublicSiteShell";
import { publicPrimaryActionClassName } from "@/components/public/styles";

export default function VerifyPage() {
  const router = useRouter();
  const [publicId, setPublicId] = useState("");

  return (
    <PublicSiteShell active="verify">
      <section className="bg-[#AED8CE]/35 px-5 py-14 md:px-8 md:py-20">
        <div className="mx-auto max-w-xl rounded-lg border border-[#AED8CE] bg-white p-6 shadow-card md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#046664]">
          Public verification
        </p>
        <h1 className="public-heading mt-3 text-3xl font-black text-[#043D2D] md:text-4xl">Verify a certificate record</h1>
        <p className="mt-3 leading-7 text-[#2C2C2C]">Enter the certificate ID exactly as it appears on the LakeSafe certificate.</p>
        <label className="mt-7 block text-sm font-bold text-[#043D2D]" htmlFor="certificate-id">Certificate ID</label>
        <input
          className="mt-2 min-h-12 w-full rounded-md border-2 border-[#038893] bg-white px-4 py-3 font-semibold uppercase tabular-nums tracking-[0.08em] text-[#2C2C2C] outline-none transition-[border-color,box-shadow] placeholder:text-neutral-500 focus:border-[#FA961C] focus:ring-2 focus:ring-[#FA961C]/30"
          id="certificate-id"
          placeholder="LS-7K9F-2M4Q"
          value={publicId}
          onChange={(e) => setPublicId(e.target.value)}
        />
        <button
          type="button"
          className={`${publicPrimaryActionClassName} mt-4 w-full disabled:cursor-not-allowed disabled:bg-neutral-400 disabled:text-white`}
          disabled={!publicId.trim()}
          onClick={() => router.push(`/verify/${publicId.trim().toUpperCase()}`)}
        >
          Verify record
        </button>
        </div>
      </section>
    </PublicSiteShell>
  );
}
