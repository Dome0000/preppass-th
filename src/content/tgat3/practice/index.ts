import type { Question } from '../../../lib/schema';
import { civicEngagementPractice } from './civicEngagement';
import { complexProblemSolvingPractice } from './complexProblemSolving';
import { emotionalManagementPractice } from './emotionalManagement';
import { valueInnovationPractice } from './valueInnovation';

export const tgat3PracticeQuestions: Question[] = [
  ...valueInnovationPractice,
  ...complexProblemSolvingPractice,
  ...emotionalManagementPractice,
  ...civicEngagementPractice,
];
