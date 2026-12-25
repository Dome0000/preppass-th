import type { Question } from '../../../lib/schema';
import { practiceLabStoich } from './labStoich';
import { practiceNumeric } from './numeric';
import { practiceProperties } from './properties';
import { practiceReactions } from './reactions';

export const alevelChemPractice: Question[] = [
  ...practiceProperties,
  ...practiceReactions,
  ...practiceLabStoich,
  ...practiceNumeric,
];
