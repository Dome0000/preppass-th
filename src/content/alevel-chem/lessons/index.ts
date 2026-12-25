import type { Lesson } from '../../../lib/schema';
import { lesson1AtomicBonding } from './lesson1AtomicBonding';
import { lesson2StoichSolutions } from './lesson2StoichSolutions';
import { lesson3KineticsEquilAcidElectro } from './lesson3KineticsEquilAcidElectro';
import { lesson4OrganicLab } from './lesson4OrganicLab';

export const alevelChemLessons: Lesson[] = [
  lesson1AtomicBonding,
  lesson2StoichSolutions,
  lesson3KineticsEquilAcidElectro,
  lesson4OrganicLab,
];
