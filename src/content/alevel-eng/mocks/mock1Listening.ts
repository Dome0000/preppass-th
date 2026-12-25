import type { Question } from '../../../lib/schema';

/**
 * A-Level 82 Mock 1 — Part 1: Listening & Speaking (20 items)
 * - short-conversations (eng-short-dialogue): 3 passage-groups × 4 subQuestions = 12 items
 * - long-conversations (eng-long-dialogue): 1 passage-group × 8 subQuestions = 8 items
 */
export const mock1Listening: Question[] = [
  {
    id: 'alevel-eng-m1-sc-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Conversation 1: Returning a Defective Desk Lamp',
      kind: 'dialogue',
      body: `Customer: Good afternoon. I bought this rechargeable desk lamp here last Thursday, but the dimmer switch stopped working after two days. ___(1)___
Clerk: I'm really sorry about that. Let me inspect the base and check the warranty sticker. Do you happen to have the original receipt with you?
Customer: ___(2)___ I also kept the charging cable and the box intact.
Clerk: Wonderful. Since it's within our fourteen-day return window, we can either give you a full refund or swap it for a brand-new unit right away. ___(3)___
Customer: I actually love the warm light on this model, so I'd rather get a replacement if you have one in stock.
Clerk: Let me check our storeroom—yes, we have two left in matte white. ___(4)___
Customer: That sounds great. Thanks for handling this so quickly.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-sc-001-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          {
            id: 'A',
            text: 'Could you tell me what options I have for returning or exchanging it?',
          },
          { id: 'B', text: 'Would you like to purchase this broken lamp from me?' },
          { id: 'C', text: 'Why did you refuse to give me a discount last Thursday?' },
          { id: 'D', text: 'Is this the right aisle for kitchen appliances and blenders?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ลูกค้าแจ้งปัญหาโคมไฟเสียแล้วถามทางเลือกในการคืนหรือเปลี่ยนสินค้า ซึ่งสอดคล้องกับที่พนักงานขอใบเสร็จและเสนอทางเลือกคืนเงินหรือเปลี่ยนเครื่องในบทพูดถัดไป',
          distractors: {
            A: 'ถูกต้อง — ถามทางเลือกในการคืนหรือเปลี่ยนสินค้าอย่างสุภาพและตรงบริบท',
            B: 'ไม่สมเหตุสมผลที่ลูกค้าจะเสนอขายโคมไฟเสียให้ร้าน',
            C: 'ไม่ได้มีการพูดถึงส่วนลดในบทสนทนา',
            D: 'เปลี่ยนเรื่องไปแผนกเครื่องครัวซึ่งไม่เกี่ยวกับโคมไฟ',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-001-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'I threw it away as soon as I left the mall.' },
          { id: 'B', text: 'No, I never buy anything from this department store.' },
          { id: 'C', text: 'Yes, I tucked it right inside the box—here you go.' },
          { id: 'D', text: 'You should have emailed me a replacement lamp yesterday.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'พนักงานถามหาใบเสร็จต้นฉบับ จากนั้นลูกค้ากล่าวต่อว่าเก็บสายชาร์จและกล่องไว้ครบ และพนักงานตอบว่า "Wonderful" แสดงว่าลูกค้ามีใบเสร็จให้จริง',
          distractors: {
            A: 'ขัดกับคำตอบรับ "Wonderful" ของพนักงาน',
            B: 'ขัดกับข้อเท็จจริงที่ลูกค้าเพิ่งบอกว่าซื้อจากร้านนี้เมื่อวันพฤหัสบดี',
            C: 'ถูกต้อง — ยืนยันว่ามีใบเสร็จและยื่นให้พนักงานอย่างเป็นธรรมชาติ',
            D: 'ไม่ตรงคำถามเรื่องใบเสร็จและไม่สุภาพ',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-001-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'When did you first notice the price tag was missing?' },
          { id: 'B', text: 'Which of those two would you prefer?' },
          { id: 'C', text: 'Could you repair the dimmer switch yourself at home?' },
          { id: 'D', text: 'How many lamps do you keep in your bedroom?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'พนักงานเพิ่งเสนอ 2 ทางเลือก (full refund หรือ swap it for a brand-new unit) และลูกค้าตอบว่า "I\'d rather get a replacement" จึงต้องถามว่าลูกค้าต้องการแบบใด',
          distractors: {
            A: 'ไม่เกี่ยวกับป้ายราคาหาย',
            B: 'ถูกต้อง — ถามความต้องการระหว่าง 2 ทางเลือกที่เพิ่งเสนอ',
            C: 'ไม่เหมาะสมตามมารยาทงานบริการและขัดกับที่เพิ่งเสนอเปลี่ยนเครื่อง',
            D: 'ไม่เกี่ยวข้องกับขั้นตอนการเปลี่ยนสินค้า',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-001-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: 'Unfortunately, you will have to pay full price again.' },
          { id: 'B', text: 'Please come back next month when our shipment arrives.' },
          { id: 'C', text: 'We are closing the counter now, so please leave the box.' },
          { id: 'D', text: 'I will test it right here at the counter before you take it home.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'พนักงานพบสินค้าสีขาวด้านเหลืออยู่ 2 ชิ้น และลูกค้าตอบว่า "That sounds great. Thanks for handling this so quickly." แสดงว่าพนักงานเสนอทดสอบเครื่องใหม่ให้ดูทันที',
          distractors: {
            A: 'ขัดกับเงื่อนไขการเปลี่ยนสินค้าภายใน 14 วันและไม่เข้ากับคำชมของลูกค้า',
            B: 'ขัดกับที่เพิ่งบอกว่ามีสินค้าเหลือ 2 ชิ้นในคลัง',
            C: 'ไล่ลูกค้ากลับ ขัดกับน้ำเสียงสุภาพตลอดบทสนทนา',
            D: 'ถูกต้อง — เสนอทดสอบเครื่องใหม่ที่เคาน์เตอร์ก่อนนำกลับบ้าน รับกับคำตอบรับของลูกค้า',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนางานบริการลูกค้าเน้นการจับคู่คำถาม–คำตอบและลำดับขั้นตอนการคืน/เปลี่ยนสินค้า (แจ้งปัญหา → ตรวจใบเสร็จ → เลือกวิธีชดเชย → ทดสอบเครื่องใหม่)',
      distractors: {},
    },
    tips: ['อ่านประโยคหลังช่องว่างทุกครั้ง เช่น "Wonderful" หรือ "I\'d rather..." จะล็อกคำตอบได้แม่นยำ'],
    tags: ['listening-speaking', 'short-conversation', 'customer-service'],
    estimatedSeconds: 180,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-m1-sc-002',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Conversation 2: Preparing for a Science Fair Presentation',
      kind: 'dialogue',
      body: `Tanya: Have you practiced timing our presentation slides yet? The judges are really strict about the seven-minute limit.
Beam: I ran through my section twice last night, and I kept running two minutes over. ___(1)___
Tanya: Let's trim the background slides. The audience already has our poster, so we don't need to repeat every single chart.
Beam: ___(2)___ That should easily shave ninety seconds off my part.
Tanya: By the way, what should we do if the projector freezes during the demo video?
Beam: ___(3)___ That way we can still explain the prototype results without losing our composure.
Tanya: Smart thinking! Should we meet in the auditorium during lunch for one final dress rehearsal?
Beam: ___(4)___ Let's grab a quick sandwich first and head over at twelve-thirty.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-sc-002-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'My section only took thirty seconds from start to finish.' },
          { id: 'B', text: 'I think we should add ten more minutes of background history.' },
          { id: 'C', text: 'The judges told us we could speak as slowly as we wanted.' },
          { id: 'D', text: 'I am not sure which part I should cut without leaving out key data.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Beam เล่าว่าซ้อมแล้วเกินเวลาไป 2 นาที จากนั้น Tanya แนะนำให้ตัดสไลด์ส่วนภูมิหลังออก แสดงว่าช่อง (1) Beam แสดงความกังวลว่าไม่แน่ใจควรตัดส่วนไหน',
          distractors: {
            A: 'ขัดกับที่เพิ่งบอกว่าพูดเกินเวลาไป 2 นาที',
            B: 'ขัดกับปัญหาเวลาเกิน 7 นาที',
            C: 'ขัดกับประโยคแรกที่บอกว่ากรรมการเข้มงวดเรื่องเวลา',
            D: 'ถูกต้อง — เชื่อมเหตุผลกับคำแนะนำของ Tanya ที่ให้ตัดสไลด์ background',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-002-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'I completely disagree with removing anything.' },
          { id: 'B', text: 'That makes a lot of sense.' },
          { id: 'C', text: 'Why did you forget to print our poster?' },
          { id: 'D', text: 'We should cancel our science fair entry altogether.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ประโยคต่อมา Beam บอกว่า "That should easily shave ninety seconds off my part." (ช่วยลดเวลาได้ตั้ง 90 วินาที) จึงต้องเห็นด้วยกับข้อเสนอของ Tanya',
          distractors: {
            A: 'ขัดกับประโยคถัดไปที่ยอมรับว่าวิธีนี้ลดเวลาได้จริง',
            B: 'ถูกต้อง — แสดงความเห็นด้วยอย่างเป็นธรรมชาติ (สมเหตุสมผลมาก)',
            C: 'ขัดกับที่ Tanya บอกว่าผู้ชมมีโปสเตอร์อยู่แล้ว',
            D: 'สุดโต่งเกินบริบทการซ้อมนำเสนอ',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-002-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'We will just sit down quietly until the judges dismiss us.' },
          {
            id: 'B',
            text: 'We should blame the school technician in front of everyone.',
          },
          {
            id: 'C',
            text: 'I already backed up high-resolution screenshots of each step on a separate slide.',
          },
          { id: 'D', text: 'Projectors never malfunction during important competitions.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Tanya ถามแผนสำรองหากโปรเจกเตอร์ค้าง และประโยคต่อมา Beam กล่าวว่า "That way we can still explain the prototype results..." และ Tanya ชมว่า "Smart thinking!" จึงต้องเป็นการเตรียมสไลด์ภาพนิ่งสำรองไว้',
          distractors: {
            A: 'ไม่ได้ช่วยให้อธิบายผลต้นแบบต่อไปได้ และไม่เข้ากับคำชม Smart thinking',
            B: 'ไม่เหมาะสมและไม่แก้ปัญหา',
            C: 'ถูกต้อง — เตรียมภาพหน้าจอสำรองไว้ทุกขั้นตอน ทำให้บรรยายผลต่อได้อย่างใจเย็น',
            D: 'ปฏิเสธความเสี่ยง ขัดกับประโยค "That way we can still explain..."',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-002-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: 'Count me in.' },
          { id: 'B', text: 'Count me out—I have a dentist appointment at noon.' },
          { id: 'C', text: 'I would rather skip the rehearsal completely.' },
          { id: 'D', text: 'The auditorium is closed for renovations all month.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคถัดไป Beam ชวนหาแซนด์วิชกินเร็ว ๆ แล้วไปหอประชุมตอน 12:30 น. แสดงว่าตอบตกลงนัดซ้อมด้วยสำนวน "Count me in."',
          distractors: {
            A: 'ถูกต้อง — "Count me in" เป็นสำนวนเจ้าของภาษาแปลว่า "เอาด้วย / นับฉันรวมไปด้วยเลย"',
            B: 'ปฏิเสธนัด ขัดกับประโยคหลังที่นัดเวลา 12:30 น.',
            C: 'ปฏิเสธการซ้อม ขัดกับประโยคถัดไป',
            D: 'ขัดกับแผนที่จะไปหอประชุมตอนเที่ยงครึ่ง',
          },
        },
      },
    ],
    explanation: {
      summary:
        "บทสนทนาในบริบทการเรียนเน้นสำนวนเจ้าของภาษา เช่น shave ninety seconds off, lose one's composure, dress rehearsal และ Count me in",
      distractors: {},
    },
    tips: ['ระวังสำนวนคู่ตรงข้าม Count me in (เอาด้วย) vs Count me out (ขอผ่าน/ไม่ร่วมด้วย)'],
    tags: ['listening-speaking', 'short-conversation', 'school'],
    estimatedSeconds: 180,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-m1-sc-003',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Conversation 3: Rescheduling a Dental Checkup',
      kind: 'dialogue',
      body: `Receptionist: Bright Smile Dental Clinic, how may I assist you today?
Mark: Hello, this is Mark Srisai. I have a routine cleaning booked for tomorrow at 3:00 PM, ___(1)___
Receptionist: No worries at all, Mr. Srisai. Let me pull up Dr. Lin's calendar. Are you looking for later this week or sometime next week?
Mark: ___(2)___ My university exams finish on Friday afternoon.
Receptionist: In that case, we have an opening on Monday at 10:30 AM or Tuesday at 4:15 PM. ___(3)___
Mark: Tuesday afternoon works much better since I have a morning lecture on Monday.
Receptionist: Great—I've moved your appointment to Tuesday at 4:15 PM. ___(4)___
Mark: Yes, please do. Thank you so much for your help!`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-sc-003-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'because I forgot where my university campus is located.' },
          { id: 'B', text: 'so please tell Dr. Lin not to clean my teeth.' },
          { id: 'C', text: 'and I am calling to ask if I could reschedule it.' },
          { id: 'D', text: 'and I would like to book a flight to Chiang Mai.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'เจ้าหน้าที่ตอบรับว่า "No worries at all... Let me pull up Dr. Lin\'s calendar." แสดงว่า Mark โทรมาขอเลื่อนนัด (reschedule)',
          distractors: {
            A: 'ไม่เกี่ยวข้องกับคลินิกทันตกรรม',
            B: 'ขัดกับจุดประสงค์การโทรมาเลื่อนนัด',
            C: 'ถูกต้อง — แจ้งความประสงค์ขอเลื่อนนัดหมายอย่างสุภาพ',
            D: 'ผิดสถานที่และผิดบริบทอย่างสิ้นเชิง',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-003-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Earlier today would be ideal if possible.' },
          { id: 'B', text: 'I never check my university exam schedule.' },
          { id: 'C', text: 'I prefer to come right in the middle of my exam on Thursday.' },
          { id: 'D', text: 'Next week would be much easier for me.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Mark ให้เหตุผลต่อว่าสอบเสร็จบ่ายวันศุกร์ และเจ้าหน้าที่จึงเสนอคิววันจันทร์และวันอังคารสัปดาห์หน้า ดังนั้นช่อง (2) ต้องเลือกสัปดาห์หน้า',
          distractors: {
            A: 'ขอเป็นวันนี้ ขัดกับข้อเท็จจริงที่สอบยังไม่เสร็จ',
            B: 'ขัดกับประโยคถัดไปที่รู้กำหนดสอบเสร็จชัดเจน',
            C: 'ไม่สมเหตุสมผลที่จะมาหาหมอฟันระหว่างสอบ',
            D: 'ถูกต้อง — เลือกสัปดาห์หน้า รับกับเหตุผลที่สอบเสร็จวันศุกร์บ่าย',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-003-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'Do either of those slots fit your schedule?' },
          { id: 'B', text: 'Why are you taking morning lectures on Mondays?' },
          { id: 'C', text: 'How much did you pay for your last dental checkup?' },
          { id: 'D', text: 'Should I cancel both appointments immediately?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'เจ้าหน้าที่เสนอ 2 ช่วงเวลา (จันทร์ 10:30 น. หรือ อังคาร 16:15 น.) แล้วถามว่าสะดวกเวลาใด ซึ่ง Mark ตอบว่า "Tuesday afternoon works much better"',
          distractors: {
            A: 'ถูกต้อง — สำนวนมาตรฐานในการถามความสะดวกของช่วงเวลาที่เสนอ',
            B: 'เจ้าหน้าที่ยังไม่รู้ว่า Mark มีเรียนเช้าวันจันทร์',
            C: 'เปลี่ยนประเด็นไปเรื่องค่าใช้จ่าย',
            D: 'ไม่สมเหตุสมผลเพราะยังไม่ได้เลือกเวลาเลย',
          },
        },
      },
      {
        id: 'alevel-eng-m1-sc-003-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: 'Do you want me to delete your phone number from our records?' },
          { id: 'B', text: 'Would you like me to send a text reminder the day before?' },
          { id: 'C', text: 'Have you brushed your teeth three times today?' },
          { id: 'D', text: 'Did you remember to bring your passport to the clinic?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'หลังยืนยันนัดหมายใหม่ Mark ตอบว่า "Yes, please do." ซึ่งเป็นการตอบรับข้อเสนอบริการเสริมของคลินิก คือการส่งข้อความเตือนล่วงหน้า 1 วัน',
          distractors: {
            A: 'ไม่สมเหตุสมผลที่จะลบเบอร์โทรผู้ป่วย',
            B: 'ถูกต้อง — เสนอส่งข้อความแจ้งเตือนล่วงหน้า รับกับคำตอบ "Yes, please do."',
            C: 'ไม่เหมาะกับบทบาทเจ้าหน้าที่ต้อนรับทางโทรศัพท์',
            D: 'คลินิกฟันไม่จำเป็นต้องใช้หนังสือเดินทางในการนัดตรวจทั่วไป',
          },
        },
      },
    ],
    explanation: {
      summary:
        "บทสนทนาการนัดหมายทางโทรศัพท์มักใช้สำนวน pull up a calendar, have an opening, fit one's schedule และ works better",
      distractors: {},
    },
    tips: [
      'สังเกตคำตอบรับ "Yes, please do." ซึ่งเป็นตัวบอกว่าประโยคก่อนหน้าต้องเป็นข้อเสนอรูป Would you like me to...?',
    ],
    tags: ['listening-speaking', 'short-conversation', 'appointment'],
    estimatedSeconds: 180,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-m1-lc-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'listening-speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'eng-long-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Long Conversation: Planning an Urban Cycling Documentary',
      kind: 'dialogue',
      body: `Pim: Hey, Ken! Do you have a minute? I wanted to run an idea by you for our media studies capstone project.
Ken: Sure thing, Pim. ___(1)___
Pim: I've been thinking about filming a ten-minute mini-documentary on everyday bicycle commuters in our city—how they navigate traffic, why they chose cycling, and what infrastructure changes would make roads safer.
Ken: ___(2)___ It's super relevant, especially after the city council announced three new protected bike lanes last month. How many people are you planning to interview?
Pim: Probably four or five: a university student, an office worker, a local bike-shop mechanic, and maybe a city urban planner. ___(3)___
Ken: Definitely. Getting perspectives from both riders and planners will keep the story balanced instead of one-sided. ___(4)___
Pim: Honestly, that's where I could use your help. My handheld camera gets really shaky whenever I film moving subjects outdoors.
Ken: ___(5)___ The media lab lets senior students check out a motorized stabilizer and a wireless clip-on microphone for up to seventy-two hours.
Pim: Seriously? I had no idea we could borrow wireless mics! That will solve the wind-noise issue during street interviews too.
Ken: Exactly. ___(6)___ We don't want someone else booking it for the same weekend we plan to shoot.
Pim: Good point. Speaking of schedules, when would be the best time to capture morning rush-hour footage without missing our weekday lectures?
Ken: What about next Wednesday? Neither of us has class until eleven, so we could film near the riverfront bridge from seven to nine.
Pim: ___(7)___ I'll email the bike-shop mechanic and the urban planner tonight to confirm their availability.
Ken: Sounds like a solid plan. ___(8)___ Once we draft the shot list, we'll be ready to roll.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-lc-001-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'What do you have in mind?' },
          { id: 'B', text: 'Why are you dropping the media studies course?' },
          { id: 'C', text: 'Where did you park your bicycle this morning?' },
          { id: 'D', text: 'When is the city council election taking place?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Pim บอกว่าอยากลองเสนอไอเดียโปรเจกต์จบให้ Ken ฟัง และต่อมา Pim อธิบายแนวคิดสารคดีสั้น 10 นาที ดังนั้นช่อง (1) Ken ถามว่า Pim มีไอเดียอะไรอยู่ในใจ',
          distractors: {
            A: 'ถูกต้อง — "What do you have in mind?" เป็นสำนวนถามความคิดเห็น/ไอเดียที่กำลังจะเสนอ',
            B: 'ขัดกับบริบทที่กำลังวางแผนทำโปรเจกต์จบ',
            C: 'Ken ยังไม่รู้เลยว่า Pim จะทำเรื่องจักรยาน',
            D: 'ไม่เกี่ยวข้องกับคำถามเปิดของ Pim',
          },
        },
      },
      {
        id: 'alevel-eng-m1-lc-001-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'I doubt anyone would watch a documentary about traffic.' },
          { id: 'B', text: 'That topic has nothing to do with our city.' },
          { id: 'C', text: 'I love that concept!' },
          { id: 'D', text: 'We are not allowed to interview local residents.' },
        ],
        answer: 'C',
        explanation: {
          summary: 'Ken พูดต่อว่า "It\'s super relevant..." แสดงความชื่นชอบและสนับสนุนหัวข้อนี้อย่างชัดเจน',
          distractors: {
            A: 'แสดงความสงสัยเชิงลบ ขัดกับประโยคถัดไปที่ชมว่าทันสมัยและเกี่ยวข้องมาก',
            B: 'ขัดกับคำว่า "super relevant" และข่าวเลนจักรยานของเทศบาล',
            C: 'ถูกต้อง — แสดงความชื่นชมไอเดีย รับกับประโยคขยายความถัดไป',
            D: 'ไม่มีข้อมูลเรื่องข้อห้ามการสัมภาษณ์',
          },
        },
      },
      {
        id: 'alevel-eng-m1-lc-001-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'Do you think we should interview only office workers?' },
          { id: 'B', text: 'Do you think that mix gives us a well-rounded angle?' },
          { id: 'C', text: 'Should we keep the entire film completely silent?' },
          { id: 'D', text: 'Why do urban planners dislike cyclists so much?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Ken ตอบว่า "Definitely. Getting perspectives from both riders and planners will keep the story balanced instead of one-sided." แสดงว่า Pim ถามว่ากลุ่มผู้ให้สัมภาษณ์หลากกลุ่มนี้จะช่วยให้มุมมองรอบด้านหรือไม่',
          distractors: {
            A: 'ขัดกับที่ Pim เพิ่งเสนอ 4 กลุ่มอาชีพที่หลากหลาย',
            B: 'ถูกต้อง — "well-rounded angle" (มุมมองรอบด้าน) รับกับคำว่า "balanced instead of one-sided"',
            C: 'ขัดกับแผนการสัมภาษณ์',
            D: 'ตั้งสมมติฐานมีอคติ ขัดกับเจตนาที่ต้องการความสมดุล',
          },
        },
      },
      {
        id: 'alevel-eng-m1-lc-001-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: 'Have you already finished editing the final credits?' },
          {
            id: 'B',
            text: 'Where did you buy your rain jacket last winter?',
          },
          { id: 'C', text: 'How much does a brand-new carbon-fiber bicycle cost?' },
          {
            id: 'D',
            text: 'What are you planning to do about camera equipment for the street shots?',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Pim ตอบว่า "Honestly, that\'s where I could use your help. My handheld camera gets really shaky..." แสดงว่า Ken ถามถึงอุปกรณ์ถ่ายทำกลางแจ้ง',
          distractors: {
            A: 'ยังไม่ทันเริ่มถ่ายทำเลย',
            B: 'ไม่เกี่ยวกับโปรเจกต์สารคดี',
            C: 'ไม่เกี่ยวข้องกับอุปกรณ์ถ่ายทำ',
            D: 'ถูกต้อง — ถามเรื่องอุปกรณ์กล้องสำหรับถ่ายภาคสนาม ตรงกับปัญหาที่ Pim ตอบกลับมา',
          },
        },
      },
      {
        id: 'alevel-eng-m1-lc-001-5',
        stem: 'Choose the most appropriate expression for blank (5).',
        choices: [
          { id: 'A', text: 'You will have to buy a professional cinema rig out of pocket.' },
          { id: 'B', text: 'The media lab permanently banned students from borrowing gear.' },
          { id: 'C', text: 'Shaky footage always wins first prize in documentaries.' },
          { id: 'D', text: "Don't worry—we don't need to rent anything expensive." },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคต่อมา Ken อธิบายว่าห้องแล็บสื่อให้นักศึกษาปีสุดท้ายยืมกิมบอลกันสั่นและไมค์ไร้สายได้ฟรีถึง 72 ชั่วโมง ดังนั้นช่อง (5) จึงเป็นการปลอบใจว่าไม่ต้องเสียเงินเช่าอุปกรณ์แพง ๆ',
          distractors: {
            A: 'ขัดกับประโยคถัดไปที่บอกว่ายืมจากห้องแล็บได้',
            B: 'ตรงกันข้ามกับประโยคถัดไปโดยสิ้นเชิง',
            C: 'ไม่ตรงกับข้อเท็จจริงและขัดกับที่แนะนำให้ใช้ stabilizer',
            D: 'ถูกต้อง — เชื่อมโยงอย่างเป็นธรรมชาติเข้าสู่ข้อเสนอยืมอุปกรณ์จากห้องแล็บ',
          },
        },
      },
      {
        id: 'alevel-eng-m1-lc-001-6',
        stem: 'Choose the most appropriate expression for blank (6).',
        choices: [
          { id: 'A', text: "Let's wait until the morning of the shoot to check availability." },
          { id: 'B', text: "Let's reserve the kit online before Friday." },
          { id: 'C', text: "Let's avoid using microphones altogether." },
          { id: 'D', text: "Let's lend our personal cameras to another group." },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Ken พูดต่อว่า "We don\'t want someone else booking it for the same weekend we plan to shoot." แสดงว่า Ken ชวนรีบจองอุปกรณ์ล่วงหน้า',
          distractors: {
            A: 'ขัดกับเหตุผลที่ไม่อยากให้คนอื่นจองตัดหน้า',
            B: 'ถูกต้อง — แนะนำให้รีบจองอุปกรณ์ออนไลน์ก่อนวันศุกร์เพื่อกันคนอื่นจองตัดหน้า',
            C: 'ขัดกับที่เพิ่งตกลงกันเรื่องไมค์ไร้สายแก้เสียงลม',
            D: 'ไม่ตรงกับสถานการณ์',
          },
        },
      },
      {
        id: 'alevel-eng-m1-lc-001-7',
        stem: 'Choose the most appropriate expression for blank (7).',
        choices: [
          { id: 'A', text: 'Wednesday morning is completely impossible for me.' },
          { id: 'B', text: 'I forgot that bridges do not allow pedestrians.' },
          { id: 'C', text: 'That timing works out perfectly!' },
          { id: 'D', text: "Why don't we film at midnight when the streets are empty?" },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Ken เสนอถ่ายช่วง 7–9 โมงเช้าวันพุธหน้าเพราะไม่มีเรียนจนถึง 11 โมง และ Pim ตอบรับพร้อมบอกว่าจะอีเมลนัดผู้ให้สัมภาษณ์คืนนี้ แสดงว่า Pim เห็นด้วยกับเวลานั้น',
          distractors: {
            A: 'ปฏิเสธ ขัดกับประโยคหลังที่เริ่มดำเนินการนัดหมายทันที',
            B: 'เปลี่ยนเรื่องและไม่เกี่ยวข้อเสนอของ Ken',
            C: 'ถูกต้อง — ตอบรับช่วงเวลาที่เสนออย่างชัดเจน',
            D: 'ขัดกับโจทย์ที่ต้องการถ่าย "morning rush-hour footage"',
          },
        },
      },
      {
        id: 'alevel-eng-m1-lc-001-8',
        stem: 'Choose the most appropriate expression for blank (8).',
        choices: [
          { id: 'A', text: 'I will reserve the gear and share a draft outline with you tomorrow.' },
          { id: 'B', text: 'I decided to switch partners before next Wednesday.' },
          { id: 'C', text: 'Please do not contact me until the semester is over.' },
          { id: 'D', text: 'We should forget about the shot list and improvise everything.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคปิดท้ายของ Ken คือ "Once we draft the shot list, we\'ll be ready to roll." แสดงว่า Ken แบ่งหน้าที่รับผิดชอบการจองอุปกรณ์และร่างโครงเรื่องเพื่อลุยถ่ายทำต่อ',
          distractors: {
            A: 'ถูกต้อง — แบ่งงานอย่างชัดเจนและเชื่อมกับประโยคปิดท้ายเรื่อง shot list',
            B: 'ขัดกับประโยคก่อนหน้า "Sounds like a solid plan"',
            C: 'ไม่สอดคล้องกับการทำงานเป็นทีม',
            D: 'ขัดกับประโยคถัดไปที่พูดถึง "Once we draft the shot list"',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนายาว 8 ข้อใน A-Level 82 ทดสอบการติดตามลำดับความคิดตลอดเรื่อง (เสนอหัวข้อ → ประเมินมุมมอง → แก้ปัญหาอุปกรณ์ → จองคิว → นัดเวลา → แบ่งงาน)',
      distractors: {},
    },
    tips: [
      'ในบทสนทนายาว ให้สแกนโครงสร้างภาพรวมก่อนว่าผู้พูดกำลังวางแผนอะไร แล้วจึงตรวจคำใบ้หน้า–หลังแต่ละช่องว่าง',
    ],
    tags: ['listening-speaking', 'long-conversation', 'documentary'],
    estimatedSeconds: 360,
    source: 'original',
    version: 1,
  },
];
