import { STRINGS } from '@/lib/strings';
import type { ExamBlueprint, ItemHistoryRecord, UserProfile } from '@/lib/schema';
import { daysUntil } from '@/lib/utils';

export interface StudyPlanItem {
  exam: string;
  examCode: string;
  focusLabelTh: string;
  reasonTh: string;
  recommendedItems: number;
  actionPath: string;
}

export function generateStudyPlan(
  profile: UserProfile,
  history: ItemHistoryRecord[],
  blueprints: ExamBlueprint[],
): StudyPlanItem[] {
  const daysLeft = daysUntil(profile.examDate);
  const targetBlueprints = blueprints.filter((bp) => profile.targetExams.includes(bp.exam));
  const activeBlueprints = targetBlueprints.length > 0 ? targetBlueprints : blueprints.slice(0, 3);

  const items: StudyPlanItem[] = [];

  // Identify weakest subtopics from history
  const subtopicStats = new Map<
    string,
    { exam: string; subtopic: string; earned: number; possible: number; count: number }
  >();
  for (const rec of history) {
    const key = `${rec.exam}::${rec.subtopic}`;
    const curr = subtopicStats.get(key) ?? {
      exam: rec.exam,
      subtopic: rec.subtopic,
      earned: 0,
      possible: 0,
      count: 0,
    };
    curr.earned += rec.earned;
    curr.possible += rec.possible;
    curr.count += 1;
    subtopicStats.set(key, curr);
  }

  const weakSorted = Array.from(subtopicStats.values())
    .filter((s) => s.possible > 0)
    .map((s) => ({ ...s, pct: (s.earned / s.possible) * 100 }))
    .sort((a, b) => a.pct - b.pct);

  for (const weak of weakSorted.slice(0, 2)) {
    const bp = blueprints.find((b) => b.exam === weak.exam);
    if (!bp) continue;
    let subtopicTitle: string | undefined;
    for (const part of bp.parts) {
      for (const sec of part.sections) {
        const found = sec.subtopics.find((sub) => sub.id === weak.subtopic);
        if (found) subtopicTitle = found.titleTh;
      }
    }
    items.push({
      exam: bp.exam,
      examCode: bp.code,
      focusLabelTh: STRINGS.dashboard.studyPlanWeakFocus(subtopicTitle ?? weak.subtopic),
      reasonTh: STRINGS.dashboard.studyPlanWeakReason(Math.round(weak.pct), weak.count),
      recommendedItems: Math.min(15, Math.max(5, Math.round(profile.dailyGoal * 0.5))),
      actionPath: `/practice?exam=${bp.exam}`,
    });
  }

  // Ensure every target exam has a scheduled touchpoint
  for (const bp of activeBlueprints) {
    if (items.length >= 4) break;
    const examHistory = history.filter((h) => h.exam === bp.exam);
    const urgencyNote =
      daysLeft !== null && daysLeft <= 30 && daysLeft > 0
        ? STRINGS.dashboard.studyPlanUrgencyMock(daysLeft)
        : examHistory.length === 0
          ? STRINGS.dashboard.studyPlanUrgencyNotStarted
          : STRINGS.dashboard.studyPlanUrgencyKeepGoing(examHistory.length);

    items.push({
      exam: bp.exam,
      examCode: bp.code,
      focusLabelTh:
        daysLeft !== null && daysLeft <= 30
          ? STRINGS.dashboard.studyPlanActionMock(bp.code)
          : STRINGS.dashboard.studyPlanActionPractice(bp.code),
      reasonTh: urgencyNote,
      recommendedItems: Math.max(5, Math.round(profile.dailyGoal / activeBlueprints.length)),
      actionPath: daysLeft !== null && daysLeft <= 30 ? '/mock' : `/practice?exam=${bp.exam}`,
    });
  }

  return items;
}
