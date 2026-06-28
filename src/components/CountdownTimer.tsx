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

  return (
    <div className="border border-slate-300 bg-white px-3 py-2 font-mono text-sm">
      {minutes}:{seconds}
    </div>
  );
}
