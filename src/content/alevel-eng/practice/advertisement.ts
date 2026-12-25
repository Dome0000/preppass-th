import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Reading: Advertisement & Notices (eng-ad)
 * 1 standalone mcq + 5 passage-groups × 3 subQuestions = 16 blueprint items
 */
export const practiceAdvertisement: Question[] = [
  {
    id: 'alevel-eng-p-ad-002',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 2,
    type: 'mcq',
    stem: 'Read the notice: "GREENLEAF NIGHT MARKET — Every Friday & Saturday, 5:00 PM–10:00 PM. Bring a reusable container and receive 15% off at all participating food stalls. Free shuttle buses depart from Central Station every 20 minutes."\n\nHow can visitors qualify for the 15% discount?',
    choices: [
      { id: 'A', text: 'By arriving on the free shuttle bus from Central Station' },
      { id: 'B', text: 'By registering online as a food stall vendor' },
      { id: 'C', text: 'By visiting the market before 5:00 PM on Sunday' },
      { id: 'D', text: 'By bringing their own reusable food container' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ประกาศระบุชัดเจนว่า "Bring a reusable container and receive 15% off at all participating food stalls."',
      distractors: {
        A: 'ผิด — รถรับส่งฟรีเป็นบริการแยก ไม่ใช่เงื่อนไขส่วนลด',
        B: 'ผิด — ไม่ได้ระบุเงื่อนไขการลงทะเบียนผู้ขาย',
        C: 'ผิด — ตลาดเปิดศุกร์–เสาร์ ไม่ใช่วันอาทิตย์ และเปิด 17:00 น.',
        D: 'ถูกต้อง — นำภาชนะใช้ซ้ำมาเองเพื่อรับส่วนลด 15%',
      },
    },
    tips: ['สแกนหาคำสำคัญ "15%" หรือ "discount" ในประกาศเพื่อตอบอย่างรวดเร็ว'],
    tags: ['reading', 'advertisement'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-ad-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 1,
    type: 'passage-group',
    stimulus: {
      title: 'CITY BOTANICAL CONSERVATORY — Twilight Orchid Exhibition',
      kind: 'passage',
      body: `DISCOVER OVER 400 RARE TROPICAL ORCHIDS UNDER SOFT LANTERN LIGHT!
Dates: October 10 – October 26 | Extended Evening Hours: 5:30 PM – 9:30 PM (Last entry 8:45 PM)
Admission: Adults $12 | Seniors (60+) & Students $7 | Children under 6 enter FREE
Bonus Event: Free 30-minute guided botany walks depart from the Glasshouse Fountain at 6:30 PM and 7:45 PM (no reservation needed; limited to 25 guests per walk).
Photography: Personal handheld cameras and smartphones are welcome. Tripods and flash photography are strictly prohibited inside the greenhouse to protect walkways and delicate blossoms.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-ad-003-1',
        stem: 'What is the latest time a visitor can enter the Twilight Orchid Exhibition?',
        choices: [
          { id: 'A', text: '5:30 PM' },
          { id: 'B', text: '7:45 PM' },
          { id: 'C', text: '8:45 PM' },
          { id: 'D', text: '9:30 PM' },
        ],
        answer: 'C',
        explanation: {
          summary: 'ประกาศระบุเวลาเข้าชมรอบสุดท้ายในวงเล็บว่า "(Last entry 8:45 PM)"',
          distractors: {
            A: 'ผิด — เป็นเวลาเริ่มเปิดรอบค่ำ',
            B: 'ผิด — เป็นเวลารอบเดินชมพร้อมวิทยากร',
            C: 'ถูกต้อง — Last entry 8:45 PM',
            D: 'ผิด — เป็นเวลาปิดงาน',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-003-2',
        stem: 'What is TRUE about the guided botany walks?',
        choices: [
          { id: 'A', text: 'Visitors must reserve a spot online at least a week ahead.' },
          { id: 'B', text: 'Each walk accepts up to twenty-five participants on a drop-in basis.' },
          { id: 'C', text: 'They cost an extra $7 on top of general admission.' },
          { id: 'D', text: 'They run continuously every thirty minutes until closing time.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ระบุว่าเดินชมฟรีไม่ต้องจองล่วงหน้า ("no reservation needed") และจำกัดรอบละ 25 คน มีเพียง 2 รอบคือ 18:30 น. และ 19:45 น.',
          distractors: {
            A: 'ผิด — ไม่ต้องจองล่วงหน้า (no reservation needed)',
            B: 'ถูกต้อง — รับสูงสุด 25 คนแบบไม่ต้องจองล่วงหน้า (drop-in basis)',
            C: 'ผิด — เป็นกิจกรรมฟรี (Free 30-minute guided botany walks)',
            D: 'ผิด — มีเพียง 2 รอบเวลา ไม่ได้ออกทุก 30 นาที',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-003-3',
        stem: 'Which photography rule must visitors follow inside the greenhouse?',
        choices: [
          { id: 'A', text: 'All smartphones must be left in lockers outside.' },
          { id: 'B', text: 'Only professional photographers may take pictures.' },
          { id: 'C', text: 'Flash and tripods are not allowed.' },
          { id: 'D', text: 'Visitors may use flash only after 8:45 PM.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หัวข้อ Photography ห้ามใช้ขาตั้งกล้องและแฟลชอย่างเคร่งครัด ("Tripods and flash photography are strictly prohibited")',
          distractors: {
            A: 'ผิด — สมาร์ตโฟนและกล้องถือด้วยมือใช้ได้ตามปกติ',
            B: 'ผิด — บุคคลทั่วไปใช้กล้องส่วนตัวได้',
            C: 'ถูกต้อง — ห้ามใช้แฟลชและขาตั้งกล้อง',
            D: 'ผิด — ไม่มีข้อยกเว้นให้ใช้แฟลชหลัง 20:45 น.',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ประกาศงานนิทรรศการมักทดสอบตัวเลขเวลา (Last entry vs Closing time) เงื่อนไขกิจกรรมเสริม และข้อห้ามเฉพาะพื้นที่',
      distractors: {},
    },
    tips: ['ระวังตัวลวงเวลาปิดงาน (9:30 PM) กับเวลาเข้าชมรอบสุดท้าย (Last entry 8:45 PM) ซึ่งเป็นกับดักคลาสสิก'],
    tags: ['reading', 'advertisement', 'exhibition'],
    estimatedSeconds: 130,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-ad-004',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'BRIGHTPATH LANGUAGE STUDIO — Intensive IELTS & Academic Writing Bootcamp',
      kind: 'passage',
      body: `STRENGTHEN YOUR ACADEMIC ENGLISH IN JUST FOUR WEEKS!
• Format: Live small-group online classes (max 10 students per class) held Mon, Wed, and Fri from 6:30 PM to 8:30 PM.
• Curriculum: Structured essay drafting, data-commentary reports, academic paraphrasing, and weekly 1-on-1 instructor feedback (20 minutes per student).
• Tuition: $240 for the full 4-week cycle. Enroll with a study partner and both students receive $30 off.
• Placement Check: All first-time registrants must complete a free 25-minute online diagnostic writing task at least 48 hours before Day 1 so we can place you at the right level.
• Attendance Certificate: Issued automatically to participants who attend at least 80% of live sessions and submit all four weekly essays.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-ad-004-1',
        stem: 'How much would TWO friends pay altogether if they enroll together under the study-partner offer?',
        choices: [
          { id: 'A', text: '$210' },
          { id: 'B', text: '$420' },
          { id: 'C', text: '$450' },
          { id: 'D', text: '$480' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ค่าเรียนปกติคนละ $240 เมื่อสมัครคู่ลดคนละ $30 ("both students receive $30 off") เหลือคนละ $210 รวม 2 คนเท่ากับ $420',
          distractors: {
            A: 'ผิด — $210 คือราคาต่อ 1 คน ไม่ใช่ราคารวม 2 คน (altogether)',
            B: 'ถูกต้อง — ($240 − $30) × 2 = $420',
            C: 'ผิด — หักส่วนลด $30 เพียงคนเดียวแทนที่จะหักทั้งสองคน',
            D: 'ผิด — ราคาเต็ม 2 คนโดยไม่ได้หักส่วนลด',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-004-2',
        stem: 'What must new students do before the bootcamp begins?',
        choices: [
          { id: 'A', text: 'Submit four completed essays on the first evening' },
          { id: 'B', text: 'Visit the studio campus to meet their instructor in person' },
          { id: 'C', text: 'Take a complimentary 25-minute online placement writing check' },
          { id: 'D', text: 'Purchase a separate textbook for data-commentary reports' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หัวข้อ Placement Check ระบุว่าผู้สมัครครั้งแรกต้องทำแบบทดสอบการเขียนวัดระดับออนไลน์ฟรี 25 นาทีอย่างน้อย 48 ชั่วโมงก่อนวันเรียนวันแรก',
          distractors: {
            A: 'ผิด — เรียงความ 4 ชิ้นทยอยส่งรายสัปดาห์ระหว่างเรียน',
            B: 'ผิด — คอร์สเรียนออนไลน์ทั้งหมด ไม่ต้องเดินทางไปสถาบัน',
            C: 'ถูกต้อง — complimentary = free ตรงกับเงื่อนไข Placement Check',
            D: 'ผิด — ไม่มีการบังคับซื้อตำราแยก',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-004-3',
        stem: 'What is required to earn an Attendance Certificate?',
        choices: [
          { id: 'A', text: 'Attending every single class without missing a session' },
          { id: 'B', text: 'Scoring above 80% on the initial diagnostic writing task' },
          {
            id: 'C',
            text: 'Paying an extra administrative fee at the end of Week 4',
          },
          {
            id: 'D',
            text: 'Attending at least 80% of live classes and turning in all four weekly essays',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'บรรทัดสุดท้ายระบุเงื่อนไข 2 ข้อครบถ้วนคือเข้าเรียนสดอย่างน้อย 80% และส่งเรียงความประจำสัปดาห์ครบทั้ง 4 ชิ้น',
          distractors: {
            A: 'ผิด — กำหนดขั้นต่ำ 80% ไม่ใช่ 100%',
            B: 'ผิด — 80% คือเกณฑ์การเข้าเรียน ไม่ใช่คะแนนสอบวัดระดับ',
            C: 'ผิด — ระบุว่า "Issued automatically" ไม่มีค่าธรรมเนียมเพิ่ม',
            D: 'ถูกต้อง — ตรงตามเงื่อนไข Attendance Certificate ทุกคำ',
          },
        },
      },
    ],
    explanation: {
      summary:
        'โฆษณาคอร์สเรียนมักแฝงโจทย์คำนวณส่วนลด (both receive $30 off) และเงื่อนไขคู่ (and) สำหรับใบประกาศนียบัตร',
      distractors: {},
    },
    tips: [
      'ระวังคำว่า "both students receive $30 off" เทียบกับ "$30 off per pair" เพราะยอดรวมต่างกันทันที',
    ],
    tags: ['reading', 'advertisement', 'education'],
    estimatedSeconds: 150,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-ad-005',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'JOB POSTING: Part-Time Museum Gallery Assistant (Weekend Team)',
      kind: 'passage',
      body: `MERIDIAN SCIENCE MUSEUM is seeking enthusiastic university students to join our Weekend Gallery Team!
Role Overview: Welcome visitors at interactive physics and climate exhibits, demonstrate hands-on tabletop experiments, and assist school groups with wayfinding.
Schedule: Saturdays and Sundays, 9:00 AM – 4:30 PM (includes a paid 45-minute lunch break).
Compensation: $16/hour plus complimentary museum membership for you and two family members.
Qualifications:
• Currently enrolled in an undergraduate program (any major welcome—strong communication matters more than a science background).
• Comfortable speaking clearly in front of small groups of 10–15 visitors.
• Fluency in English required; conversational Thai, Mandarin, or Japanese is a strong plus.
How to Apply: Email a 1-page résumé and a short paragraph (max 150 words) describing your favorite everyday science phenomenon to careers@meridianmuseum.example by May 18. Shortlisted candidates will be invited for a 15-minute group demo interview on May 24.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-ad-005-1',
        stem: 'Which applicant would meet all the required qualifications for this position?',
        choices: [
          {
            id: 'A',
            text: 'A history undergraduate who speaks fluent English and enjoys presenting to small groups',
          },
          {
            id: 'B',
            text: 'A high school sophomore who won a national physics olympiad',
          },
          { id: 'C', text: 'A retired physics professor available only on Tuesday mornings' },
          {
            id: 'D',
            text: 'A university student who speaks Mandarin fluently but cannot communicate in English',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'คุณสมบัติบังคับคือกำลังเรียนปริญญาตรี (สาขาใดก็ได้), สื่อสารกลุ่มย่อยได้ดี และใช้ภาษาอังกฤษคล่อง ส่วนสาขาวิทยาศาสตร์และภาษาที่สามเป็นเพียงข้อได้เปรียบ',
          distractors: {
            A: 'ถูกต้อง — สาขาประวัติศาสตร์สมัครได้ ("any major welcome") และตรงคุณสมบัติบังคับครบ',
            B: 'ผิด — ยังเป็นนักเรียนมัธยม ไม่ใช่นักศึกษาปริญญาตรี',
            C: 'ผิด — ไม่ใช่นักศึกษาปริญญาตรีและไม่ว่างเสาร์–อาทิตย์',
            D: 'ผิด — ภาษาอังกฤษเป็นข้อบังคับ (required) ส่วนภาษาจีนเป็นเพียงจุดเสริม',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-005-2',
        stem: 'What perk is offered in addition to the hourly wage?',
        choices: [
          { id: 'A', text: 'Free museum membership for the employee and two family members' },
          { id: 'B', text: 'Full university tuition reimbursement every semester' },
          { id: 'C', text: 'Complimentary round-trip flights during school holidays' },
          { id: 'D', text: 'A guaranteed full-time research contract upon graduation' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'หัวข้อ Compensation ระบุว่าได้รับค่าจ้าง $16/ชั่วโมง พร้อมสิทธิ์สมาชิกพิพิธภัณฑ์ฟรีสำหรับตัวเองและครอบครัวอีก 2 คน',
          distractors: {
            A: 'ถูกต้อง — ตรงกับบรรทัด Compensation',
            B: 'ผิด — ไม่มีการกล่าวถึงทุนค่าเล่าเรียน',
            C: 'ผิด — ไม่มีการกล่าวถึงตั๋วเครื่องบิน',
            D: 'ผิด — ไม่มีการรับรองสัญญาจ้างงานวิจัยหลังเรียนจบ',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-005-3',
        stem: 'What must applicants submit by May 18?',
        choices: [
          { id: 'A', text: 'A recorded 15-minute video demonstration of a physics experiment' },
          { id: 'B', text: 'A one-page résumé and a brief paragraph about a science phenomenon' },
          { id: 'C', text: 'Two recommendation letters from science professors' },
          { id: 'D', text: 'An official university transcript and a Mandarin certificate' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'หัวข้อ How to Apply ระบุให้ส่ง résumé 1 หน้าและย่อหน้าสั้นไม่เกิน 150 คำอธิบายปรากฏการณ์วิทยาศาสตร์ใกล้ตัวที่ชอบภายใน 18 พ.ค.',
          distractors: {
            A: 'ผิด — การสาธิต 15 นาทีคือรอบสัมภาษณ์วันที่ 24 พ.ค. สำหรับผู้ผ่านคัดเลือก ไม่ใช่ส่งวันที่ 18 พ.ค.',
            B: 'ถูกต้อง — ตรงตามเงื่อนไข How to Apply',
            C: 'ผิด — ไม่ได้ขอจดหมายรับรอง',
            D: 'ผิด — ไม่ได้ขอทรานสคริปต์หรือใบรับรองภาษาจีน',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ประกาศรับสมัครงานมักแยก "ข้อบังคับ (Required)" ออกจาก "ข้อได้เปรียบ (A plus)" อย่างชัดเจน ต้องอ่านแยกสองส่วนนี้ให้ขาด',
      distractors: {},
    },
    tips: ['ระวังความต่างระหว่าง Required (บังคับ) กับ A strong plus / Preferred (มีจะดีมากแต่ไม่บังคับ)'],
    tags: ['reading', 'advertisement', 'job-posting'],
    estimatedSeconds: 160,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-ad-006',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'MUNICIPAL BIKE-SHARE SERVICE NOTICE — Route Upgrade & Free Trial Week',
      kind: 'passage',
      body: `PUBLIC NOTICE FROM METRO MOBILITY OFFICE
Starting Monday, April 7, all 35 docking stations along the Riverside Loop will be upgraded with electric-assist bicycles (e-bikes).
• Brief Downtime: Stations 12 through 18 near the Old Market will be offline on Sunday, April 6 from 10:00 PM to 5:00 AM for rack wiring. Riders should return bikes to Station 11 or Station 19 during those hours.
• Free Trial Week (April 7–13): Registered app users receive two free 30-minute e-bike rides per day. Trips exceeding 30 minutes are billed at the standard rate of $0.15 per additional minute.
• Safety Reminder: E-bike riders must be at least 16 years old. Helmets are strongly recommended and are available to borrow free of charge from the Riverside Visitor Kiosk with a refundable $5 deposit.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-ad-006-1',
        stem: 'What should a rider do if they want to return a bicycle near the Old Market at 11:30 PM on Sunday, April 6?',
        choices: [
          { id: 'A', text: 'Dock the bicycle at Station 11 or Station 19 instead.' },
          { id: 'B', text: 'Leave the bicycle unlocked outside Station 12 until 5:00 AM.' },
          { id: 'C', text: 'Bring the bicycle to the Riverside Visitor Kiosk for a $5 refund.' },
          { id: 'D', text: 'Keep the bicycle overnight for free under the Trial Week offer.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ช่วง 22:00–05:00 น. ของคืนวันที่ 6 เม.ย. สถานี 12–18 ปิดปรับปรุงระบบสายไฟ ประกาศจึงแนะนำให้คืนจักรยานที่สถานี 11 หรือ 19 แทน',
          distractors: {
            A: 'ถูกต้อง — ตรงตามคำแนะนำในหัวข้อ Brief Downtime',
            B: 'ผิด — ไม่ได้อนุญาตให้จอดทิ้งไว้โดยไม่ล็อก',
            C: 'ผิด — เคาน์เตอร์นักท่องเที่ยวมีไว้ยืมหมวกกันน็อก ไม่ใช่คืนจักรยานตอนดึก',
            D: 'ผิด — ช่วงทดลองฟรีเริ่มวันที่ 7 เม.ย. และจำกัดครั้งละ 30 นาที',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-006-2',
        stem: 'During Free Trial Week, how much would a registered app user pay for a single 40-minute e-bike ride?',
        choices: [
          { id: 'A', text: '$0.00' },
          { id: 'B', text: '$1.50' },
          { id: 'C', text: '$4.50' },
          { id: 'D', text: '$6.00' },
        ],
        answer: 'B',
        explanation: {
          summary: 'ฟรี 30 นาทีแรก ส่วนที่เกินคือ 40 − 30 = 10 นาที คิดนาทีละ $0.15 ดังนั้น 10 × $0.15 = $1.50',
          distractors: {
            A: 'ผิด — ฟรีเฉพาะ 30 นาทีแรกเท่านั้น',
            B: 'ถูกต้อง — เกินมา 10 นาที × $0.15 = $1.50',
            C: 'ผิด — คำนวณจาก 30 นาทีแทน 10 นาที',
            D: 'ผิด — คำนวณเต็ม 40 นาทีโดยไม่หัก 30 นาทีฟรี',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-006-3',
        stem: 'Which statement about helmets is accurate according to the notice?',
        choices: [
          { id: 'A', text: 'They cost a non-refundable rental fee of $5 per ride.' },
          {
            id: 'B',
            text: 'They can be borrowed for free if riders leave a refundable $5 deposit.',
          },
          { id: 'C', text: 'Only riders under 16 are eligible to borrow helmets.' },
          { id: 'D', text: 'They are locked inside the basket of every e-bike automatically.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายระบุว่าสามารถยืมหมวกกันน็อกฟรีได้ที่ Riverside Visitor Kiosk โดยมีค่ามัดจำ $5 ที่ได้รับคืนเมื่อส่งคืน (refundable $5 deposit)',
          distractors: {
            A: 'ผิด — เป็นค่ามัดจำที่คืนได้ (refundable) ไม่ใช่ค่าเช่าที่ไม่ได้คืน',
            B: 'ถูกต้อง — ยืมฟรีโดยวางมัดจำ $5 แบบได้คืน',
            C: 'ผิด — ผู้ขี่ e-bike ต้องอายุอย่างน้อย 16 ปีขึ้นไป',
            D: 'ผิด — ต้องไปยืมที่ Riverside Visitor Kiosk',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ประกาศสาธารณะมักรวม 3 ประเด็นสำคัญ: ช่วงเวลาปิดปรับปรุง (Downtime), การคิดค่าบริการส่วนเกิน และเงื่อนไข refundable deposit',
      distractors: {},
    },
    tips: ['ระวังคำว่า "refundable deposit" (เงินมัดจำที่ได้รับคืน) กับ "fee" (ค่าธรรมเนียมที่จ่ายขาด)'],
    tags: ['reading', 'advertisement', 'public-notice'],
    estimatedSeconds: 160,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-ad-007',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'SOLARPRESS PUBLISHING — Young Essayists Annual Contest',
      kind: 'passage',
      body: `CALL FOR ENTRIES: "CITIES WE WANT TO INHERIT"
SolarPress Publishing invites high school students (Grades 10–12) worldwide to submit an original English essay of 800–1,000 words exploring practical solutions for sustainable urban living.
• Prizes: First Place receives a $1,000 scholarship grant plus publication in the SolarPress Yearbook; two Runners-Up receive $400 each and publication.
• Originality Rules: Submissions must be sole-authored by the student. Essays containing AI-generated paragraphs or previously published work will be disqualified. Sources must be cited in APA or MLA format.
• Judging Criteria: Clarity of argument (40%), depth of research & examples (35%), and style & mechanics (25%).
• Submission Window: Upload a blind PDF (remove your name and school from the essay document itself) through our portal before 11:59 PM UTC on July 31. No entry fee is required.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-ad-007-1',
        stem: 'Which essay submission would be DISQUALIFIED under the contest rules?',
        choices: [
          { id: 'A', text: 'An 850-word essay citing three academic journals in MLA format' },
          {
            id: 'B',
            text: "An 810-word essay uploaded as a PDF without the author's name inside the file",
          },
          {
            id: 'C',
            text: 'A 990-word essay written by a Grade 10 student living outside the United States',
          },
          {
            id: 'D',
            text: 'A 920-word essay co-written by two Grade 11 classmates',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'กติกา Originality Rules ระบุชัดว่า "Submissions must be sole-authored by the student." (ต้องเขียนคนเดียวเท่านั้น) ดังนั้นงานที่เขียนร่วมกัน 2 คนจะถูกตัดสิทธิ์',
          distractors: {
            A: 'ผิด — อยู่ในเกณฑ์ 800–1,000 คำและอ้างอิงแบบ MLA ถูกต้อง',
            B: 'ผิด — เป็นการส่งแบบ blind PDF ซึ่งตรงตามกติกา',
            C: 'ผิด — รับนักเรียน ม.ปลาย (Grades 10–12) ทั่วโลก (worldwide)',
            D: 'ถูกต้อง — ผิดกติกา sole-authored เพราะเขียนร่วมกัน 2 คน',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-007-2',
        stem: 'Why does the contest instruct entrants to upload a "blind PDF"?',
        choices: [
          {
            id: 'A',
            text: 'So runners-up can remain anonymous in the printed Yearbook',
          },
          { id: 'B', text: 'So the portal can automatically translate essays into English' },
          { id: 'C', text: 'So entrants do not have to include APA or MLA citations' },
          {
            id: 'D',
            text: "So judges can evaluate essays without knowing the writer's identity or school",
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ในวงเล็บอธิบายคำว่า blind PDF ว่า "(remove your name and school from the essay document itself)" เพื่อให้การตัดสินเป็นธรรมโดยไม่ทราบชื่อหรือโรงเรียนของผู้เขียน',
          distractors: {
            A: 'ผิด — เป็นเงื่อนไขตอนส่งไฟล์ให้กรรมการ ไม่ใช่การปิดชื่อในหนังสือรุ่น',
            B: 'ผิด — ไม่เกี่ยวกับการแปลภาษาอัตโนมัติ',
            C: 'ผิด — ยังต้องใส่การอ้างอิง APA หรือ MLA ตามเดิม',
            D: 'ถูกต้อง — ลบชื่อและโรงเรียนออกเพื่อการตรวจให้คะแนนแบบไม่เปิดเผยตัวตน',
          },
        },
      },
      {
        id: 'alevel-eng-p-ad-007-3',
        stem: 'Which judging criterion carries the GREATEST weight in scoring?',
        choices: [
          { id: 'A', text: 'Style and mechanics' },
          { id: 'B', text: 'Clarity of argument' },
          { id: 'C', text: 'Depth of research and examples' },
          { id: 'D', text: 'Word count closest to 1,000 words' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'เกณฑ์ให้คะแนนคือ Clarity of argument (40%), depth of research & examples (35%), และ style & mechanics (25%) ดังนั้นความชัดเจนของข้อโต้แย้งมีน้ำหนักมากที่สุด',
          distractors: {
            A: 'ผิด — มีน้ำหนักน้อยที่สุด (25%)',
            B: 'ถูกต้อง — สูงที่สุดที่ 40%',
            C: 'ผิด — เป็นอันดับสอง (35%)',
            D: 'ผิด — ไม่มีเกณฑ์ให้คะแนนพิเศษสำหรับความยาวใกล้ 1,000 คำ',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ประกาศประกวดผลงานมักซ่อนคำศัพท์สำคัญ เช่น sole-authored (เขียนคนเดียว), disqualified (ตัดสิทธิ์) และ blind PDF (ไฟล์ไม่ระบุตัวตนผู้เขียน)',
      distractors: {},
    },
    tips: [
      'เวลาเจอคำว่า "blind review / blind PDF" ในบริบทวิชาการ ให้รู้ทันทีว่าหมายถึงการปิดชื่อผู้เขียนเพื่อให้ประเมินอย่างเป็นกลาง',
    ],
    tags: ['reading', 'advertisement', 'contest'],
    estimatedSeconds: 160,
    source: 'original',
    version: 1,
  },
];
