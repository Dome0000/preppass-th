import type { Question } from '../../../lib/schema';
import { mock1EthicsPatientRights } from './mock1EthicsPatientRights';
import { mock1EthicsSocialDilemma } from './mock1EthicsSocialDilemma';
import { mock1IqNumericalLogic } from './mock1IqNumericalLogic';
import { mock1IqVerbal } from './mock1IqVerbal';
import { mock1Linkage } from './mock1Linkage';

export const tpat1Mock1Questions: Question[] = [
  ...mock1IqNumericalLogic, // 30 items (18 iq-series-math + 12 iq-spatial)
  ...mock1IqVerbal, // 15 items (iq-reading-logic)
  ...mock1EthicsPatientRights, // 28 items (patient-rights)
  ...mock1EthicsSocialDilemma, // 27 items (social-dilemma)
  ...mock1Linkage, // 1 item (20-statement linkage passage)
];

export const tpat1Mock1 = {
  id: 'tpat1-mock-1',
  titleTh: 'TPAT1 กสพท ชุดสอบจำลองเต็มรูปแบบ #1 (101 ข้อ / 195 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเสมือนจริงครบ 3 ฉบับตามโครงสร้าง กสพท: ฉบับที่ 1 เชาวน์ปัญญา (45 ข้อ / 75 นาที), ฉบับที่ 2 จริยธรรมทางการแพทย์ (55 ข้อ / 60 นาที) และฉบับที่ 3 ความคิดเชื่อมโยง 20 ข้อความ (1 บทความ / 60 นาที)',
  questions: tpat1Mock1Questions,
};
