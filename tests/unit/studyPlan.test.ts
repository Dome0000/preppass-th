import { describe, expect, it } from 'vitest';
import { getAllBlueprints } from '@/data/registry';
import { generateStudyPlan } from '@/engine/studyPlan';
import { DEFAULT_PROFILE } from '@/lib/db';
import type { ItemHistoryRecord } from '@/lib/schema';

describe('Study plan labels', () => {
  it('shows the Thai blueprint subtopic title instead of the raw slug', () => {
    const history: ItemHistoryRecord[] = [
      {
        id: 1,
        questionId: 'q-spot',
        exam: 'tgat1',
        part: 'speaking',
        section: 'question-response',
        topic: 'Speaking',
        subtopic: 'daily-expressions',
        answeredAt: Date.now(),
        earned: 0,
        possible: 1,
        isCorrect: false,
        elapsedMs: 1000,
      },
    ];
    const plan = generateStudyPlan(
      { ...DEFAULT_PROFILE, onboardingDone: true, targetExams: ['tgat1'] },
      history,
      getAllBlueprints(),
    );
    expect(plan[0]?.focusLabelTh).toContain('สำนวนและมารยาทในชีวิตประจำวัน');
    expect(plan[0]?.focusLabelTh).not.toContain('daily-expressions');
  });
});
