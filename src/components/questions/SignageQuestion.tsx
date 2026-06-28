"use client";

import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";
import { McQuestion } from "./McQuestion";

export function SignageQuestion({
  question,
  value,
  onChange,
}: {
  question: ClientQuestion;
  value?: Response;
  onChange: (r: Response) => void;
}) {
  return (
    <div className="space-y-4">
      {question.imagePath ? (
        <img
          src={question.imagePath}
          alt="Water-safety sign"
          className="max-h-64 border border-slate-300 object-contain"
        />
      ) : null}
      <McQuestion question={question} value={value} onChange={onChange} />
    </div>
  );
}
