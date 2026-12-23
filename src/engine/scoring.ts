import { BENCHMARKS, getBlueprint } from '@/data/registry';
import type {
  ExamBlueprint,
  ExamSessionRecord,
  LinkageLink,
  Question,
  QuestionAnswer,
  ScoreSummary,
  SectionScoreBreakdown,
  TopicScoreBreakdown,
} from '@/lib/schema';
import { computeEstimatedTScore } from '@/lib/utils';

export interface ItemScoreResult {
  earned: number;
  possible: number;
  isFullCredit: boolean;
}

export interface ScoringOptions {
  wrongCodePenaltyRatio?: number;
}

function linkToKey(link: LinkageLink): string {
  return `${link.target}${link.relation}`;
}

export function scoreLinkageStatement(
  expected: LinkageLink[],
  given: LinkageLink[] | undefined,
  wrongCodePenaltyRatio = 0.25,
): number {
  if (!given || given.length === 0) return 0;
  const expectedKeys = new Set(expected.map(linkToKey));
  const givenKeys = new Set(given.map(linkToKey));

  if (expectedKeys.size === 1 && expectedKeys.has('99H')) {
    return givenKeys.size === 1 && givenKeys.has('99H') ? 1 : 0;
  }

  let matched = 0;
  let wrong = 0;
  for (const key of givenKeys) {
    if (expectedKeys.has(key)) {
      matched += 1;
    } else {
      wrong += 1;
    }
  }

  const raw = matched / expectedKeys.size - wrong * wrongCodePenaltyRatio;
  return Math.max(0, Number(raw.toFixed(4)));
}

export function scoreQuestion(
  question: Question,
  answer: QuestionAnswer | undefined,
  options?: ScoringOptions,
): ItemScoreResult {
  if (question.type === 'mcq' || question.type === 'figure-mcq') {
    const earned = answer?.kind === 'single' && answer.choiceId === question.answer ? 1 : 0;
    return { earned, possible: 1, isFullCredit: earned === 1 };
  }

  if (question.type === 'weighted-sjt') {
    if (question.multiSelect && question.correctChoiceIds) {
      if (answer?.kind !== 'multi' || answer.choiceIds.length === 0) {
        return { earned: 0, possible: question.maxWeight, isFullCredit: false };
      }
      const correctSet = new Set(question.correctChoiceIds);
      const uniqueSelected = Array.from(new Set(answer.choiceIds));
      let correctSelected = 0;
      let wrongSelected = 0;
      for (const cid of uniqueSelected) {
        if (correctSet.has(cid)) correctSelected += 1;
        else wrongSelected += 1;
      }
      const penaltyPerWrong = 1 / question.choices.length;
      const ratio = Math.max(
        0,
        Math.min(1, correctSelected / correctSet.size - wrongSelected * penaltyPerWrong),
      );
      const earned = Number((ratio * question.maxWeight).toFixed(4));
      return {
        earned,
        possible: question.maxWeight,
        isFullCredit: earned >= question.maxWeight - 1e-6,
      };
    }

    const choiceId = answer?.kind === 'single' ? answer.choiceId : '';
    const earned = choiceId ? (question.weights[choiceId] ?? 0) : 0;
    return {
      earned,
      possible: question.maxWeight,
      isFullCredit: earned >= question.maxWeight - 1e-6,
    };
  }

  if (question.type === 'passage-group') {
    let earned = 0;
    let possible = 0;
    const subAnswers = answer?.kind === 'passage' ? answer.subAnswers : {};
    for (const sub of question.subQuestions) {
      const selected = subAnswers[sub.id];
      if (sub.weights) {
        const subMax = sub.maxWeight ?? Math.max(...Object.values(sub.weights), 1);
        possible += subMax;
        earned += selected ? (sub.weights[selected] ?? 0) : 0;
      } else {
        possible += 1;
        earned += selected && selected === sub.answer ? 1 : 0;
      }
    }
    return {
      earned: Number(earned.toFixed(4)),
      possible,
      isFullCredit: possible > 0 && earned >= possible - 1e-6,
    };
  }

  // linkage (TPAT1 Part 3)
  const penalty = options?.wrongCodePenaltyRatio ?? 0.25;
  const givenMap = answer?.kind === 'linkage' ? answer.links : {};
  let earned = 0;
  for (const st of question.statements) {
    const expected = question.answerKey[st.code] ?? [{ target: '99', relation: 'H' }];
    earned += scoreLinkageStatement(expected, givenMap[st.code], penalty);
  }
  const possible = question.statements.length;
  return {
    earned: Number(earned.toFixed(4)),
    possible,
    isFullCredit: possible > 0 && earned >= possible - 1e-6,
  };
}

export function isQuestionAnswered(
  question: Question,
  answer: QuestionAnswer | undefined,
): boolean {
  if (!answer) return false;
  switch (answer.kind) {
    case 'single':
      return Boolean(answer.choiceId);
    case 'multi':
      return answer.choiceIds.length > 0;
    case 'passage':
      return question.type === 'passage-group'
        ? question.subQuestions.some((sub) => Boolean(answer.subAnswers[sub.id]))
        : Object.keys(answer.subAnswers).length > 0;
    case 'linkage':
      return Object.values(answer.links).some((arr) => arr.length > 0);
  }
}

export function scoreExamSession(
  session: ExamSessionRecord,
  questions: Question[],
  blueprintOverride?: ExamBlueprint,
): ScoreSummary {
  const blueprint = blueprintOverride ?? getBlueprint(session.exam);
  const wrongCodePenaltyRatio = blueprint?.linkageScoring?.wrongCodePenaltyRatio ?? 0.25;

  let rawEarned = 0;
  let rawPossible = 0;
  let answeredCount = 0;

  const itemScores: Record<string, ItemScoreResult> = {};
  const sectionMap = new Map<
    string,
    {
      titleTh: string;
      earned: number;
      possible: number;
      correctCount: number;
      totalCount: number;
      totalMs: number;
    }
  >();
  const topicMap = new Map<
    string,
    { topic: string; subtopic: string; earned: number; possible: number; count: number }
  >();

  const sectionTitleLookup = new Map<string, string>();
  if (blueprint) {
    for (const part of blueprint.parts) {
      for (const sec of part.sections) {
        sectionTitleLookup.set(sec.id, sec.titleTh);
      }
    }
  }

  for (const q of questions) {
    const ans = session.answers[q.id];
    if (isQuestionAnswered(q, ans)) {
      answeredCount += 1;
    }
    const itemResult = scoreQuestion(q, ans, { wrongCodePenaltyRatio });
    itemScores[q.id] = itemResult;
    rawEarned += itemResult.earned;
    rawPossible += itemResult.possible;

    const elapsedMs = session.perItemMs[q.id] ?? 0;
    const secKey = `${q.exam}:${q.section}`;
    const secEntry = sectionMap.get(secKey) ?? {
      titleTh: sectionTitleLookup.get(q.section) ?? q.section,
      earned: 0,
      possible: 0,
      correctCount: 0,
      totalCount: 0,
      totalMs: 0,
    };
    secEntry.earned += itemResult.earned;
    secEntry.possible += itemResult.possible;
    secEntry.correctCount += itemResult.isFullCredit ? 1 : 0;
    secEntry.totalCount += 1;
    secEntry.totalMs += elapsedMs;
    sectionMap.set(secKey, secEntry);

    const topicKey = `${q.topic}::${q.subtopic}`;
    const topicEntry = topicMap.get(topicKey) ?? {
      topic: q.topic,
      subtopic: q.subtopic,
      earned: 0,
      possible: 0,
      count: 0,
    };
    topicEntry.earned += itemResult.earned;
    topicEntry.possible += itemResult.possible;
    topicEntry.count += 1;
    topicMap.set(topicKey, topicEntry);
  }

  const ratio = rawPossible > 0 ? rawEarned / rawPossible : 0;
  const scaled100 = Number((ratio * 100).toFixed(2));

  // Official max score (e.g. 300 for full TPAT1, 100 for single part or other exams)
  let officialMaxScore = 100;
  if (blueprint) {
    if (session.partId) {
      const part = blueprint.parts.find((p) => p.id === session.partId);
      officialMaxScore = part?.maxScore ?? 100;
    } else {
      officialMaxScore = blueprint.maxScore;
    }
  }
  const officialScore = Number((ratio * officialMaxScore).toFixed(2));

  let weightedQuotaScore: ScoreSummary['weightedQuotaScore'];
  if (blueprint?.officialScaleWeight) {
    const quotaMax = session.partId
      ? blueprint.officialScaleWeight.maxWeightedScore / blueprint.parts.length
      : blueprint.officialScaleWeight.maxWeightedScore;
    weightedQuotaScore = {
      labelTh: blueprint.officialScaleWeight.labelTh,
      score: Number((ratio * quotaMax).toFixed(2)),
      maxScore: Number(quotaMax.toFixed(2)),
    };
  }

  // Estimated T-Score & percentile from historical TCAS benchmarks
  let estimatedTScore: ScoreSummary['estimatedTScore'];
  const benchmarkKey = session.mode === 'combined-mock' ? 'tgat-combined' : session.exam;
  const benchmark = BENCHMARKS[benchmarkKey];
  if (benchmark) {
    const partBench = session.partId ? benchmark.parts?.[session.partId] : undefined;
    const mean = partBench?.mean ?? benchmark.mean;
    const sd = partBench?.sd ?? benchmark.sd;
    const benchMax = partBench?.maxScore ?? benchmark.maxScore;
    const scoreForBench = ratio * benchMax;
    const { tScore, percentile } = computeEstimatedTScore(scoreForBench, mean, sd);
    estimatedTScore = {
      tScore,
      percentile,
      benchmarkYear: benchmark.yearLabel,
    };
  }

  const totalElapsedMs = Object.values(session.perItemMs).reduce((a, b) => a + b, 0);
  const fallbackElapsedSec =
    session.completedAt && session.startedAt
      ? Math.max(1, Math.round((session.completedAt - session.startedAt) / 1000))
      : 0;
  const totalElapsedSec =
    totalElapsedMs > 0 ? Math.round(totalElapsedMs / 1000) : fallbackElapsedSec;
  const avgSecondsPerItem =
    questions.length > 0 ? Number((totalElapsedSec / questions.length).toFixed(1)) : 0;

  const sectionBreakdown: SectionScoreBreakdown[] = Array.from(sectionMap.entries()).map(
    ([key, val]) => ({
      sectionId: key.split(':')[1] ?? key,
      sectionTitleTh: val.titleTh,
      earned: Number(val.earned.toFixed(2)),
      possible: Number(val.possible.toFixed(2)),
      scaled100: val.possible > 0 ? Number(((val.earned / val.possible) * 100).toFixed(1)) : 0,
      correctCount: val.correctCount,
      totalCount: val.totalCount,
      avgSecondsPerItem:
        val.totalCount > 0 ? Number((val.totalMs / 1000 / val.totalCount).toFixed(1)) : 0,
    }),
  );

  const topicBreakdown: TopicScoreBreakdown[] = Array.from(topicMap.values()).map((val) => ({
    topic: val.topic,
    subtopic: val.subtopic,
    earned: Number(val.earned.toFixed(2)),
    possible: Number(val.possible.toFixed(2)),
    accuracyPct: val.possible > 0 ? Number(((val.earned / val.possible) * 100).toFixed(1)) : 0,
    count: val.count,
  }));

  return {
    rawEarned: Number(rawEarned.toFixed(2)),
    rawPossible: Number(rawPossible.toFixed(2)),
    scaled100,
    officialScore,
    officialMaxScore,
    weightedQuotaScore,
    estimatedTScore,
    totalElapsedSec,
    avgSecondsPerItem,
    answeredCount,
    totalQuestions: questions.length,
    sectionBreakdown,
    topicBreakdown,
    itemScores,
  };
}
