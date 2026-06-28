"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <main className="mx-auto max-w-sm space-y-4 p-8">
      <h1 className="text-2xl font-bold">Educator sign in</h1>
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
        onClick={() =>
          signIn("credentials", { email, password, callbackUrl: "/dashboard" })
        }
      >
        Sign in
      </button>
      <a className="block text-sm text-sky-700" href="/register">
        Create an educator account
      </a>
    </main>
  );
}
