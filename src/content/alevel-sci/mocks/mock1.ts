import type { Question } from '../../../lib/schema';
import { mock1Complex } from './mock1Complex';
import { mock1Mcq } from './mock1Mcq';

export const alevelSciMock1: {
  id: string;
  titleTh: string;
  descriptionTh: string;
  questions: Question[];
} = {
  id: 'alevel-sci-mock-1',
  titleTh: 'A-Level 63 วิทยาศาสตร์ประยุกต์ — ชุดสอบจำลองเต็มรูปแบบ #1 (30 ข้อ / 90 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเต็มรูปแบบตรงตามโครงสร้าง Blueprint ทปอ. ครบทั้งตอนที่ 1 ปรนัย 5 ตัวเลือก 26 ข้อ (ข้อละ 3.2 คะแนน) และตอนที่ 2 เลือกตอบเชิงซ้อน 3 ข้อย่อย 4 ข้อ (ข้อละ 4.2 คะแนน) ครอบคลุมสัดส่วนสาระชีวภาพ 8 ข้อ กายภาพ 15 ข้อ และโลกและอวกาศ 7 ข้อ (แยกอิสระจากคลังฝึกทำ)',
  questions: [...mock1Mcq, ...mock1Complex],
};
