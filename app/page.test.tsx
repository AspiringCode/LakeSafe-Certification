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
    fill,
    priority,
    sizes,
    src,
  }: {
    alt: string;
    className?: string;
    fill?: boolean;
    priority?: boolean;
    sizes?: string;
    src: string;
  }) => (
    <img
      alt={alt}
      className={className}
      data-fill={fill ? "true" : undefined}
      data-priority={priority ? "true" : undefined}
      data-sizes={sizes}
      src={src}
    />
  ),
}));

describe("Home", () => {
  it("replaces the marketing hero with the entry gateway and keeps the public study headings below it", () => {
    render(<Home />);

    const navigation = screen.getByRole("navigation", { name: "Primary" });

    expect(screen.getByRole("link", { name: "LakeSafe Testing" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Resources" })).toHaveAttribute("href", "/resources");
    expect(screen.getByRole("link", { name: "Verify certificate" })).toHaveAttribute("href", "/verify");
    expect(within(navigation).queryByRole("link", { name: "Sign in" })).not.toBeInTheDocument();

    const studentRegion = screen.getByRole("region", { name: "Students" });
    const educatorRegion = screen.getByRole("region", { name: "Educators" });
    const howHeading = screen.getByRole("heading", { level: 2, name: "How a session works" });
    const groupHeading = screen.getByRole("heading", {
      level: 2,
      name: "Designed for group settings",
    });

    expect(studentRegion.compareDocumentPosition(howHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(educatorRegion.compareDocumentPosition(howHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(howHeading.compareDocumentPosition(groupHeading) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();

    expect(screen.queryByText("Free water-safety literacy certification")).not.toBeInTheDocument();
    expect(screen.queryByText("A classroom-ready way to assess water-safety literacy.")).not.toBeInTheDocument();
    expect(screen.queryByText(/classroom-ready way/i)).not.toBeInTheDocument();
  });

  it("shows the exact session steps, group-settings note, and public footer links", () => {
    render(<Home />);

    expect(screen.getByText("Prepare")).toBeInTheDocument();
    expect(screen.getByText("Open")).toBeInTheDocument();
    expect(screen.getByText("Complete")).toBeInTheDocument();
    expect(screen.getByText("Review")).toBeInTheDocument();

    expect(screen.getByText("An educator creates a roster using the labels their group already recognizes.")).toBeInTheDocument();
    expect(screen.getByText("The educator opens a level and gives each student a short, single-use code.")).toBeInTheDocument();
    expect(screen.getByText("Students enter their codes and complete the timed literacy assessment.")).toBeInTheDocument();
    expect(screen.getByText("The educator reviews results and directs students to the relevant study topics.")).toBeInTheDocument();

    expect(
      screen.getByText(
        "For classroom and group settings, only adults create accounts. Students enter with session codes, and rosters use educator-assigned labels rather than child-owned profiles. Certificate verification confirms that a LakeSafe record exists; it does not verify identity.",
      ),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Study resources" })).toHaveAttribute(
      "href",
      "/resources",
    );
    expect(screen.getByRole("link", { name: "Verify a certificate" })).toHaveAttribute(
      "href",
      "/verify",
    );
  });
});
