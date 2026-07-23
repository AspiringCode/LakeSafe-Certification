"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/ui/Button";

export function GoogleSignInButton() {
  return (
    <Button
      className="w-full"
      type="button"
      variant="secondary"
      onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
    >
      Continue with Google
    </Button>
  );
}
