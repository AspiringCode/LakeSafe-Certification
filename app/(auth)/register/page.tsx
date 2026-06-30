"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

export default function Register() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const name = String(formData.get("name") ?? "");
    const orgName = String(formData.get("orgName") ?? "");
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
    <form className="mx-auto max-w-sm space-y-4 p-8" onSubmit={submit}>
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
          name="name"
          autoComplete="name"
          required
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium">Organization</span>
        <input
          className="mt-1 w-full border p-2"
          name="orgName"
          autoComplete="organization"
        />
      </label>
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
          autoComplete="new-password"
          required
        />
      </label>
      <button
        type="submit"
        className="w-full rounded bg-sky-800 p-2 text-white disabled:bg-slate-400"
        disabled={loading}
      >
        {loading ? "Creating..." : "Create account"}
      </button>
      <a className="block text-sm text-sky-700" href="/login">
        Already have an account?
      </a>
    </form>
  );
}
