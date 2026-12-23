import type { Lesson } from '../../../lib/schema';
import { iqReadingLogicLesson } from './iqReadingLogicLesson';
import { iqSeriesMathLesson } from './iqSeriesMathLesson';
import { iqSpatialLesson } from './iqSpatialLesson';
import { linkageMappingLesson } from './linkageMappingLesson';
import { patientRightsLesson } from './patientRightsLesson';
import { socialDilemmaLesson } from './socialDilemmaLesson';

export const tpat1Lessons: Lesson[] = [
  iqSeriesMathLesson,
  iqSpatialLesson,
  iqReadingLogicLesson,
  patientRightsLesson,
  socialDilemmaLesson,
  linkageMappingLesson,
];
