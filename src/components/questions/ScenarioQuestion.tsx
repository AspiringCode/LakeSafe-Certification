"use client";

import type { Response } from "@/content/types";
import type { ClientQuestion } from "@/server/attempts";
import { McQuestion } from "./McQuestion";

export function ScenarioQuestion(props: {
  question: ClientQuestion;
  value?: Response;
  onChange: (r: Response) => void;
}) {
  return <McQuestion {...props} />;
}
