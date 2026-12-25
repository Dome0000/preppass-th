import type { Lesson } from '../../../lib/schema';
import { lesson1Biological } from './lesson1Biological';
import { lesson2Physical } from './lesson2Physical';
import { lesson3EarthSpace } from './lesson3EarthSpace';
import { lesson4ComplexMcq } from './lesson4ComplexMcq';

export const alevelSciLessons: Lesson[] = [
  lesson1Biological,
  lesson2Physical,
  lesson3EarthSpace,
  lesson4ComplexMcq,
];
