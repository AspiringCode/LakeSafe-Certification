import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ExamCodeForm } from "./ExamCodeForm";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

describe("ExamCodeForm", () => {
  beforeEach(() => {
    push.mockReset();
    sessionStorage.clear();
    vi.restoreAllMocks();
  });

  it("keeps Continue disabled until a code is entered", () => {
    render(<ExamCodeForm tone="dark" submitLabel="Continue" />);

    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
  });

  it("uses the dark-tone student action styling without active color shifts", () => {
    render(<ExamCodeForm tone="dark" submitLabel="Continue" />);

    expect(screen.getByRole("button", { name: "Continue" })).toHaveClass(
      "bg-brand-800",
      "text-ink-inverse",
      "hover:bg-accent-300",
      "hover:text-brand-950",
      "active:translate-y-px",
    );
    expect(screen.getByRole("button", { name: "Continue" }).className).not.toContain(
      "active:bg-",
    );
  });

  it("shows an inline error when the code cannot start an attempt", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify({ error: "This code has already been used" }), {
        status: 409,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(<ExamCodeForm />);
    fireEvent.change(screen.getByLabelText("Exam code"), {
      target: { value: "abc234" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "This code has already been used",
    );
  });

  it("reports a connection failure and re-enables submission", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));

    render(<ExamCodeForm />);
    fireEvent.change(screen.getByLabelText("Exam code"), {
      target: { value: "ABC234" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Unable to start the exam right now",
    );
    expect(screen.getByRole("button", { name: "Continue" })).toBeEnabled();
  });

  it("exposes a busy submit action while starting an attempt", () => {
    vi.spyOn(globalThis, "fetch").mockImplementation(
      () => new Promise<Response>(() => {}),
    );

    render(<ExamCodeForm />);
    fireEvent.change(screen.getByLabelText("Exam code"), {
      target: { value: "ABC234" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByRole("button", { name: "Continue" })).toHaveAttribute(
      "aria-busy",
      "true",
    );
    expect(screen.getByRole("button", { name: "Continue" })).toBeDisabled();
  });

  it("normalizes the code, stores the attempt, and opens the exam", async () => {
    const payload = {
      attemptId: "attempt-7",
      expiresAt: "2026-07-22T18:00:00.000Z",
    };
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(payload), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    render(<ExamCodeForm />);
    fireEvent.change(screen.getByLabelText("Exam code"), {
      target: { value: " ab-c23 " },
    });
    fireEvent.submit(screen.getByRole("form", { name: "Enter exam code" }));

    await waitFor(() => expect(push).toHaveBeenCalledWith("/exam/attempt-7"));
    expect(fetchMock).toHaveBeenCalledWith("/api/attempts/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: "AB-C23" }),
    });
    expect(sessionStorage.getItem("lakesafe-attempt:attempt-7")).toBe(
      JSON.stringify(payload),
    );
  });
});
