import type { ExamContentPack } from '../../data/registry';
import { alevelSocLessons } from './lessons';
import { alevelSocMock1 } from './mocks/mock1';
import { alevelSocPractice } from './practice';

export const alevelSocPack: ExamContentPack = {
  exam: 'alevel-soc',
  practice: alevelSocPractice,
  mocks: {
    'alevel-soc-mock-1': alevelSocMock1,
  },
  lessons: alevelSocLessons,
};
