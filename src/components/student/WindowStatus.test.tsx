import "@testing-library/jest-dom/vitest";
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { WindowStatus } from "./WindowStatus";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

describe("WindowStatus", () => {
  it("offers the exam when a window is open and unattempted", () => {
    render(<WindowStatus state={{ kind: "open", windowName: "Fourth of July Week", closesAt: "2026-07-07" }} />);
    expect(screen.getByRole("button", { name: /start/i })).toBeEnabled();
  });

  it("explains when the next window opens", () => {
    render(<WindowStatus state={{ kind: "closed", nextOpensAt: "2027-05-01" }} />);
    expect(screen.getByText(/only offered during scheduled testing windows/i)).toBeInTheDocument();
    expect(screen.getByText(/2027-05-01/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /start/i })).toBeNull();
  });

  it("explains an already-used attempt", () => {
    render(<WindowStatus state={{ kind: "attempted", nextOpensAt: "2027-05-01" }} />);
    expect(screen.getByText(/already attempted this window/i)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /start/i })).toBeNull();
  });
});
