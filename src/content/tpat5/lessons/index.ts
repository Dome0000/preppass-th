import type { Lesson } from '../../../lib/schema';
import { tpat5Part1Lessons } from './part1Lessons';
import { tpat5Part2Lessons } from './part2Lessons';

export const tpat5Lessons: Lesson[] = [...tpat5Part1Lessons, ...tpat5Part2Lessons];
