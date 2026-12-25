import type { Question } from '../../../lib/schema';
import { civicsPractice } from './civics';
import { economicsPractice } from './economics';
import { geographyPractice } from './geography';
import { historyPractice } from './history';
import { religionPractice } from './religion';

export const alevelSocPractice: Question[] = [
  ...religionPractice,
  ...civicsPractice,
  ...economicsPractice,
  ...historyPractice,
  ...geographyPractice,
];
