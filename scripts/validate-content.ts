import { EXAM_REGISTRY, loadExamContent } from '../src/data/registry';
import {
  ExamBlueprintSchema,
  LessonSchema,
  QuestionSchema,
  type ExamBlueprint,
  type Question,
} from '../src/lib/schema';

const strictCoverage = process.argv.includes('--strict-coverage');

function countQuestionItems(q: Question): number {
  if (q.type === 'passage-group') return q.subQuestions.length;
  return 1;
}

function validateQuestionSemantics(q: Question, blueprint: ExamBlueprint, errors: string[]): void {
  const part = blueprint.parts.find((p) => p.id === q.part);
  if (!part) {
    errors.push(`[${q.id}] Unknown part "${q.part}" for exam "${q.exam}"`);
    return;
  }
  const section = part.sections.find((s) => s.id === q.section);
  if (!section) {
    errors.push(`[${q.id}] Unknown section "${q.section}" in part "${q.part}"`);
  }

  if (q.pool === 'mock' && !q.mockSetId) {
    errors.push(`[${q.id}] Mock pool question must specify mockSetId`);
  }

  if (q.type === 'mcq' || q.type === 'figure-mcq') {
    const choiceIds = new Set(q.choices.map((c) => c.id));
    if (choiceIds.size !== q.choices.length) {
      errors.push(`[${q.id}] Duplicate choice IDs`);
    }
    if (!choiceIds.has(q.answer)) {
      errors.push(`[${q.id}] Answer "${q.answer}" not found in choices`);
    }
    if (q.type === 'figure-mcq') {
      if (!q.figureSvg.includes('<svg') || q.figureSvg.toLowerCase().includes('<script')) {
        errors.push(`[${q.id}] Invalid or unsafe figureSvg`);
      }
    }
    for (const c of q.choices) {
      if (c.svg && (!c.svg.includes('<svg') || c.svg.toLowerCase().includes('<script'))) {
        errors.push(`[${q.id}] Invalid or unsafe SVG in choice "${c.id}"`);
      }
    }
  } else if (q.type === 'weighted-sjt') {
    const choiceIds = new Set(q.choices.map((c) => c.id));
    if (!choiceIds.has(q.bestChoiceId)) {
      errors.push(`[${q.id}] bestChoiceId "${q.bestChoiceId}" not in choices`);
    }
    for (const cid of choiceIds) {
      if (typeof q.weights[cid] !== 'number') {
        errors.push(`[${q.id}] Missing numeric weight for choice "${cid}"`);
      } else if (q.weights[cid] > q.maxWeight) {
        errors.push(`[${q.id}] Weight for "${cid}" exceeds maxWeight (${q.maxWeight})`);
      }
    }
    if (q.multiSelect) {
      if (!q.correctChoiceIds || q.correctChoiceIds.length === 0) {
        errors.push(`[${q.id}] multiSelect weighted-sjt requires correctChoiceIds`);
      } else {
        for (const cid of q.correctChoiceIds) {
          if (!choiceIds.has(cid)) {
            errors.push(`[${q.id}] correctChoiceId "${cid}" not in choices`);
          }
        }
      }
    }
  } else if (q.type === 'passage-group') {
    const subIds = new Set<string>();
    for (const sub of q.subQuestions) {
      if (subIds.has(sub.id)) {
        errors.push(`[${q.id}] Duplicate subQuestion ID "${sub.id}"`);
      }
      subIds.add(sub.id);
      const choiceIds = new Set(sub.choices.map((c) => c.id));
      if (sub.answer && !choiceIds.has(sub.answer)) {
        errors.push(`[${q.id}/${sub.id}] Answer "${sub.answer}" not in choices`);
      }
      if (!sub.answer && !sub.weights) {
        errors.push(`[${q.id}/${sub.id}] SubQuestion must specify answer or weights`);
      }
    }
  } else if (q.type === 'linkage') {
    const codes = new Set(q.statements.map((s) => s.code));
    if (codes.size !== q.statements.length) {
      errors.push(`[${q.id}] Duplicate statement codes in linkage item`);
    }
    for (const st of q.statements) {
      const links = q.answerKey[st.code];
      if (!links || links.length === 0) {
        errors.push(`[${q.id}] Missing answerKey entry for statement "${st.code}"`);
        continue;
      }
      const seen = new Set<string>();
      for (const link of links) {
        const key = `${link.target}${link.relation}`;
        if (seen.has(key)) {
          errors.push(`[${q.id}] Duplicate link "${key}" for statement "${st.code}"`);
        }
        seen.add(key);
        if (link.target === '99') {
          if (link.relation !== 'H') {
            errors.push(`[${q.id}] Target 99 must use relation "H" on statement "${st.code}"`);
          }
          if (links.length > 1) {
            errors.push(`[${q.id}] Statement "${st.code}" cannot mix 99H with other links`);
          }
        } else {
          if (link.relation === 'H') {
            errors.push(`[${q.id}] Relation "H" is only valid with target "99" on "${st.code}"`);
          }
          if (link.target === st.code) {
            errors.push(`[${q.id}] Self-link not allowed on statement "${st.code}"`);
          }
          if (!codes.has(link.target)) {
            errors.push(`[${q.id}] Target "${link.target}" does not exist in statements`);
          }
        }
      }
    }
  } else if (q.type === 'numeric-input') {
    const min = q.minValue ?? 0;
    const max = q.maxValue ?? 9999.99;
    if (q.answerValue < 0 || q.answerValue > 9999.99) {
      errors.push(`[${q.id}] numeric-input answerValue (${q.answerValue}) must be in 0–9999.99`);
    }
    if (q.answerValue < min || q.answerValue > max) {
      errors.push(
        `[${q.id}] numeric-input answerValue (${q.answerValue}) outside [${min}, ${max}]`,
      );
    }
    if (q.figureSvg) {
      if (!q.figureSvg.includes('<svg') || q.figureSvg.toLowerCase().includes('<script')) {
        errors.push(`[${q.id}] Invalid or unsafe figureSvg`);
      }
      if (!q.figureAltTh) {
        errors.push(`[${q.id}] figureSvg requires figureAltTh for accessibility`);
      }
    }
  } else if (q.type === 'complex-mcq') {
    const stIds = new Set(q.statements.map((s) => s.id));
    if (stIds.size !== 3) {
      errors.push(`[${q.id}] complex-mcq must have 3 statements with unique IDs`);
    }
    if (q.figureSvg) {
      if (!q.figureSvg.includes('<svg') || q.figureSvg.toLowerCase().includes('<script')) {
        errors.push(`[${q.id}] Invalid or unsafe figureSvg`);
      }
      if (!q.figureAltTh) {
        errors.push(`[${q.id}] figureSvg requires figureAltTh for accessibility`);
      }
    }
  }
}

async function main(): Promise<void> {
  const errors: string[] = [];
  const warnings: string[] = [];
  const globalIds = new Set<string>();

  console.log('=== PrepPass TH Content & Blueprint Validator ===');

  for (const entry of EXAM_REGISTRY) {
    const bpResult = ExamBlueprintSchema.safeParse(entry.blueprint);
    if (!bpResult.success) {
      errors.push(`[Blueprint:${entry.exam}] ${bpResult.error.message}`);
      continue;
    }
    const bp = bpResult.data;
    const sumSectionItems = bp.parts.reduce(
      (acc, p) => acc + p.sections.reduce((sAcc, s) => sAcc + s.itemCount, 0),
      0,
    );
    if (sumSectionItems !== bp.totalItems) {
      errors.push(
        `[Blueprint:${bp.exam}] totalItems (${bp.totalItems}) !== sum of section itemCounts (${sumSectionItems})`,
      );
    }
    const anyPointsPerItem = bp.parts.some((p) =>
      p.sections.some((s) => typeof s.pointsPerItem === 'number'),
    );
    if (anyPointsPerItem) {
      let totalWeightedPts = 0;
      for (const part of bp.parts) {
        const partPts = part.sections.reduce(
          (acc, s) => acc + s.itemCount * (s.pointsPerItem ?? 0),
          0,
        );
        if (Math.abs(partPts - part.maxScore) > 1e-6) {
          errors.push(
            `[Blueprint:${bp.exam}/${part.id}] sum(itemCount * pointsPerItem) = ${partPts} !== part.maxScore (${part.maxScore})`,
          );
        }
        totalWeightedPts += partPts;
      }
      if (Math.abs(totalWeightedPts - bp.maxScore) > 1e-6) {
        errors.push(
          `[Blueprint:${bp.exam}] total pointsPerItem sum (${totalWeightedPts}) !== maxScore (${bp.maxScore})`,
        );
      }
    }

    const pack = await loadExamContent(entry.exam);
    const mockQuestions = Object.values(pack.mocks).flatMap((m) => m.questions);
    const allQuestions = [...pack.practice, ...mockQuestions];
    const examQuestionIds = new Set<string>();

    for (const rawQ of allQuestions) {
      const qResult = QuestionSchema.safeParse(rawQ);
      if (!qResult.success) {
        errors.push(`[Question:${rawQ.id ?? 'unknown'}] ${qResult.error.message}`);
        continue;
      }
      const q = qResult.data;
      if (q.exam !== entry.exam) {
        errors.push(`[${q.id}] Exam mismatch: "${q.exam}" inside "${entry.exam}" pack`);
      }
      if (globalIds.has(q.id)) {
        errors.push(`[${q.id}] Duplicate question ID across content packs`);
      }
      globalIds.add(q.id);
      examQuestionIds.add(q.id);
      validateQuestionSemantics(q, bp, errors);
    }

    // Validate lessons
    const lessonIds = new Set<string>();
    for (const rawLesson of pack.lessons) {
      const lResult = LessonSchema.safeParse(rawLesson);
      if (!lResult.success) {
        errors.push(`[Lesson:${rawLesson.id ?? 'unknown'}] ${lResult.error.message}`);
        continue;
      }
      const lesson = lResult.data;
      if (lessonIds.has(lesson.id)) {
        errors.push(`[Lesson:${lesson.id}] Duplicate lesson ID`);
      }
      lessonIds.add(lesson.id);
      for (const qId of lesson.checkQuizIds) {
        if (!examQuestionIds.has(qId)) {
          errors.push(`[Lesson:${lesson.id}] checkQuizId "${qId}" not found in "${entry.exam}"`);
        }
      }
    }

    // Coverage & difficulty mix summary
    const practiceCount = pack.practice.reduce((acc, q) => acc + countQuestionItems(q), 0);
    const mockCount = mockQuestions.reduce((acc, q) => acc + countQuestionItems(q), 0);
    const easy = allQuestions.filter((q) => q.difficulty <= 2).length;
    const med = allQuestions.filter((q) => q.difficulty === 3).length;
    const hard = allQuestions.filter((q) => q.difficulty >= 4).length;
    const total = allQuestions.length;

    const mixStr =
      total > 0
        ? `${Math.round((easy / total) * 100)}%E / ${Math.round((med / total) * 100)}%M / ${Math.round((hard / total) * 100)}%H`
        : 'empty';

    console.log(
      `- ${bp.code.padEnd(6)} | practice: ${String(practiceCount).padStart(3)} items | mocks: ${String(mockCount).padStart(3)} items (${Object.keys(pack.mocks).length} sets) | lessons: ${pack.lessons.length} | mix: ${mixStr}`,
    );

    const enforceCoverage = strictCoverage || bp.coverageReady;
    if (enforceCoverage) {
      if (Object.keys(pack.mocks).length === 0) {
        errors.push(`[Coverage:${bp.exam}] Missing at least 1 full-length mock`);
      }
      for (const [mockId, mockSet] of Object.entries(pack.mocks)) {
        for (const part of bp.parts) {
          for (const sec of part.sections) {
            const count = mockSet.questions
              .filter((q) => q.part === part.id && q.section === sec.id)
              .reduce((acc, q) => acc + countQuestionItems(q), 0);
            if (count !== sec.itemCount) {
              errors.push(
                `[Coverage:${bp.exam}/${mockId}] Section "${sec.id}" has ${count}/${sec.itemCount} items`,
              );
            }
          }
        }
      }
      for (const part of bp.parts) {
        for (const sec of part.sections) {
          for (const sub of sec.subtopics) {
            const count = pack.practice
              .filter((q) => q.section === sec.id && q.subtopic === sub.id)
              .reduce((acc, q) => acc + countQuestionItems(q), 0);
            if (count < sub.targetPracticeCount) {
              errors.push(
                `[Coverage:${bp.exam}] Subtopic "${sub.id}" has ${count}/${sub.targetPracticeCount} practice items`,
              );
            }
          }
        }
      }
    } else if (total === 0) {
      warnings.push(`[${bp.code}] Seed content not populated yet (coverageReady=false)`);
    }
  }

  if (warnings.length > 0) {
    console.log('\nWarnings:');
    for (const w of warnings) console.log(`  ⚠ ${w}`);
  }

  if (errors.length > 0) {
    console.error(`\nValidation FAILED with ${errors.length} error(s):`);
    for (const e of errors) console.error(`  ✖ ${e}`);
    process.exit(1);
  }

  console.log('\nContent validation PASSED.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
