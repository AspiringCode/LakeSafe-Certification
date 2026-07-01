import type { ReactNode } from "react";
import { cx } from "./classes";

type FieldProps = {
  label: string;
  htmlFor: string;
  helper?: ReactNode;
  error?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Field({ label, htmlFor, helper, error, children, className }: FieldProps) {
  return (
    <div className={cx("space-y-2", className)}>
      <label className="block text-sm font-semibold text-ink" htmlFor={htmlFor}>
        {label}
      </label>
      {children}
      {helper ? <p className="text-sm leading-5 text-ink-soft">{helper}</p> : null}
      {error ? (
        <p className="text-sm font-medium leading-5 text-safety-red" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
