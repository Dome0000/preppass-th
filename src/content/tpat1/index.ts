import type { ExamContentPack } from '../../data/registry';
import { tpat1Lessons } from './lessons';
import { tpat1Mock1 } from './mocks/mock1';
import { tpat1Practice } from './practice';

export const tpat1Pack: ExamContentPack = {
  exam: 'tpat1',
  practice: tpat1Practice,
  mocks: {
    'tpat1-mock-1': tpat1Mock1,
  },
  lessons: tpat1Lessons,
};
