"use client";

import { useEffect, useState } from "react";
import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";
import { cx } from "@/ui/classes";

type TfOptions = {
  verdict: ["True", "False"];
  reasons: string[];
};

export function TfJustifyQuestion({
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
  const options = question.options as TfOptions;
  const [partial, setPartial] = useState<{
    verdict?: "True" | "False";
    reasonIndex: number;
  }>({ reasonIndex: -1 });

  useEffect(() => {
    if (value?.type === "tf_justify") {
      setPartial({ verdict: value.verdict, reasonIndex: value.reasonIndex });
    }
  }, [value]);

  const emit = (
    next: Partial<{ verdict: "True" | "False"; reasonIndex: number }>,
  ) => {
    const verdict = next.verdict ?? partial.verdict;
    const reasonIndex = next.reasonIndex ?? partial.reasonIndex;
    setPartial({ verdict, reasonIndex });
    if (verdict && reasonIndex >= 0) {
      onChange({ type: "tf_justify", verdict, reasonIndex });
    }
  };

  return (
    <fieldset className="space-y-5">
      <legend className="font-display text-2xl font-semibold leading-tight text-ink">
        {question.prompt}
      </legend>
      <div className="grid grid-cols-2 gap-3">
        {options.verdict.map((v) => (
          <label
            key={v}
            className={cx(
              "flex cursor-pointer items-center gap-3 rounded-md border p-4 font-semibold transition duration-200",
              partial.verdict === v
                ? "border-brand-700 bg-brand-50 shadow-low"
                : "border-brand-100 bg-surface-raised hover:border-brand-300",
            )}
          >
            <input
              type="radio"
              className="size-4 accent-brand-800"
              name={`${question.id}-verdict`}
              checked={partial.verdict === v}
              onChange={() => emit({ verdict: v })}
            />
            {v}
          </label>
        ))}
      </div>
      <div className="space-y-3">
        {order.map((i) => (
          <label
            key={i}
            className={cx(
              "flex cursor-pointer items-start gap-3 rounded-md border p-4 transition duration-200",
              partial.reasonIndex === i
                ? "border-brand-700 bg-brand-50 shadow-low"
                : "border-brand-100 bg-surface-raised hover:border-brand-300",
            )}
          >
            <input
              type="radio"
              className="mt-1 size-4 accent-brand-800"
              name={`${question.id}-reason`}
              checked={partial.reasonIndex === i}
              onChange={() => emit({ reasonIndex: i })}
            />
            <span className="leading-6 text-ink">{options.reasons[i]}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
