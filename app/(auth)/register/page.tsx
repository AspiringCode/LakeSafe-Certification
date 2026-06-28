"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [error, setError] = useState("");

  async function submit() {
    setError("");
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name, orgName }),
    });
    if (!res.ok) {
      const body = (await res.json()) as { error?: string };
      setError(body.error ?? "Registration failed");
      return;
    }
    await signIn("credentials", { email, password, callbackUrl: "/dashboard" });
  }

  return (
    <main className="mx-auto max-w-sm space-y-4 p-8">
      <h1 className="text-2xl font-bold">Create an educator account</h1>
      <p className="text-sm text-slate-700">
        Adult educator and volunteer accounts manage rosters and exam sessions.
      </p>
      {error ? <p className="text-sm text-red-700">{error}</p> : null}
      <input
        className="w-full border p-2"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        className="w-full border p-2"
        placeholder="Organization"
        value={orgName}
        onChange={(e) => setOrgName(e.target.value)}
      />
      <input
        className="w-full border p-2"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="w-full border p-2"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        className="w-full rounded bg-sky-800 p-2 text-white"
        onClick={submit}
      >
        Create account
      </button>
      <a className="block text-sm text-sky-700" href="/login">
        Already have an account?
      </a>
    </main>
  );
}
