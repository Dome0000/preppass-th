import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Listening & Speaking: Short Conversations (eng-short-dialogue)
 * 5 passage-groups = 16 blueprint items (2 + 4 + 4 + 3 + 3)
 */
export const practiceShortConversations: Question[] = [
  {
    id: 'alevel-eng-p-sc-001',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'At the Campus Bike Shop',
      kind: 'dialogue',
      body: `Nadia: Excuse me, my rear tire went completely flat on the way to class. ___(1)___
Mechanic: Let me take a quick look. The inner tube has a small puncture, so we can patch or replace it in about fifteen minutes.
Nadia: That's a relief! I have a lab session at ten. ___(2)___
Mechanic: No problem at all. You can leave your helmet here and pick everything up at quarter to ten.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-sc-001-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'Could you tell me how long it might take to fix?' },
          { id: 'B', text: 'Do you happen to sell laboratory coats here?' },
          { id: 'C', text: 'Why did you ride my bicycle without asking?' },
          { id: 'D', text: 'I suppose I should buy a brand-new car today.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ช่างตอบกลับโดยระบุระยะเวลาซ่อม ("in about fifteen minutes") ดังนั้นคำถามในช่อง (1) ต้องถามเรื่องระยะเวลาในการซ่อม',
          distractors: {
            A: 'ถูกต้อง — สอดคล้องกับคำตอบของช่างที่แจ้งว่าใช้เวลาประมาณ 15 นาที',
            B: 'ผิด — ไม่เข้าบริบทร้านซ่อมจักรยาน',
            C: 'ผิด — กล่าวหาช่างซึ่งขัดกับบทสนทนาที่สุภาพ',
            D: 'ผิด — ออกนอกประเด็นและไม่เชื่อมกับคำตอบของช่าง',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-001-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'How many bicycles are parked outside right now?' },
          { id: 'B', text: 'Are you planning to cancel my science lab?' },
          { id: 'C', text: 'Would you mind if I came back right before then?' },
          { id: 'D', text: 'I refuse to wear any safety gear while cycling.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ช่างตอบว่า "No problem at all. You can... pick everything up at quarter to ten." จึงต้องเป็นการขออนุญาตอย่างสุภาพว่าจะกลับมารับก่อนสิบโมง',
          distractors: {
            A: 'ผิด — ไม่เกี่ยวกับการนัดรับจักรยาน',
            B: 'ผิด — ไม่สมเหตุสมผลที่ช่างจะยกเลิกคาบแล็บ',
            C: 'ถูกต้อง — ใช้รูปสุภาพ Would you mind if I... และรับกับคำตอบ No problem at all',
            D: 'ผิด — ขัดกับประโยคถัดไปที่พูดถึงหมวกกันน็อก',
          },
        },
      },
    ],
    explanation: {
      summary: 'อ่านคำตอบของคู่สนทนาหลังช่องว่างทุกครั้งเพื่อจับคำใบ้เรื่องเวลา ความสุภาพ และจุดประสงค์',
      distractors: {},
    },
    tips: ['ในบทสนทนา A-Level ให้สังเกตคีย์เวิร์ดในประโยคถัดไป เช่น fifteen minutes หรือ No problem'],
    tags: ['dialogue', 'speaking', 'campus'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-sc-002',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Checking Out a Borrowed Tablet at the Media Desk',
      kind: 'dialogue',
      body: `Student: Hi, I reserved a drawing tablet online for my digital illustration class. ___(1)___
Librarian: Certainly! May I see your student ID card so I can look up the booking?
Student: Here it is. By the way, does the kit come with a stylus pen?
Librarian: ___(2)___ Just make sure both the pen and the charging adapter are back inside the zip case when you return it.
Student: Got it. ___(3)___
Librarian: Standard loans run for forty-eight hours, so yours will be due back by five o'clock this Thursday.
Student: ___(4)___ Thanks a lot for your help!`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-sc-002-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'Could you teach me how to paint with oil colors?' },
          { id: 'B', text: 'Where can I purchase a new computer desk?' },
          { id: 'C', text: 'Why did the art department cancel all drawing classes?' },
          { id: 'D', text: 'Am I in the right place to pick it up?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'นักศึกษาบอกว่าจองแท็บเล็ตวาดภาพออนไลน์ไว้แล้ว และบรรณารักษ์ตอบว่า "Certainly! May I see your student ID..." แสดงว่านักศึกษาถามว่ามาถูกเคาน์เตอร์สำหรับรับเครื่องหรือไม่',
          distractors: {
            A: 'ผิด — บรรณารักษ์เคาน์เตอร์สื่อไม่ใช่ครูสอนวาดสีน้ำมัน',
            B: 'ผิด — ไม่เกี่ยวกับการซื้อโต๊ะคอมพิวเตอร์',
            C: 'ผิด — ขัดกับที่นักศึกษากำลังจะนำไปใช้เรียน',
            D: 'ถูกต้อง — ถามยืนยันจุดรับอุปกรณ์อย่างสุภาพ',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-002-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Yes, there is one tucked into the side pocket of the case.' },
          { id: 'B', text: 'No, students must buy their own pens from the bookstore.' },
          { id: 'C', text: 'I forgot whether tablets require electricity.' },
          { id: 'D', text: 'We stopped lending tablets to undergraduate students last year.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคหลังบรรณารักษ์ย้ำว่า "make sure both the pen and the charging adapter are back inside the zip case" แสดงว่ามีปากกาสไตลัสให้มาในชุดจริง',
          distractors: {
            A: 'ถูกต้อง — ยืนยันว่ามีปากกาอยู่ในช่องด้านข้างของกระเป๋า',
            B: 'ผิด — ขัดกับประโยคหลังที่ให้คืนปากกาในกระเป๋าด้วย',
            C: 'ผิด — ไม่ตรงคำถามและไม่สมเหตุสมผล',
            D: 'ผิด — ขัดกับที่กำลังทำรายการให้ยืมอยู่',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-002-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'How much does the university pay for each tablet?' },
          { id: 'B', text: 'When exactly do I need to bring it back?' },
          { id: 'C', text: 'Could I borrow three more cameras for my friends?' },
          { id: 'D', text: 'Why is the library closed every Thursday afternoon?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'บรรณารักษ์ตอบว่า "Standard loans run for forty-eight hours, so yours will be due back by five o\'clock this Thursday." แสดงว่านักศึกษาถามกำหนดส่งคืน',
          distractors: {
            A: 'ผิด — ไม่เกี่ยวกับราคาจัดซื้อของมหาวิทยาลัย',
            B: 'ถูกต้อง — ถามกำหนดส่งคืน รับกับคำตอบ 48 ชั่วโมงและวันพฤหัสบดี 17:00 น.',
            C: 'ผิด — เปลี่ยนเรื่องไปยืมกล้องให้เพื่อน',
            D: 'ผิด — ขัดกับที่นัดคืนวันพฤหัสบดีเวลา 17:00 น.',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-002-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: "I will set a reminder on my phone so I don't miss the deadline." },
          { id: 'B', text: 'I plan to keep it until next semester anyway.' },
          { id: 'C', text: 'Forty-eight hours is much too short to open a zip case.' },
          { id: 'D', text: 'Please throw my student ID card away.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'นักศึกษารับทราบกำหนดคืนแล้วกล่าวขอบคุณก่อนจากไป ดังนั้นประโยคที่สุภาพและรับผิดชอบคือจะตั้งเตือนในมือถือไว้เพื่อไม่ให้เลยกำหนด',
          distractors: {
            A: 'ถูกต้อง — ตอบรับกำหนดคืนอย่างสุภาพและรับผิดชอบ',
            B: 'ผิด — ฝ่าฝืนระเบียบการยืมและขัดกับคำขอบคุณสุภาพ',
            C: 'ผิด — บ่นไร้เหตุผล ไม่เข้ากับน้ำเสียงขอบคุณ',
            D: 'ผิด — ไม่สมเหตุสมผล',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาที่เคาน์เตอร์ห้องสมุดเน้นศัพท์การยืม–คืน เช่น look up the booking, standard loans, due back และ deadline',
      distractors: {},
    },
    tips: ['จำวลี "be due back by..." = กำหนดส่งคืนภายในเวลา... ซึ่งออกบ่อยมากในบทสนทนาชีวิตมหาวิทยาลัย'],
    tags: ['dialogue', 'library', 'borrowing'],
    estimatedSeconds: 160,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-sc-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Choosing a Restaurant for a Farewell Dinner',
      kind: 'dialogue',
      body: `Aom: Have we settled on a venue for Coach Pat's farewell dinner this Saturday?
Tae: Almost—we narrowed it down to the riverside Thai bistro or the Italian trattoria near the park. ___(1)___
Aom: Both sound lovely, though remember that two of the freshmen are vegetarian. ___(2)___
Tae: Good catch! I checked both menus online: the riverside place only has two tofu dishes, whereas the Italian spot has a whole plant-based pasta section.
Aom: ___(3)___ We'll be a group of fourteen, so we probably shouldn't just walk in without calling.
Tae: Definitely not. ___(4)___
Aom: Awesome—let me know once it's confirmed so I can drop the location pin in our team chat.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-sc-003-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'Have you ever cooked Italian pasta at home?' },
          { id: 'B', text: "Why didn't Coach Pat invite us to the park?" },
          { id: 'C', text: 'Do you lean toward either of those?' },
          { id: 'D', text: 'When did the river dry up last summer?' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Tae คัดร้านเหลือ 2 ตัวเลือกแล้วถามความเห็นของ Aom ("Do you lean toward either of those?") ซึ่งรับกับคำตอบของ Aom ที่ว่า "Both sound lovely, though..."',
          distractors: {
            A: 'ผิด — ออกนอกประเด็นการเลือกร้านอาหาร',
            B: 'ผิด — เป็นงานเลี้ยงอำลาที่ทีมจัดให้โค้ช ไม่ใช่โค้ชชวนไปสวน',
            C: 'ถูกต้อง — lean toward = เอนเอียง/เอนใจไปทางตัวเลือกใด',
            D: 'ผิด — ไม่เกี่ยวข้องกับบทสนทนา',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-003-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Should we ask the freshmen to stay home this weekend?' },
          { id: 'B', text: 'Does either restaurant offer decent vegetarian options?' },
          { id: 'C', text: 'Which restaurant serves the rarest beef steaks?' },
          { id: 'D', text: 'Can we move the farewell dinner to last month?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Tae ตอบว่า "Good catch! I checked both menus online..." พร้อมเทียบเมนูมังสวิรัติของทั้งสองร้าน แสดงว่า Aom ถามเรื่องตัวเลือกอาหารมังสวิรัติ',
          distractors: {
            A: 'ผิด — ขัดกับมารยาทและเจตนาที่ต้องการให้ทุกคนร่วมงานได้',
            B: 'ถูกต้อง — ถามเรื่องเมนูมังสวิรัติของทั้งสองร้าน รับกับคำตอบของ Tae พอดี',
            C: 'ผิด — ขัดกับที่เพิ่งเตือนว่ามีน้องปี 1 กินมังสวิรัติ',
            D: 'ผิด — ย้อนเวลาไปเดือนที่แล้วไม่ได้',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-003-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: "Then let's skip dinner altogether." },
          { id: 'B', text: 'Then we should order fourteen bowls of tofu soup.' },
          { id: 'C', text: 'Then the riverside bistro is obviously better for vegetarians.' },
          { id: 'D', text: 'Then the Italian place seems like the clear winner.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'เมื่อรู้ว่าร้านอิตาเลียนมีเมนูพาสต้ามังสวิรัติทั้งหมวด Aom จึงสรุปเลือกร้านอิตาเลียน ก่อนต่อด้วยเรื่องจำนวนคน 14 คนและการจองโต๊ะ',
          distractors: {
            A: 'ผิด — ขัดกับประโยคถัดไปที่เตรียมจองโต๊ะสำหรับ 14 คน',
            B: 'ผิด — ไม่ใช่การสรุปเลือกร้านและไม่เข้าบริบท',
            C: 'ผิด — ขัดกับข้อมูลว่าร้านริมน้ำมีเมนูเต้าหู้แค่ 2 จาน',
            D: 'ถูกต้อง — สรุปตัวเลือกที่เหมาะสมกว่าอย่างเป็นธรรมชาติ ("the clear winner")',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-003-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: 'We should send Coach Pat to reserve his own surprise table.' },
          { id: 'B', text: "Let's show up at eight and hope nobody else is eating there." },
          { id: 'C', text: 'I lost my phone number and forgot how restaurants work.' },
          { id: 'D', text: "I'll give them a ring right after lunch to reserve a long table." },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Tae เห็นด้วยว่าไม่ควร Walk-in ("Definitely not.") และ Aom ตอบว่า "let me know once it\'s confirmed" แสดงว่า Tae อาสาโทรจองโต๊ะยาวให้กลุ่ม 14 คน',
          distractors: {
            A: 'ผิด — ไม่เหมาะที่จะให้เจ้าของงานไปจองโต๊ะเอง',
            B: 'ผิด — ขัดกับ "Definitely not." ที่ไม่เห็นด้วยกับการ Walk-in',
            C: 'ผิด — ไม่สมเหตุสมผล',
            D: 'ถูกต้อง — give someone a ring = โทรหา รับกับการรอคำยืนยันของ Aom',
          },
        },
      },
    ],
    explanation: {
      summary:
        'สังเกตสำนวนเจ้าของภาษาในชีวิตประจำวัน: narrow down (คัดให้แคบลง), lean toward (เอนใจไปทาง), good catch (ทักได้เยี่ยมมาก), give them a ring (โทรหา)',
      distractors: {},
    },
    tips: ['สำนวน "give [someone] a ring / a call" หมายถึงโทรศัพท์ติดต่อ ไม่ได้เกี่ยวกับแหวน'],
    tags: ['dialogue', 'idioms', 'social'],
    estimatedSeconds: 170,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-sc-004',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Handling a Delayed Connecting Flight',
      kind: 'dialogue',
      body: `Passenger: Excuse me, my inbound flight from Osaka was delayed by ninety minutes, and I'm worried I'll miss my connection to Chiang Mai. ___(1)___
Agent: Let me scan your boarding pass right away. Your gate actually closes in ten minutes—that's cutting it far too close to clear security and reach Concourse C.
Passenger: Oh no! ___(2)___
Agent: Don't panic. There's another departure to Chiang Mai at 6:40 PM, and I can rebook you onto it at no charge since the delay was on our airline.
Passenger: ___(3)___ Will my checked suitcase transfer automatically to the later flight?
Agent: Yes, our baggage team will re-tag it to the 6:40 flight, and here is a meal voucher for the terminal café while you wait.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-sc-004-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'Could you recommend a good sushi restaurant in Osaka?' },
          { id: 'B', text: 'Do I still have enough time to make it to the boarding gate?' },
          { id: 'C', text: 'Why did I choose a window seat instead of an aisle seat?' },
          { id: 'D', text: 'Would you like to trade boarding passes with me?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'เจ้าหน้าที่ตรวจบอร์ดดิงพาสแล้วตอบว่าประตูขึ้นเครื่องจะปิดในอีก 10 นาทีซึ่งกระชั้นชิดเกินไป แสดงว่าผู้โดยสารถามว่ายังทันไปขึ้นเครื่องต่อหรือไม่',
          distractors: {
            A: 'ผิด — ไม่เกี่ยวกับสถานการณ์ต่อเครื่องฉุกเฉิน',
            B: 'ถูกต้อง — make it to the gate = ไปถึงประตูขึ้นเครื่องทันเวลา',
            C: 'ผิด — ไม่เกี่ยวกับเรื่องเวลาต่อเครื่อง',
            D: 'ผิด — ไม่สมเหตุสมผลในสนามบิน',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-004-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Can I still buy duty-free perfume before running to Concourse C?' },
          { id: 'B', text: 'I am thrilled to stay in this airport until next week.' },
          { id: 'C', text: 'What happens if I miss this flight—when is the next one out?' },
          { id: 'D', text: 'Please tell the pilot to fly back to Osaka immediately.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'เจ้าหน้าที่ปลอบว่า "Don\'t panic. There\'s another departure to Chiang Mai at 6:40 PM..." แสดงว่าผู้โดยสารถามว่าหากตกเครื่องจะมีเที่ยวบินถัดไปเมื่อไร',
          distractors: {
            A: 'ผิด — ขัดกับความกังวลว่าจะตกเครื่อง',
            B: 'ผิด — ขัดกับคำอุทาน "Oh no!"',
            C: 'ถูกต้อง — ถามทางออกและเวลาของเที่ยวบินถัดไปตรงกับคำตอบของเจ้าหน้าที่',
            D: 'ผิด — ไม่สมเหตุสมผล',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-004-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'That takes a huge weight off my mind.' },
          { id: 'B', text: 'I refuse to accept a free rebooking.' },
          { id: 'C', text: 'You should charge me double for the later flight.' },
          { id: 'D', text: 'I never travel with any luggage anyway.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'เมื่อเจ้าหน้าที่ช่วยเปลี่ยนเที่ยวบินให้ฟรี ผู้โดยสารแสดงความโล่งใจด้วยสำนวน "That takes a huge weight off my mind." ก่อนถามต่อเรื่องกระเป๋าโหลดใต้ท้องเครื่อง',
          distractors: {
            A: 'ถูกต้อง — สำนวนเจ้าของภาษาแปลว่า "โล่งอกไปเปลาะใหญ่เลย"',
            B: 'ผิด — ไม่สมเหตุสมผลที่จะปฏิเสธการเปลี่ยนเที่ยวบินฟรี',
            C: 'ผิด — ไม่สมเหตุสมผล',
            D: 'ผิด — ขัดกับประโยคถัดไปที่ถามเรื่อง "my checked suitcase"',
          },
        },
      },
    ],
    explanation: {
      summary:
        "บทสนทนาสนามบินมักใช้สำนวน cutting it too close (กระชั้นชิดเกินไป), rebook at no charge และ take a weight off one's mind (โล่งใจ)",
      distractors: {},
    },
    tips: [
      'จำสำนวน "cut it close" = เฉียดฉิว/กระชั้นชิดมาก และ "take a weight off my mind" = โล่งอก/คลายกังวล',
    ],
    tags: ['dialogue', 'travel', 'airport'],
    estimatedSeconds: 150,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-sc-005',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Receiving Constructive Feedback on a Draft Essay',
      kind: 'dialogue',
      body: `Professor: Thanks for stopping by during office hours, Mint. Overall, your opening argument on urban heat islands is compelling, ___(1)___
Mint: Do you mean the section where I compared satellite data from three different cities?
Professor: Exactly. The numbers are solid, but you jump straight from one table to the next without spelling out what trend the reader should notice. ___(2)___
Mint: That makes sense—I guess I assumed the charts spoke for themselves. Should I add a short transitional paragraph after each figure?
Professor: ___(3)___ Even two focused sentences explaining the takeaway will make your analysis twice as persuasive.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-sc-005-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'so I have decided not to read the rest of your essay.' },
          { id: 'B', text: 'and I think you should submit it without changing a single word.' },
          { id: 'C', text: 'though the middle paragraphs feel a bit abrupt in their transitions.' },
          { id: 'D', text: 'because urban heat islands have nothing to do with climate.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคหน้าอาจารย์ชมย่อหน้าเปิด แต่ประโยคหลัง Mint ถามเจาะจงส่วนกลางเรื่องและอาจารย์ชี้ว่ากระโดดข้ามตารางโดยไม่อธิบายเชื่อมโยง จึงต้องเชื่อมความขัดแย้งด้วย "though..."',
          distractors: {
            A: 'ผิด — ขัดกับที่อาจารย์อ่านตัวเลขและตารางในงานของ Mint แล้ว',
            B: 'ผิด — ขัดกับคำแนะนำให้ปรับแก้ในบทพูดถัดไป',
            C: 'ถูกต้อง — ชี้จุดที่ต้องปรับปรุงอย่างสุภาพ (การเชื่อมโยงย่อหน้ากลางห้วนไปหน่อย)',
            D: 'ผิด — ขัดกับคำชมว่า opening argument is compelling',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-005-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Try deleting all your satellite data so the essay looks shorter.' },
          { id: 'B', text: 'Tables are not permitted in academic geography papers.' },
          { id: 'C', text: "You should copy another student's conclusion word for word." },
          { id: 'D', text: 'Never assume the reader will connect the dots on their own.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Mint ตอบรับว่า "I guess I assumed the charts spoke for themselves." ซึ่งรับโดยตรงกับคำแนะนำของอาจารย์ที่เตือนว่าอย่าคิดว่าผู้อ่านจะเชื่อมโยงประเด็นได้เอง (connect the dots)',
          distractors: {
            A: 'ผิด — อาจารย์เพิ่งชมว่าตัวเลขแน่นดีอยู่แล้ว ("The numbers are solid")',
            B: 'ผิด — อาจารย์ไม่ได้ห้ามใส่ตาราง แค่ให้เพิ่มคำอธิบายเชื่อมโยง',
            C: 'ผิด — ขัดจริยธรรมทางวิชาการ',
            D: 'ถูกต้อง — สำนวน "connect the dots" แปลว่าเชื่อมโยงข้อมูลให้เห็นภาพรวม',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-005-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'Spot on.' },
          { id: 'B', text: 'No, adding explanations would only confuse your readers.' },
          { id: 'C', text: 'I would rather you wrote ten extra pages for every chart.' },
          { id: 'D', text: 'Actually, I forgot what your essay is about.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Mint ถามว่าควรเพิ่มย่อหน้าเชื่อมสั้น ๆ หลังแต่ละภาพใช่ไหม และอาจารย์ตอบเสริมว่า "Even two focused sentences explaining the takeaway will make your analysis twice as persuasive." จึงต้องตอบเห็นด้วยอย่างชัดเจนด้วยสำนวน "Spot on."',
          distractors: {
            A: 'ถูกต้อง — "Spot on" แปลว่า "ถูกต้องเป๊ะ / ตรงจุดเลย"',
            B: 'ผิด — ขัดกับประโยคหลังที่สนับสนุนให้เพิ่มคำอธิบาย 2 ประโยค',
            C: 'ผิด — ขัดกับคำว่า "Even two focused sentences"',
            D: 'ผิด — ขัดกับคำแนะนำที่อาจารย์เพิ่งให้ไป',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาวิชาการระหว่างอาจารย์และนักศึกษามักใช้สำนวนเชิงสร้างสรรค์ เช่น spell out (อธิบายให้ชัด), connect the dots (เชื่อมโยงภาพรวม), speak for itself และ spot on',
      distractors: {},
    },
    tips: [
      'จำสำนวนระดับยากที่ออกบ่อยใน A-Level: "Spot on" = ตรงเผง/ถูกต้องมาก, "connect the dots" = เชื่อมโยงเหตุผล',
    ],
    tags: ['dialogue', 'academic', 'idioms'],
    estimatedSeconds: 160,
    source: 'original',
    version: 1,
  },
];
