import type { ExamContentPack } from '../../data/registry';
import { alevelChemLessons } from './lessons';
import { alevelChemMock1 } from './mocks/mock1';
import { alevelChemPractice } from './practice';

export const alevelChemPack: ExamContentPack = {
  exam: 'alevel-chem',
  practice: alevelChemPractice,
  mocks: {
    'alevel-chem-mock-1': alevelChemMock1,
  },
  lessons: alevelChemLessons,
};
