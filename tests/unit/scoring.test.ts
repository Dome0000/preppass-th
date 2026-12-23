import { describe, expect, it } from 'vitest';
import { getBlueprint } from '@/data/registry';
import { scoreExamSession, scoreLinkageStatement, scoreQuestion } from '@/engine/scoring';
import type {
  ExamSessionRecord,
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
});
