import { describe, expect, it } from 'vitest';
import { EXAM_REGISTRY } from '@/data/registry';
import {
  ComplexMcqQuestionSchema,
  ExamBlueprintSchema,
  NumericInputQuestionSchema,
} from '@/lib/schema';

describe('Exam Blueprints (Phase 1 + Phase 2)', () => {
  it('validates all 12 blueprints against ExamBlueprintSchema and checks item/point sums', () => {
    expect(EXAM_REGISTRY).toHaveLength(12);
    for (const entry of EXAM_REGISTRY) {
      const parsed = ExamBlueprintSchema.safeParse(entry.blueprint);
      expect(parsed.success, `Blueprint ${entry.exam} should be valid`).toBe(true);
      const sum = entry.blueprint.parts.reduce(
        (acc, p) => acc + p.sections.reduce((sAcc, s) => sAcc + s.itemCount, 0),
        0,
      );
      expect(sum).toBe(entry.blueprint.totalItems);

      // Verify pointsPerItem totals match maxScore on all weighted A-Level blueprints
      const hasPointsPerItem = entry.blueprint.parts.some((p) =>
        p.sections.some((s) => s.pointsPerItem !== undefined),
      );
      if (hasPointsPerItem) {
        const totalPoints = entry.blueprint.parts.reduce(
          (acc, p) =>
            acc + p.sections.reduce((sAcc, s) => sAcc + s.itemCount * (s.pointsPerItem ?? 0), 0),
          0,
        );
        expect(totalPoints).toBeCloseTo(entry.blueprint.maxScore, 6);
      }
    }
  });
});

describe('Schema v1.1 A-Level Question Types', () => {
  it('accepts valid numeric-input question and rejects out-of-range answers', () => {
    const valid = NumericInputQuestionSchema.safeParse({
      id: 'alevel-math1-test-num-1',
      exam: 'alevel-math1',
      pool: 'practice',
      part: 'part1-math1',
      section: 'math1-numeric',
      topic: 'อนุกรม',
      subtopic: 'numeric-problem-solving',
      difficulty: 3,
      type: 'numeric-input',
      stem: 'จงหาค่า $2.5 + 3.75$',
      answerValue: 6.25,
      explanation: { summary: '$2.5 + 3.75 = 6.25$', distractors: {} },
      tips: ['บวกทีละหลัก'],
      tags: ['math'],
      estimatedSeconds: 60,
      source: 'original',
      version: 1,
    });
    expect(valid.success).toBe(true);

    const negative = NumericInputQuestionSchema.safeParse({
      ...(valid.success ? valid.data : {}),
      answerValue: -1,
    });
    expect(negative.success).toBe(false);

    const overflow = NumericInputQuestionSchema.safeParse({
      ...(valid.success ? valid.data : {}),
      answerValue: 10000,
    });
    expect(overflow.success).toBe(false);
  });

  it('requires exact 3 statements with yes/no answers for complex-mcq', () => {
    const base = {
      id: 'alevel-bio-test-cmp-1',
      exam: 'alevel-bio',
      pool: 'practice',
      part: 'part1-bio',
      section: 'bio-complex',
      topic: 'เซลล์',
      subtopic: 'bio-complex-analysis',
      difficulty: 3,
      type: 'complex-mcq',
      stem: 'พิจารณาข้อความต่อไปนี้',
      statements: [
        { id: '1', text: 'ข้อความ 1', answer: 'yes' },
        { id: '2', text: 'ข้อความ 2', answer: 'no' },
        { id: '3', text: 'ข้อความ 3', answer: 'yes' },
      ],
      explanation: { summary: 'เฉลยรวม', distractors: { '1': 'ใช่', '2': 'ไม่ใช่', '3': 'ใช่' } },
      tips: ['ตรวจทีละข้อ'],
      tags: ['bio'],
      estimatedSeconds: 90,
      source: 'original',
      version: 1,
    };
    expect(ComplexMcqQuestionSchema.safeParse(base).success).toBe(true);
    expect(
      ComplexMcqQuestionSchema.safeParse({
        ...base,
        statements: base.statements.slice(0, 2),
      }).success,
    ).toBe(false);
  });
});
