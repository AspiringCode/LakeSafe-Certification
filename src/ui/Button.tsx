import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "./classes";

type ButtonVariant = "primary" | "secondary" | "quiet" | "danger" | "accent";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftSlot?: ReactNode;
  rightSlot?: ReactNode;
};

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-800 text-ink-inverse shadow-low hover:bg-brand-700 active:bg-brand-900",
  secondary: "border border-brand-200 bg-surface-raised text-brand-900 shadow-low hover:bg-brand-50",
  quiet: "text-brand-800 hover:bg-brand-50 active:bg-brand-100",
  danger: "bg-safety-red text-ink-inverse shadow-low hover:bg-red-800 active:bg-red-900",
  // At rest this matches `primary` deliberately: the entry gateway's student
  // and educator primary actions must read as equal weight, so `accent-300`
  // is reserved for hover/focus rather than the resting state the original
  // design spec described.
  accent: "bg-brand-800 text-ink-inverse shadow-low hover:bg-accent-300 hover:text-brand-950",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-3 text-sm",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-5 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  leftSlot,
  rightSlot,
  className,
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-semibold transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:translate-y-px disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-300",
        variants[variant],
        sizes[size],
        loading && "cursor-wait",
        className,
      )}
      aria-busy={loading}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent" aria-hidden="true" />
      ) : (
        leftSlot
      )}
      <span>{children}</span>
      {rightSlot}
    </button>
  );
}
