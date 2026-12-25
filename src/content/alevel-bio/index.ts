import type { ExamContentPack } from '../../data/registry';
import { alevelBioLessons } from './lessons';
import { alevelBioMock1 } from './mocks/mock1';
import { alevelBioPractice } from './practice';

export const alevelBioPack: ExamContentPack = {
  exam: 'alevel-bio',
  practice: alevelBioPractice,
  mocks: {
    'alevel-bio-mock-1': alevelBioMock1,
  },
  lessons: alevelBioLessons,
};
