import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import Home from "./page";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("next/image", () => ({
  default: ({
    alt,
    className,
    priority,
    sizes,
    src,
  }: {
    alt: string;
    className?: string;
    priority?: boolean;
    sizes?: string;
    src: string;
  }) => (
    <img
      alt={alt}
      className={className}
      data-priority={priority ? "true" : undefined}
      data-sizes={sizes}
      src={src}
    />
  ),
}));

describe("Home", () => {
  it("introduces the certification program with official LakeSafe imagery", () => {
    render(<Home />);

    const navigation = screen.getByRole("navigation", { name: "Primary" });
    expect(within(navigation).getByRole("img", { name: "LakeSafe Initiative" })).toHaveAttribute(
      "src",
      "/images/lakesafe-logo.png",
    );
    expect(within(navigation).getByRole("link", { name: /LakeSafe Testing/i })).toHaveAttribute(
      "href",
      "/",
    );
    expect(within(navigation).getByRole("link", { name: "Overview" })).toHaveAttribute(
      "href",
      "#overview",
    );
    expect(within(navigation).getByRole("link", { name: "How it works" })).toHaveAttribute(
      "href",
      "#how-it-works",
    );
    expect(within(navigation).getByRole("link", { name: "Resources" })).toHaveAttribute(
      "href",
      "/resources",
    );
    expect(within(navigation).getByRole("link", { name: "Verify certificate" })).toHaveAttribute(
      "href",
      "/verify",
    );
    expect(within(navigation).getByRole("link", { name: "Educator sign in" })).toHaveAttribute(
      "href",
      "/login",
    );

    const overview = screen.getByRole("region", {
      name: "Learn and certify your water-safety knowledge.",
    });

    expect(overview).toHaveClass("bg-brand-50");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Learn and certify your water-safety knowledge.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/three age-appropriate certification levels/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        /earn Certified, Proficient, or Distinguished recognition/i,
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Level 1 · Foundations")).toBeInTheDocument();
    expect(screen.getByText("Elementary students")).toBeInTheDocument();
    expect(screen.getByText("Level 2 · Applied safety")).toBeInTheDocument();
    expect(screen.getByText("Middle school students")).toBeInTheDocument();
    expect(screen.getByText("Level 3 · Open Water")).toBeInTheDocument();
    expect(screen.getByText("High school students")).toBeInTheDocument();

    const communityPhoto = screen.getByRole("img", {
      name: "LakeSafe students and community partners at Confluence 2026",
    });
    expect(communityPhoto).toHaveAttribute(
      "src",
      "/images/lakesafe-confluence-2026.jpg",
    );
    expect(communityPhoto).toHaveAttribute("data-priority", "true");
  });

  it("shows the illustrated certification flow before the three access paths", () => {
    render(<Home />);

    const flow = screen.getByRole("region", { name: "How certification works" });
    expect(within(flow).getByText("Learn")).toBeInTheDocument();
    expect(
      within(flow).getByText("Build practical knowledge with trusted resources."),
    ).toBeInTheDocument();
    expect(within(flow).getByText("Test")).toBeInTheDocument();
    expect(
      within(flow).getByText("Demonstrate your understanding with an assessment."),
    ).toBeInTheDocument();
    expect(within(flow).getByText("Verify")).toBeInTheDocument();
    expect(
      within(flow).getByText("Earn a certificate and share your achievement."),
    ).toBeInTheDocument();

    const steps = within(flow).getAllByRole("listitem");
    expect(steps).toHaveLength(3);
    steps.forEach((step, index) => {
      const number = within(step).getByText(String(index + 1));
      const icon = step.querySelector("svg");

      expect(number).toHaveClass("size-10", "font-semibold", "text-sm");
      expect(number).not.toHaveClass("font-mono");
      expect(icon).toHaveAttribute("width", "64");
    });
    expect(flow.querySelectorAll("[data-flow-connector]")).toHaveLength(2);

    const pathsHeading = screen.getByRole("heading", { level: 2, name: "Choose your path" });
    expect(flow.compareDocumentPosition(pathsHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  });
});
