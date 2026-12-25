import type { Question } from '../../../lib/schema';
import { practiceAnimalHuman } from './animalHuman';
import { practiceBiodiversity } from './biodiversity';
import { practiceCell } from './cell';
import { practiceComplex } from './complex';
import { practiceGenetics } from './genetics';
import { practicePlant } from './plant';

export const alevelBioPractice: Question[] = [
  ...practiceBiodiversity,
  ...practiceCell,
  ...practiceAnimalHuman,
  ...practicePlant,
  ...practiceGenetics,
  ...practiceComplex,
];
