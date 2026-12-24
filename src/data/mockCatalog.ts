import type { ExamId } from '@/lib/schema';

export interface MockCatalogEntry {
  exam: ExamId;
  id: string;
  titleTh: string;
  descriptionTh: string;
}

/**
 * Lightweight mock metadata used by the mock hub so it can render the list
 * without downloading every exam's question bank. Kept in sync with the
 * content packs by tests/unit/content.test.ts.
 */
export const MOCK_CATALOG: MockCatalogEntry[] = [
  {
    exam: 'tgat1',
    id: 'tgat1-mock-1',
    titleTh: 'TGAT1 ชุดสอบจำลองเต็มรูปแบบ #1 (60 ข้อ)',
    descriptionTh:
      'ข้อสอบจำลอง TGAT1 ครบ 60 ข้อ / 60 นาที ตามโครงสร้าง Blueprint ล่าสุด ครอบคลุม Speaking 30 ข้อ และ Reading 30 ข้อ (แยกคลังจากชุดฝึกทำ)',
  },
  {
    exam: 'tgat2',
    id: 'tgat2-mock-1',
    titleTh: 'TGAT2 ชุดสอบจำลองเสมือนจริง #1 (80 ข้อ / 60 นาที)',
    descriptionTh:
      'ชุดสอบจำลองเต็มรูปแบบตรงตาม Blueprint ทปอ. (mytcas.com) ครบ 4 สมรรถนะ (ภาษา ตัวเลข มิติสัมพันธ์ และเหตุผล ด้านละ 20 ข้อ) แยกขาดจากคลังฝึกทำ',
  },
  {
    exam: 'tgat3',
    id: 'tgat3-mock-1',
    titleTh: 'TGAT3 ชุดสอบจำลองเต็มรูปแบบ #1 (60 ข้อ / 60 นาที)',
    descriptionTh:
      'ข้อสอบสถานการณ์จำลองถ่วงน้ำหนักครบทั้ง 4 สมรรถนะ ด้านละ 15 ข้อ รวม 60 ข้อ (รวมข้อสอบแบบเลือกหลายคำตอบตามโครงสร้าง TCAS จริง และแยกอิสระจากคลังฝึกทำ)',
  },
  {
    exam: 'tpat1',
    id: 'tpat1-mock-1',
    titleTh: 'TPAT1 กสพท ชุดสอบจำลองเต็มรูปแบบ #1 (101 ข้อ / 195 นาที)',
    descriptionTh:
      'ชุดสอบจำลองเสมือนจริงครบ 3 ฉบับตามโครงสร้าง กสพท: ฉบับที่ 1 เชาวน์ปัญญา (45 ข้อ / 75 นาที), ฉบับที่ 2 จริยธรรมทางการแพทย์ (55 ข้อ / 60 นาที) และฉบับที่ 3 ความคิดเชื่อมโยง 20 ข้อความ (1 บทความ / 60 นาที)',
  },
  {
    exam: 'tpat5',
    id: 'tpat5-mock-1',
    titleTh: 'TPAT5 ชุดสอบจำลองเต็มรูปแบบ #1 (100 ข้อ / 180 นาที)',
    descriptionTh:
      'ชุดสอบจำลองความถนัดครุศาสตร์-ศึกษาศาสตร์ตรงตาม Blueprint ทปอ. ครบทั้งส่วนที่ 1 ความสามารถพื้นฐานทางวิชาชีพครู (50 ข้อ ปรนัย 5 ตัวเลือก) และส่วนที่ 2 คุณลักษณะความเป็นครู (50 ข้อ สถานการณ์จำลองถ่วงน้ำหนัก) แยกอิสระจากคลังฝึกทำ',
  },
];
