import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GoogleSignInButton } from "./GoogleSignInButton";

const { signIn } = vi.hoisted(() => ({ signIn: vi.fn() }));

vi.mock("next-auth/react", () => ({ signIn }));

describe("GoogleSignInButton", () => {
  beforeEach(() => signIn.mockReset());

  it("starts the Google OAuth flow back to the dashboard", () => {
    render(<GoogleSignInButton />);

    fireEvent.click(screen.getByRole("button", { name: "Continue with Google" }));

    expect(signIn).toHaveBeenCalledWith("google", { callbackUrl: "/dashboard" });
  });
});
