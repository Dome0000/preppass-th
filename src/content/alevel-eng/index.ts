import type { ExamContentPack } from '../../data/registry';
import { alevelEngLessons } from './lessons';
import { alevelEngMock1 } from './mocks/mock1';
import { alevelEngPractice } from './practice';

export const alevelEngPack: ExamContentPack = {
  exam: 'alevel-eng',
  practice: alevelEngPractice,
  mocks: {
    'alevel-eng-mock-1': alevelEngMock1,
  },
  lessons: alevelEngLessons,
};
