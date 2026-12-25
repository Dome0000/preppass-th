import type { Question } from '../../../lib/schema';
import { mock1Complex } from './mock1Complex';
import { mock1Mcq } from './mock1Mcq';

export const alevelBioMock1: {
  id: string;
  titleTh: string;
  descriptionTh: string;
  questions: Question[];
} = {
  id: 'alevel-bio-mock-1',
  titleTh: 'A-Level 66 ชีววิทยา — ชุดสอบจำลองเต็มรูปแบบ #1 (40 ข้อ / 90 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเต็มรูปแบบตรงตามโครงสร้าง Blueprint ทปอ. ครบทั้งตอนที่ 1 ปรนัย 5 ตัวเลือก 35 ข้อ (ข้อละ 2.4 คะแนน = 84 คะแนน) และตอนที่ 2 เลือกตอบเชิงซ้อน 3 ข้อย่อย 5 ข้อ (ข้อละ 3.2 คะแนน = 16 คะแนน) ครบทั้ง 5 สาระตามสัดส่วนจริง (แยกขาดจากคลังฝึกทำ)',
  questions: [...mock1Mcq, ...mock1Complex],
};
