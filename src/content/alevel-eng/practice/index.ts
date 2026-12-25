import type { Question } from '../../../lib/schema';
import { practiceAdvertisement } from './advertisement';
import { practiceGeneralArticle } from './generalArticle';
import { practiceLongConversations } from './longConversations';
import { practiceNewsReport } from './newsReport';
import { practiceParagraphOrganization } from './paragraphOrganization';
import { practiceProductReview } from './productReview';
import { practiceShortConversations } from './shortConversations';
import { practiceTextCompletion } from './textCompletion';
import { practiceVisualReading } from './visualReading';

export const alevelEngPractice: Question[] = [
  ...practiceShortConversations,
  ...practiceLongConversations,
  ...practiceAdvertisement,
  ...practiceProductReview,
  ...practiceNewsReport,
  ...practiceVisualReading,
  ...practiceGeneralArticle,
  ...practiceTextCompletion,
  ...practiceParagraphOrganization,
];
