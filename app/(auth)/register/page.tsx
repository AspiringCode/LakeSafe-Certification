"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Register() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [orgName, setOrgName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError("");
    setLoading(true);
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name, orgName }),
    });
    if (!res.ok) {
      const body = (await res.json()) as { error?: string };
      setError(body.error ?? "Registration failed");
      setLoading(false);
      return;
    }
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (result?.error) {
      setError("Your account was created, but sign in failed. Try signing in again.");
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="mx-auto max-w-sm space-y-4 p-8">
      <h1 className="text-2xl font-bold">Create an educator account</h1>
      <p className="text-sm text-slate-700">
        Adult educator and volunteer accounts manage rosters and exam sessions.
      </p>
      {error ? (
        <p className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}
      <label className="block">
        <span className="text-sm font-medium">Name</span>
        <input
          className="mt-1 w-full border p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Organization</span>
        <input
          className="mt-1 w-full border p-2"
          value={orgName}
          onChange={(e) => setOrgName(e.target.value)}
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Email</span>
        <input
          className="mt-1 w-full border p-2"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Password</span>
        <input
          className="mt-1 w-full border p-2"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </label>
      <button
        className="w-full rounded bg-sky-800 p-2 text-white disabled:bg-slate-400"
        disabled={loading || !email || !password || !name}
        onClick={submit}
      >
        {loading ? "Creating..." : "Create account"}
      </button>
      <a className="block text-sm text-sky-700" href="/login">
        Already have an account?
      </a>
    </main>
  );
}
