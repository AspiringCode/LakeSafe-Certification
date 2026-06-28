export function computeExpiry(
  startedAt: Date,
  timeLimitMinutes: number,
): Date {
  return new Date(startedAt.getTime() + timeLimitMinutes * 60_000);
}

export function isExpired(expiresAt: Date, now: Date): boolean {
  return now.getTime() > expiresAt.getTime();
}

export function effectiveSubmitTime(
  expiresAt: Date,
  submittedAt: Date | null,
  _now: Date,
): { time: Date; autoSubmitted: boolean } {
  if (submittedAt && submittedAt.getTime() <= expiresAt.getTime()) {
    return { time: submittedAt, autoSubmitted: false };
  }
  return { time: expiresAt, autoSubmitted: true };
}
