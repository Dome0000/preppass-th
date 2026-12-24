import { describe, expect, it } from 'vitest';
import { getBlueprint } from '@/data/registry';
import {
  countAnsweredItems,
  countQuestionItems,
  countUnansweredItems,
  scoreExamSession,
  scoreLinkageStatement,
  scoreQuestion,
} from '@/engine/scoring';
import type {
  ExamSessionRecord,
  FigureMcqQuestion,
  LinkageQuestion,
  McqQuestion,
  PassageGroupQuestion,
  WeightedSjtQuestion,
} from '@/lib/schema';

const sampleMcq: McqQuestion = {
  id: 'test-mcq-1',
  exam: 'tgat1',
  pool: 'mock',
  mockSetId: 'm1',
  part: 'speaking',
  section: 'question-response',
  topic: 'Speaking',
  subtopic: 'daily-expressions',
  difficulty: 2,
  type: 'mcq',
  stem: 'Would you mind closing the window?',
  choices: [
    { id: 'A', text: 'Not at all.' },
    { id: 'B', text: 'Yes, I close.' },
    { id: 'C', text: 'Never mind me.' },
    { id: 'D', text: 'You are welcome.' },
  ],
  answer: 'A',
  explanation: { summary: 'Not at all means you do not mind.', distractors: {} },
  tips: [],
  tags: [],
  estimatedSeconds: 45,
  source: 'original',
  version: 1,
};

const sampleWeightedSingle: WeightedSjtQuestion = {
  id: 'test-sjt-1',
  exam: 'tgat3',
  pool: 'mock',
  mockSetId: 'm1',
  part: 'workforce-competencies',
  section: 'value-innovation',
  topic: 'Innovation',
  subtopic: 'design-thinking',
  difficulty: 3,
  type: 'weighted-sjt',
  stem: 'เพื่อนร่วมทีมเสนอไอเดียใหม่ที่ยังไม่มีข้อมูลรองรับ คุณควรทำอย่างไร?',
  choices: [
    { id: 'A', text: 'รับฟังและช่วยกันออกแบบการทดลองเล็ก ๆ' },
    { id: 'B', text: 'รับฟังไว้ก่อนแล้วค่อยตัดสินใจ' },
    { id: 'C', text: 'ปฏิเสธทันทีเพราะเสี่ยง' },
    { id: 'D', text: 'เงียบไม่แสดงความเห็น' },
  ],
  weights: { A: 1, B: 0.75, C: 0.25, D: 0.5 },
  maxWeight: 1,
  bestChoiceId: 'A',
  explanation: { summary: 'A ดีที่สุด', distractors: {} },
  tips: [],
  tags: [],
  estimatedSeconds: 60,
  source: 'original',
  version: 1,
};

const sampleWeightedMulti: WeightedSjtQuestion = {
  ...sampleWeightedSingle,
  id: 'test-sjt-multi',
  multiSelect: true,
  correctChoiceIds: ['A', 'B'],
};

const samplePassage: PassageGroupQuestion = {
  id: 'test-pg-1',
  exam: 'tgat1',
  pool: 'mock',
  mockSetId: 'm1',
  part: 'reading',
  section: 'reading-comprehension',
  topic: 'Reading',
  subtopic: 'main-idea-inference',
  difficulty: 3,
  type: 'passage-group',
  stimulus: { kind: 'passage', body: 'Sample passage text.' },
  subQuestions: [
    {
      id: 'sub-1',
      stem: 'Q1',
      choices: [
        { id: 'A', text: 'A' },
        { id: 'B', text: 'B' },
        { id: 'C', text: 'C' },
        { id: 'D', text: 'D' },
      ],
      answer: 'B',
      explanation: { summary: 'B', distractors: {} },
    },
    {
      id: 'sub-2',
      stem: 'Q2',
      choices: [
        { id: 'A', text: 'A' },
        { id: 'B', text: 'B' },
        { id: 'C', text: 'C' },
        { id: 'D', text: 'D' },
      ],
      answer: 'C',
      explanation: { summary: 'C', distractors: {} },
    },
  ],
  explanation: { summary: 'Passage summary', distractors: {} },
  tips: [],
  tags: [],
  estimatedSeconds: 120,
  source: 'original',
  version: 1,
};

const sampleLinkage: LinkageQuestion = {
  id: 'test-link-1',
  exam: 'tpat1',
  pool: 'mock',
  mockSetId: 'm1',
  part: 'part3-linkage',
  section: 'linkage-passage',
  topic: 'Linkage',
  subtopic: 'linkage-mapping',
  difficulty: 4,
  type: 'linkage',
  passageTitle: 'บทความทดสอบ',
  passageMarked:
    '[[01:ฝุ่น PM2.5]] ก่อให้เกิด [[02:โรคทางเดินหายใจ]] ซึ่งประกอบด้วย [[03:หอบหืด]] และ [[04:การใส่หน้ากาก]] ช่วยลดฝุ่น',
  statements: [
    { code: '01', text: 'ฝุ่น PM2.5' },
    { code: '02', text: 'โรคทางเดินหายใจ' },
    { code: '03', text: 'หอบหืด' },
    { code: '04', text: 'การใส่หน้ากาก' },
  ],
  answerKey: {
    '01': [{ target: '02', relation: 'A' }],
    '02': [{ target: '03', relation: 'D' }],
    '03': [{ target: '99', relation: 'H' }],
    '04': [{ target: '01', relation: 'F' }],
  },
  explanation: { summary: 'อธิบายความเชื่อมโยง', distractors: {} },
  tips: [],
  tags: [],
  estimatedSeconds: 600,
  source: 'original',
  version: 1,
};

describe('Scoring Engine', () => {
  it('scores standard MCQ accurately', () => {
    expect(scoreQuestion(sampleMcq, { kind: 'single', choiceId: 'A' })).toEqual({
      earned: 1,
      possible: 1,
      isFullCredit: true,
    });
    expect(scoreQuestion(sampleMcq, { kind: 'single', choiceId: 'B' })).toEqual({
      earned: 0,
      possible: 1,
      isFullCredit: false,
    });
    expect(scoreQuestion(sampleMcq, undefined).earned).toBe(0);
  });

  it('scores single-choice weighted SJT with partial credit', () => {
    expect(scoreQuestion(sampleWeightedSingle, { kind: 'single', choiceId: 'A' })).toEqual({
      earned: 1,
      possible: 1,
      isFullCredit: true,
    });
    expect(scoreQuestion(sampleWeightedSingle, { kind: 'single', choiceId: 'B' })).toEqual({
      earned: 0.75,
      possible: 1,
      isFullCredit: false,
    });
    expect(scoreQuestion(sampleWeightedSingle, { kind: 'single', choiceId: 'C' }).earned).toBe(
      0.25,
    );
  });

  it('scores multi-select TGAT3 weighted SJT with +partial and -0.25 wrong deduction', () => {
    // Both correct (A, B) -> 1.0
    expect(
      scoreQuestion(sampleWeightedMulti, { kind: 'multi', choiceIds: ['A', 'B'] }).earned,
    ).toBe(1);
    // One correct (A) -> 0.5
    expect(scoreQuestion(sampleWeightedMulti, { kind: 'multi', choiceIds: ['A'] }).earned).toBe(
      0.5,
    );
    // Both correct + 1 wrong (A, B, C) -> 1 - 0.25 = 0.75
    expect(
      scoreQuestion(sampleWeightedMulti, { kind: 'multi', choiceIds: ['A', 'B', 'C'] }).earned,
    ).toBe(0.75);
    // All four (A, B, C, D) -> 1 - 0.5 = 0.5
    expect(
      scoreQuestion(sampleWeightedMulti, { kind: 'multi', choiceIds: ['A', 'B', 'C', 'D'] }).earned,
    ).toBe(0.5);
    // Only wrong (C, D) -> floored at 0
    expect(
      scoreQuestion(sampleWeightedMulti, { kind: 'multi', choiceIds: ['C', 'D'] }).earned,
    ).toBe(0);
  });

  it('scores passage-group across sub-questions', () => {
    const res = scoreQuestion(samplePassage, {
      kind: 'passage',
      subAnswers: { 'sub-1': 'B', 'sub-2': 'A' },
    });
    expect(res).toEqual({ earned: 1, possible: 2, isFullCredit: false });
  });

  it('scores TPAT1 linkage statements with partial credit, 99H, and wrong-code penalty', () => {
    // Perfect match on 2-link statement
    const expectedTwo = [
      { target: '02', relation: 'A' as const },
      { target: '03', relation: 'D' as const },
    ];
    expect(scoreLinkageStatement(expectedTwo, expectedTwo, 0.25)).toBe(1);
    // 1 of 2 matched, no wrong -> 0.5
    expect(scoreLinkageStatement(expectedTwo, [{ target: '02', relation: 'A' }], 0.25)).toBe(0.5);
    // 1 of 2 matched + 1 wrong -> 0.5 - 0.25 = 0.25
    expect(
      scoreLinkageStatement(
        expectedTwo,
        [
          { target: '02', relation: 'A' },
          { target: '04', relation: 'F' },
        ],
        0.25,
      ),
    ).toBe(0.25);
    // 99H exact
    expect(
      scoreLinkageStatement(
        [{ target: '99', relation: 'H' }],
        [{ target: '99', relation: 'H' }],
        0.25,
      ),
    ).toBe(1);
    // 99H wrong when another code included
    expect(
      scoreLinkageStatement(
        [{ target: '99', relation: 'H' }],
        [
          { target: '99', relation: 'H' },
          { target: '01', relation: 'A' },
        ],
        0.25,
      ),
    ).toBe(0);
    // Full question score
    const full = scoreQuestion(sampleLinkage, {
      kind: 'linkage',
      links: sampleLinkage.answerKey,
    });
    expect(full).toEqual({ earned: 4, possible: 4, isFullCredit: true });
  });

  it('computes full session summary including scaled/100, กสพท 30%, and estimated T-score', () => {
    const bp = getBlueprint('tpat1')!;
    const session: ExamSessionRecord = {
      id: 'sess-1',
      exam: 'tpat1',
      titleTh: 'TPAT1 Mock',
      mode: 'mock',
      partId: 'part3-linkage',
      status: 'completed',
      questionIds: [sampleLinkage.id],
      currentIndex: 0,
      answers: {
        [sampleLinkage.id]: {
          kind: 'linkage',
          links: {
            '01': [{ target: '02', relation: 'A' }],
            '02': [{ target: '03', relation: 'D' }],
            '03': [{ target: '99', relation: 'H' }],
            '04': [],
          },
        },
      },
      flaggedIds: [],
      timeLimitSec: 3600,
      remainingSec: 3000,
      startedAt: 1000,
      lastSavedAt: 601000,
      completedAt: 601000,
      perItemMs: { [sampleLinkage.id]: 600_000 },
    };

    const summary = scoreExamSession(session, [sampleLinkage], bp);
    expect(summary.rawEarned).toBe(3);
    expect(summary.rawPossible).toBe(4);
    expect(summary.scaled100).toBe(75);
    expect(summary.officialScore).toBe(75);
    expect(summary.weightedQuotaScore?.score).toBe(7.5);
    expect(summary.weightedQuotaScore?.maxScore).toBe(10);
    expect(summary.estimatedTScore?.tScore).toBeGreaterThan(50);
    expect(summary.estimatedTScore?.percentile).toBeGreaterThan(50);
  });

  it('scores figure-mcq accurately', () => {
    const figQ: FigureMcqQuestion = {
      ...sampleMcq,
      id: 'test-fig-1',
      exam: 'tgat2',
      part: 'critical-thinking',
      section: 'spatial',
      type: 'figure-mcq',
      figureSvg: '<svg viewBox="0 0 10 10"><rect width="10" height="10"/></svg>',
      figureAltTh: 'รูปสี่เหลี่ยม',
    };
    expect(scoreQuestion(figQ, { kind: 'single', choiceId: 'A' })).toEqual({
      earned: 1,
      possible: 1,
      isFullCredit: true,
    });
    expect(scoreQuestion(figQ, { kind: 'single', choiceId: 'C' })).toEqual({
      earned: 0,
      possible: 1,
      isFullCredit: false,
    });
  });

  it('weights TPAT1 full mock parts equally (100/100/100 = 300) regardless of raw point counts', () => {
    const bp = getBlueprint('tpat1')!;
    const p1: McqQuestion = {
      ...sampleMcq,
      id: 't1-p1',
      exam: 'tpat1',
      part: 'part1-reasoning',
      section: 'iq-numerical-logic',
    };
    const p2: WeightedSjtQuestion = {
      ...sampleWeightedSingle,
      id: 't1-p2',
      exam: 'tpat1',
      part: 'part2-ethics',
      section: 'medical-ethics',
      weights: { A: 4, B: 2, C: 1, D: 0 },
      maxWeight: 4,
    };
    const p3: LinkageQuestion = { ...sampleLinkage, id: 't1-p3' };

    const sessionBase: ExamSessionRecord = {
      id: 'sess-tpat1-full',
      exam: 'tpat1',
      titleTh: 'TPAT1 Full Mock',
      mode: 'mock',
      status: 'completed',
      questionIds: [p1.id, p2.id, p3.id],
      currentIndex: 0,
      answers: {},
      flaggedIds: [],
      timeLimitSec: 11700,
      remainingSec: 1000,
      startedAt: 0,
      lastSavedAt: 1000,
      completedAt: 1000,
      perItemMs: {},
    };

    // Only Part 1 right -> exactly 100 / 300 (33.33%), NOT 1/9
    const onlyP1 = scoreExamSession(
      { ...sessionBase, answers: { [p1.id]: { kind: 'single', choiceId: 'A' } } },
      [p1, p2, p3],
      bp,
    );
    expect(onlyP1.officialMaxScore).toBe(300);
    expect(onlyP1.officialScore).toBe(100);
    expect(onlyP1.scaled100).toBe(33.33);
    expect(onlyP1.weightedQuotaScore?.score).toBe(10);
    expect(onlyP1.weightedQuotaScore?.maxScore).toBe(30);

    // Only Part 2 right (maxWeight=4) -> exactly 100 / 300 (33.33%)
    const onlyP2 = scoreExamSession(
      { ...sessionBase, answers: { [p2.id]: { kind: 'single', choiceId: 'A' } } },
      [p1, p2, p3],
      bp,
    );
    expect(onlyP2.officialScore).toBe(100);
    expect(onlyP2.scaled100).toBe(33.33);

    // Only Part 3 right (4 statements) -> exactly 100 / 300 (33.33%)
    const onlyP3 = scoreExamSession(
      { ...sessionBase, answers: { [p3.id]: { kind: 'linkage', links: p3.answerKey } } },
      [p1, p2, p3],
      bp,
    );
    expect(onlyP3.officialScore).toBe(100);
    expect(onlyP3.scaled100).toBe(33.33);
  });

  it('scores combined TGAT mock out of 300 with equal 100-pt exam weighting and Thai section titles', () => {
    const q1: McqQuestion = {
      ...sampleMcq,
      id: 'c-t1',
      exam: 'tgat1',
      part: 'speaking',
      section: 'question-response',
    };
    const q2: McqQuestion = {
      ...sampleMcq,
      id: 'c-t2-a',
      exam: 'tgat2',
      part: 'critical-thinking',
      section: 'verbal',
    };
    const q2b: McqQuestion = {
      ...sampleMcq,
      id: 'c-t2-b',
      exam: 'tgat2',
      part: 'critical-thinking',
      section: 'numerical',
    };
    const q3: WeightedSjtQuestion = {
      ...sampleWeightedSingle,
      id: 'c-t3',
      exam: 'tgat3',
      part: 'workforce-competencies',
      section: 'value-innovation',
    };

    const session: ExamSessionRecord = {
      id: 'tgat-comb-1',
      exam: 'tgat1',
      titleTh: 'TGAT รวม 3 พาร์ต',
      mode: 'combined-mock',
      status: 'completed',
      questionIds: [q1.id, q2.id, q2b.id, q3.id],
      currentIndex: 0,
      answers: {
        // TGAT1 speaking (50 pts max) = 100% -> 50
        [q1.id]: { kind: 'single', choiceId: 'A' },
        // TGAT2 (100 pts max) = 0% -> 0
        // TGAT3 (100 pts max) = 0% -> 0
      },
      flaggedIds: [],
      timeLimitSec: 10800,
      remainingSec: 0,
      startedAt: 0,
      lastSavedAt: 1000,
      completedAt: 1000,
      perItemMs: {},
    };

    const summary = scoreExamSession(session, [q1, q2, q2b, q3]);
    expect(summary.officialMaxScore).toBe(250); // speaking 50 + tgat2 100 + tgat3 100
    expect(summary.officialScore).toBe(50);
    expect(summary.scaled100).toBe(20);
    // Section titles must be resolved from TGAT2 and TGAT3 blueprints (not raw slugs)
    const verbal = summary.sectionBreakdown.find((s) => s.sectionId === 'verbal');
    const innov = summary.sectionBreakdown.find((s) => s.sectionId === 'value-innovation');
    expect(verbal?.sectionTitleTh).toBe('ความสามารถทางภาษา');
    expect(innov?.sectionTitleTh).toBe('การสร้างคุณค่าและนวัตกรรม');
  });

  it('weights custom-mock items equally even when mixing different maxWeights', () => {
    const bp = getBlueprint('tpat1')!;
    const mcq: McqQuestion = {
      ...sampleMcq,
      id: 'cust-mcq',
      exam: 'tpat1',
      part: 'part1-reasoning',
      section: 'iq-numerical-logic',
    };
    const sjt: WeightedSjtQuestion = {
      ...sampleWeightedSingle,
      id: 'cust-sjt',
      exam: 'tpat1',
      part: 'part2-ethics',
      section: 'medical-ethics',
      weights: { A: 4, B: 2, C: 1, D: 0 },
      maxWeight: 4,
    };
    const session: ExamSessionRecord = {
      id: 'sess-cust-1',
      exam: 'tpat1',
      titleTh: 'Custom TPAT1',
      mode: 'custom-mock',
      status: 'completed',
      questionIds: [mcq.id, sjt.id],
      currentIndex: 0,
      answers: { [mcq.id]: { kind: 'single', choiceId: 'A' } },
      flaggedIds: [],
      timeLimitSec: 600,
      remainingSec: 300,
      startedAt: 0,
      lastSavedAt: 1000,
      completedAt: 1000,
      perItemMs: {},
    };
    const summary = scoreExamSession(session, [mcq, sjt], bp);
    expect(summary.scaled100).toBe(50);
    expect(summary.officialScore).toBe(150);
  });

  it('does not produce NaN for multiSelect weighted-sjt with empty correctChoiceIds', () => {
    const emptyMulti: WeightedSjtQuestion = {
      ...sampleWeightedSingle,
      id: 'empty-multi-1',
      multiSelect: true,
      correctChoiceIds: [],
    };
    const res = scoreQuestion(emptyMulti, { kind: 'multi', choiceIds: ['A'] });
    expect(Number.isNaN(res.earned)).toBe(false);
    expect(res.earned).toBe(0);
    expect(res.isFullCredit).toBe(false);
  });

  it('counts grouped passage subquestions and unanswered items as blueprint items', () => {
    const session: ExamSessionRecord = {
      id: 'sess-items-1',
      exam: 'tgat1',
      titleTh: 'TGAT1 Items',
      mode: 'mock',
      status: 'completed',
      questionIds: [samplePassage.id],
      currentIndex: 0,
      answers: {
        [samplePassage.id]: { kind: 'passage', subAnswers: { 'sub-1': 'B' } },
      },
      flaggedIds: [],
      timeLimitSec: 3600,
      remainingSec: 3540,
      startedAt: 0,
      lastSavedAt: 60_000,
      completedAt: 60_000,
      perItemMs: { [samplePassage.id]: 60_000 },
    };

    const summary = scoreExamSession(session, [samplePassage], getBlueprint('tgat1')!);
    // Two blueprint items (sub-questions) even though there is one question object
    expect(summary.totalQuestions).toBe(2);
    expect(summary.answeredCount).toBe(1);
    expect(summary.sectionBreakdown[0].totalCount).toBe(2);
    expect(summary.sectionBreakdown[0].correctCount).toBe(1);
    expect(summary.sectionBreakdown[0].avgSecondsPerItem).toBe(30);
    expect(summary.topicBreakdown[0].count).toBe(2);

    expect(countQuestionItems(samplePassage)).toBe(2);
    const partialAnswer = { kind: 'passage' as const, subAnswers: { 'sub-1': 'B' } };
    expect(countAnsweredItems(samplePassage, partialAnswer)).toBe(1);
    expect(countUnansweredItems(samplePassage, partialAnswer)).toBe(1);
    expect(countUnansweredItems(samplePassage, undefined)).toBe(2);
  });
});
