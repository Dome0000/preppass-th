import type { Question } from '../../../lib/schema';
import { mock1Reading } from './mock1Reading';
import { mock1Speaking } from './mock1Speaking';

export const tgat1Mock1Questions: Question[] = [...mock1Speaking, ...mock1Reading];

export const tgat1Mock1 = {
  id: 'tgat1-mock-1',
  titleTh: 'TGAT1 ชุดสอบจำลองเต็มรูปแบบ #1 (60 ข้อ)',
  descriptionTh:
    'ข้อสอบจำลอง TGAT1 ครบ 60 ข้อ / 60 นาที ตามโครงสร้าง Blueprint ล่าสุด ครอบคลุม Speaking 30 ข้อ และ Reading 30 ข้อ (แยกคลังจากชุดฝึกทำ)',
  questions: tgat1Mock1Questions,
};
