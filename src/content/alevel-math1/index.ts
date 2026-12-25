import type { ExamContentPack } from '../../data/registry';
import { alevelMath1Lessons } from './lessons';
import { alevelMath1Mock1 } from './mocks/mock1';
import { alevelMath1Practice } from './practice';

export const alevelMath1Pack: ExamContentPack = {
  exam: 'alevel-math1',
  practice: alevelMath1Practice,
  mocks: {
    'alevel-math1-mock-1': alevelMath1Mock1,
  },
  lessons: alevelMath1Lessons,
};
