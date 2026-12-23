import type { Lesson } from '../../../lib/schema';
import { numericalLesson } from './numericalLesson';
import { reasoningLesson } from './reasoningLesson';
import { spatialLesson } from './spatialLesson';
import { verbalLesson } from './verbalLesson';

export const tgat2Lessons: Lesson[] = [
  verbalLesson,
  numericalLesson,
  spatialLesson,
  reasoningLesson,
];
