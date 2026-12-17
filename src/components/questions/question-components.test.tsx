import { describe, it, expect } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { McQuestion } from "./McQuestion";
import { TfJustifyQuestion } from "./TfJustifyQuestion";
import { OrderingQuestion } from "./OrderingQuestion";
import type { ClientQuestion } from "@/server/attempts";
import type { Response } from "@/content/types";

describe("question components", () => {
  it("McQuestion emits the selected option response", () => {
    const question: ClientQuestion = {
      id: "q1",
      type: "mc",
      prompt: "Pick one",
      imagePath: null,
      options: ["A", "B", "C", "D"],
    };
    let value: Response | undefined;
    render(
      <McQuestion
        question={question}
        order={[3, 2, 1, 0]}
        value={value}
        onChange={(r) => {
          value = r;
        }}
      />,
    );
    fireEvent.click(screen.getByText("C"));
    expect(value).toEqual({ type: "mc", index: 2 });
  });

  it("TfJustifyQuestion emits verdict and reason after both are chosen", () => {
    const question: ClientQuestion = {
      id: "q2",
      type: "tf_justify",
      prompt: "True or false?",
      imagePath: null,
      options: { verdict: ["True", "False"], reasons: ["Because A", "Because B"] },
    };
    let value: Response | undefined;
    render(
      <TfJustifyQuestion
        question={question}
        order={[1, 0]}
        value={value}
        onChange={(r) => {
          value = r;
        }}
      />,
    );
    fireEvent.click(screen.getByLabelText("True"));
    fireEvent.click(screen.getByLabelText("Because B"));
    expect(value).toEqual({
      type: "tf_justify",
      verdict: "True",
      reasonIndex: 1,
    });
  });

  it("OrderingQuestion emits reordered item indices", () => {
    const question: ClientQuestion = {
      id: "q3",
      type: "ordering",
      prompt: "Order these",
      imagePath: null,
      options: { items: ["First", "Second", "Third"] },
    };
    let value: Response | undefined;
    render(
      <OrderingQuestion
        question={question}
        order={[2, 0, 1]}
        value={value}
        onChange={(r) => {
          value = r;
        }}
      />,
    );
    fireEvent.click(screen.getAllByLabelText("Move down")[0]);
    expect(value).toEqual({ type: "ordering", order: [0, 2, 1] });
  });
});
