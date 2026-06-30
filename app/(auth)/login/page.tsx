"use client";

import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(
    searchParams.get("error") ? "We could not sign you in. Check your email and password." : "",
  );
  const [loading, setLoading] = useState(false);

  async function submit() {
    setError("");
    setLoading(true);
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setLoading(false);
    if (result?.error) {
      setError("We could not sign you in. Check your email and password.");
      return;
    }
    router.push("/dashboard");
  }

  return (
    <main className="mx-auto max-w-sm space-y-4 p-8">
      <h1 className="text-2xl font-bold">Educator sign in</h1>
      {error ? (
        <p className="rounded border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">
          {error}
        </p>
      ) : null}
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
        disabled={loading || !email || !password}
        onClick={submit}
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>
      <a className="block text-sm text-sky-700" href="/register">
        Create an educator account
      </a>
    </main>
  );
}
