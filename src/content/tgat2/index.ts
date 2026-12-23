import type { ExamContentPack } from '../../data/registry';
import { tgat2Lessons } from './lessons';
import { tgat2Mock1 } from './mocks/mock1';
import { tgat2Practice } from './practice';

export const tgat2Pack: ExamContentPack = {
  exam: 'tgat2',
  practice: tgat2Practice,
  mocks: {
    'tgat2-mock-1': tgat2Mock1,
  },
  lessons: tgat2Lessons,
};
