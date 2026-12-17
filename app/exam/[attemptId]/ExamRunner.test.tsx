import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { Response } from "@/content/types";
import { optionOrder } from "@/engine/option-order";
import { scoreAttempt, type ScorableQuestion } from "@/engine/score";
import type { ClientQuestion } from "@/server/attempts";
import { ExamRunner } from "./ExamRunner";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));

const ATTEMPT = "attempt-1";
const KEY = `lakesafe-attempt:${ATTEMPT}`;
const base = { prompt: "Prompt", imagePath: null };
const questions: ClientQuestion[] = [
  { ...base, id: "mc", type: "mc", options: ["Right", "B", "C", "D"] },
  {
    ...base,
    id: "tf",
    type: "tf_justify",
    options: { verdict: ["True", "False"], reasons: ["Good reason", "Bad reason", "Worse reason"] },
  },
  { ...base, id: "order-1", type: "ordering", options: { items: ["One", "Two", "Three"] } },
  { ...base, id: "order-2", type: "ordering", options: { items: ["Uno", "Dos", "Tres", "Cuatro"] } },
];
const scorable: ScorableQuestion[] = [
  { id: "mc", type: "mc", topicName: "T", correct: { index: 0 } },
  { id: "tf", type: "tf_justify", topicName: "T", correct: { verdict: "True", reasonIndex: 0 } },
  { id: "order-1", type: "ordering", topicName: "T", correct: { order: [0, 1, 2] } },
];

const open = (extra: object = {}) => {
  sessionStorage.setItem(
    KEY,
    JSON.stringify({
      attemptId: ATTEMPT,
      questions,
      expiresAt: new Date(Date.now() + 600_000).toISOString(),
      ...extra,
    }),
  );
  render(<ExamRunner attemptId={ATTEMPT} />);
};
const next = () => fireEvent.click(screen.getByRole("button", { name: "Next" }));
const labels = () =>
  screen.getAllByRole("radio").map((radio) => radio.closest("label")!.textContent);
const items = () =>
  screen.getAllByRole("listitem").map((li) => li.children[1].textContent);
const stored = () =>
  JSON.parse(sessionStorage.getItem(`${KEY}:responses`)!) as Record<string, Response>;

describe("ExamRunner option order", () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.stubGlobal("fetch", vi.fn(async () => ({ ok: true })));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("shows the attempt's shuffled order and keeps it across rerenders and reloads", () => {
    open();
    const shown = labels();
    expect(shown).toEqual(
      optionOrder(ATTEMPT, questions[0]).map((i) => (questions[0].options as string[])[i]),
    );

    fireEvent.click(screen.getByLabelText("Right"));
    expect(labels()).toEqual(shown);
    expect(stored().mc).toEqual({ type: "mc", index: 0 });

    cleanup();
    render(<ExamRunner attemptId={ATTEMPT} />);
    expect(labels()).toEqual(shown);
    expect(screen.getByLabelText("Right")).toBeChecked();
  });

  it("scores answers picked from shuffled options as correct", () => {
    open();
    fireEvent.click(screen.getByLabelText("Right"));
    next();
    expect(labels().slice(0, 2)).toEqual(["True", "False"]);
    fireEvent.click(screen.getByLabelText("True"));
    fireEvent.click(screen.getByLabelText("Good reason"));
    next();
    expect(items()).not.toEqual(["One", "Two", "Three"]);
    ["One", "Two", "Three"].forEach((item, target) => {
      for (let at = items().indexOf(item); at > target; at--) {
        fireEvent.click(screen.getByTitle(`Move ${item} up`));
      }
    });
    expect(items()).toEqual(["One", "Two", "Three"]);
    expect(scoreAttempt(scorable, stored()).rawScore).toBe(3);
  });

  it("does not carry one ordering question's arrangement into the next", () => {
    open();
    next();
    next();
    fireEvent.click(screen.getAllByRole("button", { name: "Move down" })[0]);
    next();
    expect(items()).toEqual(
      optionOrder(ATTEMPT, questions[3]).map(
        (i) => (questions[3].options as { items: string[] }).items[i],
      ),
    );
  });

  it("restores server-saved answers when resumed without local responses", () => {
    open({ responses: { mc: { type: "mc", index: 2 } } });
    expect(screen.getByLabelText("C")).toBeChecked();
    expect(screen.getByText("1/4 answered")).toBeInTheDocument();
  });
});
