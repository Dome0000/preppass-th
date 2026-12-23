import type { Question } from '../../../lib/schema';
import { practiceAcceptanceOthers } from './acceptanceOthers';
import { practiceAnalyticalThinking } from './analyticalThinking';
import { practiceCommunication } from './communication';
import { practiceCreativityLeadership } from './creativityLeadership';
import { practiceHumanRelations } from './humanRelations';
import { practiceInformationTech } from './informationTech';
import { practiceLearningSharing } from './learningSharing';
import { practiceResponsibilityFairness } from './responsibilityFairness';
import { practiceThinkingForLearning } from './thinkingForLearning';
import { practiceUnderstandingSelfOthers } from './understandingSelfOthers';

export const tpat5PracticeQuestions: Question[] = [
  ...practiceCommunication,
  ...practiceAnalyticalThinking,
  ...practiceInformationTech,
  ...practiceUnderstandingSelfOthers,
  ...practiceThinkingForLearning,
  ...practiceHumanRelations,
  ...practiceResponsibilityFairness,
  ...practiceAcceptanceOthers,
  ...practiceLearningSharing,
  ...practiceCreativityLeadership,
];
