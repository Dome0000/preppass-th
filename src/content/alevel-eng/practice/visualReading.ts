import type { Question } from '../../../lib/schema';
import {
  PRACTICE_VIS_COMMUTE_SVG,
  PRACTICE_VIS_EV_TREND_SVG,
  PRACTICE_VIS_READING_FORMAT_SVG,
  PRACTICE_VIS_SLEEP_TABLE_SVG,
  PRACTICE_VIS_SOLAR_SVG,
  PRACTICE_VIS_VOLUNTEER_SVG,
  PRACTICE_VIS_WASTE_SVG,
  PRACTICE_VIS_WATER_SVG,
  PRACTICE_VIS_WORKSHOP_SVG,
} from '../svg';

/**
 * Practice Pool — Reading: Visual Reading (eng-visual)
 * 6 figure-mcq items + 3 passage-groups × 3 subQuestions = 15 blueprint items
 */
export const practiceVisualReading: Question[] = [
  // Figure-MCQ 1 (kept ID alevel-eng-p-vis-003 for backwards compatibility)
  {
    id: 'alevel-eng-p-vis-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'According to the chart showing weekly commuter choices at Riverside District, which statement is TRUE?',
    figureSvg: PRACTICE_VIS_COMMUTE_SVG,
    figureAltTh:
      'กราฟแท่งแสดงสัดส่วนการเดินทางในย่าน Riverside District: รถไฟฟ้า 45%, รถประจำทาง 25%, รถยนต์ส่วนตัว 18%, จักรยาน 12%',
    choices: [
      { id: 'A', text: 'More than two-thirds of commuters travel by rail or bus combined.' },
      { id: 'B', text: 'Cars are used more frequently than public buses.' },
      { id: 'C', text: 'Cycling accounts for exactly one-quarter of all commutes.' },
      { id: 'D', text: 'Rail and car commuters together make up less than half the total.' },
    ],
    answer: 'A',
    explanation: {
      summary: 'รถไฟฟ้า (45%) รวมกับรถประจำทาง (25%) เท่ากับ 70% ซึ่งมากกว่าสองในสาม (66.7%) อย่างชัดเจน',
      distractors: {
        A: 'ถูกต้อง — 45% + 25% = 70% > 66.7%',
        B: 'ผิด — รถยนต์ 18% น้อยกว่ารถประจำทาง 25%',
        C: 'ผิด — จักรยานมีเพียง 12% ไม่ใช่ 25% (one-quarter)',
        D: 'ผิด — รถไฟฟ้า + รถยนต์ = 63% ซึ่งมากกว่าครึ่งหนึ่ง',
      },
    },
    tips: ['แปลงสำนวนสัดส่วนให้เร็ว: one-quarter = 25%, two-thirds ≈ 66.7%, half = 50%'],
    tags: ['visual-reading', 'bar-chart'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },

  // Figure-MCQ 2
  {
    id: 'alevel-eng-p-vis-004',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'Based on the line chart of school rooftop solar output from January to June, which statement is supported by the data?',
    figureSvg: PRACTICE_VIS_SOLAR_SVG,
    figureAltTh:
      'กราฟเส้นแสดงกำลังผลิตไฟฟ้าจากโซลาร์เซลล์บนหลังคาโรงเรียน (kWh): ม.ค. 320, ก.พ. 380, มี.ค. 460, เม.ย. 540, พ.ค. 480, มิ.ย. 360 พร้อมหมายเหตุฤดูมรสุมมีเมฆมากเริ่มกลางเดือน พ.ค.',
    choices: [
      {
        id: 'A',
        text: 'Electricity production rose steadily every single month from January through June.',
      },
      { id: 'B', text: 'June recorded the lowest electricity output of the six-month period.' },
      {
        id: 'C',
        text: 'Solar output peaked in April before declining over the next two months.',
      },
      { id: 'D', text: 'Output in February was higher than output in May.' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'กำลังผลิตเพิ่มขึ้นต่อเนื่องจาก 320 (ม.ค.) จนแตะจุดสูงสุดที่ 540 kWh ในเดือนเมษายน จากนั้นลดลงในเดือนพฤษภาคม (480) และมิถุนายน (360)',
      distractors: {
        A: 'ผิด — หลังเมษายนกราฟลดลง ไม่ได้ขึ้นทุกเดือน',
        B: 'ผิด — เดือนที่ต่ำสุดคือมกราคม (320 kWh) ไม่ใช่มิถุนายน (360 kWh)',
        C: 'ถูกต้อง — สูงสุดในเดือนเมษายน (540 kWh) แล้วลดลงต่อเนื่องในเดือนพฤษภาคมและมิถุนายน',
        D: 'ผิด — กุมภาพันธ์ (380) น้อยกว่าพฤษภาคม (480)',
      },
    },
    tips: [
      'เช็กคำบอกแนวโน้มในกราฟเส้น: peak (แตะจุดสูงสุด), rise steadily (เพิ่มขึ้นต่อเนื่อง), decline (ลดลง)',
    ],
    tags: ['visual-reading', 'line-chart'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },

  // Figure-MCQ 3
  {
    id: 'alevel-eng-p-vis-005',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'According to the survey of 400 high school students shown in the chart, approximately how many students prefer audiobooks?',
    figureSvg: PRACTICE_VIS_READING_FORMAT_SVG,
    figureAltTh:
      'กราฟแท่งแนวนอนแสดงรูปแบบหนังสือที่นักเรียนมัธยมปลาย 400 คนชอบ: หนังสือเล่ม 42%, อีบุ๊ก 31%, หนังสือเสียง 18%, เว็บคอมิกส์/นิยายตอน 9%',
    choices: [
      { id: 'A', text: '36 students' },
      { id: 'B', text: '72 students' },
      { id: 'C', text: '124 students' },
      { id: 'D', text: '168 students' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'กลุ่มตัวอย่างทั้งหมด n = 400 คน และสัดส่วนที่ชอบ Audiobooks คือ 18% ดังนั้นจำนวนนักเรียนคือ 18% × 400 = 0.18 × 400 = 72 คน',
      distractors: {
        A: 'ผิด — 36 คนคือ 9% (Web Comics / Serials)',
        B: 'ถูกต้อง — 18% ของ 400 คน เท่ากับ 72 คน',
        C: 'ผิด — 124 คนคือ 31% (E-Books)',
        D: 'ผิด — 168 คนคือ 42% (Printed Books)',
      },
    },
    tips: ['สังเกตจำนวนกลุ่มตัวอย่าง (n = 400) ในชื่อกราฟเสมอเมื่อโจทย์ถามจำนวนคนจริงแทนเปอร์เซ็นต์'],
    tags: ['visual-reading', 'percentage'],
    estimatedSeconds: 65,
    source: 'original',
    version: 1,
  },

  // Figure-MCQ 4
  {
    id: 'alevel-eng-p-vis-006',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'Based on the household indoor water breakdown and its note, how many liters of water does an average household lose each day to unrepaired leaks?',
    figureSvg: PRACTICE_VIS_WATER_SVG,
    figureAltTh:
      'กราฟแท่งซ้อนร้อยละแสดงการใช้น้ำในครัวเรือน: อาบน้ำ 28%, ชักโครก 24%, ซักผ้า 20%, ก๊อกน้ำและล้างจาน 16%, รั่วซึม 12% (ค่าเฉลี่ยการใช้น้ำ 250 ลิตรต่อครัวเรือนต่อวัน)',
    choices: [
      { id: 'A', text: '12 liters' },
      { id: 'B', text: '30 liters' },
      { id: 'C', text: '40 liters' },
      { id: 'D', text: '50 liters' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'น้ำสูญเสียจากจุดรั่วซึม (Unrepaired Leaks) คิดเป็น 12% ของการใช้น้ำเฉลี่ย 250 ลิตรต่อวัน ดังนั้น 12% × 250 = 30 ลิตร',
      distractors: {
        A: 'ผิด — 12 คือร้อยละ (12%) ไม่ใช่จำนวนลิตร',
        B: 'ถูกต้อง — 0.12 × 250 = 30 ลิตรต่อวัน',
        C: 'ผิด — 40 ลิตรคือ 16% (Faucets & Dishwashing)',
        D: 'ผิด — 50 ลิตรคือ 20% (Laundry)',
      },
    },
    tips: ['คิดเปอร์เซ็นต์เร็ว: 10% ของ 250 = 25 และ 2% ของ 250 = 5 รวมกันเป็น 30 ลิตรทันที'],
    tags: ['visual-reading', 'stacked-bar'],
    estimatedSeconds: 70,
    source: 'original',
    version: 1,
  },

  // Figure-MCQ 5
  {
    id: 'alevel-eng-p-vis-007',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'A student wants to attend TWO workshops on Saturday without any schedule overlap and spend no more than $25 in total. Which pair should the student choose?',
    figureSvg: PRACTICE_VIS_WORKSHOP_SVG,
    figureAltTh:
      'ตารางเวิร์กชอปวันเสาร์ของ Civic Arts Center: Ceramic Mugs (09:30–11:30, $25, 12 ที่นั่ง, รวมอุปกรณ์), Urban Sketching (13:00–15:00, $15, 20 ที่นั่ง, นำสมุดวาดมาเอง), Podcast Basics (14:00–16:30, ฟรี, 16 ที่นั่ง, รวมอุปกรณ์), Natural Dyeing (16:00–18:00, $20, 10 ที่นั่ง, รวมอุปกรณ์)',
    choices: [
      { id: 'A', text: 'Ceramic Mugs and Urban Sketching' },
      { id: 'B', text: 'Urban Sketching and Podcast Basics' },
      { id: 'C', text: 'Podcast Basics and Natural Dyeing' },
      { id: 'D', text: 'Ceramic Mugs and Podcast Basics' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ตรวจทั้งเวลาซ้อนทับและงบไม่เกิน $25: Ceramic Mugs (09:30–11:30, $25) + Podcast Basics (14:00–16:30, Free) ไม่ซ้อนเวลากันเลยและรวมค่าใช้จ่ายพอดี $25',
      distractors: {
        A: 'ผิด — ราคารวม $25 + $15 = $40 เกินงบ $25',
        B: 'ผิด — เวลาซ้อนกันช่วง 14:00–15:00',
        C: 'ผิด — เวลาซ้อนกันช่วง 16:00–16:30',
        D: 'ถูกต้อง — เวลาไม่ซ้อนกัน (09:30–11:30 และ 14:00–16:30) และราคารวม $25 + $0 = $25',
      },
    },
    tips: ['โจทย์ตารางเวลามีเงื่อนไขซ้อน (เวลาไม่ชน + งบไม่เกิน) ให้ตัดข้อที่เวลาชนกันออกก่อนจะเร็วที่สุด'],
    tags: ['visual-reading', 'table'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },

  // Figure-MCQ 6
  {
    id: 'alevel-eng-p-vis-008',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'According to the Metro City vehicle registration chart, in which year did electric vehicle registrations first surpass petrol car registrations?',
    figureSvg: PRACTICE_VIS_EV_TREND_SVG,
    figureAltTh:
      'กราฟเส้นคู่แสดงยอดจดทะเบียนรถใหม่ใน Metro City (พันคัน) ปี 2021–2025: รถน้ำมันลดจาก 62, 56, 48, 38, 30 ส่วนรถไฟฟ้าเพิ่มจาก 8, 15, 26, 38, 52 (เท่ากันที่ 38,000 คันในปี 2024)',
    choices: [
      { id: 'A', text: '2022' },
      { id: 'B', text: '2023' },
      { id: 'C', text: '2024' },
      { id: 'D', text: '2025' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ในปี 2024 ทั้งสองประเภทเสมอกันที่ 38,000 คัน (tied at 38,000) และในปี 2025 รถไฟฟ้า (52,000) แซงรถน้ำมัน (30,000) เป็นปีแรกอย่างชัดเจน',
      distractors: {
        A: 'ผิด — ปี 2022 รถไฟฟ้า (15k) ยังน้อยกว่ารถน้ำมัน (56k) มาก',
        B: 'ผิด — ปี 2023 รถไฟฟ้า (26k) ยังน้อยกว่ารถน้ำมัน (48k)',
        C: 'ผิด — ปี 2024 เท่ากันที่ 38,000 คัน ยังไม่ได้แซง (surpass)',
        D: 'ถูกต้อง — ปี 2025 เป็นปีแรกที่รถไฟฟ้า (52k) สูงกว่ารถน้ำมัน (30k)',
      },
    },
    tips: [
      'ระวังกับดักจุดตัดกราฟ: ปีที่เส้นตัดกันคือ "equal / tied" ส่วนปีที่ "surpass / exceed" คือปีที่อยู่สูงกว่าจริง ๆ',
    ],
    tags: ['visual-reading', 'dual-line-chart'],
    estimatedSeconds: 65,
    source: 'original',
    version: 1,
  },

  // Passage-Group Visual 1 (3 items)
  {
    id: 'alevel-eng-p-vis-009',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Chart: Campus Cafeteria Weekly Food Waste Reduction',
      kind: 'chart',
      body: 'After removing plastic carrying trays from the student dining hall to discourage students from taking more food than they could finish, campus sustainability staff weighed leftover food across four categories for one week before and one week after the policy took effect.',
      svg: PRACTICE_VIS_WASTE_SVG,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-vis-009-1',
        stem: 'Which food category saw the GREATEST absolute reduction in kilograms of weekly waste?',
        choices: [
          { id: 'A', text: 'Rice & Grains' },
          { id: 'B', text: 'Vegetables' },
          { id: 'C', text: 'Meat & Fish' },
          { id: 'D', text: 'Desserts' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'เปรียบเทียบปริมาณที่ลดลง (กิโลกรัม): Rice & Grains ลดลง 140 − 85 = 55 kg; Vegetables ลดลง 90 − 60 = 30 kg; Meat & Fish ลดลง 70 − 55 = 15 kg; Desserts ลดลง 60 − 20 = 40 kg ดังนั้น Rice & Grains ลดลงมากที่สุดเป็นกิโลกรัม',
          distractors: {
            A: 'ถูกต้อง — ลดลงถึง 55 กิโลกรัม สูงที่สุดเมื่อเทียบเป็นน้ำหนักจริง',
            B: 'ผิด — ลดลง 30 กิโลกรัม',
            C: 'ผิด — ลดลงน้อยที่สุดคือ 15 กิโลกรัม',
            D: 'ผิด — ลดลง 40 กิโลกรัม (แม้ลดลงมากสุดในแง่ร้อยละ แต่โจทย์ถาม absolute reduction in kilograms)',
          },
        },
      },
      {
        id: 'alevel-eng-p-vis-009-2',
        stem: 'Which category experienced the LARGEST percentage drop in food waste?',
        choices: [
          { id: 'A', text: 'Rice & Grains' },
          { id: 'B', text: 'Vegetables' },
          { id: 'C', text: 'Meat & Fish' },
          { id: 'D', text: 'Desserts' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'คำนวณร้อยละที่ลดลง: Desserts ลดจาก 60 เหลือ 20 = ลดลง 40/60 = 66.7%; Rice & Grains = 55/140 ≈ 39.3%; Vegetables = 30/90 = 33.3%; Meat & Fish = 15/70 ≈ 21.4%',
          distractors: {
            A: 'ผิด — ลดลงประมาณ 39.3%',
            B: 'ผิด — ลดลง 33.3%',
            C: 'ผิด — ลดลงประมาณ 21.4%',
            D: 'ถูกต้อง — ลดลงถึง 66.7% (สองในสาม) สูงที่สุดในแง่ร้อยละ',
          },
        },
      },
      {
        id: 'alevel-eng-p-vis-009-3',
        stem: 'By how many kilograms did total weekly cafeteria food waste decrease after the trayless policy?',
        choices: [
          { id: 'A', text: '85 kg' },
          { id: 'B', text: '140 kg' },
          { id: 'C', text: '220 kg' },
          { id: 'D', text: '360 kg' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'หมายเหตุใต้กราฟระบุว่าขยะอาหารรวมลดจาก 360 kg เหลือ 220 kg ดังนั้นลดลง 360 − 220 = 140 kg (หรือบวกผลต่างทั้ง 4 หมวด: 55 + 30 + 15 + 40 = 140 kg)',
          distractors: {
            A: 'ผิด — 85 kg คือปริมาณข้าวและธัญพืชหลังใช้นโยบาย',
            B: 'ถูกต้อง — 360 − 220 = 140 กิโลกรัม',
            C: 'ผิด — 220 kg คือยอดขยะรวมหลังใช้นโยบาย ไม่ใช่ยอดที่ลดลง',
            D: 'ผิด — 360 kg คือยอดขยะรวมก่อนใช้นโยบาย',
          },
        },
      },
    ],
    explanation: {
      summary:
        'กราฟเปรียบเทียบ Before vs After นิยมแยกคำถามระหว่าง "Absolute reduction (หน่วยจริง)" กับ "Percentage drop (ร้อยละ)"',
      distractors: {},
    },
    tips: [
      'แยกคำสองคำนี้ให้แม่นเสมอ: absolute reduction (ผลต่างตัวเลขจริง) vs percentage drop (ผลต่าง ÷ ค่าเดิม × 100)',
    ],
    tags: ['visual-reading', 'comparison', 'sustainability'],
    estimatedSeconds: 180,
    source: 'original',
    version: 1,
  },

  // Passage-Group Visual 2 (3 items)
  {
    id: 'alevel-eng-p-vis-010',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Table: Grade 12 Sleep Duration vs. Academic Focus Survey',
      kind: 'table',
      body: 'A wellness committee surveyed 600 Grade 12 students about their average school-night sleep duration, whether they used screens within 30 minutes of bedtime, and whether they felt alert during morning classes.',
      svg: PRACTICE_VIS_SLEEP_TABLE_SVG,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-vis-010-1',
        stem: 'According to the table, what percentage of the surveyed students sleep FEWER than 7 hours on school nights?',
        choices: [
          { id: 'A', text: '22%' },
          { id: 'B', text: '38%' },
          { id: 'C', text: '60%' },
          { id: 'D', text: '88%' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'นักเรียนที่นอนน้อยกว่า 7 ชั่วโมงประกอบด้วย 2 กลุ่มคือ Under 6 hours (22%) และ 6 to 6.9 hours (38%) รวมเป็น 22% + 38% = 60%',
          distractors: {
            A: 'ผิด — 22% คือน้อยกว่า 6 ชั่วโมงเพียงกลุ่มเดียว',
            B: 'ผิด — 38% คือกลุ่ม 6–6.9 ชั่วโมงเพียงกลุ่มเดียว',
            C: 'ถูกต้อง — 22% + 38% = 60%',
            D: 'ผิด — 88% คือสัดส่วนนักเรียนกลุ่มนอน 8+ ชม. ที่รู้สึกตื่นตัวในห้องเรียน',
          },
        },
      },
      {
        id: 'alevel-eng-p-vis-010-2',
        stem: 'Which overall relationship is clearly demonstrated across the four rows of the table?',
        choices: [
          {
            id: 'A',
            text: 'Longer nightly sleep is associated with lower late screen use and higher classroom alertness.',
          },
          {
            id: 'B',
            text: 'Students who use screens right before bed report the highest alertness in morning classes.',
          },
          {
            id: 'C',
            text: 'The majority of surveyed Grade 12 students sleep at least eight hours every night.',
          },
          {
            id: 'D',
            text: 'Classroom alertness drops steadily once students sleep more than seven hours.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'เมื่อไล่จากแถวบนลงล่าง (ชั่วโมงนอนเพิ่มขึ้น) อัตราการใช้จอก่อนนอนลดลงจาก 84% → 65% → 39% → 21% ขณะที่ความตื่นตัวในห้องเรียนเพิ่มขึ้นจาก 31% → 54% → 79% → 88%',
          distractors: {
            A: 'ถูกต้อง — สะท้อนความสัมพันธ์ทั้งสองคอลัมน์ได้อย่างแม่นยำ',
            B: 'ผิด — ความสัมพันธ์ตรงข้ามโดยสิ้นเชิง',
            C: 'ผิด — กลุ่มนอน 8+ ชั่วโมงมีเพียง 12% ไม่ใช่ส่วนใหญ่',
            D: 'ผิด — ความตื่นตัวเพิ่มขึ้นถึง 79% และ 88%',
          },
        },
      },
      {
        id: 'alevel-eng-p-vis-010-3',
        stem: 'How many surveyed students belong to the "8+ hours" sleep category?',
        choices: [
          { id: 'A', text: '12 students' },
          { id: 'B', text: '72 students' },
          { id: 'C', text: '132 students' },
          { id: 'D', text: '168 students' },
        ],
        answer: 'B',
        explanation: {
          summary: 'กลุ่ม 8+ hours คิดเป็น 12% ของผู้ตอบแบบสอบถามทั้งหมด 600 คน ดังนั้น 12% × 600 = 72 คน',
          distractors: {
            A: 'ผิด — 12 คือร้อยละ (12%) ไม่ใช่จำนวนคน',
            B: 'ถูกต้อง — 0.12 × 600 = 72 คน',
            C: 'ผิด — 132 คนคือ 22% (Under 6 hours)',
            D: 'ผิด — 168 คนคือ 28% (7 to 7.9 hours)',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ตารางข้อมูลเชิงสำรวจเน้นการรวมช่วงข้อมูล (Under 6 + 6–6.9 = under 7), การจับความสัมพันธ์ข้ามคอลัมน์ และการแปลงเปอร์เซ็นต์เป็นจำนวนคน',
      distractors: {},
    },
    tips: [
      'ระวังความต่างระหว่าง "Share of Students" (สัดส่วนจากทั้งหมด 600 คน) กับคอลัมน์ "Alert in Class" (ร้อยละภายในแต่ละกลุ่ม)',
    ],
    tags: ['visual-reading', 'table', 'health'],
    estimatedSeconds: 190,
    source: 'original',
    version: 1,
  },

  // Passage-Group Visual 3 (3 items)
  {
    id: 'alevel-eng-p-vis-011',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Chart: Youth Volunteer Hours in Harbor City (2024 vs 2025)',
      kind: 'chart',
      body: 'The Harbor City Youth Civic Council compiled total volunteer hours logged by high school and university students across four community sectors in 2024 and 2025.',
      svg: PRACTICE_VIS_VOLUNTEER_SVG,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-vis-011-1',
        stem: 'Which sector recorded the ONLY decline in volunteer hours from 2024 to 2025?',
        choices: [
          { id: 'A', text: 'Environment' },
          { id: 'B', text: 'Tutoring' },
          { id: 'C', text: 'Elder Care' },
          { id: 'D', text: 'Animal Shelter' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Animal Shelter เป็นหมวดเดียวที่ชั่วโมงอาสาลดลง จาก 500 ชั่วโมงในปี 2024 เหลือ 450 ชั่วโมงในปี 2025 ขณะที่อีก 3 หมวดเพิ่มขึ้นทั้งหมด',
          distractors: {
            A: 'ผิด — เพิ่มจาก 800 เป็น 1,200 ชั่วโมง',
            B: 'ผิด — เพิ่มจาก 950 เป็น 1,050 ชั่วโมง',
            C: 'ผิด — เพิ่มจาก 600 เป็น 750 ชั่วโมง',
            D: 'ถูกต้อง — ลดลงจาก 500 เหลือ 450 ชั่วโมง',
          },
        },
      },
      {
        id: 'alevel-eng-p-vis-011-2',
        stem: 'By what percentage did volunteer hours in the Environment sector grow between 2024 and 2025?',
        choices: [
          { id: 'A', text: '25%' },
          { id: 'B', text: '40%' },
          { id: 'C', text: '50%' },
          { id: 'D', text: '150%' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Environment เพิ่มจาก 800 เป็น 1,200 ชั่วโมง หรือเพิ่มขึ้น 400 ชั่วโมง คิดเป็นอัตราการเติบโต (400 ÷ 800) × 100 = 50%',
          distractors: {
            A: 'ผิด — 25% คืออัตราการเติบโตของ Elder Care (150 ÷ 600)',
            B: 'ผิด — สับสนตัวเลข 400 ชั่วโมงกับ 40%',
            C: 'ถูกต้อง — เพิ่มขึ้น 400 จากฐาน 800 เท่ากับ 50%',
            D: 'ผิด — 1,200 เป็น 150% ของ 800 แต่ "เติบโตขึ้น (grow by)" คือ 50%',
          },
        },
      },
      {
        id: 'alevel-eng-p-vis-011-3',
        stem: 'Which statement accurately compares 2024 and 2025 rankings?',
        choices: [
          { id: 'A', text: 'Tutoring ranked first in both 2024 and 2025.' },
          { id: 'B', text: 'Environment overtook Tutoring to become the top sector in 2025.' },
          { id: 'C', text: 'Elder Care overtook Tutoring in 2025.' },
          { id: 'D', text: 'Combined volunteer hours across all four sectors fell in 2025.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ในปี 2024 Tutoring อยู่อันดับ 1 (950 ชม.) นำหน้า Environment (800 ชม.) แต่ในปี 2025 Environment พุ่งเป็น 1,200 ชม. แซง Tutoring (1,050 ชม.) ขึ้นเป็นอันดับ 1',
          distractors: {
            A: 'ผิด — ปี 2025 Tutoring ตกมาอยู่อันดับ 2',
            B: 'ถูกต้อง — Environment แซง Tutoring ขึ้นอันดับ 1 ในปี 2025',
            C: 'ผิด — Elder Care (750) ยังน้อยกว่า Tutoring (1,050)',
            D: 'ผิด — ยอดรวมเพิ่มขึ้นจาก 2,850 เป็น 3,450 ชั่วโมง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'กราฟเปรียบเทียบ 2 ปีทดสอบทั้งการหาหมวดที่ลดลง การคำนวณเปอร์เซ็นต์การเติบโต (grow by) และการสลับอันดับ (overtook)',
      distractors: {},
    },
    tips: ['ระวังความต่างระหว่าง "grow by 50%" (เพิ่มขึ้น 50% จากเดิม) กับ "reach 150% of the 2024 level"'],
    tags: ['visual-reading', 'grouped-bar', 'civic'],
    estimatedSeconds: 190,
    source: 'original',
    version: 1,
  },
];
