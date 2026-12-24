/**
 * Drift-corrected wall-clock timer helpers.
 * Never relies on setInterval tick counts; always derives remaining seconds from wall-clock elapsed time.
 */
export function computeRemainingExactSeconds(
  remainingAtLastSaveSec: number,
  lastSavedAtMs: number,
  nowMs: number = Date.now(),
): number {
  const elapsedSec = Math.max(0, (nowMs - lastSavedAtMs) / 1000);
  return Math.max(0, remainingAtLastSaveSec - elapsedSec);
}

export function computeRemainingSeconds(
  remainingAtLastSaveSec: number,
  lastSavedAtMs: number,
  nowMs: number = Date.now(),
): number {
  return Math.ceil(computeRemainingExactSeconds(remainingAtLastSaveSec, lastSavedAtMs, nowMs));
}

export function isFiveMinuteWarning(
  remainingSec: number | null,
  timeLimitSec: number | null,
): boolean {
  if (remainingSec === null || timeLimitSec === null) return false;
  if (timeLimitSec <= 300) {
    // For short custom mocks (<= 5 min), warn in the final 20% of time (at least 30s)
    const threshold = Math.max(30, Math.floor(timeLimitSec * 0.2));
    return remainingSec > 0 && remainingSec <= threshold;
  }
  return remainingSec > 0 && remainingSec <= 300;
}

export function isTimeUp(remainingSec: number | null): boolean {
  return remainingSec !== null && remainingSec <= 0;
}
