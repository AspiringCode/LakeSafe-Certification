"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function Login() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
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
    <form className="mx-auto max-w-sm space-y-4 p-8" onSubmit={submit}>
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
          name="email"
          autoComplete="email"
          required
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Password</span>
        <input
          className="mt-1 w-full border p-2"
          type="password"
          name="password"
          autoComplete="current-password"
          required
        />
      </label>
      <button
        type="submit"
        className="w-full rounded bg-sky-800 p-2 text-white disabled:bg-slate-400"
        disabled={loading}
      >
        {loading ? "Signing in..." : "Sign in"}
      </button>
      <a className="block text-sm text-sky-700" href="/register">
        Create an educator account
      </a>
    </form>
  );
}
