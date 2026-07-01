"use client";

import { useEffect, useMemo, useState } from "react";

export function CountdownTimer({
  expiresAt,
  onExpire,
}: {
  expiresAt: string;
  onExpire: () => void;
}) {
  const expiryMs = useMemo(() => new Date(expiresAt).getTime(), [expiresAt]);
  const [remainingMs, setRemainingMs] = useState(() =>
    Math.max(0, expiryMs - Date.now()),
  );

  useEffect(() => {
    const tick = () => {
      const next = Math.max(0, expiryMs - Date.now());
      setRemainingMs(next);
      if (next === 0) onExpire();
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [expiryMs, onExpire]);

  const totalSeconds = Math.ceil(remainingMs / 1000);
  const minutes = Math.floor(totalSeconds / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (totalSeconds % 60).toString().padStart(2, "0");
  const urgent = totalSeconds <= 120;

  return (
    <div
      className={`rounded-md border px-3 py-2 font-mono text-sm font-semibold shadow-low ${
        urgent ? "border-amber-300 bg-amber-50 text-amber-900" : "border-brand-100 bg-surface-raised text-brand-900"
      }`}
      aria-label={`Time remaining ${minutes} minutes and ${seconds} seconds`}
    >
      <span aria-hidden="true">{minutes}:{seconds}</span>
    </div>
  );
}
