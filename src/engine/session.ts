import type { ExamContentPack } from '@/data/registry';
import type { ExamBlueprint, ExamId, ExamSessionRecord, Question } from '@/lib/schema';
import { generateId } from '@/lib/utils';

export function createMockSession(params: {
  blueprint: ExamBlueprint;
  titleTh: string;
  questions: Question[];
  mockSetId?: string;
  partId?: string;
  timeLimitMin?: number;
  mode?: ExamSessionRecord['mode'];
  nowMs?: number;
}): ExamSessionRecord {
  const now = params.nowMs ?? Date.now();
  const part = params.partId
    ? params.blueprint.parts.find((p) => p.id === params.partId)
    : undefined;
  const timeMin = params.timeLimitMin ?? part?.timeLimitMin ?? params.blueprint.totalTimeMin;
  const timeLimitSec = Math.max(60, Math.round(timeMin * 60));

  return {
    id: generateId('sess'),
    exam: params.blueprint.exam,
    titleTh: params.titleTh,
    mode: params.mode ?? 'mock',
    partId: params.partId,
    mockSetId: params.mockSetId,
    status: 'in_progress',
    questionIds: params.questions.map((q) => q.id),
    currentIndex: 0,
    answers: {},
    flaggedIds: [],
    timeLimitSec,
    remainingSec: timeLimitSec,
    startedAt: now,
    lastSavedAt: now,
    perItemMs: {},
  };
}

export function createCombinedTgatSession(
  packs: ExamContentPack[],
  titleTh: string,
  nowMs: number = Date.now(),
): { session: ExamSessionRecord; questions: Question[] } {
  const orderedExams: ExamId[] = ['tgat1', 'tgat2', 'tgat3'];
  const questions: Question[] = [];
  for (const exam of orderedExams) {
    const pack = packs.find((p) => p.exam === exam);
    if (!pack) continue;
    const firstMock = Object.values(pack.mocks)[0];
    if (firstMock && firstMock.questions.length > 0) {
      questions.push(...firstMock.questions);
    } else {
      questions.push(...pack.practice);
    }
  }

  const timeLimitSec = 180 * 60;
  const session: ExamSessionRecord = {
    id: generateId('tgat'),
    exam: 'tgat1',
    titleTh,
    mode: 'combined-mock',
    status: 'in_progress',
    questionIds: questions.map((q) => q.id),
    currentIndex: 0,
    answers: {},
    flaggedIds: [],
    timeLimitSec,
    remainingSec: timeLimitSec,
    startedAt: nowMs,
    lastSavedAt: nowMs,
    perItemMs: {},
  };

  return { session, questions };
}

export function sampleCustomQuestions(
  pool: Question[],
  count: number,
  seedFn: () => number = Math.random,
): Question[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(seedFn() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy.slice(0, Math.min(count, copy.length));
}
