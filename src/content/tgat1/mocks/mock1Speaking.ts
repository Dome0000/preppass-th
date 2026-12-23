import type { Question } from '../../../lib/schema';

export const mock1Speaking: Question[] = [
  // === Section 1: Question-Response (10 MCQ items) ===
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
    id: 'tgat1-m1-qr-002',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 1,
    type: 'mcq',
    stem: 'A: Excuse me, is this seat next to the window taken?\nB: __________',
    choices: [
      { id: 'A', text: 'Yes, you can sit here right now.' },
      { id: 'B', text: 'No, go right ahead. Nobody is sitting there.' },
      { id: 'C', text: 'I took the bus to school this morning.' },
      { id: 'D', text: 'Please close the window immediately.' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ประโยค "Is this seat taken?" ถามว่าที่นั่งนี้มีคนนั่งแล้วหรือยัง หากว่างอยู่ต้องตอบปฏิเสธ (No) แล้วเชิญนั่งได้',
      distractors: {
        A: 'ตอบ Yes (= มีคนจองแล้ว) แต่ประโยคหลังกลับเชิญให้นั่ง จึงขัดแย้งกัน',
        B: 'ถูกต้อง — ตอบว่าไม่มีคนนั่งและเชิญนั่งได้อย่างสุภาพ',
        C: 'หลอกคำว่า took จาก taken ไปเรื่องขึ้นรถบัส',
        D: 'ไม่ตรงกับคำถามเรื่องที่นั่งว่าง',
      },
    },
    tips: [
      'จำสำนวนถามที่นั่ง: "Is this seat taken?" (ว่างไหม?) — ถ้าว่างตอบ No, it is free / Go right ahead',
    ],
    tags: ['mock', 'speaking', 'daily-life'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-003',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 2,
    type: 'mcq',
    stem: 'A: I cannot thank you enough for lending me your umbrella during that storm.\nB: __________',
    choices: [
      { id: 'A', text: 'You should definitely thank me more.' },
      { id: 'B', text: 'Sorry, I forgot to buy an umbrella.' },
      { id: 'C', text: 'Think nothing of it—I am just glad you made it home dry.' },
      { id: 'D', text: 'I hope the storm gets worse tonight.' },
    ],
    answer: 'C',
    explanation: {
      summary:
        '"I cannot thank you enough" เป็นการกล่าวขอบคุณอย่างซาบซึ้ง คำตอบที่เหมาะสมคือสำนวนตอบรับคำขอบคุณ เช่น Think nothing of it (= ไม่เป็นไรเลย)',
      distractors: {
        A: 'ทวงคำขอบคุณเพิ่ม ไม่สุภาพตามมารยาทสากล',
        B: 'ขัดกับเหตุการณ์ที่ให้ยืมร่มไปแล้ว',
        C: 'ถูกต้อง — Think nothing of it เป็นสำนวนเจ้าของภาษาที่ใช้ตอบคำขอบคุณอย่างอบอุ่น',
        D: 'แช่งให้พายุหนักขึ้น ไม่เหมาะสมอย่างยิ่ง',
      },
    },
    tips: [
      'จำกลุ่มสำนวน "ไม่เป็นไรเลย" สำหรับตอบคำขอบคุณ: Think nothing of it / Don’t mention it / Anytime',
    ],
    tags: ['mock', 'speaking', 'gratitude'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-004',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 3,
    type: 'mcq',
    stem: 'A: How often does the campus shuttle run between the main gate and the science building?\nB: __________',
    choices: [
      { id: 'A', text: 'It takes about five minutes to walk there.' },
      { id: 'B', text: 'The science building has four floors.' },
      { id: 'C', text: 'Yes, the driver runs very fast.' },
      { id: 'D', text: 'Every ten minutes during regular class hours.' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'คำถามขึ้นต้นด้วย "How often...?" ถามความถี่ของรอบรถรับส่งในวิทยาเขต คำตอบต้องบอกรอบเวลา เช่น Every ten minutes',
      distractors: {
        A: 'ตอบระยะเวลาการเดิน (How long) ไม่ใช่ความถี่ของรถ (How often)',
        B: 'บอกจำนวนชั้นของอาคาร ไม่ตรงคำถาม',
        C: 'หลอกคำว่า run ให้แปลว่าวิ่ง แทนความหมายว่ารถวิ่งให้บริการ',
        D: 'ถูกต้อง — บอกความถี่รอบรถทุก 10 นาที ตรงคำถาม How often',
      },
    },
    tips: [
      'แยก Wh-question ให้ขาด: How often (ความถี่: every X minutes) vs How long (ระยะเวลา: it takes X minutes)',
    ],
    tags: ['mock', 'speaking', 'wh-questions'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-005',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 3,
    type: 'mcq',
    stem: 'A: I am afraid I left my student card at home, so I might not be able to borrow this novel.\nB: __________',
    choices: [
      {
        id: 'A',
        text: 'No worries—we can look up your account using your student ID number instead.',
      },
      { id: 'B', text: 'Do not be afraid; novels are rarely scary.' },
      { id: 'C', text: 'Congratulations on leaving your card behind!' },
      { id: 'D', text: 'You borrowed that card from the bookstore yesterday.' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'สำนวน "I am afraid..." ในที่นี้แปลว่า "เกรงว่า/เสียใจด้วยว่า..." เพื่อแจ้งปัญหาว่าลืมบัตรนักเรียน บรรณารักษ์จึงเสนอทางออกที่ใช้งานได้จริง',
      distractors: {
        A: 'ถูกต้อง — ปลอบไม่ให้กังวลและเสนอใช้รหัสนักเรียนค้นข้อมูลบัญชีแทน',
        B: 'หลอกคำว่า afraid ให้แปลว่ากลัวผีหรือกลัวนิยายสยองขวัญ',
        C: 'แสดงความยินดีผิดบริบท',
        D: 'เนื้อหาไม่สมเหตุสมผล',
      },
    },
    tips: ['ระวัง "I am afraid..." ไม่ได้แปลว่ากลัวเสมอไป แต่ใช้เกริ่นข่าวไม่ดีหรือปัญหาอย่างสุภาพ'],
    tags: ['mock', 'speaking', 'problem-solving'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-006',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 3,
    type: 'mcq',
    stem: 'A: Shall we meet at the music room at four, or would four-thirty suit you better?\nB: __________',
    choices: [
      { id: 'A', text: 'Yes, I wear a dark blue suit to concerts.' },
      { id: 'B', text: 'No, neither room plays music anymore.' },
      { id: 'C', text: 'Let us make it four-thirty so I have time to finish lab cleanup.' },
      { id: 'D', text: 'We already met there next Thursday.' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'A เสนอทางเลือกเวลานัด 2 เวลา (สี่โมง หรือ สี่โมงครึ่ง) ด้วยคำว่า "suit you better" (เหมาะกับคุณมากกว่า) คำตอบควรเลือกเวลาหนึ่งพร้อมเหตุผล',
      distractors: {
        A: 'หลอกคำว่า suit จากกริยา (เหมาะสม) เป็นคำนาม (ชุดสูท)',
        B: 'ไม่ตอบเรื่องเวลานัด',
        C: 'ถูกต้อง — "Let us make it four-thirty" เป็นสำนวนตกลงเวลานัดที่เป็นธรรมชาติ',
        D: 'ขัดแย้งทางไวยากรณ์และเวลา (already met กับ next Thursday)',
      },
    },
    tips: [
      'คำถามแบบ A or B มักไม่ตอบแค่ Yes/No แต่ให้เลือกฝั่งใดฝั่งหนึ่ง เช่น "Let us make it..." หรือ "Either works for me."',
    ],
    tags: ['mock', 'speaking', 'scheduling'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-007',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 3,
    type: 'mcq',
    stem: 'A: Has anyone heard whether the outdoor archery practice is still on despite the gusty wind?\nB: __________',
    choices: [
      { id: 'A', text: 'The arrows are still on top of the wooden shelf.' },
      { id: 'B', text: 'Coach Niran just messaged that we are moving indoors to the gym.' },
      { id: 'C', text: 'Yes, I heard the wind blowing last winter.' },
      { id: 'D', text: 'You should not practice archery without windy weather.' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'สำนวน "is still on" แปลว่า "ยังคงจัดตามกำหนดเดิมใช่ไหม" คำตอบที่ตรงประเด็นคือแจ้งอัปเดตล่าสุดจากโค้ช',
      distractors: {
        A: 'หลอกคำว่า still on ให้แปลว่าวางอยู่บนชั้น',
        B: 'ถูกต้อง — แจ้งข่าวล่าสุดจากโค้ชว่าย้ายไปซ้อมในโรงยิมแทน',
        C: 'ตอบเรื่องเสียงลมเมื่อฤดูหนาว ไม่ตอบเรื่องการซ้อมวันนี้',
        D: 'ความหมายผิดตรรกะ',
      },
    },
    tips: [
      'จำสำนวนเกี่ยวกับตารางกิจกรรม: be on (จัดตามกำหนด) vs be called off (ถูกยกเลิก) vs be postponed (ถูกเลื่อน)',
    ],
    tags: ['mock', 'speaking', 'phrasal-verbs'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-008',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 3,
    type: 'mcq',
    stem: 'A: My younger sister is really nervous about starting high school next Monday.\nB: __________',
    choices: [
      { id: 'A', text: 'She should definitely drop out before Monday.' },
      { id: 'B', text: 'Why is she not nervous about graduating already?' },
      { id: 'C', text: 'Congratulations on finishing high school!' },
      {
        id: 'D',
        text: 'Tell her not to worry—almost everyone feels overwhelmed during the first week.',
      },
    ],
    answer: 'D',
    explanation: {
      summary: 'A เล่าว่าน้องสาวประหม่ากับการขึ้นชั้นมัธยมปลาย คำตอบที่เหมาะสมต้องปลอบโยนและให้กำลังใจอย่างเข้าใจ',
      distractors: {
        A: 'แนะนำให้ลาออก ไม่เหมาะสมและไม่สร้างสรรค์',
        B: 'ถามย้อนอย่างไม่เข้าใจความรู้สึกและผิดลำดับเหตุการณ์',
        C: 'แสดงความยินดีที่เรียนจบ ขัดกับคำว่า starting high school',
        D: 'ถูกต้อง — ปลอบใจอย่างอบอุ่นว่าเป็นเรื่องปกติที่ทุกคนจะรู้สึกตื่นเต้นประหม่าในสัปดาห์แรก',
      },
    },
    tips: [
      'เมื่อคู่สนทนาแสดงความกังวล (nervous / anxious / worried) ให้มองหาตัวเลือกที่ให้ความมั่นใจ (Reassurance)',
    ],
    tags: ['mock', 'speaking', 'empathy'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-009',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 4,
    type: 'mcq',
    stem: 'A: You have been staring at that calculus proof for an hour—would you like a fresh pair of eyes?\nB: __________',
    choices: [
      { id: 'A', text: 'Yes, please! I suspect I made a sign error somewhere in the third step.' },
      { id: 'B', text: 'No thanks, my eyeglasses are already brand new.' },
      { id: 'C', text: 'I cannot see anyone’s eyes inside the textbook.' },
      { id: 'D', text: 'You should buy fresh fruit before solving math problems.' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'สำนวน "a fresh pair of eyes" หมายถึงให้คนอื่นที่เพิ่งมาดูใหม่ช่วยตรวจหาจุดผิดพลาดให้ (มุมมองใหม่ที่ยังไม่ล้า)',
      distractors: {
        A: 'ถูกต้อง — ตอบรับความช่วยเหลือและชี้จุดที่สงสัยว่าคำนวณเครื่องหมายผิด',
        B: 'หลอกคำว่า eyes เป็นแว่นตาคู่ใหม่',
        C: 'แปลตรงตัวว่าลูกตาในหนังสือ ผิดความหมายสำนวน',
        D: 'หลอกคำว่า fresh ไปเรื่องผลไม้สด',
      },
    },
    tips: ['จำสำนวนชวนช่วยตรวจงาน: "Need a fresh pair of eyes?" / "Want me to take a second look?"'],
    tags: ['mock', 'speaking', 'idioms'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-qr-010',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    subtopic: 'daily-expressions',
    difficulty: 4,
    type: 'mcq',
    stem: 'A: Wait—I thought you were going to pass on the drama club audition this year!\nB: __________',
    choices: [
      { id: 'A', text: 'Yes, I passed the ball across the theater stage.' },
      {
        id: 'B',
        text: 'I had a change of heart after seeing how welcoming the backstage crew was.',
      },
      { id: 'C', text: 'No, I never thought about passing exams in drama class.' },
      { id: 'D', text: 'My heart was checked by the school nurse yesterday.' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'สำนวน "pass on X" แปลว่าขอผ่าน/ไม่เข้าร่วม และ "have a change of heart" แปลว่าเปลี่ยนใจภายหลัง',
      distractors: {
        A: 'หลอกคำว่า pass เป็นการส่งลูกบอล',
        B: 'ถูกต้อง — อธิบายว่าเปลี่ยนใจมาสมัครหลังจากเห็นทีมงานหลังเวทีเป็นกันเองมาก',
        C: 'หลอกคำว่า pass เป็นการสอบผ่าน',
        D: 'หลอกคำว่า heart เป็นการตรวจหัวใจกับพยาบาล',
      },
    },
    tips: [
      'สองสำนวนคู่บุญใน TGAT1: pass on something (ขอผ่านไม่เอา) และ have a change of heart (เปลี่ยนใจ)',
    ],
    tags: ['mock', 'speaking', 'idioms'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },

  // === Section 2: Short Conversations (5 passage-groups × 2 = 10 items) ===
  {
    id: 'tgat1-m1-sc-001',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'At the Bookstore Checkout',
      kind: 'dialogue',
      body: 'Cashier: Hello! Will these two mystery novels be everything for you today?\nPao: Yes, please. __(1)__ It is for my older brother’s birthday.\nCashier: Certainly—we offer complimentary gift wrapping with recycled kraft paper. __(2)__\nPao: Oh, how nice! I would love the owl design, please.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-sc-001-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Could you tear out the last chapter for me?' },
          { id: 'B', text: 'Where is the nearest bakery around here?' },
          { id: 'C', text: 'Could I have them wrapped as a gift?' },
          { id: 'D', text: 'Do you think my brother hates reading?' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคต่อมา Pao บอกว่าเป็นของขวัญวันเกิดพี่ชาย และแคชเชียร์ตอบว่ามีบริการห่อของขวัญฟรี (complimentary gift wrapping)',
          distractors: {
            A: 'ขอฉีกบทสุดท้าย ไม่สมเหตุสมผลและไม่รับกับคำตอบเรื่องห่อของขวัญ',
            B: 'ถามหาร้านเบเกอรี ไม่เกี่ยวกับคำตอบแคชเชียร์',
            C: 'ถูกต้อง — ขอห่อเป็นของขวัญ รับกับ "complimentary gift wrapping" พอดี',
            D: 'ไม่เชื่อมโยงกับคำตอบของแคชเชียร์',
          },
        },
      },
      {
        id: 'tgat1-m1-sc-001-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Unfortunately, we do not have any owl books left.' },
          { id: 'B', text: 'You must pay 500 baht extra for recycled paper.' },
          { id: 'C', text: 'Please do not come back until next Tuesday.' },
          {
            id: 'D',
            text: 'Also, your purchase comes with a free bookmark—would you prefer the owl or the pine tree design?',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Pao ตอบว่า "Oh, how nice! I would love the owl design, please." แสดงว่าแคชเชียร์เสนอของแถมพร้อมตัวเลือกลายที่มีลายนกฮูก',
          distractors: {
            A: 'บอกว่าไม่มีหนังสือลายนกฮูก ขัดกับคำตอบของ Pao ที่เลือกลายนกฮูก',
            B: 'ขัดกับคำว่า complimentary (ฟรี) ในประโยคก่อนหน้า',
            C: 'หยาบคายและไม่เกี่ยวกับลายนกฮูก',
            D: 'ถูกต้อง — แจ้งโปรโมชันที่คั่นหนังสือฟรีพร้อมให้เลือกลายนกฮูกหรือต้นสน',
          },
        },
      },
    ],
    explanation: {
      summary: 'คำว่า "complimentary" ในบทสนทนาร้านค้าหมายถึง "ฟรี/อภินันทนาการ" ไม่ใช่คำชมเชย (compliment)',
      distractors: {},
    },
    tips: ['ระวังคำใกล้เคียง: complimentary (ฟรี) vs complementary (เสริมกันและกัน)'],
    tags: ['mock', 'dialogue', 'shopping'],
    estimatedSeconds: 85,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-sc-002',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'At the School Lost and Found',
      kind: 'dialogue',
      body: 'Jan: Excuse me, I think I left my insulated water bottle in the gym bleachers after P.E. class. Has anyone turned one in?\nOffice Staff: Let me check our bin. We received three bottles today. __(1)__\nJan: It is dark green stainless steel with a small cat sticker near the cap.\nOffice Staff: Ah, here it is—this matches your description! __(2)__\nJan: Sure thing. Thanks so much for keeping it safe!',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-sc-002-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Could you describe what yours looks like?' },
          { id: 'B', text: 'Why did you buy three water bottles today?' },
          { id: 'C', text: 'Do you enjoy taking P.E. class in the afternoon?' },
          { id: 'D', text: 'Would you like to throw all three bottles away?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Jan บรรยายลักษณะกระติกน้ำ ("dark green stainless steel with a small cat sticker") และเจ้าหน้าที่บอกว่า "this matches your description"',
          distractors: {
            A: 'ถูกต้อง — ขอให้บอกลักษณะเพื่อยืนยันความเป็นเจ้าของ ตรงกับคำว่า description',
            B: 'เข้าใจผิดว่า Jan ซื้อสามขวด ทั้งที่ห้องธุรการรับของหายมาสามขวด',
            C: 'ถามเรื่องวิชาพละ ไม่ตรงกับคำตอบบรรยายลักษณะขวด',
            D: 'ไม่สมเหตุสมผลและผิดหน้าที่เจ้าหน้าที่',
          },
        },
      },
      {
        id: 'tgat1-m1-sc-002-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'You are not allowed to take it home until next semester.' },
          { id: 'B', text: 'Could you draw a picture of a cat on the gym bleachers?' },
          { id: 'C', text: 'Just sign your name and room number in the pickup log before you go.' },
          { id: 'D', text: 'Please give me your backpack in exchange for the bottle.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Jan ตอบว่า "Sure thing. Thanks so much for keeping it safe!" แสดงว่าเจ้าหน้าที่ขอให้ทำขั้นตอนง่ายๆ ก่อนรับของคืน เช่น เซ็นชื่อรับของ',
          distractors: {
            A: 'ไม่สมเหตุสมผลและไม่รับกับคำตอบที่ยินดีของ Jan',
            B: 'คำขอแปลกประหลาดไม่เกี่ยวข้องกับการรับของหาย',
            C: 'ถูกต้อง — ขอให้เซ็นชื่อและเลขห้องในสมุดรับของหายตามระเบียบโรงเรียน',
            D: 'ขอแลกกับกระเป๋าเป้ ไม่สมเหตุสมผล',
          },
        },
      },
    ],
    explanation: {
      summary:
        'วลี "turn something in" ในสถานการณ์ของหายแปลว่า "นำของที่เก็บได้มาส่งคืนเจ้าหน้าที่" (ไม่ใช่เข้านอน)',
      distractors: {},
    },
    tips: [
      'จำความหมายของ turn in ตามบริบท: ส่งการบ้าน (turn in an assignment), ส่งของหายให้เจ้าหน้าที่ (turn in a lost item)',
    ],
    tags: ['mock', 'dialogue', 'school'],
    estimatedSeconds: 85,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-sc-003',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Borrowing a Guitar Capo',
      kind: 'dialogue',
      body: 'Win: Hey, Bank! My acoustic duo has a rehearsal during lunch, and I just realized I left my guitar capo in my locker at home. __(1)__\nBank: Sure, mine is right in the front pocket of my gig bag. When do you need it until?\nWin: __(2)__ I promise I will hand it back to you right after fifth period.\nBank: Deal. Good luck with the rehearsal!',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-sc-003-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Do you think guitars are louder than pianos?' },
          { id: 'B', text: 'Could you sell me your entire gig bag?' },
          { id: 'C', text: 'Why did you put your capo in my locker?' },
          { id: 'D', text: 'Any chance I could borrow yours for a couple of hours?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Bank ตอบว่า "Sure, mine is right in the front pocket of my gig bag." แสดงว่า Win เอ่ยปากขอยืมคาโป้ของ Bank ชั่วคราว',
          distractors: {
            A: 'ถามเทียบความดังเครื่องดนตรี ไม่รับกับคำตอบของ Bank',
            B: 'ขอซื้อกระเป๋ากีตาร์ ขัดกับประโยคหลังที่จะเอามาคืน',
            C: 'กล่าวหาเพื่อนทั้งที่ตัวเองลืมไว้เอง',
            D: 'ถูกต้อง — "Any chance I could borrow yours...?" เป็นสำนวนขอยืมที่เป็นกันเองและเป็นธรรมชาติมาก',
          },
        },
      },
      {
        id: 'tgat1-m1-sc-003-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'I plan to keep it for the next two years.' },
          { id: 'B', text: 'Just until two o’clock—we only have a forty-minute practice.' },
          { id: 'C', text: 'I forgot how to play the guitar this morning.' },
          { id: 'D', text: 'Fifth period was canceled last month.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Bank ถามว่า "When do you need it until?" (ต้องใช้ถึงกี่โมง) และ Win สัญญาว่าจะคืนหลังคาบห้า แสดงว่าช่องว่าง (2) ระบุระยะเวลาสั้นๆ ที่ใช้ซ้อม',
          distractors: {
            A: 'ยืมสองปี ขัดกับประโยคถัดไปว่าจะคืนหลังคาบห้า',
            B: 'ถูกต้อง — ระบุเวลาคืนชัดเจน (ถึงบ่ายสอง) สอดคล้องกับช่วงซ้อมสี่สิบนาที',
            C: 'ไม่ตอบคำถามเรื่องเวลาคืน',
            D: 'ไม่ตอบคำถามและขัดกับประโยคถัดไป',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ในบทสนทนาระหว่างเพื่อน สำนวนสุภาพแบบกันเองอย่าง "Any chance I could...?" มีความหมายเหมือน "Could I possibly...?"',
      distractors: {},
    },
    tips: ['สังเกตคู่คำถาม-คำตอบเรื่องเวลา: "When do you need it until?" → "Just until + เวลา"'],
    tags: ['mock', 'dialogue', 'friends'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-sc-004',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Checking Food Allergies at a Restaurant',
      kind: 'dialogue',
      body: 'Server: Welcome to Green Leaf Kitchen. Are you ready to order, or do you need a few more minutes?\nNina: I am almost ready, but I have a severe peanut allergy. __(1)__\nServer: Good thing you asked—our spicy noodle soup uses crushed peanuts in the broth. __(2)__\nNina: That sounds both safe and delicious. I will have that with jasmine rice, please.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-sc-004-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Could you add extra peanuts to my noodle soup?' },
          { id: 'B', text: 'Could you check whether the spicy noodle soup contains any peanuts?' },
          { id: 'C', text: 'How many tables are there in this restaurant?' },
          { id: 'D', text: 'Do you deliver jasmine rice to the airport?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Nina แจ้งว่าแพ้ถั่วลิสงอย่างรุนแรง และพนักงานตอบว่า "Good thing you asked—our spicy noodle soup uses crushed peanuts..." แสดงว่าเธอถามส่วนผสมของก๋วยเตี๋ยวต้มยำ',
          distractors: {
            A: 'ขอเพิ่มถั่วลิสงทั้งที่แพ้รุนแรง ขัดสามัญสำนึกและเป็นอันตราย',
            B: 'ถูกต้อง — ขอให้ตรวจว่าซุปก๋วยเตี๋ยวมีถั่วลิสงหรือไม่ ตรงกับคำตอบของพนักงานเป๊ะ',
            C: 'ถามจำนวนโต๊ะ ไม่เกี่ยวกับอาหารแพ้',
            D: 'ถามเรื่องส่งข้าวไปสนามบิน นอกเรื่อง',
          },
        },
      },
      {
        id: 'tgat1-m1-sc-004-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'You should eat the spicy noodle soup anyway.' },
          { id: 'B', text: 'Every dish on our menu is cooked in peanut butter.' },
          { id: 'C', text: 'We do not serve jasmine rice to customers.' },
          {
            id: 'D',
            text: 'Instead, I can recommend our basil mushroom stir-fry, which is prepared in a completely nut-free wok.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Nina ตอบรับว่า "That sounds both safe and delicious. I will have that with jasmine rice..." แสดงว่าพนักงานแนะนำเมนูทางเลือกที่ปลอดภัยจากถั่วและทานคู่กับข้าวหอมมะลิได้',
          distractors: {
            A: 'แนะนำอาหารที่มีสารก่อภูมิแพ้ ไม่ปลอดภัยและไม่รับกับคำว่า safe',
            B: 'หากทุกเมนูมีถั่ว Nina คงไม่ตอบว่าปลอดภัยและสั่งทาน',
            C: 'ขัดกับประโยคถัดไปที่ Nina สั่งคู่กับข้าวหอมมะลิ',
            D: 'ถูกต้อง — แนะนำผัดเห็ดโหระพาที่ผัดในกระทะปลอดถั่วโดยสิ้นเชิง รับกับ "safe and delicious"',
          },
        },
      },
    ],
    explanation: {
      summary:
        'สถานการณ์ร้านอาหารที่มีข้อจำกัดเรื่องอาหารแพ้ ให้จับคำสำคัญ "safe and delicious" และ "with jasmine rice" เพื่อเลือกเมนูแนะนำที่เข้ากัน',
      distractors: {},
    },
    tips: [
      'ศัพท์ร้านอาหารที่เจอบ่อย: severe allergy (แพ้รุนแรง), contain (มีส่วนผสมของ), nut-free (ปลอดถั่ว), stir-fry (อาหารผัด)',
    ],
    tags: ['mock', 'dialogue', 'dining'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-sc-005',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Giving Constructive Feedback on a Poster',
      kind: 'dialogue',
      body: 'Ton: Hey, Joy, do you have a minute to look over my poster design for the Eco-Film Night? Be totally honest.\nJoy: I love the illustration and color palette! __(1)__ From across the hallway, the event date and room number kind of blend into the background.\nTon: __(2)__ I was so focused on the artwork that I forgot people will mostly read it while walking past.\nJoy: Raising the font size and adding a darker banner behind the text should make it pop right away.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-sc-005-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          {
            id: 'A',
            text: 'Everything is already unreadable, so you should delete the whole file.',
          },
          { id: 'B', text: 'The date and room number are actually far too huge.' },
          {
            id: 'C',
            text: 'If I could suggest one small tweak, though, the details at the bottom are a bit hard to spot.',
          },
          { id: 'D', text: 'I refuse to look at posters about environmental films.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Joy ชมภาพประกอบและโทนสีก่อน แล้วค่อยเสนอข้อปรับปรุงอย่างนุ่มนวลเกี่ยวกับวันที่และเลขห้องที่กลืนกับพื้นหลัง',
          distractors: {
            A: 'วิจารณ์รุนแรงขัดกับคำชมก่อนหน้าและโทนการทำงานร่วมกัน',
            B: 'ขัดกับประโยคถัดไปว่าวันที่และเลขห้องกลืนกับพื้นหลังจนมองยาก',
            C: 'ถูกต้อง — ใช้ภาษาเสนอแนะอย่างสุภาพ ("If I could suggest one small tweak...") นำเข้าประเด็นตัวอักษรอ่านยาก',
            D: 'ไม่สอดคล้องกับที่ Joy กำลังช่วยตรวจงานอยู่',
          },
        },
      },
      {
        id: 'tgat1-m1-sc-005-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Thanks for pointing that out—I really appreciate your candor.' },
          { id: 'B', text: 'How dare you criticize my artwork after I asked for honesty!' },
          { id: 'C', text: 'People should stop walking in school hallways altogether.' },
          { id: 'D', text: 'I never asked for your feedback on this poster.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคต่อมา Ton ยอมรับว่ามัวแต่โฟกัสภาพวาดจนลืมว่าคนดูจะอ่านขณะเดินผ่าน แสดงว่าเขาขอบคุณและเปิดรับคำติชมอย่างตรงไปตรงมา',
          distractors: {
            A: 'ถูกต้อง — candor แปลว่าความตรงไปตรงมาอย่างจริงใจ รับกับคำขอของ Ton ว่า "Be totally honest."',
            B: 'โกรธเคือง ขัดกับการที่ Ton ยอมรับข้อผิดพลาดในประโยคถัดมา',
            C: 'ประชดประชันหลุดบริบท',
            D: 'ขัดกับบรรทัดแรกที่ Ton เป็นฝ่ายขอความเห็นเอง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'การให้และรับคำวิจารณ์เชิงสร้างสรรค์ (Constructive feedback) ในภาษาอังกฤษนิยมใช้รูปแบบ "ชมก่อน + คำเชื่อมอย่างนุ่มนวล (If I could suggest one tweak...) + แนวทางแก้ไข"',
      distractors: {},
    },
    tips: [
      'ศัพท์ระดับสูงที่ออกสอบบ่อย: tweak (การปรับแก้เล็กน้อย), candor (ความตรงไปตรงมา), make it pop (ทำให้โดดเด่นสะดุดตา)',
    ],
    tags: ['mock', 'dialogue', 'feedback', 'nuance'],
    estimatedSeconds: 105,
    source: 'original',
    version: 1,
  },

  // === Section 3: Long Conversations (2 passage-groups × 5 = 10 items) ===
  {
    id: 'tgat1-m1-lc-001',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'extended-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Organizing a Botanical Garden Field Trip',
      kind: 'dialogue',
      body: 'Gina: Thanks for staying after class, Pete. We need to finalize the checklist for the Biology Club trip to Queen Sirikit Botanic Garden next Saturday.\nPete: Happy to help! First, how many members have officially confirmed their seats on the bus?\nGina: __(1)__ That leaves five empty seats, so we can invite a few friends from the Environmental Club if they want to tag along.\nPete: Nice! What about the admission fees and canopy walkway tickets? Did the club treasurer finish collecting the money?\nGina: Almost. Each student pays 180 baht for both entry and lunch boxes, and __(2)__\nPete: I will remind the remaining four tonight in our group chat so we are not scrambling on Friday.\nGina: __(3)__ Also, I checked the forecast—there is a chance of light afternoon showers in the hills.\nPete: In that case, __(4)__ Wet trails get pretty slippery up by the glasshouse trail.\nGina: Definitely. Finally, Ms. Suda asked if we want to turn our field notes into a mini photo guide for younger students.\nPete: __(5)__ Let us split into teams of four so each group covers a different greenhouse zone.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-lc-001-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Thirty-five students have signed up so far out of forty seats.' },
          { id: 'B', text: 'Nobody wants to visit the botanical garden anymore.' },
          { id: 'C', text: 'We forgot to reserve any buses for next Saturday.' },
          { id: 'D', text: 'All forty seats are completely sold out already.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคต่อมา Gina บอกว่า "That leaves five empty seats..." (จึงเหลือที่นั่งว่าง 5 ที่) ตัวเลข 35 จาก 40 ที่นั่งจึงสอดคล้องพอดี',
          distractors: {
            A: 'ถูกต้อง — 35 จาก 40 ที่นั่ง ทำให้เหลือที่ว่าง 5 ที่ตรงกับประโยคถัดไป',
            B: 'ขัดกับจำนวนที่นั่งว่างเพียง 5 ที่',
            C: 'ขัดกับที่กำลังเช็กที่นั่งบนรถบัส',
            D: 'หากเต็ม 40 ที่แล้วจะไม่เหลือ 5 ที่ว่าง',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-001-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'everyone already paid twice last month.' },
          { id: 'B', text: 'lunch boxes are forbidden inside the garden.' },
          { id: 'C', text: 'all but four members have already transferred their share.' },
          { id: 'D', text: 'the treasurer lost the entire attendance sheet.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคถัดไป Pete บอกว่าจะทักเตือน "the remaining four" (อีกสี่คนที่เหลือ) ในแชตกลุ่มคืนนี้ แสดงว่าเกือบทุกคนจ่ายแล้วเหลือแค่ 4 คน',
          distractors: {
            A: 'ขัดกับคำว่า Almost และ remaining four',
            B: 'ขัดกับคำว่า for both entry and lunch boxes',
            C: 'ถูกต้อง — "all but four" แปลว่าทุกคนยกเว้นสี่คน เชื่อมต่อกับ "the remaining four" ได้แม่นยำ',
            D: 'ไม่ได้เกี่ยวกับสี่คนที่ยังไม่จ่ายเงิน',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-001-3',
        stem: 'Which sentence best completes blank (3)?',
        choices: [
          { id: 'A', text: 'Please do not message anyone in the group chat.' },
          { id: 'B', text: 'That would be a huge help, thanks!' },
          { id: 'C', text: 'Why are we going on Friday instead of Saturday?' },
          { id: 'D', text: 'I hate checking weather forecasts.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Pete อาสาช่วยทวงค่าทริปจากอีก 4 คนที่เหลือ Gina จึงควรขอบคุณก่อนเปลี่ยนประเด็น ("Also, I checked the forecast...")',
          distractors: {
            A: 'ห้ามทักแชตทั้งที่ Pete เสนอช่วยแก้ปัญหา',
            B: 'ถูกต้อง — ขอบคุณความช่วยเหลืออย่างเป็นธรรมชาติแล้วจึงขึ้นเรื่องพยากรณ์อากาศ',
            C: 'ไม่ได้ไปวันศุกร์ แค่จะเคลียร์เงินให้เสร็จก่อนวันศุกร์',
            D: 'ขัดกับที่ Gina เพิ่งเช็กพยากรณ์อากาศเองในประโยคถัดไป',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-001-4',
        stem: 'Which sentence best completes blank (4)?',
        choices: [
          { id: 'A', text: 'we should tell everyone to wear thin flip-flops.' },
          { id: 'B', text: 'let us cancel the entire club for the rest of the year.' },
          { id: 'C', text: 'nobody needs to drink water on a rainy day.' },
          {
            id: 'D',
            text: 'we ought to tell everyone to pack a light rain jacket and sturdy sneakers.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'มีโอกาสฝนตกปรอยๆ ช่วงบ่ายและ Pete เสริมว่าทางเดินเปียกจะลื่นมาก จึงต้องแนะนำให้เตรียมเสื้อกันฝนบางๆ และรองเท้าผ้าใบที่ยึดเกาะดี',
          distractors: {
            A: 'รองเท้าแตะอันตรายบนทางลื่น ขัดกับเหตุผลเรื่องทางลื่น',
            B: 'ยุบชมรมเพราะฝนปรอยเกินจริงอย่างมาก',
            C: 'ไม่เกี่ยวข้องกับทางเดินลื่น',
            D: 'ถูกต้อง — แนะนำเสื้อกันฝนและรองเท้าผ้าใบที่มั่นคง สอดคล้องกับพยากรณ์ฝนและทางเดินลื่น',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-001-5',
        stem: 'Which sentence best completes blank (5)?',
        choices: [
          { id: 'A', text: 'I love that idea—it gives the trip a creative purpose.' },
          { id: 'B', text: 'No way, photography is strictly banned in biology.' },
          { id: 'C', text: 'Younger students are not allowed to read photo guides.' },
          { id: 'D', text: 'We should all stay inside one greenhouse and sleep.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคถัดมา Pete เสนอแบ่งทีมกลุ่มละสี่คนรับผิดชอบแต่ละโซนเรือนกระจก แสดงว่าเขาเห็นด้วยและชอบไอเดียทำคู่มือภาพของอาจารย์สุดา',
          distractors: {
            A: 'ถูกต้อง — ตอบรับอย่างกระตือรือร้นก่อนต่อยอดแผนแบ่งกลุ่มทำงาน',
            B: 'ปฏิเสธ ขัดกับการเสนอแผนแบ่งทีมในประโยคถัดไป',
            C: 'ไม่สมเหตุสมผลและขัดกับบริบท',
            D: 'ไม่สอดคล้องกับการแบ่งทีมสำรวจโซนเรือนกระจก',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาแบบยาว 5 ข้อจะทดสอบทั้งความแม่นยำของตัวเลข (35/40 → 5 empty, all but 4 → remaining 4) ความต่อเนื่องของหัวข้อ และตรรกะสถานการณ์',
      distractors: {},
    },
    tips: ['จำสำนวน "all but + จำนวน" แปลว่า "ทั้งหมดยกเว้น..." เช่น all but four = ทุกคนยกเว้น 4 คน'],
    tags: ['mock', 'long-dialogue', 'field-trip'],
    estimatedSeconds: 240,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-lc-002',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'extended-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Applying for a Part-Time Bakery Job',
      kind: 'dialogue',
      body: 'Manager: Thanks for coming in, Korn. I read your application for our weekend counter assistant role. Have you ever worked in a café or bakery before?\nKorn: Not formally in a shop, __(1)__ So I am very comfortable handling orders and counting change quickly.\nManager: That is definitely a strong start. Our busiest rush is Saturday and Sunday from eight in the morning until two in the afternoon. __(2)__\nKorn: Yes, those hours fit neatly around my weekday classes. If I have major exam weeks coming up, though, __(3)__\nManager: Of course—we hire several local students, so as long as you give me ten days’ notice, we can easily swap shifts with another teammate.\nKorn: That is really considerate. Could I also ask about the training process and pay rate?\nManager: __(4)__ Once you finish that, the regular rate is 65 baht per hour plus a free loaf or pastry after every shift.\nKorn: That sounds very fair! When would you like me to start?\nManager: __(5)__ Just bring a clean apron and tie your hair back—we will supply the cap and name badge.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-lc-002-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'and I honestly dislike talking to customers.' },
          { id: 'B', text: 'because I have never eaten bread in my life.' },
          {
            id: 'C',
            text: 'but I regularly help run the cashier booth at my family’s weekend market stall.',
          },
          { id: 'D', text: 'so I cannot count money or remember simple orders.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคต่อมา Korn สรุปว่า "So I am very comfortable handling orders and counting change quickly." แสดงว่าถึงจะไม่เคยทำร้านเบเกอรีโดยตรง แต่เคยมีประสบการณ์รับออร์เดอร์และทอนเงินมาก่อน',
          distractors: {
            A: 'ขัดกับลักษณะงานบริการหน้าเคาน์เตอร์และคำชมของผู้จัดการ',
            B: 'ไม่สมเหตุสมผลและไม่เชื่อมโยงกับทักษะทอนเงิน',
            C: 'ถูกต้อง — เชื่อมด้วย but เพื่อนำเสนอประสบการณ์ช่วยขายของที่ร้านตลาดนัดครอบครัว รองรับคำว่า So... ได้สมบูรณ์',
            D: 'ตรงข้ามกับคำว่า comfortable handling orders and counting change',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-002-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Would that weekend schedule work with your school commitments?' },
          { id: 'B', text: 'Why are you skipping your weekday classes to work here?' },
          { id: 'C', text: 'Can you bake three hundred croissants alone tonight?' },
          { id: 'D', text: 'Do you prefer sleeping until two in the afternoon?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Korn ตอบว่า "Yes, those hours fit neatly around my weekday classes." แสดงว่าผู้จัดการถามว่ากะงานวันเสาร์-อาทิตย์สอดคล้องกับตารางเรียนไหม',
          distractors: {
            A: 'ถูกต้อง — ถามความลงตัวระหว่างตารางงานวันหยุดกับภาระการเรียน',
            B: 'ไม่ได้โดดเรียนวันธรรมดา เพราะนี่คือกะวันเสาร์-อาทิตย์',
            C: 'ไม่ตรงกับตำแหน่ง counter assistant และไม่รับกับคำตอบของ Korn',
            D: 'ไม่สุภาพและไม่เชื่อมโยงกับคำตอบเรื่องตารางเรียน',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-002-3',
        stem: 'Which sentence best completes blank (3)?',
        choices: [
          { id: 'A', text: 'should I quit school to work full-time instead?' },
          { id: 'B', text: 'will you take my exams for me?' },
          { id: 'C', text: 'am I allowed to leave without telling anyone?' },
          { id: 'D', text: 'is there any flexibility to trade a shift ahead of time?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ผู้จัดการตอบว่า "as long as you give me ten days’ notice, we can easily swap shifts..." แสดงว่า Korn ถามเรื่องความยืดหยุ่นในการแลกกะช่วงใกล้สอบ',
          distractors: {
            A: 'ไม่สมเหตุสมผลและไม่รับกับคำตอบเรื่อง swap shifts',
            B: 'ไม่สมจริงในการสัมภาษณ์งาน',
            C: 'ขัดกับคำว่า ten days’ notice (แจ้งล่วงหน้าสิบวัน)',
            D: 'ถูกต้อง — trade a shift มีความหมายตรงกับ swap shifts ในคำตอบผู้จัดการ',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-002-4',
        stem: 'Which sentence best completes blank (4)?',
        choices: [
          { id: 'A', text: 'We never train new staff—just guess how the register works.' },
          {
            id: 'B',
            text: 'New hires complete two paid orientation shifts covering hygiene and the point-of-sale machine.',
          },
          { id: 'C', text: 'You must pay the bakery 65 baht every hour you stand here.' },
          { id: 'D', text: 'We stopped selling pastries three years ago.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Korn ถามทั้งเรื่องการฝึกงาน (training process) และค่าจ้าง และประโยคถัดไปผู้จัดการบอกว่า "Once you finish that, the regular rate is..." คำว่า "that" จึงต้องอ้างถึงช่วงอบรมปฐมนิเทศ',
          distractors: {
            A: 'ไม่มีระบบฝึกงาน ขัดกับคำว่า "Once you finish that"',
            B: 'ถูกต้อง — อธิบายกะฝึกอบรม 2 กะที่ได้ค่าจ้าง ครอบคลุมสุขอนามัยและเครื่องคิดเงิน รองรับ "Once you finish that" พอดี',
            C: 'กลับด้านความหมาย (ให้ลูกจ้างจ่ายเงินแทน)',
            D: 'ขัดกับประโยคถัดไปที่ให้ขนมอบฟรีหลังเลิกกะ',
          },
        },
      },
      {
        id: 'tgat1-m1-lc-002-5',
        stem: 'Which sentence best completes blank (5)?',
        choices: [
          { id: 'A', text: 'We actually decided to close the bakery forever tomorrow.' },
          { id: 'B', text: 'Never come back to this neighborhood again.' },
          {
            id: 'C',
            text: 'How about coming in this Saturday at eight for your first training shift?',
          },
          { id: 'D', text: 'You started working here last November.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Korn ถามว่า "When would you like me to start?" และประโยคถัดไปผู้จัดการบอกสิ่งที่ต้องเตรียมมาในวันแรก แสดงว่าช่องว่าง (5) นัดวันเริ่มงานกะฝึกอบรมแรก',
          distractors: {
            A: 'ปิดร้านถาวร ขัดกับการบอกให้เตรียมผ้ากันเปื้อนมาวันเริ่มงาน',
            B: 'ไล่กลับ ไม่เข้ากับบรรยากาศการรับเข้าทำงาน',
            C: 'ถูกต้อง — นัดเริ่มกะฝึกงานแรกวันเสาร์นี้แปดโมงเช้า รับกับคำแนะนำเรื่องผ้ากันเปื้อนและหมวก',
            D: 'ผิดเวลา (อดีต) เพราะเพิ่งมาสัมภาษณ์',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาสัมภาษณ์งานพาร์ตไทม์มักใช้ศัพท์สำคัญ เช่น shift (กะงาน), swap/trade shifts (แลกกะ), notice (การแจ้งล่วงหน้า), paid orientation (การอบรมที่ได้รับค่าจ้าง)',
      distractors: {},
    },
    tips: [
      'ในบทสนทนายาว 5 ช่องว่าง ให้จับคู่คำพ้องความหมายข้ามบรรทัด เช่น trade a shift ↔ swap shifts และ two orientation shifts ↔ Once you finish that',
    ],
    tags: ['mock', 'long-dialogue', 'job-interview'],
    estimatedSeconds: 260,
    source: 'original',
    version: 1,
  },
];
