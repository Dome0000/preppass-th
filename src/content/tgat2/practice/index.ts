import type { Question } from '../../../lib/schema';
import { practiceNumerical } from './numerical';
import { practiceReasoning } from './reasoning';
import { practiceSpatial } from './spatial';
import { practiceVerbal } from './verbal';

export const tgat2Practice: Question[] = [
  ...practiceVerbal,
  ...practiceNumerical,
  ...practiceSpatial,
  ...practiceReasoning,
];
