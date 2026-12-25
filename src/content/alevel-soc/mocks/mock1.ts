import type { ExamContentPack } from '../../../data/registry';
import { mock1EconomicsQuestions } from './mock1Economics';
import { mock1GeographyQuestions, mock1HistoryQuestions } from './mock1HistoryGeo';
import { mock1CivicsQuestions, mock1ReligionQuestions } from './mock1ReligionCivics';

export const alevelSocMock1: ExamContentPack['mocks'][string] = {
  id: 'alevel-soc-mock-1',
  titleTh: 'A-Level 70 สังคมศึกษา — ชุดสอบจำลองเต็มรูปแบบ #1 (50 ข้อ / 90 นาที)',
  descriptionTh:
    'ชุดสอบจำลองเสมือนจริงตรงตาม Blueprint ทปอ. ครบ 50 ข้อ / 100 คะแนน (ปรนัย 5 ตัวเลือก ข้อละ 2 คะแนน) ครอบคลุมครบ 5 สาระ สาระละ 10 ข้อ (ศาสนา หน้าที่พลเมือง เศรษฐศาสตร์ ประวัติศาสตร์ และภูมิศาสตร์) พร้อมกราฟและแผนภาพประกอบ แยกขาดจากคลังฝึกทำ',
  questions: [
    ...mock1ReligionQuestions,
    ...mock1CivicsQuestions,
    ...mock1EconomicsQuestions,
    ...mock1HistoryQuestions,
    ...mock1GeographyQuestions,
  ],
};
