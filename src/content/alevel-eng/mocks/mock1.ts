import type { Question } from '../../../lib/schema';
import { mock1Listening } from './mock1Listening';
import { mock1ReadingArticles } from './mock1ReadingArticles';
import { mock1ReadingPart1 } from './mock1ReadingPart1';
import { mock1Writing } from './mock1Writing';

export const alevelEngMock1Questions: Question[] = [
  ...mock1Listening,
  ...mock1ReadingPart1,
  ...mock1ReadingArticles,
  ...mock1Writing,
];

export const alevelEngMock1 = {
  id: 'alevel-eng-mock-1',
  titleTh: 'A-Level 82 ภาษาอังกฤษ — ชุดสอบจำลองเต็มรูปแบบ #1 (80 ข้อ / 90 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเสมือนจริงตรงตาม Blueprint ทปอ. ครบ 80 ข้อ / 100 คะแนน (ปรนัย 4 ตัวเลือก ข้อละ 1.25 คะแนน) ครอบคลุม Listening & Speaking 20 ข้อ, Reading 5 ประเภทสื่อ 40 ข้อ และ Writing 20 ข้อ (แยกขาดจากคลังฝึกทำ)',
  questions: alevelEngMock1Questions,
};
