"use client";

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Button } from "@/ui/Button";
import { Card } from "@/ui/Card";
import { Field } from "@/ui/Field";
import { Input } from "@/ui/Input";
import { GoogleSignInButton } from "./GoogleSignInButton";

type LoginFormProps = { googleEnabled: boolean };

export function LoginForm({ googleEnabled }: LoginFormProps) {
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
    <main className="min-h-screen bg-surface-base px-5 py-10 text-ink">
      <form className="mx-auto max-w-md" onSubmit={submit}>
        <Card tone="raised" className="space-y-5 p-6 md:p-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase text-brand-700">Account sign in</p>
            <h1 className="mt-3 font-display text-3xl font-semibold">Sign in</h1>
            <p className="mt-2 text-sm leading-6 text-ink-soft">
              For educators managing rosters and sessions, and for students with a Level 3
              Open Water certification account.
            </p>
          </div>
          {error ? (
            <p className="rounded-md border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-800" role="alert">
              {error}
            </p>
          ) : null}
          {googleEnabled ? (
            <>
              <GoogleSignInButton />
              <div className="flex items-center gap-3 text-xs font-medium uppercase text-ink-soft" aria-hidden="true">
                <span className="h-px flex-1 bg-brand-100" />
                <span>or</span>
                <span className="h-px flex-1 bg-brand-100" />
              </div>
            </>
          ) : null}
          <Field label="Email" htmlFor="email">
            <Input id="email" type="email" name="email" autoComplete="email" required />
          </Field>
          <Field label="Password" htmlFor="password">
            <Input id="password" type="password" name="password" autoComplete="current-password" required />
          </Field>
          <Button type="submit" className="w-full" loading={loading}>
            Sign in
          </Button>
          <a className="block text-sm font-semibold text-brand-800 underline underline-offset-4" href="/register">
            Create an educator account
          </a>
          <a className="block text-sm font-semibold text-brand-800 underline underline-offset-4" href="/student-register">
            Create a student account
          </a>
        </Card>
      </form>
    </main>
  );
}
