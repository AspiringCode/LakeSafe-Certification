import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EntryGateway } from "./EntryGateway";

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

describe("EntryGateway", () => {
  it("starts students in the classroom-code mode without account actions", () => {
    render(<EntryGateway />);

    const studentRegion = screen.getByRole("region", { name: "Students" });
    const educatorRegion = screen.getByRole("region", { name: "Educators" });

    expect(studentRegion).toHaveClass("md:min-h-[42rem]");
    expect(educatorRegion).toHaveClass("md:min-h-[42rem]");
    expect(
      within(studentRegion).getByRole("heading", { level: 2, name: "Students" }),
    ).toBeInTheDocument();

    const studentAccess = within(studentRegion).getByRole("tablist", {
      name: "Student access",
    });
    expect(
      within(studentAccess).getByRole("tab", { name: "Classroom code" }),
    ).toHaveAttribute("aria-selected", "true");
    expect(
      within(studentAccess).getByRole("tab", { name: "Level 3 Open Water" }),
    ).toHaveAttribute("aria-selected", "false");
    expect(
      within(studentRegion).getByRole("heading", {
        level: 3,
        name: "Enter your exam code",
      }),
    ).toBeInTheDocument();
    expect(
      within(studentRegion).getByRole("form", { name: "Enter exam code" }),
    ).toBeInTheDocument();
    expect(
      within(studentRegion).getByRole("button", { name: "Continue" }),
    ).toBeInTheDocument();
    expect(
      within(studentRegion).queryByRole("link", { name: "Student sign in" }),
    ).not.toBeInTheDocument();
    expect(
      within(studentRegion).queryByRole("link", {
        name: "Create your student account",
      }),
    ).not.toBeInTheDocument();

    expect(
      within(educatorRegion).getByRole("heading", { level: 2, name: "Educators" }),
    ).toBeInTheDocument();
    expect(
      within(educatorRegion).getByRole("heading", {
        level: 3,
        name: "Manage a testing session",
      }),
    ).toBeInTheDocument();

    const signInLink = within(educatorRegion).getByRole("link", { name: "Sign in" });
    expect(signInLink).toHaveAttribute("href", "/login");
    expect(signInLink).toHaveClass("min-h-12", "w-full", "rounded-md");

    const createAccountLink = within(educatorRegion).getByRole("link", {
      name: "Create an account",
    });
    expect(createAccountLink).toHaveAttribute("href", "/register");
  });

  it("switches to the persistent Open Water account path", () => {
    render(<EntryGateway />);

    const studentRegion = screen.getByRole("region", { name: "Students" });
    const openWaterTab = within(studentRegion).getByRole("tab", {
      name: "Level 3 Open Water",
    });

    fireEvent.click(openWaterTab);

    expect(openWaterTab).toHaveAttribute("aria-selected", "true");
    expect(
      within(studentRegion).getByRole("heading", {
        level: 3,
        name: "Open Water certification",
      }),
    ).toBeInTheDocument();
    expect(
      within(studentRegion).getByText(
        "Sign in to view testing dates, registration status, and past results.",
      ),
    ).toBeInTheDocument();

    const studentSignIn = within(studentRegion).getByRole("link", {
      name: "Student sign in",
    });
    expect(studentSignIn).toHaveAttribute("href", "/login");

    const studentRegister = within(studentRegion).getByRole("link", {
      name: "Create your student account",
    });
    expect(studentRegister).toHaveAttribute("href", "/student-register");
    expect(
      within(studentRegion).queryByRole("form", { name: "Enter exam code" }),
    ).not.toBeInTheDocument();

    fireEvent.click(
      within(studentRegion).getByRole("tab", { name: "Classroom code" }),
    );

    expect(
      within(studentRegion).getByRole("form", { name: "Enter exam code" }),
    ).toBeInTheDocument();
  });

  it("uses the neutral center image treatment and excludes the old marketing copy", () => {
    const { container } = render(<EntryGateway />);

    expect(
      screen.getByRole("heading", { level: 1, name: "LakeSafe Testing entry" }),
    ).toHaveClass("sr-only");
    expect(container.firstChild).toHaveClass(
      "grid",
      "min-h-[calc(100dvh-5rem)]",
      "md:grid-cols-[minmax(0,1fr)_clamp(12rem,16vw,17rem)_minmax(0,1fr)]",
    );

    const image = container.querySelector('img[alt=""]');
    expect(image).not.toBeNull();
    expect(image).toHaveAttribute("alt", "");
    expect(image).toHaveAttribute("src", "/images/lakesafe-entry-gateway.webp");
    expect(image).toHaveAttribute("data-fill", "true");
    expect(image).toHaveAttribute("data-priority", "true");
    expect(image).toHaveAttribute("data-sizes", "(min-width: 768px) 17rem, 100vw");
    expect(image).toHaveClass("object-cover");

    expect(screen.queryByText("Free water-safety literacy certification")).not.toBeInTheDocument();
    expect(
      screen.queryByText("A classroom-ready way to assess water-safety literacy."),
    ).not.toBeInTheDocument();
  });
});
