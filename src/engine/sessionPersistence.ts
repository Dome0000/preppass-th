import { getBlueprint } from '@/data/registry';
import { scoreExamSession } from '@/engine/scoring';
import { enrollOrFailSrsCard } from '@/engine/srs';
import { db, recordStudyActivityStreak } from '@/lib/db';
import type { ExamSessionRecord, ItemHistoryRecord, Question, ScoreSummary } from '@/lib/schema';

export async function finalizeAndPersistSession(
  session: ExamSessionRecord,
  questions: Question[],
): Promise<{ completedSession: ExamSessionRecord; summary: ScoreSummary }> {
  const completedAt = Date.now();
  const blueprint = getBlueprint(session.exam);
  const completedDraft: ExamSessionRecord = {
    ...session,
    status: 'completed',
    completedAt,
    lastSavedAt: completedAt,
  };

  const summary = scoreExamSession(completedDraft, questions, blueprint);
  const completedSession: ExamSessionRecord = {
    ...completedDraft,
    scoreSummary: summary,
  };

  const historyRows: ItemHistoryRecord[] = questions.map((q) => {
    const itemScore = summary.itemScores[q.id] ?? { earned: 0, possible: 1, isFullCredit: false };
    return {
      questionId: q.id,
      exam: q.exam,
      part: q.part,
      section: q.section,
      topic: q.topic,
      subtopic: q.subtopic,
      answeredAt: completedAt,
      earned: itemScore.earned,
      possible: itemScore.possible,
      isCorrect: itemScore.isFullCredit,
      elapsedMs: session.perItemMs[q.id] ?? 0,
    };
  });

  await db.transaction('rw', [db.sessions, db.itemHistory, db.srsCards], async () => {
    await db.sessions.put(completedSession);
    if (historyRows.length > 0) {
      await db.itemHistory.bulkAdd(historyRows);
    }

    for (const q of questions) {
      const itemScore = summary.itemScores[q.id];
      if (itemScore && !itemScore.isFullCredit) {
        const existing = await db.srsCards.get(q.id);
        await db.srsCards.put(enrollOrFailSrsCard(existing, q, completedAt));
      }
    }
  });

  await recordStudyActivityStreak();
  return { completedSession, summary };
}
