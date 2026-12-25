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
import { computeEstimatedTScore, parseTcasNumericInput } from '@/lib/utils';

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

  if (question.type === 'numeric-input') {
    if (answer?.kind !== 'numeric') {
      return { earned: 0, possible: 1, isFullCredit: false };
    }
    const min = question.minValue ?? 0;
    const max = question.maxValue ?? 9999.99;
    const dec = question.decimalPlaces ?? 2;
    const parsed = parseTcasNumericInput(answer.raw, min, max, dec);
    const given =
      parsed.value !== null
        ? parsed.value
        : !parsed.errorKey &&
            answer.raw.trim() === '' &&
            answer.value !== null &&
            Number.isFinite(answer.value) &&
            answer.value >= min - 1e-9 &&
            answer.value <= max + 1e-9
          ? answer.value
          : null;
    if (given === null) {
      return { earned: 0, possible: 1, isFullCredit: false };
    }
    const tolerance = question.tolerance ?? 0.005;
    const isMatch = Math.abs(given - question.answerValue) <= tolerance + 1e-9;
    return { earned: isMatch ? 1 : 0, possible: 1, isFullCredit: isMatch };
  }

  if (question.type === 'complex-mcq') {
    if (answer?.kind !== 'complex') {
      return { earned: 0, possible: 1, isFullCredit: false };
    }
    let matched = 0;
    for (const st of question.statements) {
      if (answer.choices[st.id] === st.answer) {
        matched += 1;
      }
    }
    if (matched === 3) return { earned: 1, possible: 1, isFullCredit: true };
    if (matched === 2) return { earned: 0.5, possible: 1, isFullCredit: false };
    return { earned: 0, possible: 1, isFullCredit: false };
  }

  if (question.type === 'weighted-sjt') {
    if (question.multiSelect && question.correctChoiceIds) {
      if (answer?.kind !== 'multi' || answer.choiceIds.length === 0) {
        return { earned: 0, possible: question.maxWeight, isFullCredit: false };
      }
      const correctSet = new Set(question.correctChoiceIds);
      if (correctSet.size === 0 || question.choices.length === 0) {
        return { earned: 0, possible: question.maxWeight, isFullCredit: false };
      }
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
    case 'numeric':
      return answer.raw.trim().length > 0 && answer.value !== null;
    case 'complex':
      return Object.keys(answer.choices).length > 0;
  }
}

export function countQuestionItems(question: Question): number {
  if (question.type === 'passage-group') return question.subQuestions.length;
  return 1;
}

/** Number of blueprint items inside a question that have a submitted answer. */
export function countAnsweredItems(question: Question, answer: QuestionAnswer | undefined): number {
  if (question.type === 'passage-group') {
    const subAnswers = answer?.kind === 'passage' ? answer.subAnswers : {};
    return question.subQuestions.filter((sub) => Boolean(subAnswers[sub.id])).length;
  }
  return isQuestionAnswered(question, answer) ? countQuestionItems(question) : 0;
}

/** Number of blueprint items inside a question that remain blank. */
export function countUnansweredItems(
  question: Question,
  answer: QuestionAnswer | undefined,
): number {
  if (question.type === 'passage-group') {
    const subAnswers = answer?.kind === 'passage' ? answer.subAnswers : {};
    return question.subQuestions.filter((sub) => !subAnswers[sub.id]).length;
  }
  return isQuestionAnswered(question, answer) ? 0 : countQuestionItems(question);
}

function isSubQuestionFullCredit(
  sub: Extract<Question, { type: 'passage-group' }>['subQuestions'][number],
  selected: string | undefined,
): boolean {
  if (!selected) return false;
  if (sub.weights) {
    const maxW = sub.maxWeight ?? Math.max(...Object.values(sub.weights), 0);
    return maxW > 0 && (sub.weights[selected] ?? 0) >= maxW - 1e-6;
  }
  return selected === sub.answer;
}

export function scoreExamSession(
  session: ExamSessionRecord,
  questions: Question[],
  blueprintOverride?: ExamBlueprint,
): ScoreSummary {
  const isCombined = session.mode === 'combined-mock';
  const primaryBlueprint = isCombined
    ? undefined
    : (blueprintOverride ?? getBlueprint(session.exam));
  const wrongCodePenaltyRatio = primaryBlueprint?.linkageScoring?.wrongCodePenaltyRatio ?? 0.25;

  let rawEarned = 0;
  let rawPossible = 0;
  let answeredCount = 0;
  let totalItemCount = 0;

  const itemScores: Record<string, ItemScoreResult> = {};
  const sectionMap = new Map<
    string,
    {
      sectionId: string;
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
  const partMap = new Map<
    string,
    {
      exam: string;
      partId: string;
      earned: number;
      possible: number;
      weightedEarned: number;
      weightedPossible: number;
      allHavePointsPerItem: boolean;
    }
  >();

  const sectionTitleLookup = new Map<string, string>();
  const sectionPointsLookup = new Map<string, number | undefined>();
  const blueprintCache = new Map<string, ExamBlueprint | undefined>();
  const registerBlueprint = (examId: string, bp: ExamBlueprint | undefined) => {
    blueprintCache.set(examId, bp);
    if (!bp) return;
    for (const part of bp.parts) {
      for (const sec of part.sections) {
        sectionTitleLookup.set(`${examId}:${sec.id}`, sec.titleTh);
        sectionPointsLookup.set(`${examId}:${sec.id}`, sec.pointsPerItem);
      }
    }
  };

  if (primaryBlueprint) {
    registerBlueprint(primaryBlueprint.exam, primaryBlueprint);
  }
  for (const q of questions) {
    if (!blueprintCache.has(q.exam)) {
      registerBlueprint(q.exam, getBlueprint(q.exam));
    }
  }

  for (const q of questions) {
    const qBp = blueprintCache.get(q.exam);
    const qPenalty = qBp?.linkageScoring?.wrongCodePenaltyRatio ?? wrongCodePenaltyRatio;
    const ans = session.answers[q.id];
    const itemCount = countQuestionItems(q);
    totalItemCount += itemCount;
    answeredCount += countAnsweredItems(q, ans);
    const itemResult = scoreQuestion(q, ans, { wrongCodePenaltyRatio: qPenalty });
    itemScores[q.id] = itemResult;
    rawEarned += itemResult.earned;
    rawPossible += itemResult.possible;

    const secKey = `${q.exam}:${q.section}`;
    const pointsPerItem = sectionPointsLookup.get(secKey);
    const hasPointsPerItem = typeof pointsPerItem === 'number' && pointsPerItem > 0;
    const itemWeightedPossible = hasPointsPerItem ? itemCount * pointsPerItem : itemResult.possible;
    const itemWeightedEarned = hasPointsPerItem
      ? itemResult.possible > 0
        ? (itemResult.earned / itemResult.possible) * itemWeightedPossible
        : 0
      : itemResult.earned;

    const partKey = `${q.exam}::${q.part}`;
    const partEntry = partMap.get(partKey) ?? {
      exam: q.exam,
      partId: q.part,
      earned: 0,
      possible: 0,
      weightedEarned: 0,
      weightedPossible: 0,
      allHavePointsPerItem: true,
    };
    partEntry.earned += itemResult.earned;
    partEntry.possible += itemResult.possible;
    partEntry.weightedEarned += itemWeightedEarned;
    partEntry.weightedPossible += itemWeightedPossible;
    partEntry.allHavePointsPerItem = partEntry.allHavePointsPerItem && hasPointsPerItem;
    partMap.set(partKey, partEntry);

    const elapsedMs = session.perItemMs[q.id] ?? 0;
    const secEntry = sectionMap.get(secKey) ?? {
      sectionId: q.section,
      titleTh: sectionTitleLookup.get(secKey) ?? q.section,
      earned: 0,
      possible: 0,
      correctCount: 0,
      totalCount: 0,
      totalMs: 0,
    };
    secEntry.earned += hasPointsPerItem ? itemWeightedEarned : itemResult.earned;
    secEntry.possible += hasPointsPerItem ? itemWeightedPossible : itemResult.possible;
    if (q.type === 'passage-group') {
      const subAnswers = ans?.kind === 'passage' ? ans.subAnswers : {};
      secEntry.correctCount += q.subQuestions.filter((sub) =>
        isSubQuestionFullCredit(sub, subAnswers[sub.id]),
      ).length;
    } else {
      secEntry.correctCount += itemResult.isFullCredit ? 1 : 0;
    }
    secEntry.totalCount += itemCount;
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
    topicEntry.earned += hasPointsPerItem ? itemWeightedEarned : itemResult.earned;
    topicEntry.possible += hasPointsPerItem ? itemWeightedPossible : itemResult.possible;
    topicEntry.count += itemCount;
    topicMap.set(topicKey, topicEntry);
  }

  const getPartRatio = (entry: {
    earned: number;
    possible: number;
    weightedEarned: number;
    weightedPossible: number;
    allHavePointsPerItem: boolean;
  }): number => {
    if (entry.allHavePointsPerItem && entry.weightedPossible > 0) {
      return entry.weightedEarned / entry.weightedPossible;
    }
    return entry.possible > 0 ? entry.earned / entry.possible : 0;
  };

  // Compute properly weighted official score & ratio:
  // - combined-mock: sum each exam's part.maxScore-weighted score (e.g. TGAT1 100 + TGAT2 100 + TGAT3 100 = 300)
  // - mock: weight each part present by its blueprint part.maxScore (and section pointsPerItem inside each part when present)
  // - custom-mock: weight each question equally (mean of earned/possible) so mixed weights don't skew
  let officialScore = 0;
  let officialMaxScore = 100;
  let ratio = rawPossible > 0 ? rawEarned / rawPossible : 0;

  if (isCombined) {
    let totalWeightedEarned = 0;
    let totalWeightedMax = 0;
    const examsPresent = new Set(questions.map((q) => q.exam));
    for (const examId of examsPresent) {
      const bp = blueprintCache.get(examId);
      if (bp) {
        for (const p of bp.parts) {
          const entry = partMap.get(`${examId}::${p.id}`);
          if (entry && entry.possible > 0) {
            totalWeightedEarned += getPartRatio(entry) * p.maxScore;
            totalWeightedMax += p.maxScore;
          }
        }
      } else {
        const examQs = questions.filter((q) => q.exam === examId);
        const eEarned = examQs.reduce((s, q) => s + (itemScores[q.id]?.earned ?? 0), 0);
        const ePoss = examQs.reduce((s, q) => s + (itemScores[q.id]?.possible ?? 0), 0);
        if (ePoss > 0) {
          totalWeightedEarned += (eEarned / ePoss) * 100;
          totalWeightedMax += 100;
        }
      }
    }
    officialMaxScore = totalWeightedMax > 0 ? totalWeightedMax : 300;
    ratio = totalWeightedMax > 0 ? totalWeightedEarned / totalWeightedMax : 0;
    officialScore = Number(totalWeightedEarned.toFixed(2));
  } else if (session.mode === 'custom-mock' && questions.length > 0) {
    const sumNorm = questions.reduce((s, q) => {
      const r = itemScores[q.id];
      return s + (r && r.possible > 0 ? r.earned / r.possible : 0);
    }, 0);
    ratio = sumNorm / questions.length;
    officialMaxScore = primaryBlueprint?.maxScore ?? 100;
    officialScore = Number((ratio * officialMaxScore).toFixed(2));
  } else if (primaryBlueprint) {
    if (session.partId) {
      const part = primaryBlueprint.parts.find((p) => p.id === session.partId);
      const entry = partMap.get(`${primaryBlueprint.exam}::${session.partId}`);
      officialMaxScore = part?.maxScore ?? 100;
      ratio = entry ? getPartRatio(entry) : ratio;
      officialScore = Number((ratio * officialMaxScore).toFixed(2));
    } else {
      let weightedEarned = 0;
      let weightedMax = 0;
      for (const p of primaryBlueprint.parts) {
        const entry = partMap.get(`${primaryBlueprint.exam}::${p.id}`);
        if (entry && entry.possible > 0) {
          weightedEarned += getPartRatio(entry) * p.maxScore;
          weightedMax += p.maxScore;
        }
      }
      if (weightedMax > 0) {
        officialMaxScore = weightedMax;
        ratio = weightedEarned / weightedMax;
        officialScore = Number(weightedEarned.toFixed(2));
      } else {
        officialMaxScore = primaryBlueprint.maxScore;
        officialScore = Number((ratio * officialMaxScore).toFixed(2));
      }
    }
  } else {
    officialScore = Number((ratio * officialMaxScore).toFixed(2));
  }

  const scaled100 = Number((ratio * 100).toFixed(2));

  let weightedQuotaScore: ScoreSummary['weightedQuotaScore'];
  if (primaryBlueprint?.officialScaleWeight) {
    const activePart = session.partId
      ? primaryBlueprint.parts.find((p) => p.id === session.partId)
      : undefined;
    const partRatio = activePart
      ? activePart.maxScore / primaryBlueprint.maxScore
      : officialMaxScore / primaryBlueprint.maxScore;
    const quotaMax = primaryBlueprint.officialScaleWeight.maxWeightedScore * partRatio;
    weightedQuotaScore = {
      labelTh: primaryBlueprint.officialScaleWeight.labelTh,
      score: Number((ratio * quotaMax).toFixed(2)),
      maxScore: Number(quotaMax.toFixed(2)),
    };
  }

  // Estimated T-Score & percentile from historical TCAS benchmarks
  let estimatedTScore: ScoreSummary['estimatedTScore'];
  const benchmarkKey = isCombined ? 'tgat-combined' : session.exam;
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
    totalItemCount > 0 ? Number((totalElapsedSec / totalItemCount).toFixed(1)) : 0;

  const sectionBreakdown: SectionScoreBreakdown[] = Array.from(sectionMap.values()).map((val) => ({
    sectionId: val.sectionId,
    sectionTitleTh: val.titleTh,
    earned: Number(val.earned.toFixed(2)),
    possible: Number(val.possible.toFixed(2)),
    scaled100: val.possible > 0 ? Number(((val.earned / val.possible) * 100).toFixed(1)) : 0,
    correctCount: val.correctCount,
    totalCount: val.totalCount,
    avgSecondsPerItem:
      val.totalCount > 0 ? Number((val.totalMs / 1000 / val.totalCount).toFixed(1)) : 0,
  }));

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
    totalQuestions: totalItemCount,
    sectionBreakdown,
    topicBreakdown,
    itemScores,
  };
}
