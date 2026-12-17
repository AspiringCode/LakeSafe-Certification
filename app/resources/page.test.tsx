import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import ResourcesPage from "./page";

vi.mock("next/image", () => ({
  default: ({ alt, className, src }: { alt: string; className?: string; src: string }) => (
    <img alt={alt} className={className} src={src} />
  ),
}));

describe("ResourcesPage", () => {
  it("uses the public brand shell without changing study-guide anchors", () => {
    render(<ResourcesPage />);

    expect(screen.getByRole("main").parentElement).toHaveClass("public-site");
    expect(screen.getByRole("heading", { level: 1 })).toHaveClass("public-heading", "text-[#043D2D]");
    expect(within(screen.getByRole("navigation", { name: "Primary" })).getByRole("link", { name: "Resources" })).toHaveAttribute("aria-current", "page");

    const topicLinks = screen
      .getAllByRole("link")
      .filter((link) => link.getAttribute("href")?.startsWith("#"));
    expect(topicLinks).toHaveLength(screen.getAllByRole("article").length);
    topicLinks.forEach((link) => {
      const topic = document.getElementById(link.getAttribute("href")!.slice(1));
      expect(topic).toHaveTextContent(link.textContent!);
    });
    expect(screen.getByRole("link", { name: /American Red Cross CPR\/AED training/i })).toHaveAttribute("href", "https://www.redcross.org/take-a-class/cpr");
  });
});
