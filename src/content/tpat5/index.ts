import type { ExamContentPack } from '../../data/registry';
import { tpat5Lessons } from './lessons';
import { tpat5Mock1 } from './mocks/mock1';
import { tpat5PracticeQuestions } from './practice';

export const tpat5Pack: ExamContentPack = {
  exam: 'tpat5',
  practice: tpat5PracticeQuestions,
  mocks: {
    'tpat5-mock-1': tpat5Mock1,
  },
  lessons: tpat5Lessons,
};
