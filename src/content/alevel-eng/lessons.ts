import type { Lesson } from '../../lib/schema';

export const alevelEngLessons: Lesson[] = [
  {
    id: 'alevel-eng-lesson-reading-writing-strategy',
    exam: 'alevel-eng',
    part: 'reading',
    section: 'general-article',
    topic: 'กลยุทธ์บริหารเวลา 90 นาทีใน A-Level 82 ภาษาอังกฤษ',
    titleTh: 'เจาะโครงสร้าง A-Level 82 ภาษาอังกฤษ (80 ข้อ / 90 นาที) และเทคนิคเรียงย่อหน้า',
    summaryTh:
      'แนวทางจัดสรรเวลาในสนามสอบจริงสำหรับ Listening & Speaking, Reading 5 แนว และ Writing (Cloze & Paragraph Organization)',
    estimatedMin: 7,
    keyTakeaways: [
      'A-Level 82 มี 80 ข้อ / 90 นาที เฉลี่ยข้อละ 1 นาทีเศษ ทุกข้อมีน้ำหนักเท่ากันคือ 1.25 คะแนน',
      'เก็บคะแนนเร็วจาก Short/Long Conversations และ Advertisement ก่อน เพื่อเหลือเวลาให้อ่าน General Articles (500–600 คำ)',
      'ข้อสอบ Paragraph Organization ให้จับคู่คำเชื่อม (However, Therefore, This, Such) และประโยคหัวเรื่อง (Topic Sentence) ก่อนเสมอ',
    ],
    commonTraps: [
      'เลือกตัวเลือกที่คัดลอกคำจากบทความตรง ๆ แต่บิดเบือนความหมายหรือเกินขอบเขต (Overgeneralization)',
      'แปลคำศัพท์แบบแยกคำโดยไม่อ่านบริบทของประโยคหน้าและประโยคหลัง',
    ],
    checkQuizIds: [
      'alevel-eng-p-sc-001',
      'alevel-eng-p-ad-002',
      'alevel-eng-p-vis-003',
      'alevel-eng-p-tc-004',
      'alevel-eng-p-po-005',
    ],
    bodyMarkdown: `## แผนบริหารเวลา A-Level 82 (90 นาที / 80 ข้อ)

| พาร์ต | จำนวนข้อ | คะแนน | เวลาแนะนำ |
| :--- | :---: | :---: | :---: |
| Listening & Speaking | 20 ข้อ | 25 คะแนน | 15–20 นาที |
| Reading (5 ประเภทสื่อ) | 40 ข้อ | 50 คะแนน | 45–50 นาที |
| Writing (Cloze + เรียงย่อหน้า) | 20 ข้อ | 25 คะแนน | 20 นาที |

### สูตร 3 ขั้นสำหรับ Paragraph Organization

1. **หาประโยคเปิด (Topic Sentence):** มักแนะนำหัวข้อกว้าง ๆ ไม่มีสรรพนามอ้างอิงลอย ๆ เช่น *They, This problem, However*
2. **จับคู่โซ่เชื่อมโยง (Cohesion Links):** จับคู่คำอ้างอิงกับคำนามที่เพิ่งกล่าวถึง เช่น *a solar microgrid → This system*
3. **เช็กประโยคปิด (Concluding Sentence):** มักสรุปผลกระทบในอนาคตหรือข้อเสนอแนะด้วย *Therefore, Ultimately, As a result*`,
  },
];
