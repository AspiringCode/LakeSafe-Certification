"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";
import { Field } from "@/ui/Field";
import { Input } from "@/ui/Input";

export default function StudentRegister() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");
    const name = String(formData.get("name") ?? "");
    const ageConfirmed = formData.get("ageConfirmed") === "on";
    setError("");
    setLoading(true);
    const res = await fetch("/api/register-student", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, name, ageConfirmed }),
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
    <main className="min-h-screen bg-surface-base px-5 py-10 text-ink">
      <form className="mx-auto max-w-md" onSubmit={submit}>
        <Card tone="raised" className="space-y-5 p-6 md:p-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-brand-700">Student account</p>
            <h1 className="mt-3 font-display text-3xl font-semibold">Create an account</h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              The name you enter here will appear on your certificate, so make sure it&apos;s spelled the
              way you want it to show up.
            </p>
          </div>
          {error ? (
            <p className="rounded-md border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">
              {error}
            </p>
          ) : null}
          <Field label="Name" htmlFor="name" helper="This is the name that will appear on your certificate.">
            <Input id="name" name="name" autoComplete="name" required />
          </Field>
          <Field label="Email" htmlFor="email">
            <Input id="email" type="email" name="email" autoComplete="email" required />
          </Field>
          <Field label="Password" htmlFor="password" helper="Use at least 8 characters.">
            <Input id="password" type="password" name="password" autoComplete="new-password" required />
          </Field>
          <label className="flex items-start gap-3 text-sm leading-6 text-ink" htmlFor="ageConfirmed">
            <input
              id="ageConfirmed"
              name="ageConfirmed"
              type="checkbox"
              required
              className="mt-1 size-4 shrink-0 rounded border-brand-300 text-brand-800 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300"
            />
            <span>I confirm I am 14 years of age or older.</span>
          </label>
          <Button type="submit" className="w-full" loading={loading}>
            Create account
          </Button>
          <a className="block text-sm font-semibold text-brand-800 underline underline-offset-4" href="/login">
            Already have an account?
          </a>
        </Card>
      </form>
    </main>
  );
}
