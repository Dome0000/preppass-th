import { describe, expect, it } from 'vitest';
import {
  computeRemainingExactSeconds,
  computeRemainingSeconds,
  isFiveMinuteWarning,
  isTimeUp,
} from '@/engine/timer';

describe('Timer Engine', () => {
  it('computes drift-corrected remaining seconds across refresh/sleep', () => {
    const lastSavedAt = 1_000_000;
    // 120 seconds elapsed during tab sleep
    expect(computeRemainingSeconds(3600, lastSavedAt, lastSavedAt + 120_000)).toBe(3480);
    // Clamps at 0 when overdue
    expect(computeRemainingSeconds(100, lastSavedAt, lastSavedAt + 500_000)).toBe(0);
  });

  it('does not freeze timer on repeated sub-second saves', () => {
    let rem = 100;
    let t = 1_000_000;
    // Simulate 10 interactions spaced 400ms apart (4 seconds total elapsed)
    for (let i = 0; i < 10; i += 1) {
      rem = computeRemainingExactSeconds(rem, t, t + 400);
      t += 400;
    }
    expect(rem).toBeCloseTo(96, 5);
  });

  it('triggers 5-minute warning accurately', () => {
    expect(isFiveMinuteWarning(301, 3600)).toBe(false);
    expect(isFiveMinuteWarning(300, 3600)).toBe(true);
    expect(isFiveMinuteWarning(45, 3600)).toBe(true);
    expect(isFiveMinuteWarning(0, 3600)).toBe(false);
    // Short mock (180s) -> warns in final 36s (20%)
    expect(isFiveMinuteWarning(40, 180)).toBe(false);
    expect(isFiveMinuteWarning(35, 180)).toBe(true);
  });

  it('detects time-up properly', () => {
    expect(isTimeUp(null)).toBe(false);
    expect(isTimeUp(1)).toBe(false);
    expect(isTimeUp(0)).toBe(true);
  });
});
