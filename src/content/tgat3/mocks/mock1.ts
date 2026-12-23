import type { Question } from '../../../lib/schema';
import { mock1CivicEngagement } from './mock1CivicEngagement';
import { mock1ComplexProblemSolving } from './mock1ComplexProblemSolving';
import { mock1EmotionalManagement } from './mock1EmotionalManagement';
import { mock1ValueInnovation } from './mock1ValueInnovation';

export const tgat3Mock1Questions: Question[] = [
  ...mock1ValueInnovation,
  ...mock1ComplexProblemSolving,
  ...mock1EmotionalManagement,
  ...mock1CivicEngagement,
];

export const tgat3Mock1 = {
  id: 'tgat3-mock-1',
  titleTh: 'TGAT3 ชุดสอบจำลองเต็มรูปแบบ #1 (60 ข้อ / 60 นาที)',
  descriptionTh:
    'ข้อสอบสถานการณ์จำลองถ่วงน้ำหนักครบทั้ง 4 สมรรถนะ ด้านละ 15 ข้อ รวม 60 ข้อ (รวมข้อสอบแบบเลือกหลายคำตอบตามโครงสร้าง TCAS จริง และแยกอิสระจากคลังฝึกทำ)',
  questions: tgat3Mock1Questions,
};
