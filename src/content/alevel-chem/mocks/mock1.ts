import type { Question } from '../../../lib/schema';
import { mock1Mcq } from './mock1Mcq';
import { mock1Numeric } from './mock1Numeric';

export const alevelChemMock1: {
  id: string;
  titleTh: string;
  descriptionTh: string;
  questions: Question[];
} = {
  id: 'alevel-chem-mock-1',
  titleTh: 'A-Level 65 เคมี — ชุดสอบจำลองเต็มรูปแบบ #1 (35 ข้อ / 90 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเต็มรูปแบบตรงตามโครงสร้าง Blueprint ทปอ. ครบทั้งตอนที่ 1 ปรนัย 5 ตัวเลือก 30 ข้อ (ข้อละ 2.5 คะแนน) และตอนที่ 2 ระบายตัวเลข 5 ข้อ (ข้อละ 5 คะแนน) พร้อมตารางธาตุและค่าคงที่อ้างอิง (แยกขาดจากคลังฝึกทำ)',
  questions: [...mock1Mcq, ...mock1Numeric],
};
