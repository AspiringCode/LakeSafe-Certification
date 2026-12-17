"use client";

import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";
import { McQuestion } from "./McQuestion";

export function SignageQuestion({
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
  return (
    <div className="space-y-4">
      {question.imagePath ? (
        <img
          src={question.imagePath}
          alt="Water-safety sign"
          className="max-h-72 rounded-lg border border-brand-100 bg-surface-muted object-contain p-4 shadow-low"
        />
      ) : null}
      <McQuestion question={question} order={order} value={value} onChange={onChange} />
    </div>
  );
}
