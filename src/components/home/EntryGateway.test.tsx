import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { EntryGateway } from "./EntryGateway";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

describe("EntryGateway", () => {
  it("presents three distinct, equally weighted access paths", () => {
    render(<EntryGateway />);

    expect(screen.getByRole("heading", { level: 2, name: "Choose your path" })).toHaveClass(
      "public-heading",
      "text-[#043D2D]",
    );

    const resources = screen.getByRole("region", { name: "Resources" });
    const classroom = screen.getByRole("region", { name: "Classroom testing" });
    const openWater = screen.getByRole("region", { name: "Level 3 Open Water" });

    expect(resources).toHaveClass("p-5");
    expect(classroom).toHaveClass("p-5");
    expect(openWater).toHaveClass("p-5");
    expect(openWater).toHaveClass("bg-[#043D2D]");
    expect(resources.querySelector("svg")).toHaveAttribute("width", "64");
    expect(resources.firstElementChild).toHaveClass(
      "grid-cols-[5rem_minmax(0,1fr)]",
      "gap-4",
    );
    expect(classroom.querySelector("svg")).toBeNull();
    expect(openWater.querySelector("svg")).toBeNull();

    expect(resources).toHaveClass("min-h-full");
    expect(classroom).toHaveClass("min-h-full");
    expect(openWater).toHaveClass("min-h-full");

    expect(within(resources).getByText("Study guides and practical water-safety material.")).toBeInTheDocument();
    expect(within(resources).getByRole("link", { name: "Study resources" })).toHaveAttribute(
      "href",
      "/resources",
    );

    expect(within(classroom).getByText("Enter the code provided by your educator.")).toBeInTheDocument();
    expect(within(classroom).getByRole("form", { name: "Enter exam code" })).toBeInTheDocument();

    expect(within(openWater).getByText("Student account required")).toBeInTheDocument();
    expect(
      within(openWater).getByText("View testing dates, registration status, and results."),
    ).toBeInTheDocument();
    expect(within(openWater).getByRole("link", { name: "Student sign in" })).toHaveAttribute(
      "href",
      "/login",
    );
    expect(within(openWater).getByRole("link", { name: "Create account" })).toHaveAttribute(
      "href",
      "/student-register",
    );
  });
});
