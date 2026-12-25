import type { ExamContentPack } from '../../data/registry';
import { alevelSciLessons } from './lessons';
import { alevelSciMock1 } from './mocks/mock1';
import { alevelSciPractice } from './practice';

export const alevelSciPack: ExamContentPack = {
  exam: 'alevel-sci',
  practice: alevelSciPractice,
  mocks: {
    'alevel-sci-mock-1': alevelSciMock1,
  },
  lessons: alevelSciLessons,
};
