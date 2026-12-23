import { describe, expect, it } from 'vitest';
import { EXAM_REGISTRY } from '@/data/registry';
import { ExamBlueprintSchema } from '@/lib/schema';

describe('Exam Blueprints', () => {
  it('validates all 5 Phase 1 blueprints against ExamBlueprintSchema', () => {
    expect(EXAM_REGISTRY).toHaveLength(5);
    for (const entry of EXAM_REGISTRY) {
      const parsed = ExamBlueprintSchema.safeParse(entry.blueprint);
      expect(parsed.success, `Blueprint ${entry.exam} should be valid`).toBe(true);
      const sum = entry.blueprint.parts.reduce(
        (acc, p) => acc + p.sections.reduce((sAcc, s) => sAcc + s.itemCount, 0),
        0,
      );
      expect(sum).toBe(entry.blueprint.totalItems);
    }
  });
});
