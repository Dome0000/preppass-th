import type { Question, SrsCardRecord } from '@/lib/schema';

export const LEITNER_INTERVAL_DAYS = [1, 3, 7, 14, 30] as const;
const DAY_MS = 24 * 60 * 60 * 1000;

export function getIntervalMsForBox(box: 1 | 2 | 3 | 4 | 5): number {
  return LEITNER_INTERVAL_DAYS[box - 1] * DAY_MS;
}

export function enrollOrFailSrsCard(
  existing: SrsCardRecord | undefined,
  question: Pick<Question, 'id' | 'exam' | 'topic' | 'subtopic'>,
  nowMs: number = Date.now(),
): SrsCardRecord {
  return {
    questionId: question.id,
    exam: question.exam,
    topic: question.topic,
    subtopic: question.subtopic,
    box: 1,
    nextReviewAt: nowMs + getIntervalMsForBox(1),
    lastReviewedAt: nowMs,
    wrongCount: (existing?.wrongCount ?? 0) + 1,
    correctStreak: 0,
  };
}

export function reviewSrsCard(
  card: SrsCardRecord,
  remembered: boolean,
  nowMs: number = Date.now(),
): SrsCardRecord {
  if (!remembered) {
    return {
      ...card,
      box: 1,
      nextReviewAt: nowMs + getIntervalMsForBox(1),
      lastReviewedAt: nowMs,
      wrongCount: card.wrongCount + 1,
      correctStreak: 0,
    };
  }

  const nextBox = Math.min(5, card.box + 1) as 1 | 2 | 3 | 4 | 5;
  return {
    ...card,
    box: nextBox,
    nextReviewAt: nowMs + getIntervalMsForBox(nextBox),
    lastReviewedAt: nowMs,
    correctStreak: card.correctStreak + 1,
  };
}

export function isSrsCardDue(card: SrsCardRecord, nowMs: number = Date.now()): boolean {
  return card.nextReviewAt <= nowMs;
}
