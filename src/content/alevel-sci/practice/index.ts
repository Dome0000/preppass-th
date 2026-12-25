import type { Question } from '../../../lib/schema';
import { biologicalPractice } from './biological';
import { complexPractice } from './complex';
import { earthSpacePractice } from './earthSpace';
import { physicalPractice } from './physical';

export const alevelSciPractice: Question[] = [
  ...biologicalPractice,
  ...physicalPractice,
  ...earthSpacePractice,
  ...complexPractice,
];
