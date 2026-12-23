import type { Question } from '../../../lib/schema';
import { mock1AcceptanceOthers } from './mock1AcceptanceOthers';
import { mock1AnalyticalThinking } from './mock1AnalyticalThinking';
import { mock1Communication } from './mock1Communication';
import { mock1CreativityLeadership } from './mock1CreativityLeadership';
import { mock1HumanRelations } from './mock1HumanRelations';
import { mock1InformationTech } from './mock1InformationTech';
import { mock1LearningSharing } from './mock1LearningSharing';
import { mock1ResponsibilityFairness } from './mock1ResponsibilityFairness';
import { mock1ThinkingForLearning } from './mock1ThinkingForLearning';
import { mock1UnderstandingSelfOthers } from './mock1UnderstandingSelfOthers';

export const tpat5Mock1Questions: Question[] = [
  ...mock1Communication,
  ...mock1AnalyticalThinking,
  ...mock1InformationTech,
  ...mock1UnderstandingSelfOthers,
  ...mock1ThinkingForLearning,
  ...mock1HumanRelations,
  ...mock1ResponsibilityFairness,
  ...mock1AcceptanceOthers,
  ...mock1LearningSharing,
  ...mock1CreativityLeadership,
];

export const tpat5Mock1 = {
  id: 'tpat5-mock-1',
  titleTh: 'TPAT5 ชุดสอบจำลองเต็มรูปแบบ #1 (100 ข้อ / 180 นาที)',
  descriptionTh:
    'ชุดสอบจำลองความถนัดครุศาสตร์-ศึกษาศาสตร์ตรงตาม Blueprint ทปอ. ครบทั้งส่วนที่ 1 ความสามารถพื้นฐานทางวิชาชีพครู (50 ข้อ ปรนัย 5 ตัวเลือก) และส่วนที่ 2 คุณลักษณะความเป็นครู (50 ข้อ สถานการณ์จำลองถ่วงน้ำหนัก) แยกอิสระจากคลังฝึกทำ',
  questions: tpat5Mock1Questions,
};
