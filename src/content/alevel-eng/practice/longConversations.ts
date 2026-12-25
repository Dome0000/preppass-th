import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Listening & Speaking: Long Conversations (eng-long-dialogue)
 * 3 passage-groups = 16 blueprint items (5 + 5 + 6)
 */
export const practiceLongConversations: Question[] = [
  {
    id: 'alevel-eng-p-lc-001',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'eng-long-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Long Conversation 1: Joining a Campus Volunteering Trip',
      kind: 'dialogue',
      body: `Khao: Hey, Fern! Did you see the poster about the weekend mangrove planting trip at Samut Songkhram?
Fern: I glanced at it this morning, but I didn't catch the details. ___(1)___
Khao: It's next Saturday from six in the morning until four in the afternoon. The environmental club is chartering two vans from the main gate.
Fern: Oh, nice! ___(2)___
Khao: Nope, it's completely free for students—the university sustainability fund covers transportation, lunch boxes, and rubber boots. All we need to bring is sunscreen, a hat, and a refillable water bottle.
Fern: ___(3)___ Have you ever planted mangroves before? I'm a little nervous about sinking knee-deep into the mud!
Khao: Haha, I went last year and definitely got mud all the way up to my knees. ___(4)___ The local fishermen show us how to walk sideways on the firmer patches and give everyone a pair of long socks before putting on the boots.
Fern: Good to know—I'll definitely pack an extra set of clothes just in case. ___(5)___
Khao: Just scan the QR code on the club's page before Wednesday night. There are only six seats left, so let's sign up right now!`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-lc-001-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'Why did the environmental club sell its vans?' },
          { id: 'B', text: 'When is it happening, and how are we getting there?' },
          { id: 'C', text: 'Where can I buy mangrove trees for my bedroom?' },
          { id: 'D', text: 'Who won the basketball tournament last Saturday?' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Khao ตอบทั้งวันเวลา ("next Saturday from six... until four") และวิธีเดินทาง ("chartering two vans") แสดงว่า Fern ถามเรื่องวันเวลาและการเดินทาง',
          distractors: {
            A: 'ผิด — ชมรมเหมาเช่ารถตู้ ไม่ได้ขายรถ',
            B: 'ถูกต้อง — ครอบคลุมทั้งเวลาและการเดินทางตรงกับคำตอบของ Khao',
            C: 'ผิด — ไม่เกี่ยวกับการปลูกป่าชายเลน',
            D: 'ผิด — คนละเรื่องโดยสิ้นเชิง',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-001-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Do we have to pay a registration fee?' },
          { id: 'B', text: 'Are students allowed to skip lunch?' },
          { id: 'C', text: 'Is sunscreen forbidden on the vans?' },
          { id: 'D', text: 'How many rubber boots should I buy?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Khao ตอบว่า "Nope, it\'s completely free for students—the university sustainability fund covers transportation..." แสดงว่า Fern ถามว่ามีค่าใช้จ่ายหรือค่าลงทะเบียนหรือไม่',
          distractors: {
            A: 'ถูกต้อง — ถามเรื่องค่าลงทะเบียน รับกับคำตอบ "Nope, it\'s completely free"',
            B: 'ผิด — ไม่เกี่ยวกับการอดอาหารกลางวัน',
            C: 'ผิด — ตรงกันข้าม Khao แนะนำให้นำครีมกันแดดไปด้วย',
            D: 'ผิด — ทางโครงการจัดเตรียมรองเท้าบูตให้แล้ว',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-001-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'That sounds way too expensive for me.' },
          { id: 'B', text: 'I hate traveling in air-conditioned vans.' },
          { id: 'C', text: 'That sounds like a fantastic deal!' },
          { id: 'D', text: 'I refuse to carry a reusable water bottle.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'เมื่อรู้ว่าทริปฟรีทั้งหมดและมีอาหารกับรถรับส่งให้ Fern จึงตอบรับอย่างตื่นเต้นก่อนถามต่อเรื่องประสบการณ์ปลูกป่าชายเลน',
          distractors: {
            A: 'ผิด — ขัดกับที่เพิ่งบอกว่าฟรีทั้งหมด',
            B: 'ผิด — ไม่สอดคล้องกับบทสนทนาที่ต่อยอดไปสมัครทันที',
            C: 'ถูกต้อง — แสดงความประทับใจและสนใจเข้าร่วม',
            D: 'ผิด — ขัดกับท่าทีกระตือรือร้นของ Fern',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-001-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: 'It was miserable, and I vowed never to return.' },
          { id: 'B', text: "Honestly, it's much easier—and funnier—than it looks." },
          { id: 'C', text: 'You are not allowed to touch the mud during the activity.' },
          { id: 'D', text: 'Nobody survived the walk without losing their shoes permanently.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Khao หัวเราะผ่อนคลายแล้วอธิบายต่อว่าชาวประมงท้องถิ่นคอยสอนวิธีเดินบนดินที่แน่นกว่าและแจกถุงเท้ายาวให้ แสดงว่า Khao ช่วยคลายความกังวลของ Fern',
          distractors: {
            A: 'ผิด — ขัดกับที่ Khao กำลังชวน Fern ไปด้วยกันอย่างสนุกสนาน',
            B: 'ถูกต้อง — ปลอบใจให้คลายกังวลและตรงกับน้ำเสียงที่เป็นกันเอง',
            C: 'ผิด — การปลูกป่าชายเลนต้องลุยโคลนอยู่แล้ว',
            D: 'ผิด — กล่าวเกินจริงและทำให้กังวลมากขึ้น',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-001-5',
        stem: 'Choose the most appropriate expression for blank (5).',
        choices: [
          { id: 'A', text: 'When did Wednesday night get canceled?' },
          { id: 'B', text: 'Why are there only six trees left to plant?' },
          { id: 'C', text: 'Could you wash my extra clothes on Sunday?' },
          { id: 'D', text: 'How do I sign up for a spot?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Khao ตอบวิธีสมัครว่า "Just scan the QR code on the club\'s page before Wednesday night." ดังนั้นช่อง (5) Fern ถามขั้นตอนการลงทะเบียน',
          distractors: {
            A: 'ผิด — ไม่ตรงบริบท',
            B: 'ผิด — 6 คือจำนวนที่นั่งรถตู้ ไม่ใช่จำนวนต้นไม้',
            C: 'ผิด — ไม่สมเหตุสมผล',
            D: 'ถูกต้อง — ถามวิธีสมัครเข้าร่วม ตรงกับคำตอบเรื่องสแกน QR code',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนายาวเรื่องกิจกรรมจิตอาสานี้เรียงประเด็นชัดเจน: วันเวลา/เดินทาง → ค่าใช้จ่าย → ความกังวล/คำแนะนำ → วิธีลงทะเบียน',
      distractors: {},
    },
    tips: ['มองหาคำตอบ Yes/No หรือ Nope หลังช่องว่าง จะช่วยให้รู้ทันทีว่าช่องว่างต้องเป็น Yes/No Question'],
    tags: ['long-conversation', 'volunteering', 'campus'],
    estimatedSeconds: 220,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-lc-002',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'eng-long-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Long Conversation 2: Troubleshooting a Podcast Recording',
      kind: 'dialogue',
      body: `Lina: Hey, Arm—I just listened to the raw audio from our student podcast interview, and we have a small problem.
Arm: Uh-oh. ___(1)___
Lina: The guest's voice came through crystal clear, but there's a constant low hum whenever my microphone channel is open. I think the cable was resting right next to the laptop power brick.
Arm: ___(2)___ Power adapters often cause electrical interference on unshielded audio cables. Do we need to re-record the whole interview?
Lina: Hopefully not! Our guest flew back to Singapore this morning, so re-recording isn't an option. ___(3)___
Arm: Let me open the file in our editing software. Since the hum stays at a steady pitch, we can capture a five-second "noise print" from a quiet pause and filter it out cleanly.
Lina: ___(4)___ I was afraid it would make my voice sound robotic.
Arm: As long as we apply gentle reduction—say, eight to ten decibels—nobody will notice a thing. Just remind me to export a test clip first so you can check it on headphones.
Lina: Will do! ___(5)___
Arm: Great idea—keeping cables separated will save us hours of cleanup next week.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-lc-002-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'How many episodes have we published this year?' },
          { id: 'B', text: 'Who forgot to invite our guest from Singapore?' },
          { id: 'C', text: 'Why did you buy a brand-new laptop yesterday?' },
          { id: 'D', text: 'What seems to be wrong with the recording?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Lina แจ้งว่ามีปัญหาเล็กน้อยในไฟล์เสียง และในบรรทัดถัดมา Lina อธิบายเสียงฮัมรบกวนในไมค์ ดังนั้นช่อง (1) Arm ถามว่าเกิดปัญหาอะไรขึ้น',
          distractors: {
            A: 'ผิด — ไม่ตอบสนองต่อปัญหาที่ Lina เพิ่งแจ้ง',
            B: 'ผิด — แขกรับเชิญมาร่วมอัดรายการเสร็จแล้วและเพิ่งบินกลับสิงคโปร์',
            C: 'ผิด — ไม่เกี่ยวกับการซื้อแล็ปท็อปใหม่',
            D: 'ถูกต้อง — ถามถึงปัญหาในไฟล์เสียงตรงกับคำตอบของ Lina',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-002-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'That is impossible because cables never pick up interference.' },
          { id: 'B', text: 'That would definitely explain it.' },
          { id: 'C', text: "We should unplug the guest's microphone next time." },
          { id: 'D', text: 'I prefer listening to low electrical hums in podcasts.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Arm อธิบายเสริมทันทีว่า "Power adapters often cause electrical interference..." แสดงว่าเห็นด้วยกับข้อสันนิษฐานของ Lina ว่าสายไมค์วางชิดอะแดปเตอร์ไฟคือสาเหตุ',
          distractors: {
            A: 'ผิด — ขัดกับประโยคหลังของ Arm เองที่ยืนยันว่าอะแดปเตอร์ก่อสัญญาณรบกวนได้',
            B: 'ถูกต้อง — ยืนยันว่าข้อสันนิษฐานของ Lina อธิบายอาการได้ตรงจุด',
            C: 'ผิด — เสียงของแขกรับเชิญชัดใสดีอยู่แล้ว',
            D: 'ผิด — ไม่สมเหตุสมผล',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-002-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: "Can we delete the guest's clear audio track instead?" },
          { id: 'B', text: 'Should we fly to Singapore tonight with our microphones?' },
          { id: 'C', text: 'Is there any way to clean up the hum during post-production?' },
          { id: 'D', text: 'Could we publish the raw file without editing anything?' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Lina บอกว่าอัดใหม่ไม่ได้แล้ว จากนั้น Arm จึงอธิบายวิธีใช้ซอฟต์แวร์ตัดต่อลบเสียงฮัมด้วย noise print ดังนั้นช่อง (3) Lina ถามว่ามีทางแก้ในขั้นตอนตัดต่อหรือไม่',
          distractors: {
            A: 'ผิด — ไมค์ของแขกเสียงชัดดีอยู่แล้ว',
            B: 'ผิด — ไม่สมเหตุสมผล',
            C: 'ถูกต้อง — ถามหาวิธีแก้เสียงรบกวนในขั้นตอนหลังการถ่ายทำ (post-production)',
            D: 'ผิด — ขัดกับเจตนาที่ต้องการแก้ปัญหาเสียงฮัม',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-002-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: "Won't removing the hum distort the quality of my voice?" },
          { id: 'B', text: 'Why does the software only run for five seconds?' },
          { id: 'C', text: 'Could you make my voice sound more like a robot?' },
          { id: 'D', text: 'Where can I buy eight to ten decibels online?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคต่อมา Lina บอกว่ากลัวเสียงจะฟังดูเหมือนหุ่นยนต์ และ Arm ตอบว่าถ้าลดเบา ๆ 8–10 เดซิเบลจะไม่มีใครสังเกตเห็น แสดงว่า Lina กังวลว่าฟิลเตอร์จะทำให้เสียงเพี้ยน',
          distractors: {
            A: 'ถูกต้อง — ถามความกังวลเรื่องเสียงเพี้ยน รับกับคำว่า robotic และคำอธิบายของ Arm',
            B: 'ผิด — 5 วินาทีคือช่วงเสียงเงียบที่ใช้เก็บตัวอย่างเสียงรบกวน ไม่ใช่เวลาทำงานของโปรแกรม',
            C: 'ผิด — ตรงกันข้าม Lina กลัวเสียงเป็นหุ่นยนต์ ไม่ได้อยากให้เป็น',
            D: 'ผิด — เดซิเบลเป็นหน่วยวัดระดับเสียง ไม่ใช่สินค้าที่ซื้อขายได้',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-002-5',
        stem: 'Choose the most appropriate expression for blank (5).',
        choices: [
          {
            id: 'A',
            text: "And let's stop using headphones when checking audio clips.",
          },
          {
            id: 'B',
            text: "And next week, let's wrap all the mic cables tightly around the charger.",
          },
          {
            id: 'C',
            text: "And for our next recording, let's tape down a checklist to keep power bricks away from mic cords.",
          },
          { id: 'D', text: "And let's cancel all future podcast interviews." },
        ],
        answer: 'C',
        explanation: {
          summary:
            'Arm ตอบปิดท้ายว่า "Great idea—keeping cables separated will save us hours of cleanup next week." แสดงว่า Lina เสนอมาตรการแยกสายไฟออกจากสายไมค์ในการอัดครั้งหน้า',
          distractors: {
            A: 'ผิด — ขัดกับที่ Arm เพิ่งบอกให้ลองฟังผ่านหูฟัง',
            B: 'ผิด — พันสายไมค์รอบที่ชาร์จจะยิ่งทำให้เกิดเสียงฮัมหนักกว่าเดิม',
            C: 'ถูกต้อง — ตรงกับคำตอบของ Arm เรื่อง keeping cables separated',
            D: 'ผิด — ขัดกับที่กำลังวางแผนอัดตอนต่อไปในสัปดาห์หน้า',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาเชิงเทคนิคการแก้ปัญหาเน้นการเชื่อมเหตุ–ผล (cause → workaround → concern → prevention) และคำศัพท์สื่อดิจิทัล',
      distractors: {},
    },
    tips: [
      'ในบทสนทนาที่มีคำศัพท์เทคนิค (เช่น noise print, decibels) ไม่ต้องแปลศัพท์ครบทุกคำ ให้จับความสัมพันธ์ ปัญหา → วิธีแก้ → ข้อกังวล ก็ตอบได้แม่นยำ',
    ],
    tags: ['long-conversation', 'technology', 'problem-solving'],
    estimatedSeconds: 240,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-lc-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'listening-speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'eng-long-dialogue',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Long Conversation 3: Negotiating an Internship Schedule',
      kind: 'dialogue',
      body: `Supervisor: Welcome aboard, Ploy! Before we finalize your summer internship onboarding paperwork, let's make sure the weekly schedule works with your university obligations.
Ploy: Thank you, Ms. Carter. I'm really excited to join the UX research team. ___(1)___
Supervisor: Go right ahead—we always try to accommodate students finishing up coursework.
Ploy: I have a mandatory senior seminar every Wednesday from 9:00 to 11:30 AM. ___(2)___
Supervisor: That's completely manageable. Our core team stand-up is at ten, so on Wednesdays you could come in at 1:00 PM and catch up on the meeting notes in Slack.
Ploy: ___(3)___ Would you like me to make up those morning hours by staying a bit later on Tuesdays and Thursdays?
Supervisor: ___(4)___ As long as you hit roughly thirty-two hours a week and meet your user-interview milestones, we care much more about output quality than clock-watching.
Ploy: That's very flexible of you. One last question—for the field interviews at the community library, ___(5)___
Supervisor: You'll shadow Maya for the first two sessions so you can see how we take structured notes, and then you'll lead your own interviews starting in week three.
Ploy: ___(6)___ I'll send my signed onboarding forms to HR before five o'clock today.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-lc-003-1',
        stem: 'Choose the most appropriate expression for blank (1).',
        choices: [
          { id: 'A', text: 'Could I take every Monday through Friday off this summer?' },
          { id: 'B', text: 'I have decided to decline this internship offer immediately.' },
          { id: 'C', text: 'I am free twenty-four hours a day with zero university classes.' },
          { id: 'D', text: 'There is actually one scheduling conflict I wanted to flag early.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'หัวหน้างานตอบว่า "Go right ahead—we always try to accommodate students finishing up coursework." และต่อมา Ploy แจ้งเวลาเรียนสัมมนาเช้าวันพุธ แสดงว่าช่อง (1) Ploy เกริ่นขอแจ้งตารางเวลาที่ชนกันล่วงหน้า',
          distractors: {
            A: 'ผิด — ไม่สมเหตุสมผลและไม่สุภาพ',
            B: 'ผิด — ขัดกับที่เพิ่งบอกว่าตื่นเต้นมากที่จะได้ร่วมทีม',
            C: 'ผิด — ขัดกับที่มีเรียนสัมมนาเช้าวันพุธ',
            D: 'ถูกต้อง — flag [an issue] early = แจ้งประเด็นไว้แต่เนิ่น ๆ อย่างมืออาชีพ',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-003-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Would it be possible for me to start at midday on Wednesdays?' },
          { id: 'B', text: 'Could you ask my professor to cancel the senior seminar?' },
          { id: 'C', text: 'Will the company pay my university tuition if I skip class?' },
          { id: 'D', text: 'Why does the UX team hold meetings on Wednesday mornings?' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Ms. Carter ตอบว่า "That\'s completely manageable... on Wednesdays you could come in at 1:00 PM" แสดงว่า Ploy ขอเข้างานช่วงบ่ายในวันพุธอย่างสุภาพ',
          distractors: {
            A: 'ถูกต้อง — ขอเริ่มงานช่วงกลางวันในวันพุธอย่างสุภาพ (Would it be possible for me to...)',
            B: 'ผิด — ไม่เหมาะสมที่จะให้บริษัทไปขออาจารย์ยกเลิกวิชาบังคับ',
            C: 'ผิด — ไม่เหมาะสมและออกนอกประเด็น',
            D: 'ผิด — Ploy ยังไม่รู้เวลาประชุมทีม (stand-up) ในตอนนั้น',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-003-3',
        stem: 'Choose the most appropriate expression for blank (3).',
        choices: [
          { id: 'A', text: 'I am disappointed that I have to read meeting notes.' },
          { id: 'B', text: 'I really appreciate your understanding.' },
          { id: 'C', text: 'I never use Slack or any team messaging apps.' },
          { id: 'D', text: "One o'clock is still too early for me to wake up." },
        ],
        answer: 'B',
        explanation: {
          summary: 'เมื่อหัวหน้าอนุญาตอย่างยืดหยุ่น Ploy จึงกล่าวขอบคุณอย่างสุภาพก่อนเสนอชดเชยชั่วโมงงานในวันอื่น',
          distractors: {
            A: 'ผิด — แสดงความไม่พอใจ ขัดกับมารยาทการทำงาน',
            B: 'ถูกต้อง — ขอบคุณที่เข้าใจอย่างเป็นมืออาชีพ',
            C: 'ผิด — ไม่มืออาชีพและขัดกับบรรยากาศเชิงบวก',
            D: 'ผิด — Ploy มีเรียนตอน 9 โมงเช้าอยู่แล้ว',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-003-4',
        stem: 'Choose the most appropriate expression for blank (4).',
        choices: [
          { id: 'A', text: "That works well, though don't feel pressured to overwork yourself." },
          { id: 'B', text: 'You must stay until midnight every Friday to make up for it.' },
          { id: 'C', text: 'No, interns are strictly judged on punching the time clock.' },
          { id: 'D', text: 'We actually require seventy hours a week during summer.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคหลังหัวหน้าเสริมว่า "we care much more about output quality than clock-watching" และ Ploy ชมว่า "That\'s very flexible of you." จึงต้องเป็นคำตอบที่ยืดหยุ่นและไม่กดดัน',
          distractors: {
            A: 'ถูกต้อง — เห็นด้วยกับข้อเสนออย่างยืดหยุ่นและเน้นคุณภาพงานมากกว่านับชั่วโมง',
            B: 'ผิด — เข้มงวดเกินจริง ขัดกับคำชมว่า flexible',
            C: 'ผิด — ตรงกันข้ามกับ "more about output quality than clock-watching"',
            D: 'ผิด — ขัดกับตัวเลข "roughly thirty-two hours a week"',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-003-5',
        stem: 'Choose the most appropriate expression for blank (5).',
        choices: [
          {
            id: 'A',
            text: 'why did Maya quit the UX research team last week?',
          },
          { id: 'B', text: 'am I required to reorganize all the books on the library shelves?' },
          {
            id: 'C',
            text: 'will I be observing a senior researcher first before running them solo?',
          },
          { id: 'D', text: 'should I interview myself instead of real library visitors?' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หัวหน้าตอบว่า "You\'ll shadow Maya for the first two sessions... and then you\'ll lead your own interviews starting in week three." (shadow = ติดตามสังเกตการณ์รุ่นพี่) จึงตรงกับคำถามว่าจะได้ดูงานก่อนลงมือสัมภาษณ์เดี่ยวหรือไม่',
          distractors: {
            A: 'ผิด — Maya ยังทำงานอยู่ในทีมและจะเป็นพี่เลี้ยงให้ Ploy',
            B: 'ผิด — งานคือ UX field interviews ไม่ใช่การจัดชั้นหนังสือ',
            C: 'ถูกต้อง — observe a senior researcher = shadow Maya ก่อนทำเดี่ยว (running them solo)',
            D: 'ผิด — ไม่สมเหตุสมผล',
          },
        },
      },
      {
        id: 'alevel-eng-p-lc-003-6',
        stem: 'Choose the most appropriate expression for blank (6).',
        choices: [
          { id: 'A', text: 'I would prefer not to work alongside Maya at all.' },
          { id: 'B', text: 'That sounds like a really supportive way to ramp up.' },
          { id: 'C', text: 'Starting in week three is far too slow for my taste.' },
          { id: 'D', text: 'I forgot to bring my résumé to the library.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Ploy พอใจกับแผนการเรียนรู้แบบค่อยเป็นค่อยไป (shadow ก่อน 2 รอบแล้วค่อยนำเองสัปดาห์ที่ 3) จึงกล่าวรับอย่างมืออาชีพก่อนแจ้งว่าจะส่งเอกสารให้ HR ภายใน 17:00 น.',
          distractors: {
            A: 'ผิด — ไม่สุภาพและไม่สมเหตุสมผล',
            B: 'ถูกต้อง — ramp up = ค่อย ๆ เริ่มต้นและเพิ่มระดับการทำงานอย่างมั่นคง',
            C: 'ผิด — แสดงท่าทีไม่พอใจ ขัดกับบรรยากาศที่เป็นมิตร',
            D: 'ผิด — ไม่เกี่ยวกับการส่งเอกสาร onboarding ให้ HR',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาในที่ทำงานระดับสูงมักใช้ศัพท์องค์กร เช่น onboarding, stand-up, clock-watching (จ้องจับเวลาเข้า-ออกงาน), shadow (ติดตามดูงานรุ่นพี่) และ ramp up',
      distractors: {},
    },
    tips: [
      'ศัพท์ Workplace English ที่ออกบ่อย: shadow someone (ตามดูงาน), flag an issue (แจ้งเตือนประเด็นล่วงหน้า), accommodate (อำนวยความสะดวก/ปรับให้เข้ากัน)',
    ],
    tags: ['long-conversation', 'workplace', 'internship'],
    estimatedSeconds: 280,
    source: 'original',
    version: 1,
  },
];
