import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import VerifyPage from "./page";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("next/image", () => ({
  default: ({ alt, className, src }: { alt: string; className?: string; src: string }) => (
    <img alt={alt} className={className} src={src} />
  ),
}));

describe("VerifyPage", () => {
  it("uses the public shell and normalizes certificate IDs", () => {
    render(<VerifyPage />);
    expect(screen.getByRole("main").parentElement).toHaveClass("public-site");
    const input = screen.getByRole("textbox", { name: "Certificate ID" });
    const button = screen.getByRole("button", { name: "Verify record" });
    expect(button).toBeDisabled();
    fireEvent.change(input, { target: { value: " ls-7k9f-2m4q " } });
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(push).toHaveBeenCalledWith("/verify/LS-7K9F-2M4Q");
  });
});
