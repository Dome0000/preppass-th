import type { Question } from '../../../lib/schema';
import { calculusPractice } from './calculus';
import { measurementGeometryPractice } from './measurementGeometry';
import { numberAlgebraPractice } from './numberAlgebra';
import { numericPractice } from './numeric';
import { statisticsProbabilityPractice } from './statisticsProbability';

export const alevelMath1Practice: Question[] = [
  ...numberAlgebraPractice,
  ...measurementGeometryPractice,
  ...statisticsProbabilityPractice,
  ...calculusPractice,
  ...numericPractice,
];
