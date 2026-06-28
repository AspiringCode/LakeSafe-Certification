"use client";

import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";

export function McQuestion({
  question,
  value,
  onChange,
}: {
  question: ClientQuestion;
  value?: Response;
  onChange: (r: Response) => void;
}) {
  const options = question.options as string[];
  const selected = value && "index" in value ? value.index : -1;

  return (
    <fieldset className="space-y-3">
      <legend className="mb-4 text-lg font-semibold text-slate-950">
        {question.prompt}
      </legend>
      {options.map((opt, i) => (
        <label
          key={opt}
          className={`block cursor-pointer border p-3 transition ${
            selected === i
              ? "border-sky-800 bg-sky-50"
              : "border-slate-300 bg-white hover:border-slate-500"
          }`}
        >
          <input
            type="radio"
            className="mr-3"
            name={question.id}
            checked={selected === i}
            onChange={() =>
              onChange({
                type: question.type as "mc" | "scenario" | "signage",
                index: i,
              })
            }
          />
          {opt}
        </label>
      ))}
    </fieldset>
  );
}
