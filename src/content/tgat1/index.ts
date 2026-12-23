import type { ExamContentPack } from '../../data/registry';
import type { Lesson, Question } from '../../lib/schema';

const practice: Question[] = [
  {
    id: 'tgat1-p-qr-001',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 1,
    type: 'mcq',
    stem: 'A: Would you mind turning down the volume a little? I am preparing for my presentation.\nB: __________',
    choices: [
      { id: 'A', text: 'Yes, I would love to turn it up.' },
      { id: 'B', text: 'Not at all. Sorry for the disturbance.' },
      { id: 'C', text: 'Never mind, you can keep studying.' },
      { id: 'D', text: 'No, I am busy right now.' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'เมื่อมีผู้ถามด้วยประโยคขอร้องอย่างสุภาพว่า "Would you mind + V.ing?" หากยินดีทำให้ ต้องตอบเชิงปฏิเสธว่า "ไม่รังเกียจเลย" เช่น Not at all / Of course not',
      distractors: {
        A: 'ตอบ Yes แปลว่ารังเกียจ และ turn it up หมายถึงเพิ่มเสียงซึ่งตรงข้ามกับคำขอ',
        B: 'ถูกต้อง — Not at all แปลว่าไม่รังเกียจเลย พร้อมขอโทษอย่างสุภาพ',
        C: 'Never mind ใช้เมื่ออีกฝ่ายขอโทษเรา ไม่ใช่เมื่อเราทำให้เขารบกวน',
        D: 'ความหมายขัดแย้งและไม่สุภาพตามบริบท',
      },
    },
    tips: ['จำสูตรลัด: Would you mind...? ถ้ายินดีทำให้ให้ตอบ Not at all / Certainly not'],
    tags: ['speaking', 'politeness', 'request'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-qr-002',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 2,
    type: 'mcq',
    stem: 'A: I did not get the scholarship I applied for last month.\nB: __________',
    choices: [
      { id: 'A', text: 'Congratulations on your hard work!' },
      { id: 'B', text: 'That is really unfortunate. Do not let it discourage you.' },
      { id: 'C', text: 'You should have applied for nothing.' },
      { id: 'D', text: 'It serves you right for trying.' },
    ],
    answer: 'B',
    explanation: {
      summary: 'A เล่าเรื่องผิดหวังที่ไม่ได้ทุนการศึกษา คำตอบที่เหมาะสมต้องแสดงความเห็นใจและให้กำลังใจ',
      distractors: {
        A: 'ใช้แสดงความยินดี ซึ่งไม่เข้ากับข่าวร้าย',
        B: 'ถูกต้อง — แสดงความเสียใจอย่างสุภาพและให้กำลังใจต่อ',
        C: 'สื่อความหมายตัดพ้อและผิดหลักการสื่อสาร',
        D: 'It serves you right แปลว่าสมน้ำหน้า ไม่สุภาพอย่างยิ่ง',
      },
    },
    tips: ['เช็กโทนอารมณ์ของประโยค A (บวก/ลบ) ก่อนตัดตัวเลือกเสมอ'],
    tags: ['speaking', 'empathy'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-qr-003',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 3,
    type: 'mcq',
    stem: 'A: How did the robotics club workshop go yesterday?\nB: __________',
    choices: [
      { id: 'A', text: 'We went there by school bus.' },
      { id: 'B', text: 'It turned out even better than we expected.' },
      { id: 'C', text: 'I am going to attend it tomorrow.' },
      { id: 'D', text: 'The workshop is held every Monday.' },
    ],
    answer: 'B',
    explanation: {
      summary: 'สำนวน "How did X go?" ใช้ถามผลลัพธ์หรือความเรียบร้อยของกิจกรรมที่ผ่านมาแล้ว',
      distractors: {
        A: 'หลอกคำว่า go ให้เข้าใจผิดว่าถามวิธีการเดินทาง',
        B: 'ถูกต้อง — turned out better than expected อธิบายผลลัพธ์ของกิจกรรมในอดีตได้ตรงประเด็น',
        C: 'Tense ผิด เพราะโจทย์ถามถึง yesterday',
        D: 'บอกตารางเวลาประจำ ไม่ได้ตอบว่าเมื่อวานเป็นอย่างไร',
      },
    },
    tips: ['ระวังกับดักคำพ้องเสียง/คำซ้ำ เช่น How did it go? ไม่ได้แปลว่าไปอย่างไร'],
    tags: ['speaking', 'idioms'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-sc-004',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'At the School Library',
      kind: 'dialogue',
      body: 'Ploy: Excuse me, I am looking for a reference book on urban sustainability, but it is not on the shelf.\nLibrarian: Let me check the catalog. Ah, it looks like someone borrowed it yesterday. __(1)__\nPloy: That would be great! How will I know when it is available?\nLibrarian: __(2)__',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-004-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Would you like me to place a hold on it for you?' },
          { id: 'B', text: 'Why did you not come earlier this week?' },
          { id: 'C', text: 'You must buy a new copy for the library.' },
          { id: 'D', text: 'Please return the book before Friday.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคถัดไป Ploy ตอบว่า "That would be great!" แสดงว่าบรรณารักษ์เสนอความช่วยเหลืออย่างสุภาพ',
          distractors: {
            A: 'ถูกต้อง — place a hold on a book หมายถึงจองคิวหนังสือไว้ให้',
            B: 'เป็นการตำหนิ ไม่สอดคล้องกับคำตอบรับของ Ploy',
            C: 'ไม่สมเหตุสมผลตามหน้าที่บรรณารักษ์',
            D: 'Ploy ยังไม่ได้ยืมหนังสือ',
          },
        },
      },
      {
        id: 'tgat1-p-sc-004-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'The library closes at six every evening.' },
          { id: 'B', text: 'We will send an automated notification to your student email.' },
          { id: 'C', text: 'You can find magazines on the second floor.' },
          { id: 'D', text: 'It was published in 2021.' },
        ],
        answer: 'B',
        explanation: {
          summary: 'Ploy ถามว่าจะรู้ได้อย่างไรเมื่อหนังสือพร้อมให้ยืม (How will I know...)',
          distractors: {
            A: 'บอกเวลาปิดห้องสมุด ไม่ตรงคำถาม',
            B: 'ถูกต้อง — แจ้งวิธีส่งการแจ้งเตือนทางอีเมลนักเรียน',
            C: 'บอกตำแหน่งนิตยสาร ไม่เกี่ยวข้อง',
            D: 'บอกปีที่พิมพ์ ไม่เกี่ยวข้อง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'การทำข้อสอบ Short Conversation ให้ดูประโยคก่อนและหลังช่องว่างเพื่อจับคู่เจตนาการสื่อสาร (Offer → Accept, Question → Direct Answer)',
      distractors: {},
    },
    tips: ['อ่านประโยคหลังช่องว่างก่อนเสมอ เพราะมักซ่อนคำใบ้ว่าช่องว่างคือการเสนอหรือคำถาม'],
    tags: ['dialogue', 'library'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-rc-005',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Urban Micro-Forests',
      kind: 'passage',
      body: 'In densely built cities where large parks are difficult to establish, urban planners are increasingly turning to "micro-forests"—compact plots of native trees planted closely together, sometimes no larger than a tennis court. Inspired by the Miyawaki method, these mini-ecosystems grow rapidly because diverse native species compete for sunlight while supporting each other underground through shared fungal networks.\n\nAlthough a single micro-forest cannot replace a sprawling regional park, studies across several Asian and European cities indicate that clustered native plantings can lower nearby street temperatures by up to 2 degrees Celsius and absorb storm runoff far more effectively than conventional grass lawns.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-rc-005-1',
        stem: 'What is the main purpose of this passage?',
        choices: [
          { id: 'A', text: 'To argue that large public parks should be replaced by tennis courts' },
          {
            id: 'B',
            text: 'To introduce urban micro-forests and explain their environmental benefits',
          },
          { id: 'C', text: 'To criticize the high maintenance costs of conventional grass lawns' },
          { id: 'D', text: 'To compare European and Asian forestry regulations' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าแรกแนะนำแนวคิด micro-forests และหลักการเติบโต ย่อหน้าสองสรุปประโยชน์ด้านสิ่งแวดล้อม (ลดอุณหภูมิ ดูดซับน้ำฝน)',
          distractors: {
            A: 'บิดเบือนข้อความ — บทความระบุชัดว่า cannot replace a sprawling regional park',
            B: 'ถูกต้อง — ครอบคลุมทั้ง 2 ย่อหน้าอย่างสมดุล',
            C: 'แคบเกินไปและบทความไม่ได้พูดถึงค่าบำรุงรักษา',
            D: 'ไม่ได้เปรียบเทียบกฎหมายป่าไม้',
          },
        },
      },
      {
        id: 'tgat1-p-rc-005-2',
        stem: 'What can be inferred about the author’s attitude toward micro-forests?',
        choices: [
          { id: 'A', text: 'Cautiously optimistic and realistic about their role' },
          { id: 'B', text: 'Completely skeptical of their ecological value' },
          { id: 'C', text: 'Indifferent to urban temperature issues' },
          { id: 'D', text: 'Convinced they will eliminate urban flooding completely' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ผู้เขียนชี้ทั้งข้อจำกัด (cannot replace a sprawling park) และข้อดีที่มีหลักฐานรองรับ แสดงถึงมุมมองเชิงบวกอย่างมีเหตุผล',
          distractors: {
            A: 'ถูกต้อง — ใช้คำว่า cautiously optimistic / realistic ตรงกับน้ำเสียงที่เป็นกลางและสมดุล',
            B: 'ตรงข้ามกับหลักฐานที่ผู้เขียนยกมาสนับสนุน',
            C: 'ไม่ตรง เพราะผู้เขียนเน้นข้อมูลลดอุณหภูมิ',
            D: 'สุดโต่งเกินไป (eliminate completely)',
          },
        },
      },
    ],
    explanation: {
      summary:
        'สำหรับข้อสอบ Main Idea และ Attitude ให้ระวังตัวเลือกที่มีคำสุดโต่ง (completely, always, only) และตรวจสอบว่าครอบคลุมทุกย่อหน้าหรือไม่',
      distractors: {},
    },
    tips: ['ตัดตัวเลือกที่เจาะจงเกินไป (Too narrow) หรือสุดโต่งเกินจริง (Extreme words) ออกก่อน'],
    tags: ['reading', 'environment', 'inference'],
    estimatedSeconds: 140,
    source: 'original',
    version: 1,
  },
];

const mock1Questions: Question[] = [
  {
    id: 'tgat1-m1-qr-001',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 2,
    type: 'mcq',
    stem: 'A: Would you like me to review your essay draft before you submit it?\nB: __________',
    choices: [
      { id: 'A', text: 'I would really appreciate that. Thank you!' },
      { id: 'B', text: 'Yes, you submitted it yesterday.' },
      { id: 'C', text: 'I mind it very much.' },
      { id: 'D', text: 'No, it is my pleasure.' },
    ],
    answer: 'A',
    explanation: {
      summary: 'A เสนอช่วยตรวจร่างเรียงความ การตอบรับอย่างสุภาพคือ "I would really appreciate that."',
      distractors: {
        A: 'ถูกต้อง — แสดงความขอบคุณและตอบรับความช่วยเหลือ',
        B: 'ผิดความหมายและประธานไม่สอดคล้อง',
        C: 'ใช้สำนวนผิดบริบท',
        D: 'My pleasure ใช้ตอบกลับคำขอบคุณ ไม่ใช่ตอบรับข้อเสนอ',
      },
    },
    tips: ['แยกความต่างระหว่าง Offering help กับ Responding to thanks'],
    tags: ['mock', 'speaking'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-tc-002',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 3,
    type: 'mcq',
    stem: 'Not only __________ the prototype ahead of schedule, but the engineering team also reduced production costs by 18 percent.',
    choices: [
      { id: 'A', text: 'the team finished' },
      { id: 'B', text: 'did the team finish' },
      { id: 'C', text: 'has finished the team' },
      { id: 'D', text: 'finishing the team' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'เมื่อขึ้นต้นประโยคด้วยกลุ่มคำเชิงปฏิเสธ/เน้นย้ำ เช่น "Not only..." ต้องใช้โครงสร้าง Inversion (กริยาช่วย + ประธาน + กริยาแท้) และต้องสอดคล้องกับ Past Simple (reduced)',
      distractors: {
        A: 'ไม่ได้กลับรูป Inversion',
        B: 'ถูกต้อง — did + the team + finish สอดคล้องกับ Past Simple ในอนุประโยคหลัง',
        C: 'ลำดับคำผิดและ Tense ไม่สอดคล้อง',
        D: 'ไม่มีกริยาแท้',
      },
    },
    tips: ['จำกลุ่ม Negative Inversion ที่ออกบ่อย: Not only, Never, Rarely, Seldom, Hardly'],
    tags: ['mock', 'grammar', 'inversion'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-rc-003',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Sleep and Memory Consolidation',
      kind: 'passage',
      body: 'Many high school students assume that staying up all night before an exam maximizes their preparation. However, neuroscience research consistently demonstrates that deep sleep plays an essential role in transferring newly learned facts from short-term storage into stable long-term memory. Students who review material steadily and sleep at least seven hours retain significantly more information than peers who cram overnight.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-rc-003-1',
        stem: 'According to the passage, why is deep sleep important for students?',
        choices: [
          { id: 'A', text: 'It eliminates the need to review study material.' },
          { id: 'B', text: 'It helps stabilize new facts into long-term memory.' },
          { id: 'C', text: 'It guarantees a perfect score on every exam.' },
          { id: 'D', text: 'It shortens the time required for short-term storage.' },
        ],
        answer: 'B',
        explanation: {
          summary: 'บทความระบุว่า deep sleep ช่วยถ่ายโอนข้อมูลจากความจำระยะสั้นไปสู่ความจำระยะยาวที่มั่นคง',
          distractors: {
            A: 'ผิด — บทความเน้นให้ review steadily ควบคู่กับการนอน',
            B: 'ถูกต้อง — ตรงกับประโยค transferring newly learned facts into stable long-term memory',
            C: 'สุดโต่งเกินจริง (guarantees a perfect score)',
            D: 'ไม่ได้กล่าวไว้ในบทความ',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-003-2',
        stem: 'The word "cram" in the last sentence is closest in meaning to ________.',
        choices: [
          { id: 'A', text: 'study intensively at the last minute' },
          { id: 'B', text: 'sleep peacefully before a test' },
          { id: 'C', text: 'organize notes weeks in advance' },
          { id: 'D', text: 'discuss topics with classmates' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'คำว่า cram overnight เปรียบเทียบตรงข้ามกับ review steadily จึงหมายถึงการอ่านอัดช่วงโค้งสุดท้ายก่อนสอบ',
          distractors: {
            A: 'ถูกต้อง — study intensively at the last minute',
            B: 'ตรงข้ามกับบริบท',
            C: 'ตรงข้ามกับบริบท (review steadily)',
            D: 'ไม่เกี่ยวข้องกับบริบท',
          },
        },
      },
    ],
    explanation: {
      summary: 'ใช้เบาะแสการเปรียบเทียบ (than peers who...) เพื่อเดาความหมายคำศัพท์ในบริบทได้อย่างแม่นยำ',
      distractors: {},
    },
    tips: ['เมื่อเจอคำศัพท์ที่ไม่คุ้น ให้มองหาคำเชื่อมเปรียบเทียบ เช่น however, whereas, than'],
    tags: ['mock', 'reading', 'vocab-in-context'],
    estimatedSeconds: 110,
    source: 'original',
    version: 1,
  },
];

const lessons: Lesson[] = [
  {
    id: 'tgat1-lesson-core-strategies',
    exam: 'tgat1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Speaking & Reading Strategies',
    titleTh: 'กลยุทธ์เก็บคะแนน TGAT1: Speaking & Reading ให้ทันเวลา 60 นาที',
    summaryTh:
      'เจาะลึกโครงสร้าง 60 ข้อ / 60 นาที พร้อมเทคนิคจับโทนบทสนทนา และวิธีอ่าน Reading แบบ Skimming & Scanning ไม่ติดกับดักตัวเลือกสุดโต่ง',
    estimatedMin: 8,
    keyTakeaways: [
      'TGAT1 มีเวลาเฉลี่ยเพียง 1 นาทีต่อข้อ — ควรเก็บพาร์ต Speaking (30 ข้อ) ให้จบภายใน 20–22 นาที เพื่อเหลือเวลาอ่าน Reading',
      'พาร์ต Question-Response ให้ดู "เจตนา" (Request / Offer / Apology / Sympathy) และ "Tense" ก่อนเสมอ',
      'พาร์ต Reading ให้แยกตัวเลือกหลอก 3 แบบ: สุดโต่งเกินจริง (Extreme), แคบเกินไป (Too narrow), และนอกเรื่อง (Not mentioned)',
    ],
    commonTraps: [
      'ตอบ Yes เมื่อเจอ Would you mind...? (ที่ถูกต้องตอบ Not at all หากยินดีทำให้)',
      'หลงกลคำซ้ำในประโยคคำถาม เช่น How did it go? แล้วไปเลือกคำตอบเกี่ยวกับการเดินทาง',
      'อ่านบทความยาวทุกคำก่อนดูคำถาม ทำให้หมดเวลาช่วง 15 ข้อสุดท้าย',
    ],
    checkQuizIds: [
      'tgat1-p-qr-001',
      'tgat1-p-qr-002',
      'tgat1-p-qr-003',
      'tgat1-p-sc-004',
      'tgat1-p-rc-005',
    ],
    bodyMarkdown: `## โครงสร้างข้อสอบ TGAT1 (60 ข้อ / 60 นาที)

TGAT1 แบ่งออกเป็น 2 ทักษะหลักอย่างละครึ่ง (50/50 คะแนน):
1. **Speaking Skill (30 ข้อ):** Question-Response 10 ข้อ, Short Conversations 10 ข้อ และ Long Conversations 10 ข้อ
2. **Reading Skill (30 ข้อ):** Text Completion 15 ข้อ และ Reading Comprehension 15 ข้อ

## เทคนิคทำพาร์ต Speaking ให้แม่นและเร็ว

> **กฎทอง:** อย่าแปลตรงตัวทีละคำ ให้จับ "คู่คำพูดตามธรรมชาติ" (Functional Pair)

| สถานการณ์ | คำพูดตั้งต้นที่ออกบ่อย | คำตอบที่เหมาะสม |
| :--- | :--- | :--- |
| ขอร้องอย่างสุภาพ | Would you mind + V.ing? | Not at all. / Of course not. |
| เสนอความช่วยเหลือ | Would you like me to...? | That would be great! / I'd appreciate that. |
| ถามผลลัพธ์กิจกรรม | How did the event go? | It went smoothly. / Better than expected. |

## เทคนิคทำ Reading Comprehension ไม่ให้หลงกล

- **ขั้นที่ 1 อ่านคำถามก่อน (Question-first):** ขีดเส้นใต้คำสำคัญ เช่น *main purpose*, *infer*, *attitude*, หรือคำศัพท์ที่ถามความหมาย
- **ขั้นที่ 2 สแกนหาโครงสร้างย่อหน้า:** ประโยคแรกและประโยคสุดท้ายของแต่ละย่อหน้ามักบอก Topic Sentence และสรุปท่าทีผู้เขียน
- **ขั้นที่ 3 ตัดตัวเลือกสุดโต่ง:** คำอย่าง *always, never, completely, only* มักเป็นตัวลวงในข้อสอบวิชาการที่เขียนอย่างระมัดระวัง
`,
  },
];

export const tgat1Pack: ExamContentPack = {
  exam: 'tgat1',
  practice,
  mocks: {
    'tgat1-mock-1': {
      id: 'tgat1-mock-1',
      titleTh: 'TGAT1 ชุดสอบจำลองตัวอย่าง #1',
      descriptionTh:
        'ครอบคลุม Speaking, Text Completion และ Reading Comprehension (ชุดแยกจากคลังฝึกทำ)',
      questions: mock1Questions,
    },
  },
  lessons,
};
