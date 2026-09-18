import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "./Button";
import { Card } from "./Card";
import { Input } from "./Input";

describe("public brand isolation", () => {
  it("keeps shared educator and exam primitives on the existing product theme", () => {
    render(<><Button>Start session</Button><Card>Session details</Card><Input aria-label="Exam code" /></>);

    const elements = [screen.getByRole("button", { name: "Start session" }), screen.getByText("Session details"), screen.getByRole("textbox", { name: "Exam code" })];
    expect(elements[0]).toHaveClass("bg-brand-800");
    expect(elements[1]).toHaveClass("border-brand-100");
    expect(elements[2]).toHaveClass("border-brand-200");
    elements.forEach((element) => {
      expect(element).not.toHaveClass("public-site");
      expect(element).not.toHaveClass("bg-[#043D2D]");
    });
  });
});
