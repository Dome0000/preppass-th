import { describe, expect, it } from 'vitest';
import {
  LEITNER_INTERVAL_DAYS,
  enrollOrFailSrsCard,
  isSrsCardDue,
  reviewSrsCard,
} from '@/engine/srs';

const DAY_MS = 24 * 60 * 60 * 1000;

describe('Leitner 5-Box SRS Engine', () => {
  it('enrolls missed question in Box 1 with 1-day interval', () => {
    const now = 1_700_000_000_000;
    const card = enrollOrFailSrsCard(
      undefined,
      { id: 'q-1', exam: 'tgat2', topic: 'Spatial', subtopic: 'folding-rotation' },
      now,
    );
    expect(card.box).toBe(1);
    expect(card.wrongCount).toBe(1);
    expect(card.nextReviewAt).toBe(now + LEITNER_INTERVAL_DAYS[0] * DAY_MS);
    expect(isSrsCardDue(card, now)).toBe(false);
    expect(isSrsCardDue(card, now + DAY_MS)).toBe(true);
  });

  it('treats an exact nextReviewAt timestamp as due and preserves wrongCount on re-enrollment', () => {
    const now = 1_700_000_000_000;
    const q = { id: 'q-3', exam: 'tgat3', topic: 'SJT', subtopic: 'design-thinking' };
    const first = enrollOrFailSrsCard(undefined, q, now);
    expect(isSrsCardDue(first, first.nextReviewAt)).toBe(true);

    const remembered = reviewSrsCard(first, true, now + DAY_MS);
    expect(remembered.box).toBe(2);
    const failed = reviewSrsCard(remembered, false, now + 2 * DAY_MS);
    expect(failed.box).toBe(1);
    expect(failed.wrongCount).toBe(2);

    const reenrolled = enrollOrFailSrsCard(failed, q, now + 3 * DAY_MS);
    expect(reenrolled.box).toBe(1);
    expect(reenrolled.wrongCount).toBe(3);
    expect(reenrolled.correctStreak).toBe(0);
  });

  it('promotes remembered cards up to Box 5 and resets failed cards to Box 1', () => {
    const t0 = 1_700_000_000_000;
    let card = enrollOrFailSrsCard(
      undefined,
      { id: 'q-2', exam: 'tgat1', topic: 'Reading', subtopic: 'main-idea' },
      t0,
    );

    card = reviewSrsCard(card, true, t0 + DAY_MS);
    expect(card.box).toBe(2);
    expect(card.nextReviewAt).toBe(t0 + DAY_MS + 3 * DAY_MS);

    card = reviewSrsCard(card, true, t0 + 4 * DAY_MS);
    expect(card.box).toBe(3);
    expect(card.nextReviewAt).toBe(t0 + 4 * DAY_MS + 7 * DAY_MS);

    card = reviewSrsCard(card, true, t0 + 11 * DAY_MS);
    expect(card.box).toBe(4);

    card = reviewSrsCard(card, true, t0 + 25 * DAY_MS);
    expect(card.box).toBe(5);
    expect(card.nextReviewAt).toBe(t0 + 25 * DAY_MS + 30 * DAY_MS);

    // Stays capped at Box 5
    card = reviewSrsCard(card, true, t0 + 55 * DAY_MS);
    expect(card.box).toBe(5);

    // Forgetting resets to Box 1
    card = reviewSrsCard(card, false, t0 + 85 * DAY_MS);
    expect(card.box).toBe(1);
    expect(card.correctStreak).toBe(0);
    expect(card.wrongCount).toBe(2);
  });
});
