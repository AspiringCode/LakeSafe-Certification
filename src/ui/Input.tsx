import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cx } from "./classes";

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      className={cx(
        "min-h-11 w-full rounded-md border bg-surface-raised px-3 py-2 text-base text-ink shadow-low transition duration-200 placeholder:text-ink-muted",
        invalid ? "border-safety-red" : "border-brand-200 hover:border-brand-300",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300",
        "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-muted",
        className,
      )}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

export function Textarea({ className, invalid, ...props }: TextareaProps) {
  return (
    <textarea
      className={cx(
        "min-h-28 w-full rounded-md border bg-surface-raised px-3 py-2 text-base text-ink shadow-low transition duration-200 placeholder:text-ink-muted",
        invalid ? "border-safety-red" : "border-brand-200 hover:border-brand-300",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300",
        "disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-muted",
        className,
      )}
      aria-invalid={invalid || undefined}
      {...props}
    />
  );
}
