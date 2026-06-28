"use client";

import { useEffect, useState } from "react";
import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";

type TfOptions = {
  verdict: ["True", "False"];
  reasons: string[];
};

export function TfJustifyQuestion({
  question,
  value,
  onChange,
}: {
  question: ClientQuestion;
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
      <legend className="text-lg font-semibold text-slate-950">
        {question.prompt}
      </legend>
      <div className="grid grid-cols-2 gap-3">
        {options.verdict.map((v) => (
          <label
            key={v}
            className={`cursor-pointer border p-3 ${
              partial.verdict === v
                ? "border-sky-800 bg-sky-50"
                : "border-slate-300 bg-white"
            }`}
          >
            <input
              type="radio"
              className="mr-3"
              name={`${question.id}-verdict`}
              checked={partial.verdict === v}
              onChange={() => emit({ verdict: v })}
            />
            {v}
          </label>
        ))}
      </div>
      <div className="space-y-3">
        {options.reasons.map((reason, i) => (
          <label
            key={reason}
            className={`block cursor-pointer border p-3 ${
              partial.reasonIndex === i
                ? "border-sky-800 bg-sky-50"
                : "border-slate-300 bg-white"
            }`}
          >
            <input
              type="radio"
              className="mr-3"
              name={`${question.id}-reason`}
              checked={partial.reasonIndex === i}
              onChange={() => emit({ reasonIndex: i })}
            />
            {reason}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
