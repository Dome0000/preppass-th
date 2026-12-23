import type { Question } from '../../../lib/schema';

export const practiceShortConversations: Question[] = [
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
    id: 'tgat1-p-sc-005',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Ordering at a Campus Café',
      kind: 'dialogue',
      body: 'Barista: Good morning! What can I get started for you today?\nNont: Could I have an iced matcha latte, please? __(1)__\nBarista: Sure, we can substitute oat milk for an extra 15 baht. Anything else?\nNont: No, that is all. __(2)__\nBarista: Of course—just scan the QR code right next to the register.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-005-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Where do you grow your green tea?' },
          { id: 'B', text: 'Do you sell textbooks at this counter?' },
          { id: 'C', text: 'Is it possible to make it with oat milk instead of dairy?' },
          { id: 'D', text: 'I would like to cancel my order right now.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'คำตอบของบาริสตาคือ "Sure, we can substitute oat milk..." แสดงว่า Nont ถามขอเปลี่ยนเป็นนมข้าวโอ๊ต',
          distractors: {
            A: 'ถามแหล่งปลูกชา ไม่เชื่อมโยงกับคำตอบเรื่องนมข้าวโอ๊ต',
            B: 'ถามเรื่องหนังสือเรียน ไม่ตรงกับร้านกาแฟและคำตอบถัดไป',
            C: 'ถูกต้อง — ถามขอเปลี่ยนจากนมวัวเป็นนมข้าวโอ๊ต รับกับคำว่า substitute oat milk พอดี',
            D: 'ขอยกเลิกออร์เดอร์ ขัดกับบทสนทนาที่ดำเนินต่อ',
          },
        },
      },
      {
        id: 'tgat1-p-sc-005-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Could you heat up the iced latte for me?' },
          { id: 'B', text: 'How long has this café been open?' },
          { id: 'C', text: 'May I sit behind the espresso machine?' },
          { id: 'D', text: 'Do you accept mobile banking payments?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'บาริสตาตอบว่า "Of course—just scan the QR code..." แสดงว่า Nont ถามว่าจ่ายผ่านแอปธนาคาร/โอนเงินได้ไหม',
          distractors: {
            A: 'ขออุ่นเครื่องดื่มเย็นซึ่งไม่สมเหตุสมผลและไม่เกี่ยวกับ QR code',
            B: 'ถามอายุร้าน ไม่ตรงกับคำตอบเรื่องสแกนจ่าย',
            C: 'ขอไปนั่งหลังเครื่องชงกาแฟ ไม่เกี่ยวข้องและไม่เหมาะสม',
            D: 'ถูกต้อง — ถามเรื่องการชำระเงินผ่าน Mobile Banking รับกับคำแนะนำให้สแกน QR code',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาในร้านกาแฟมักเน้นคำศัพท์เฉพาะสถานการณ์ เช่น substitute (เปลี่ยนแทน) และวิธีชำระเงิน ให้อ่านคำตอบของคู่สนทนาเพื่อย้อนหาคำถาม',
      distractors: {},
    },
    tips: ['จับคำสำคัญในบรรทัดถัดไป เช่น "oat milk" และ "QR code" เพื่อล็อกคำตอบได้ทันที'],
    tags: ['dialogue', 'cafe', 'service'],
    estimatedSeconds: 80,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-sc-006',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Buying a Train Ticket',
      kind: 'dialogue',
      body: 'Ticket Clerk: Next in line, please. Where are you headed today?\nMint: One round-trip ticket to Ayutthaya, please. __(1)__\nTicket Clerk: Yes, students receive a twenty-percent discount if you show your school ID card.\nMint: Here you go. __(2)__\nTicket Clerk: Platform 4, and boarding begins in fifteen minutes.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-006-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Is there a dining car serving noodles today?' },
          { id: 'B', text: 'How old is this railway station?' },
          { id: 'C', text: 'Could I book a seat for next month instead?' },
          { id: 'D', text: 'Do you happen to offer a student discount?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'พนักงานตอบว่า "Yes, students receive a twenty-percent discount..." แสดงว่า Mint ถามเรื่องส่วนลดนักเรียน',
          distractors: {
            A: 'ถามเรื่องตู้เสบียง ไม่ตรงกับคำตอบเรื่องส่วนลด',
            B: 'ถามอายุสถานีรถไฟ ไม่เกี่ยวข้อง',
            C: 'ขอจองเดือนหน้า ขัดกับคำว่า headed today และคำตอบเรื่องส่วนลด',
            D: 'ถูกต้อง — ถามอย่างสุภาพว่ามีส่วนลดสำหรับนักเรียนหรือไม่',
          },
        },
      },
      {
        id: 'tgat1-p-sc-006-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Which platform does the train depart from?' },
          { id: 'B', text: 'How many stops are there before Chiang Mai?' },
          { id: 'C', text: 'Could you hold my backpack until tonight?' },
          { id: 'D', text: 'Why is the ticket machine out of paper?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'พนักงานตอบว่า "Platform 4, and boarding begins in fifteen minutes." แสดงว่า Mint ถามชานชาลาที่รถไฟจะออก',
          distractors: {
            A: 'ถูกต้อง — ถามหมายเลขชานชาลา (platform) ตรงกับคำตอบ Platform 4',
            B: 'Mint จะไปอยุธยา ไม่ใช่เชียงใหม่ และคำตอบไม่ได้บอกจำนวนสถานี',
            C: 'ขอฝากกระเป๋า ไม่สอดคล้องกับคำตอบ',
            D: 'ถามเรื่องเครื่องขายตั๋วกระดาษหมด ไม่เกี่ยวข้อง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาการเดินทางมักถามเรื่องประเภทตั๋ว (round-trip), ส่วนลด (discount) และชานชาลา/เวลาขึ้นรถ (platform / boarding)',
      distractors: {},
    },
    tips: [
      'มองหาคำซ้ำเชิงความหมาย เช่น student discount ↔ twenty-percent discount และ platform ↔ Platform 4',
    ],
    tags: ['dialogue', 'travel', 'transport'],
    estimatedSeconds: 80,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-sc-007',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Printing a Project Report',
      kind: 'dialogue',
      body: 'Ken: Oh no, the color printer in the computer lab just ran out of ink, and our geography report is due in thirty minutes!\nFah: __(1)__ Let us not panic yet.\nKen: Do we even have time to go somewhere else?\nFah: __(2)__ I printed my art portfolio there last week and it only took five minutes.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-007-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'We should definitely give up on the assignment.' },
          { id: 'B', text: 'Take a deep breath—we still have a backup option.' },
          { id: 'C', text: 'I forgot to write my part of the report anyway.' },
          { id: 'D', text: 'You should have brought your own printer from home.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Fah พูดต่อว่า "Let us not panic yet." และประโยคถัดไป Ken ถามว่าพอมีเวลาไปที่อื่นไหม แสดงว่า Fah กำลังปลอบใจและบอกว่ายังมีทางเลือกสำรอง',
          distractors: {
            A: 'ชวนยอมแพ้ ขัดกับประโยค "Let us not panic yet."',
            B: 'ถูกต้อง — ปลอบให้ใจเย็นและบอกว่ายังมีแผนสำรอง (backup option)',
            C: 'สร้างปัญหาเพิ่ม ไม่สอดคล้องกับโทนให้กำลังใจ',
            D: 'ตำหนิเพื่อนและไม่สมจริง',
          },
        },
      },
      {
        id: 'tgat1-p-sc-007-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'No, the nearest copy shop is two hours away.' },
          { id: 'B', text: 'My art teacher really liked the color scheme.' },
          { id: 'C', text: 'Yes, there is a fast print shop right across from the school gate.' },
          { id: 'D', text: 'I prefer submitting handwritten essays.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Fah พูดต่อว่า "I printed my art portfolio there last week and it only took five minutes." คำว่า "there" ต้องอ้างถึงร้านพิมพ์ที่เพิ่งกล่าวถึงในช่องว่าง (2)',
          distractors: {
            A: 'บอกว่าอยู่ไกลสองชั่วโมง ขัดกับการที่ต้องส่งในสามสิบนาทีและใช้เวลาแค่ห้านาที',
            B: 'ไม่มีการเอ่ยถึงสถานที่ที่จะรองรับคำว่า "there"',
            C: 'ถูกต้อง — ระบุร้านพิมพ์ใกล้ประตูโรงเรียน ใช้เป็นคำนามรองรับ "there" และตอบคำถามเรื่องเวลา',
            D: 'พูดเรื่องงานเขียนด้วยมือ ไม่เกี่ยวและไม่มีสถานที่รองรับ "there"',
          },
        },
      },
    ],
    explanation: {
      summary: 'การดูคำสรรพนามอ้างอิงอย่าง "there" ในประโยคหลังช่องว่างช่วยยืนยันได้ว่าช่องว่างต้องแนะนำสถานที่ใหม่',
      distractors: {},
    },
    tips: ['สังเกต Reference Word เช่น there, it, that ในประโยคถัดไปเพื่อเชื่อมกลับหาเนื้อหาในช่องว่าง'],
    tags: ['dialogue', 'school', 'problem-solving'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-sc-008',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Rescheduling a Tutoring Session',
      kind: 'dialogue',
      body: 'Beam: Hi, Coach Lin. Something unexpected came up—my dentist moved my appointment to Thursday afternoon. __(1)__\nCoach Lin: Thanks for letting me know early. Let me check my calendar. How does Saturday at ten sound?\nBeam: __(2)__ I will bring the practice worksheets we discussed.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-008-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Could you come with me to the dental clinic?' },
          { id: 'B', text: 'I have decided to stop studying English altogether.' },
          { id: 'C', text: 'Would it be possible to reschedule our Thursday session?' },
          { id: 'D', text: 'Why did you cancel my dentist appointment?' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Coach Lin ตอบว่า "Let me check my calendar. How does Saturday at ten sound?" แสดงว่า Beam ขอเลื่อนนัดเรียนวันพฤหัสบดี',
          distractors: {
            A: 'ชวนครูไปคลินิกทำฟันด้วย ไม่สมเหตุสมผลและไม่ตรงกับคำตอบ',
            B: 'ขอเลิกเรียน ขัดกับที่ครูเปิดปฏิทินนัดวันใหม่',
            C: 'ถูกต้อง — ขอเลื่อนนัดเรียนอย่างสุภาพ (reschedule)',
            D: 'กล่าวโทษครูโดยไม่มีเหตุผล',
          },
        },
      },
      {
        id: 'tgat1-p-sc-008-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'That works perfectly for me. Thank you for being so flexible!' },
          { id: 'B', text: 'Saturday is the worst day of the week for dentists.' },
          { id: 'C', text: 'I am afraid I cannot hear any sound.' },
          { id: 'D', text: 'Please do not check your calendar again.' },
        ],
        answer: 'A',
        explanation: {
          summary: 'ประโยคถัดไป Beam บอกว่าจะนำแบบฝึกหัดไปทำด้วย แสดงว่า Beam ตกลงรับเวลาวันเสาร์สิบโมง',
          distractors: {
            A: 'ถูกต้อง — "That works perfectly for me" เป็นสำนวนตกลงเวลานัดที่เป็นธรรมชาติมาก',
            B: 'ไม่ตอบรับเวลานัดและพูดหลุดประเด็น',
            C: 'กับดักแปลคำว่า "How does ... sound?" ตรงตัวว่าเสียง',
            D: 'ไม่สุภาพและขัดบริบท',
          },
        },
      },
    ],
    explanation: {
      summary:
        'สำนวนนัดหมายที่ออกสอบบ่อยคือ "How does [เวลา] sound?" (เวลานี้โอเคไหม) และคำตอบรับคือ "That works for me."',
      distractors: {},
    },
    tips: ['จำคู่สำนวนนัดหมาย: How does Saturday sound? → That works for me / Saturday suits me fine'],
    tags: ['dialogue', 'scheduling'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-sc-009',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Returning a Defective Headset',
      kind: 'dialogue',
      body: 'Customer: Hello, I bought this wireless headset here three days ago, but the left earbud stopped charging.\nStaff: I am sorry for the inconvenience. __(1)__\nCustomer: Yes, I kept both the receipt and the original box right here.\nStaff: Everything looks in order. __(2)__\nCustomer: A replacement would be great, since I really like the sound quality.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-009-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Have you tried listening with only your right ear?' },
          { id: 'B', text: 'We never allow returns under any circumstances.' },
          { id: 'C', text: 'Would you like to buy a second pair today?' },
          { id: 'D', text: 'Do you happen to have the receipt with you?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ลูกค้าตอบว่า "Yes, I kept both the receipt and the original box..." แสดงว่าพนักงานถามหาใบเสร็จ',
          distractors: {
            A: 'คำแนะนำที่ไม่เป็นมืออาชีพและไม่รับกับคำตอบของลูกค้า',
            B: 'ปฏิเสธการคืนสินค้า ขัดกับคำตอบของลูกค้าและขั้นตอนถัดไป',
            C: 'ชวนซื้อเพิ่มโดยไม่แก้ปัญหา ไม่สอดคล้องกับคำตอบ',
            D: 'ถูกต้อง — ถามหาใบเสร็จอย่างสุภาพ รับกับคำตอบว่าเก็บทั้งใบเสร็จและกล่องไว้',
          },
        },
      },
      {
        id: 'tgat1-p-sc-009-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'You will have to wait six months for a repair.' },
          { id: 'B', text: 'Would you prefer a full refund or a brand-new replacement?' },
          { id: 'C', text: 'Why did you choose this particular brand?' },
          { id: 'D', text: 'The sound quality of this model is usually quite poor.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ลูกค้าตอบเลือก "A replacement would be great..." แสดงว่าพนักงานยื่นทางเลือกระหว่างคืนเงินหรือเปลี่ยนสินค้าชิ้นใหม่',
          distractors: {
            A: 'ไม่ได้ให้ทางเลือกเปลี่ยนเครื่องใหม่',
            B: 'ถูกต้อง — เสนอทางเลือก full refund หรือ brand-new replacement ตรงกับคำตอบลูกค้า',
            C: 'ถามเหตุผลที่ซื้อ ไม่ใช่การเสนอวิธีแก้ปัญหา',
            D: 'พูดดูถูกสินค้าตนเอง ไม่เหมาะสมกับบทบาทพนักงาน',
          },
        },
      },
    ],
    explanation: {
      summary:
        'สถานการณ์ลูกค้าเคลมสินค้ามักเดินตามลำดับ: แจ้งอาการเสีย → ขอโทษและตรวจใบเสร็จ → เสนอ Refund (คืนเงิน) หรือ Replacement (เปลี่ยนใหม่)',
      distractors: {},
    },
    tips: [
      'ศัพท์บริการลูกค้าที่ควรรู้: defective (ชำรุด), receipt (ใบเสร็จ), full refund (คืนเงินเต็มจำนวน), replacement (สินค้าเปลี่ยนทดแทน)',
    ],
    tags: ['dialogue', 'customer-service'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-sc-010',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Planning a Charity Bake Sale',
      kind: 'dialogue',
      body: 'May: Our club bake sale starts at noon, and the banana muffins just came out of the oven!\nTae: They smell amazing. __(1)__\nMay: Good catch—some of them have chopped walnuts, so I will write clear allergen tags right away.\nTae: Great idea. __(2)__\nMay: Let us keep it student-friendly at 35 baht each, or three for 100 baht.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-010-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Did we remember to label any ingredients that might cause allergies?' },
          { id: 'B', text: 'Should we throw away the muffins before noon?' },
          { id: 'C', text: 'Have you finished painting the stage curtains yet?' },
          { id: 'D', text: 'Why did you use bananas instead of strawberries?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'May ชมว่า "Good catch" (เตือนได้ดีมาก) แล้วบอกว่าจะเขียนป้ายสารก่อภูมิแพ้ (allergen tags) เพราะมีวอลนัท',
          distractors: {
            A: 'ถูกต้อง — เตือนเรื่องการติดป้ายส่วนผสมที่อาจทำให้แพ้ (allergies)',
            B: 'ชวนทิ้งขนม ไม่สมเหตุสมผล',
            C: 'พูดเรื่องม่านเวที ไม่เกี่ยวกับขนม',
            D: 'ตั้งคำถามเรื่องผลไม้ ไม่เชื่อมโยงกับ allergen tags',
          },
        },
      },
      {
        id: 'tgat1-p-sc-010-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Where should we store the extra baking trays?' },
          { id: 'B', text: 'Who won the basketball match yesterday?' },
          { id: 'C', text: 'How long did you bake them at 180 degrees?' },
          { id: 'D', text: 'How much are we planning to charge per muffin?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'May ตอบตั้งราคาเป็นเงินบาท ("35 baht each, or three for 100 baht") แสดงว่า Tae ถามเรื่องราคาขาย',
          distractors: {
            A: 'ถามที่เก็บถาด ไม่ตรงกับคำตอบเรื่องราคา',
            B: 'นอกเรื่องไปกีฬาบาสเกตบอล',
            C: 'ถามเวลาอบ ไม่ตรงกับคำตอบเรื่องราคา',
            D: 'ถูกต้อง — ถามว่าจะตั้งราคาขายชิ้นละเท่าไร',
          },
        },
      },
    ],
    explanation: {
      summary:
        'สำนวน "Good catch!" ใช้ชมเมื่อเพื่อนสังเกตเห็นจุดสำคัญที่เกือบพลาดไป ช่วยยืนยันว่าประโยคก่อนหน้าเป็นการเตือนหรือทักท้วงเชิงสร้างสรรค์',
      distractors: {},
    },
    tips: ['เรียนรู้สำนวนชมเชยเวลาทำงานกลุ่ม เช่น Good catch! / Good point! / Glad you brought that up!'],
    tags: ['dialogue', 'school-activity'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-sc-011',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'situational-dialogue',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Consulting an Academic Advisor',
      kind: 'dialogue',
      body: 'Pim: Ajarn, I want to sign up for the robotics elective, the choir, and two weekend prep courses, but I am already feeling stretched thin.\nAdvisor: __(1)__ Quality always matters more than cramming your schedule.\nPim: That makes sense. If I drop one weekend course, I will have Sundays free to recharge.\nAdvisor: __(2)__ You will retain far more when you are well-rested.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-sc-011-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'You should add at least two more clubs to stay competitive.' },
          { id: 'B', text: 'It sounds like you might be biting off more than you can chew.' },
          { id: 'C', text: 'Never ask teachers for advice about your free time.' },
          { id: 'D', text: 'Being stretched thin means you need to exercise more.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Pim บอกว่าตัวเอง "stretched thin" (งานล้นมือจนแทบรับไม่ไหว) และอาจารย์ย้ำว่าคุณภาพสำคัญกว่าการอัดตารางแน่น',
          distractors: {
            A: 'แนะนำให้ลงชมรมเพิ่ม ขัดกับประโยคหลังของอาจารย์',
            B: 'ถูกต้อง — สำนวน "bite off more than you can chew" แปลว่ารับภาระเกินกำลังที่ไหว ตรงกับบริบทเป๊ะ',
            C: 'ไม่เหมาะสมกับบทบาทอาจารย์ที่ปรึกษา',
            D: 'แปลสำนวน stretched thin ผิดความหมายไปเรื่องการยืดเส้นออกกำลังกาย',
          },
        },
      },
      {
        id: 'tgat1-p-sc-011-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'I doubt resting on Sundays will help your grades.' },
          { id: 'B', text: 'Why do you want to drop the robotics elective instead?' },
          { id: 'C', text: 'That sounds like a much healthier balance.' },
          { id: 'D', text: 'You are making a serious mistake by taking a break.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'อาจารย์พูดต่อว่า "You will retain far more when you are well-rested." แสดงว่าอาจารย์เห็นด้วยและสนับสนุนแผนลดภาระงานของ Pim',
          distractors: {
            A: 'ไม่เห็นด้วยกับการพักผ่อน ขัดกับประโยคถัดไปของอาจารย์เอง',
            B: 'Pim บอกจะลดคอร์สวันหยุด ไม่ใช่วิชาหุ่นยนต์',
            C: 'ถูกต้อง — เห็นด้วยว่าเป็นการจัดสมดุลชีวิตที่ดีขึ้นมาก',
            D: 'ตำหนิการพักผ่อน ตรงข้ามกับใจความประโยคถัดไป',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ข้อสอบระดับยากมักใช้สำนวนเชิงเปรียบเทียบ เช่น stretched thin (รับภาระหลายอย่างจนเกินพอดี) และ bite off more than one can chew (ทำเกินกำลัง)',
      distractors: {},
    },
    tips: [
      'เมื่อเจอสำนวนไม่คุ้น ให้ดูประโยคอธิบายที่ตามมา (เช่น "Quality always matters more than cramming...") จะเดาความหมายได้แม่นยำ',
    ],
    tags: ['dialogue', 'idioms', 'academic-advice'],
    estimatedSeconds: 105,
    source: 'original',
    version: 1,
  },
];
