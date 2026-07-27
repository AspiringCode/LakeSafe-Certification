export type WindowLike = {
  opensAt: Date;
  closesAt: Date;
  status: "scheduled" | "open" | "closed";
};

export function isWindowOpen(w: WindowLike, now: Date): boolean {
  if (w.status === "closed") return false;
  return now >= w.opensAt && now <= w.closesAt;
}

export type StartDecision =
  | { allowed: true }
  | { allowed: false; reason: "window_closed" | "already_attempted" };

export function canStartAttempt(
  w: WindowLike,
  priorAttempt: { id: string } | null,
  now: Date,
): StartDecision {
  if (!isWindowOpen(w, now)) return { allowed: false, reason: "window_closed" };
  if (priorAttempt) return { allowed: false, reason: "already_attempted" };
  return { allowed: true };
}
