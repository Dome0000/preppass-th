import type { Question } from '../../../lib/schema';
import { practiceEthicsPatientRights } from './ethicsPatientRights';
import { practiceEthicsSocialDilemma } from './ethicsSocialDilemma';
import { practiceIqReadingLogic } from './iqReadingLogic';
import { practiceIqSeriesMath } from './iqSeriesMath';
import { practiceIqSpatial } from './iqSpatial';
import { practiceLinkageDrills } from './linkageDrills';

export const tpat1Practice: Question[] = [
  ...practiceIqSeriesMath,
  ...practiceIqSpatial,
  ...practiceIqReadingLogic,
  ...practiceEthicsPatientRights,
  ...practiceEthicsSocialDilemma,
  ...practiceLinkageDrills,
];
