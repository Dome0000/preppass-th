import type { Question } from '../../../lib/schema';
import { mock1McqQuestions } from './mock1Mcq';
import { mock1NumericQuestions } from './mock1Numeric';

export const alevelMath1Mock1: {
  id: string;
  titleTh: string;
  descriptionTh: string;
  questions: Question[];
} = {
  id: 'alevel-math1-mock-1',
  titleTh: 'A-Level 61 คณิตศาสตร์ประยุกต์ 1 — ชุดสอบจำลองเต็มรูปแบบ #1 (30 ข้อ / 90 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเสมือนจริงตรงตาม Blueprint ทปอ. ครบ 30 ข้อ / 100 คะแนน ประกอบด้วยปรนัย 5 ตัวเลือก 25 ข้อ (ข้อละ 3 คะแนน) และอัตนัยระบายตัวเลข 5 ข้อ (ข้อละ 5 คะแนน) ครบทุกสาระและแยกอิสระจากคลังฝึกทำ',
  questions: [...mock1McqQuestions, ...mock1NumericQuestions],
};
