import { describe, expect, it } from 'vitest';
import { EXAM_REGISTRY, loadExamContent, loadExamLessons } from '@/data/registry';
import { MOCK_CATALOG } from '@/data/mockCatalog';
import { createCombinedTgatSession, createMockSession } from '@/engine/session';
import { countQuestionItems, scoreExamSession } from '@/engine/scoring';
import type { Question, QuestionAnswer } from '@/lib/schema';

function correctAnswer(q: Question): QuestionAnswer {
  if (q.type === 'mcq' || q.type === 'figure-mcq') {
    return { kind: 'single', choiceId: q.answer };
  }
  if (q.type === 'weighted-sjt') {
    if (q.multiSelect && q.correctChoiceIds) {
      return { kind: 'multi', choiceIds: [...q.correctChoiceIds] };
    }
    return { kind: 'single', choiceId: q.bestChoiceId };
  }
  if (q.type === 'passage-group') {
    const subAnswers: Record<string, string> = {};
    for (const sub of q.subQuestions) {
      if (sub.answer) {
        subAnswers[sub.id] = sub.answer;
      } else if (sub.weights) {
        const best = Object.entries(sub.weights).sort((a, b) => b[1] - a[1])[0]?.[0];
        if (best) subAnswers[sub.id] = best;
      }
    }
    return { kind: 'passage', subAnswers };
  }
  if (q.type === 'numeric-input') {
    return { kind: 'numeric', raw: String(q.answerValue), value: q.answerValue };
  }
  if (q.type === 'complex-mcq') {
    const choices: Record<string, 'yes' | 'no'> = {};
    for (const st of q.statements) {
      choices[st.id] = st.answer;
    }
    return { kind: 'complex', choices };
  }
  return { kind: 'linkage', links: q.answerKey };
}

describe('Real content vs blueprints', () => {
  it('every full mock matches its blueprint section counts, choice counts, types, and mockSetId', async () => {
    const loaded = await Promise.all(
      EXAM_REGISTRY.map(async (entry) => {
        const [pack, lessonsOnly] = await Promise.all([
          loadExamContent(entry.exam),
          loadExamLessons(entry.exam),
        ]);
        return { entry, pack, lessonsOnly };
      }),
    );

    for (const { entry, pack, lessonsOnly } of loaded) {
      const bp = entry.blueprint;
      expect(Object.keys(pack.mocks).length, `${entry.exam} mock count`).toBeGreaterThanOrEqual(1);

      const catalog = MOCK_CATALOG.filter((m) => m.exam === entry.exam);
      expect(catalog.map((m) => m.id).sort(), `${entry.exam} catalog ids`).toEqual(
        Object.keys(pack.mocks).sort(),
      );
      for (const entryMeta of catalog) {
        expect(pack.mocks[entryMeta.id]?.titleTh).toBe(entryMeta.titleTh);
        expect(pack.mocks[entryMeta.id]?.descriptionTh).toBe(entryMeta.descriptionTh);
      }

      expect(lessonsOnly.map((l) => l.id)).toEqual(pack.lessons.map((l) => l.id));

      for (const [mockId, mock] of Object.entries(pack.mocks)) {
        const totalItems = mock.questions.reduce((sum, q) => sum + countQuestionItems(q), 0);
        if (bp.coverageReady) {
          expect(totalItems, `${entry.exam}/${mockId} total items`).toBe(bp.totalItems);
        } else {
          expect(totalItems, `${entry.exam}/${mockId} seed items`).toBeGreaterThan(0);
        }

        const ids = new Set<string>();
        for (const q of mock.questions) {
          expect(q.pool, q.id).toBe('mock');
          expect(q.mockSetId, q.id).toBe(mockId);
          expect(ids.has(q.id), q.id).toBe(false);
          ids.add(q.id);

          const part = bp.parts.find((p) => p.id === q.part);
          expect(part, `${q.id} part ${q.part}`).toBeTruthy();
          const sec = part?.sections.find((s) => s.id === q.section);
          expect(sec, `${q.id} section ${q.section}`).toBeTruthy();
          if (!sec) continue;

          if (sec.scoringMode === 'mcq') {
            expect(['mcq', 'figure-mcq', 'passage-group'], q.id).toContain(q.type);
          } else {
            expect(q.type, q.id).toBe(sec.scoringMode);
          }
          if (q.type === 'mcq' || q.type === 'figure-mcq' || q.type === 'weighted-sjt') {
            expect(q.choices.length, `${q.id} choices`).toBe(sec.choiceCount);
          }
          if (q.type === 'passage-group') {
            for (const sub of q.subQuestions) {
              expect(sub.choices.length, `${q.id}/${sub.id} choices`).toBe(sec.choiceCount);
            }
          }
        }

        if (bp.coverageReady) {
          for (const part of bp.parts) {
            for (const sec of part.sections) {
              const count = mock.questions
                .filter((q) => q.part === part.id && q.section === sec.id)
                .reduce((sum, q) => sum + countQuestionItems(q), 0);
              expect(count, `${entry.exam}/${mockId}/${sec.id}`).toBe(sec.itemCount);
            }
          }
        }
      }
    }
  }, 20_000);

  it('scores every full mock at 100% when all answers are correct', async () => {
    const loaded = await Promise.all(
      EXAM_REGISTRY.map(async (entry) => ({
        entry,
        pack: await loadExamContent(entry.exam),
      })),
    );

    for (const { entry, pack } of loaded) {
      const bp = entry.blueprint;
      const mock = Object.values(pack.mocks)[0]!;
      const answers: Record<string, QuestionAnswer> = {};
      for (const q of mock.questions) answers[q.id] = correctAnswer(q);

      const session = createMockSession({
        blueprint: bp,
        titleTh: mock.titleTh,
        questions: mock.questions,
        mockSetId: mock.id,
        mode: 'mock',
      });
      const summary = scoreExamSession(
        {
          ...session,
          status: 'completed',
          answers,
          completedAt: session.startedAt + 1000,
          lastSavedAt: session.startedAt + 1000,
        },
        mock.questions,
        bp,
      );
      expect(summary.officialScore, entry.exam).toBe(bp.maxScore);
      expect(summary.officialMaxScore, entry.exam).toBe(bp.maxScore);
      expect(summary.scaled100, entry.exam).toBe(100);
      const expectedItems = bp.coverageReady
        ? bp.totalItems
        : mock.questions.reduce((sum, q) => sum + countQuestionItems(q), 0);
      expect(summary.answeredCount, entry.exam).toBe(expectedItems);
      expect(summary.totalQuestions, entry.exam).toBe(expectedItems);
      if (entry.exam === 'tpat1') {
        expect(summary.weightedQuotaScore?.score).toBe(30);
        expect(summary.weightedQuotaScore?.maxScore).toBe(30);
      }
    }
  }, 20_000);

  it('scores the combined TGAT mock out of 300 when fully correct', async () => {
    const packs = await Promise.all(
      ['tgat1', 'tgat2', 'tgat3'].map((exam) => loadExamContent(exam)),
    );
    const { session, questions } = createCombinedTgatSession(packs, 'TGAT Combined');
    const answers: Record<string, QuestionAnswer> = {};
    for (const q of questions) answers[q.id] = correctAnswer(q);

    const summary = scoreExamSession(
      {
        ...session,
        status: 'completed',
        answers,
        completedAt: session.startedAt + 1000,
        lastSavedAt: session.startedAt + 1000,
      },
      questions,
    );
    expect(summary.officialMaxScore).toBe(300);
    expect(summary.officialScore).toBe(300);
    expect(summary.scaled100).toBe(100);
    expect(summary.totalQuestions).toBe(200);
    expect(summary.answeredCount).toBe(200);
  });
});
