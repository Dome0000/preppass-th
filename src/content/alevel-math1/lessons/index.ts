import type { Lesson } from '../../../lib/schema';
import { algebraLesson } from './algebraLesson';
import { calculusLesson } from './calculusLesson';
import { geometryLesson } from './geometryLesson';
import { numericStrategyLesson } from './numericStrategyLesson';
import { statProbLesson } from './statProbLesson';

export const alevelMath1Lessons: Lesson[] = [
  algebraLesson,
  geometryLesson,
  statProbLesson,
  calculusLesson,
  numericStrategyLesson,
];
