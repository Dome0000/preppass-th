import type { ExamContentPack } from '../../data/registry';
import { alevelThaiLessons } from './lessons';
import { alevelThaiMock1 } from './mocks/mock1';
import { alevelThaiPractice } from './practice';

export const alevelThaiPack: ExamContentPack = {
  exam: 'alevel-thai',
  practice: alevelThaiPractice,
  mocks: {
    'alevel-thai-mock-1': alevelThaiMock1,
  },
  lessons: alevelThaiLessons,
};
