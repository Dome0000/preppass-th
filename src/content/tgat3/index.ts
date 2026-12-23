import type { ExamContentPack } from '../../data/registry';
import { tgat3Lessons } from './lessons';
import { tgat3Mock1 } from './mocks/mock1';
import { tgat3PracticeQuestions } from './practice';

export const tgat3Pack: ExamContentPack = {
  exam: 'tgat3',
  practice: tgat3PracticeQuestions,
  mocks: {
    'tgat3-mock-1': tgat3Mock1,
  },
  lessons: tgat3Lessons,
};
