import type { Question } from '../../../lib/schema';
import { thaiPracticeReading } from './reading';
import { thaiPracticeSpeaking } from './speaking';
import { thaiPracticeUsage } from './usage';
import { thaiPracticeWriting } from './writing';

export const alevelThaiPractice: Question[] = [
  ...thaiPracticeReading,
  ...thaiPracticeWriting,
  ...thaiPracticeSpeaking,
  ...thaiPracticeUsage,
];
