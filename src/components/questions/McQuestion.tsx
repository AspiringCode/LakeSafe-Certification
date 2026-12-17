"use client";

import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";
import { cx } from "@/ui/classes";

export function McQuestion({
  question,
  order,
  value,
  onChange,
}: {
  question: ClientQuestion;
  order: number[];
  value?: Response;
  onChange: (r: Response) => void;
}) {
  const options = question.options as string[];
  const selected = value && "index" in value ? value.index : -1;

  return (
    <fieldset className="space-y-3">
      <legend className="mb-5 font-display text-2xl font-semibold leading-tight text-ink">
        {question.prompt}
      </legend>
      {order.map((i) => (
        <label
          key={i}
          className={cx(
            "flex cursor-pointer items-start gap-3 rounded-md border p-4 transition duration-200",
            selected === i
              ? "border-brand-700 bg-brand-50 shadow-low"
              : "border-brand-100 bg-surface-raised hover:border-brand-300",
          )}
        >
          <input
            type="radio"
            className="mt-1 size-4 accent-brand-800"
            name={question.id}
            checked={selected === i}
            onChange={() =>
              onChange({
                type: question.type as "mc" | "scenario" | "signage",
                index: i,
              })
            }
          />
          <span className="leading-6 text-ink">{options[i]}</span>
        </label>
      ))}
    </fieldset>
  );
}
