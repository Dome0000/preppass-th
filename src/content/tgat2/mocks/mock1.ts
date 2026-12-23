import type { Question } from '../../../lib/schema';
import { mock1Numerical } from './mock1Numerical';
import { mock1Reasoning } from './mock1Reasoning';
import { mock1Spatial } from './mock1Spatial';
import { mock1Verbal } from './mock1Verbal';

export const tgat2Mock1Questions: Question[] = [
  ...mock1Verbal,
  ...mock1Numerical,
  ...mock1Spatial,
  ...mock1Reasoning,
];

export const tgat2Mock1 = {
  id: 'tgat2-mock-1',
  titleTh: 'TGAT2 ชุดสอบจำลองเสมือนจริง #1 (80 ข้อ / 60 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเต็มรูปแบบตรงตาม Blueprint ทปอ. (mytcas.com) ครบ 4 สมรรถนะ (ภาษา ตัวเลข มิติสัมพันธ์ และเหตุผล ด้านละ 20 ข้อ) แยกขาดจากคลังฝึกทำ',
  questions: tgat2Mock1Questions,
};
