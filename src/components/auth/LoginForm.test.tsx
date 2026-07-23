import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LoginForm } from "./LoginForm";

const { signIn } = vi.hoisted(() => ({ signIn: vi.fn() }));

vi.mock("next-auth/react", () => ({ signIn }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("LoginForm", () => {
  it("hides the Google sign-in option when googleEnabled is false", () => {
    render(<LoginForm googleEnabled={false} />);

    expect(
      screen.queryByRole("button", { name: "Continue with Google" }),
    ).toBeNull();
    expect(screen.queryByText("or")).toBeNull();
  });

  it("shows the Google sign-in option when googleEnabled is true", () => {
    render(<LoginForm googleEnabled={true} />);

    expect(
      screen.queryByRole("button", { name: "Continue with Google" }),
    ).not.toBeNull();
    expect(screen.queryByText("or")).not.toBeNull();
  });
});
