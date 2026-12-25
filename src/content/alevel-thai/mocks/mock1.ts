import type { Question } from '../../../lib/schema';
import { thaiMock1Reading } from './mock1Reading';
import { thaiMock1Speaking } from './mock1Speaking';
import { thaiMock1Usage } from './mock1Usage';
import { thaiMock1Writing } from './mock1Writing';

export const alevelThaiMock1Questions: Question[] = [
  ...thaiMock1Reading,
  ...thaiMock1Writing,
  ...thaiMock1Speaking,
  ...thaiMock1Usage,
];

export const alevelThaiMock1 = {
  id: 'alevel-thai-mock-1',
  titleTh: 'A-Level 81 ภาษาไทย — ชุดสอบจำลองเต็มรูปแบบ #1 (50 ข้อ / 90 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเสมือนจริงตรงตาม Blueprint ทปอ. ครบ 50 ข้อ ปรนัย 5 ตัวเลือก (ข้อละ 2 คะแนน รวม 100 คะแนน) ครอบคลุมการอ่าน 20 ข้อ การเขียน 10 ข้อ การพูดและการฟัง 5 ข้อ และหลักการใช้ภาษา 15 ข้อ (แยกขาดจากคลังฝึกทำ)',
  questions: alevelThaiMock1Questions,
};
