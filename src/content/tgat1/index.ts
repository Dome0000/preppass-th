import type { ExamContentPack } from '../../data/registry';
import type { Question } from '../../lib/schema';
import { tgat1Lessons } from './lessons';
import { tgat1Mock1 } from './mocks/mock1';
import { practiceLongConversations } from './practice/longConversations';
import { practiceQuestionResponse } from './practice/questionResponse';
import { practiceReadingComprehension } from './practice/readingComprehension';
import { practiceShortConversations } from './practice/shortConversations';
import { practiceTextCompletion } from './practice/textCompletion';

const practice: Question[] = [
  ...practiceQuestionResponse,
  ...practiceShortConversations,
  ...practiceLongConversations,
  ...practiceTextCompletion,
  ...practiceReadingComprehension,
];

export const tgat1Pack: ExamContentPack = {
  exam: 'tgat1',
  practice,
  mocks: {
    'tgat1-mock-1': tgat1Mock1,
  },
  lessons: tgat1Lessons,
};
