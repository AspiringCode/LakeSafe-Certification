import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { PublicSiteShell } from "./PublicSiteShell";

vi.mock("next/image", () => ({
  default: ({ alt, className, src }: { alt: string; className?: string; src: string }) => (
    <img alt={alt} className={className} src={src} />
  ),
}));

describe("PublicSiteShell", () => {
  it("provides the official public identity and navigation boundary", () => {
    render(
      <PublicSiteShell active="resources">
        <h1>Public content</h1>
      </PublicSiteShell>,
    );

    const main = screen.getByRole("main");
    const shell = main.closest(".public-site");
    if (!shell) {
      throw new Error("Expected a public-site shell");
    }
    expect(shell).toHaveClass("bg-white", "text-[#2C2C2C]");

    const navigation = screen.getByRole("navigation", { name: "Primary" });
    expect(within(navigation).getByRole("img", { name: "LakeSafe Initiative" })).toHaveAttribute(
      "src",
      "/images/lakesafe-logo.png",
    );
    expect(within(navigation).getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
    expect(within(navigation).getByRole("link", { name: "Resources" })).toHaveAttribute(
      "aria-current",
      "page",
    );
    expect(within(navigation).getByRole("link", { name: "Verify certificate" })).toHaveAttribute(
      "href",
      "/verify",
    );
    expect(within(navigation).getByRole("link", { name: "Educator sign in" })).toHaveAttribute(
      "href",
      "/login",
    );

    const header = screen.getByRole("banner");
    const footer = screen.getByRole("contentinfo");
    expect(footer).toHaveTextContent("LakeSafe Certification");
    expect(header.parentElement).toBe(main.parentElement);
    expect(footer.parentElement).toBe(main.parentElement);
  });

  it("keeps public route navigation visible in compact layouts", () => {
    render(
      <PublicSiteShell>
        <h1>Public content</h1>
      </PublicSiteShell>,
    );

    const navigation = screen.getByRole("navigation", { name: "Primary" });
    expect(navigation).toHaveClass("flex-wrap");

    for (const label of ["Home", "Resources", "Verify certificate"]) {
      expect(within(navigation).getByRole("link", { name: label })).not.toHaveClass("hidden");
    }
  });
});
