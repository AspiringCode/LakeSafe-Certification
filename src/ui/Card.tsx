import type { HTMLAttributes } from "react";
import { cx } from "./classes";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: "plain" | "raised" | "muted" | "brand";
};

const tones = {
  plain: "border-brand-100 bg-surface-raised",
  raised: "border-brand-100 bg-surface-raised shadow-card",
  muted: "border-brand-100 bg-surface-muted",
  brand: "border-brand-700 bg-brand-900 text-ink-inverse shadow-card",
};

export function Card({ tone = "plain", className, ...props }: CardProps) {
  return <div className={cx("rounded-lg border p-5", tones[tone], className)} {...props} />;
}
