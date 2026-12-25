import type { Lesson } from '../../lib/schema';

export const alevelChemLessons: Lesson[] = [
  {
    id: 'alevel-chem-lesson-stoichiometry-equilibrium',
    exam: 'alevel-chem',
    part: 'part1-chem',
    section: 'chem-numeric',
    topic: 'ปริมาณสารสัมพันธ์และสมดุลเคมีใน A-Level 65',
    titleTh: 'คู่มือเก็บคะแนน A-Level 65 เคมี: โมล ปริมาณสารสัมพันธ์ และการใช้ตารางธาตุ',
    summaryTh:
      'สรุปสูตรคำนวณโมล ความเข้มข้น การไทเทรต หลักเลอชาเตอลิเอ และเทคนิคเช็กหน่วยสำหรับข้อสอบระบายตัวเลขข้อละ 5 คะแนน',
    estimatedMin: 8,
    keyTakeaways: [
      'A-Level 65 มี 35 ข้อ / 90 นาที เต็ม 100 คะแนน: ปรนัย 30 ข้อ (× 2.5 = 75) + ระบายตัวเลข 5 ข้อ (× 5 = 25)',
      'หัวใจของปริมาณสารสัมพันธ์คือการแปลงทุกข้อมูลเข้าสู่ "โมล" ด้วย $n = \\frac{m}{M} = CV = \\frac{V_{\\text{STP}}}{22.4}$',
      'สามารถกดปุ่ม "ตารางธาตุและค่าคงที่" ด้านบนระหว่างทำข้อสอบเพื่อเปิดดูมวลอะตอมมาตรฐานและค่าคงที่ได้ตลอดเวลา',
    ],
    commonTraps: [
      'ลืมดุลสมการเคมีก่อนเทียบอัตราส่วนโมล เช่น $\\text{H}_2\\text{SO}_4 + 2\\text{NaOH} \\rightarrow \\text{Na}_2\\text{SO}_4 + 2\\text{H}_2\\text{O}$',
      'ลืมแปลงหน่วยปริมาตรจาก $\\text{mL}$ เป็น $\\text{L}$ ($\\div 1000$) เมื่อใช้ $n = CV$',
    ],
    checkQuizIds: [
      'alevel-chem-p-prop-001',
      'alevel-chem-p-rxn-002',
      'alevel-chem-p-lab-003',
      'alevel-chem-p-prop-004',
      'alevel-chem-p-num-005',
    ],
    bodyMarkdown: `## สูตรหัวใจ A-Level 65 เคมี

### 1. ความสัมพันธ์ของโมล ($n$)
$$n = \\frac{m}{M} = C \\cdot V(\\text{L}) = \\frac{V_{\\text{STP}}(\\text{L})}{22.4} = \\frac{N}{6.02 \\times 10^{23}}$$

### 2. การเจือจางและการไทเทรต
- **เจือจางสารละลาย:** $C_1 V_1 = C_2 V_2$
- **ไทเทรตกรด-เบส:** $\\frac{n_{\\text{กรด}}}{a} = \\frac{n_{\\text{เบส}}}{b}$ (ตามสัมประสิทธิ์สมการที่ดุลแล้ว)

### 3. หลักของเลอชาเตอลิเอ (Le Chatelier)
สำหรับสมดุลคายความร้อน เช่น
$$\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g) \\quad (\\Delta H < 0)$$
- **เพิ่มความดัน (ลดปริมาตร):** สมดุลเลื่อนไปฝั่งที่จำนวนโมลแก๊สน้อยกว่า ($4\\ \\text{mol} \\rightarrow 2\\ \\text{mol}$ จึงไปข้างหน้า)
- **เพิ่มอุณหภูมิ:** สมดุลเลื่อนไปฝั่งดูดความร้อน (ย้อนกลับ)`,
  },
];
