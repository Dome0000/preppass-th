import type { Question } from '../../../lib/schema';

export const practiceLongConversations: Question[] = [
  {
    id: 'tgat1-p-lc-001',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'extended-dialogue',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Joining the Photography Club',
      kind: 'dialogue',
      body: 'Earth: Hi, Mali! I saw your poster for the Photography Club at the student fair. I have been thinking about signing up, but I only have my smartphone—no professional camera.\nMali: __(1)__ Half of our members started with just their phones. We focus on composition and lighting first, and the club also lends out DSLR cameras for weekend shoots.\nEarth: Really? That is a huge relief. What do members usually do during weekly meetings?\nMali: On Wednesdays after school, we review each other’s photos and practice one theme, like street portraits or night reflections. __(2)__\nEarth: That sounds awesome! I would love to improve my portrait skills. Is there a membership fee?\nMali: It is 150 baht per semester, which covers print paper for our end-of-term exhibition. __(3)__\nEarth: Count me in! I will bring my form tomorrow afternoon.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-lc-001-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Do not let that stop you at all!' },
          { id: 'B', text: 'Unfortunately, smartphones are strictly banned in our club.' },
          { id: 'C', text: 'You should buy an expensive lens before talking to me.' },
          { id: 'D', text: 'I never look at posters during the student fair.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Mali พูดต่อว่าสมาชิกครึ่งหนึ่งก็เริ่มจากสมาร์ตโฟนและชมรมมีกล้องให้ยืม แสดงว่าเธอให้กำลังใจ Earth ไม่ให้กังวลเรื่องอุปกรณ์',
          distractors: {
            A: 'ถูกต้อง — "Do not let that stop you at all!" ให้กำลังใจอย่างเป็นกันเองว่าเรื่องนั้นไม่ใช่อุปสรรค',
            B: 'ขัดแย้งโดยตรงกับประโยคถัดไปที่บอกว่าสมาชิกครึ่งหนึ่งเริ่มด้วยมือถือ',
            C: 'ไม่เป็นมิตรและขัดกับข้อมูลว่าชมรมให้ยืมกล้องได้',
            D: 'ไม่ตรงบริบท เพราะ Mali เป็นคนทำชมรมเอง',
          },
        },
      },
      {
        id: 'tgat1-p-lc-001-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Nobody is allowed to comment on anyone else’s pictures.' },
          { id: 'B', text: 'Our meetings usually take place on Sunday mornings at five.' },
          {
            id: 'C',
            text: 'Then once a month, we head out together for a guided photo walk downtown.',
          },
          { id: 'D', text: 'We mostly spend the afternoon repairing broken laptops.' },
        ],
        answer: 'C',
        explanation: {
          summary: 'Mali กำลังอธิบายกิจกรรมของชมรมต่อจากกิจกรรมวันพุธ เพื่อขยายความภาพรวมให้น่าสนใจ',
          distractors: {
            A: 'ขัดกับประโยคก่อนหน้าว่า "we review each other’s photos"',
            B: 'ขัดแย้งและขาดความต่อเนื่องจากกิจกรรมวันพุธ',
            C: 'ถูกต้อง — เพิ่มกิจกรรมรายเดือน (photo walk) ต่อเนื่องจากกิจกรรมรายสัปดาห์อย่างลื่นไหล',
            D: 'ซ่อมแล็ปท็อปไม่เกี่ยวกับชมรมถ่ายภาพ',
          },
        },
      },
      {
        id: 'tgat1-p-lc-001-3',
        stem: 'Which sentence best completes blank (3)?',
        choices: [
          { id: 'A', text: 'However, new members are not invited to the exhibition.' },
          { id: 'B', text: 'You must pay 150 baht every single day you attend.' },
          { id: 'C', text: 'Please do not bring any application forms this week.' },
          { id: 'D', text: 'If you want to join, just fill out the short form at the club room.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคถัดไป Earth ตอบว่า "Count me in! I will bring my form tomorrow afternoon." แสดงว่า Mali บอกขั้นตอนให้กรอกใบสมัคร',
          distractors: {
            A: 'ขัดกับเจตนาที่เก็บค่าสมาชิกเพื่อพิมพ์ภาพจัดนิทรรศการและไม่พูดถึงใบสมัคร',
            B: 'ขัดกับคำว่า "per semester"',
            C: 'ห้ามนำใบสมัครมา ขัดกับที่ Earth ว่าจะเอาใบสมัครมาส่งพรุ่งนี้',
            D: 'ถูกต้อง — อธิบายวิธีสมัครและกล่าวถึง short form ซึ่งเชื่อมโยงกับคำว่า "my form" ของ Earth',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาแบบยาวต้องรักษาความสอดคล้องทั้งน้ำเสียง (เป็นมิตร/ชักชวน) และข้อมูลอ้างอิงข้ามบรรทัด (เช่น short form → my form)',
      distractors: {},
    },
    tips: ['อ่านภาพรวมว่าใครมีบทบาทอะไร (รุ่นพี่ชมรม vs ผู้สนใจสมัคร) จะช่วยตัดตัวเลือกที่ผิดโทนได้เร็วมาก'],
    tags: ['long-dialogue', 'club', 'hobbies'],
    estimatedSeconds: 150,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-lc-002',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'extended-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Rehearsing a Science Presentation',
      kind: 'dialogue',
      body: 'Namo: Okay, I just timed our full run-through. We finished in twelve minutes, which is two minutes over the teacher’s limit.\nIce: Ugh, I was afraid of that. __(1)__\nNamo: Mostly the background section—we spent almost five minutes explaining basic solar cell history before even showing our own experiment data.\nIce: Fair point. If we trim the history down to two concise slides, we will have plenty of room for our test results and conclusion.\nNamo: Exactly. __(2)__ Yesterday during practice, we talked so fast during the charts that it was hard to follow.\nIce: Good reminder. Let us slow down and highlight only the key numbers on screen instead of reading every row of the table.\nNamo: One more thing: what if the judges ask why our afternoon readings dropped slightly?\nIce: __(3)__ That way we show we actually analyzed the weather conditions instead of guessing.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-lc-002-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Should we ask the teacher to shorten the limit to five minutes?' },
          { id: 'B', text: 'Which part do you think took up the most time?' },
          { id: 'C', text: 'Did you remember to bring snacks for the rehearsal?' },
          { id: 'D', text: 'Twelve minutes is actually shorter than ten minutes.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'Namo ตอบว่า "Mostly the background section..." แสดงว่า Ice ถามว่าส่วนไหนที่ใช้เวลามากที่สุด',
          distractors: {
            A: 'ขอให้ครูหั่นเวลาลงอีก ยิ่งทำให้เกินเวลามากขึ้นและไม่ตรงคำตอบ',
            B: 'ถูกต้อง — ถามเจาะจงว่าส่วนไหนกินเวลามากที่สุด รับกับคำตอบว่าช่วง Background',
            C: 'เปลี่ยนเรื่องไปของว่าง ไม่เชื่อมโยงกับคำตอบ',
            D: 'ผิดตรรกะตัวเลข',
          },
        },
      },
      {
        id: 'tgat1-p-lc-002-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'We should also add twenty more rows to the data table.' },
          { id: 'B', text: 'Let us delete our experiment results completely.' },
          { id: 'C', text: 'Talking as fast as possible always impresses the audience.' },
          { id: 'D', text: 'We should also watch our pacing when we explain the graphs.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคต่อมา Namo อธิบายว่าเมื่อวานพูดเร็วเกินไปช่วงกราฟจนตามไม่ทัน และ Ice ตอบว่า "Let us slow down..." แสดงว่าช่องว่าง (2) เสนอให้คุมจังหวะการพูด',
          distractors: {
            A: 'ขัดกับคำแนะนำของ Ice ที่ให้คัดเฉพาะตัวเลขสำคัญ',
            B: 'ลบผลการทดลองซึ่งเป็นหัวใจหลักของงาน ไม่สมเหตุสมผล',
            C: 'ขัดกับคำวิจารณ์ของ Namo เองที่บอกว่าพูดเร็วไปจนฟังไม่ทัน',
            D: 'ถูกต้อง — watch our pacing แปลว่าควบคุมจังหวะการพูดให้เหมาะสม',
          },
        },
      },
      {
        id: 'tgat1-p-lc-002-3',
        stem: 'Which sentence best completes blank (3)?',
        choices: [
          {
            id: 'A',
            text: 'Let us prepare a backup slide showing the cloud-cover log from that afternoon.',
          },
          { id: 'B', text: 'We can just pretend the afternoon readings never happened.' },
          { id: 'C', text: 'Tell the judges they are not allowed to ask technical questions.' },
          { id: 'D', text: 'I have no idea what weather means in science.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Ice เสริมว่า "That way we show we actually analyzed the weather conditions..." แสดงว่าเธอเสนอให้เตรียมข้อมูลสภาพอากาศ (cloud-cover log) ไว้ตอบคำถามกรรมการ',
          distractors: {
            A: 'ถูกต้อง — เตรียมสไลด์สำรองแสดงบันทึกเมฆบดบังแสงแดด สอดคล้องกับ "analyzed the weather conditions"',
            B: 'ปิดบังข้อมูล ขัดกับหลักวิทยาศาสตร์และประโยคต่อมา',
            C: 'ไม่สุภาพและไม่สมจริงในการนำเสนอโครงงาน',
            D: 'ไม่สมเหตุสมผลและหลุดบริบท',
          },
        },
      },
    ],
    explanation: {
      summary:
        'ในบทสนทนาการทำงานกลุ่ม ให้จับคำสำคัญที่เป็นเหตุเป็นผลกัน เช่น over the limit → trim slides, talked so fast → watch pacing, weather conditions → cloud-cover log',
      distractors: {},
    },
    tips: [
      'ศัพท์การนำเสนอที่ออกสอบบ่อย: run-through (ซ้อมใหญ่), trim (ตัดทอนให้กระชับ), pacing (จังหวะความเร็วในการพูด), backup slide (สไลด์สำรอง)',
    ],
    tags: ['long-dialogue', 'presentation', 'academic'],
    estimatedSeconds: 165,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-lc-003',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'extended-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Coastal Cleanup Volunteer Trip',
      kind: 'dialogue',
      body: 'Coordinator: Hello, Marine Care Volunteer Desk. How can I help you?\nTarn: Hi! My friends and I signed up for this Saturday’s coastal cleanup in Rayong, and I had a few logistical questions.\nCoordinator: Sure thing—fire away!\nTarn: First, __(1)__\nCoordinator: Two chartered buses will depart from the Victory Monument pickup point at 6:30 a.m. sharp, so try to arrive by 6:15.\nTarn: Got it. What gear should we bring with us?\nCoordinator: __(2)__ You only need closed-toe shoes, sunscreen, a sun hat, and a refillable water bottle.\nTarn: Sounds simple enough. One last question—what happens if there is heavy rain on Saturday morning?\nCoordinator: __(3)__ Either way, we will send an SMS update by 5:30 a.m. so nobody makes a wasted trip.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-lc-003-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'how many species of fish live near Rayong?' },
          { id: 'B', text: 'why did we have to clean up the beach last year?' },
          { id: 'C', text: 'where and when are we meeting for transportation?' },
          { id: 'D', text: 'can we bring our own private buses to the monument?' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ผู้ประสานงานตอบทั้งสถานที่นัดพบ (Victory Monument pickup point) และเวลารถออก (6:30 a.m. sharp) แสดงว่า Tarn ถามเรื่องจุดนัดขึ้นรถและเวลา',
          distractors: {
            A: 'ถามเรื่องชนิดปลา ไม่ตรงกับคำตอบเรื่องรถบัส',
            B: 'ถามเรื่องปีที่แล้ว ไม่ใช่การจัดการเดินทางวันเสาร์นี้',
            C: 'ถูกต้อง — ถามทั้งสถานที่ (where) และเวลา (when) สำหรับการเดินทาง',
            D: 'ไม่ตรงกับสถานการณ์ที่ทีมงานจัดรถรับส่งให้อยู่แล้ว',
          },
        },
      },
      {
        id: 'tgat1-p-lc-003-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          {
            id: 'A',
            text: 'We will supply heavy-duty gloves, trash tongs, and collection bags on site.',
          },
          { id: 'B', text: 'Volunteers must purchase their own garbage trucks beforehand.' },
          { id: 'C', text: 'Please do not wear any shoes on the sand.' },
          { id: 'D', text: 'We ran out of water bottles last month.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคต่อมาผู้ประสานงานบอกว่า "You only need..." (คุณต้องเตรียมมาแค่...) แสดงว่าช่องว่าง (2) ต้องแจ้งอุปกรณ์ที่ทางผู้จัดเตรียมไว้ให้แล้ว',
          distractors: {
            A: 'ถูกต้อง — แจ้งว่าทีมงานเตรียมถุงมือ ที่คีบขยะ และถุงเก็บขยะไว้ให้ที่หน้างาน จึงสอดรับกับ "You only need..."',
            B: 'ให้ซื้อรถขยะเอง เกินจริงและไม่สมเหตุสมผล',
            C: 'ขัดกับประโยคถัดไปที่ให้ใส่ closed-toe shoes (รองเท้าหุ้มส้น)',
            D: 'ไม่ได้บอกสิ่งที่ผู้จัดเตรียมให้',
          },
        },
      },
      {
        id: 'tgat1-p-lc-003-3',
        stem: 'Which sentence best completes blank (3)?',
        choices: [
          { id: 'A', text: 'We always cancel the event if the sky is sunny.' },
          {
            id: 'B',
            text: 'Light drizzle will not stop us, but if there is a storm warning, we will postpone it to next Sunday.',
          },
          { id: 'C', text: 'You should swim into the ocean during a thunderstorm.' },
          { id: 'D', text: 'Nobody has ever seen rain in Rayong before.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ประโยคต่อมาใช้คำว่า "Either way..." (ไม่ว่าจะเป็นทางไหนก็ตาม...) แสดงว่าช่องว่าง (3) ต้องพูดถึง 2 กรณีที่เป็นไปได้เมื่อฝนตก (เดินหน้าต่อ vs เลื่อน)',
          distractors: {
            A: 'ไม่มีเหตุผล (ยกเลิกเมื่อแดดออก) และไม่ตอบเรื่องฝนตกหนัก',
            B: 'ถูกต้อง — แยกชัดเจนระหว่างฝนปรอย (จัดต่อ) กับพายุ (เลื่อนไปอาทิตย์หน้า) รับกับคำว่า "Either way" พอดี',
            C: 'อันตรายและไม่สมเหตุสมผล',
            D: 'ไม่ตรงความจริงและไม่ตอบแผนรับมือ',
          },
        },
      },
    ],
    explanation: {
      summary:
        'คำเชื่อมอย่าง "Either way" (ไม่ว่าทางไหน) เป็นคำใบ้สำคัญมากว่าประโยคก่อนหน้าต้องนำเสนอทางเลือกหรือสถานการณ์สองกรณี',
      distractors: {},
    },
    tips: [
      'สังเกตคำใบ้โครงสร้าง เช่น "You only need..." (คู่กับสิ่งที่ผู้จัดเตรียมให้) และ "Either way..." (คู่กับเงื่อนไข 2 กรณี)',
    ],
    tags: ['long-dialogue', 'volunteering', 'environment'],
    estimatedSeconds: 165,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-lc-004',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'extended-dialogue',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Applying for a Museum Summer Internship',
      kind: 'dialogue',
      body: 'Kanya: Good afternoon. I am calling about the high school summer internship listed on the City History Museum website.\nMr. Somchai: Welcome! Yes, applications are open until the end of this month. Are you interested in the exhibition design track or the visitor education track?\nKanya: Visitor education, definitely. I love guiding tours and creating interactive quizzes for younger kids.\nMr. Somchai: Wonderful—we always need energetic guides for our weekend family workshops. __(1)__\nKanya: I saw the website mentions a brief personal statement. Do I also need a recommendation letter from a teacher?\nMr. Somchai: __(2)__ Just include your teacher’s school email so we can reach out if you are shortlisted.\nKanya: That makes the process much smoother! Could you also clarify the schedule and whether there is a travel stipend?\nMr. Somchai: Interns work three days a week for four weeks in April, and we provide a daily stipend of 350 baht to cover transit and lunch. __(3)__\nKanya: That sounds fantastic. Thank you so much for your time—I will submit my application this weekend.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-lc-004-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Unfortunately, we no longer accept high school students.' },
          { id: 'B', text: 'Have you ever designed a skyscraper before?' },
          { id: 'C', text: 'Please stop calling our office during business hours.' },
          { id: 'D', text: 'Have you had a chance to look over the application requirements?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคถัดไป Kanya ตอบว่า "I saw the website mentions a brief personal statement..." แสดงว่าคุณสมชายถามว่าเธอได้ดูคุณสมบัติและเอกสารการสมัครแล้วหรือยัง',
          distractors: {
            A: 'ขัดกับประโยคก่อนหน้าว่ายังเปิดรับสมัครอยู่',
            B: 'ถามเรื่องออกแบบตึกระฟ้า ไม่ตรงกับสายงาน Visitor education',
            C: 'หยาบคายและไม่ตรงบทบาทเจ้าหน้าที่รับสมัคร',
            D: 'ถูกต้อง — ถามเรื่องเอกสาร/ข้อกำหนดการสมัคร เชื่อมโยงโดยตรงกับคำถามเรื่องจดหมายรับรองของ Kanya',
          },
        },
      },
      {
        id: 'tgat1-p-lc-004-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Yes, you must attach five signed letters before Friday.' },
          { id: 'B', text: 'No formal letter is required at the initial stage.' },
          { id: 'C', text: 'Teachers are not allowed to use email addresses.' },
          { id: 'D', text: 'We only accept personal statements written in ancient Latin.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'คุณสมชายอธิบายต่อว่า "Just include your teacher’s school email so we can reach out if you are shortlisted." แสดงว่าขั้นแรกยังไม่ต้องแนบจดหมายรับรองอย่างเป็นทางการ',
          distractors: {
            A: 'ขัดกับคำว่า "Just include your teacher’s school email..."',
            B: 'ถูกต้อง — ระบุว่าขั้นต้นยังไม่ต้องใช้จดหมายอย่างเป็นทางการ แค่ใส่อีเมลอาจารย์ไว้ติดต่อหากผ่านรอบคัดเลือก',
            C: 'ไม่สมเหตุสมผลและขัดกับประโยคถัดไป',
            D: 'เกินจริงและไม่เกี่ยวข้อง',
          },
        },
      },
      {
        id: 'tgat1-p-lc-004-3',
        stem: 'Which sentence best completes blank (3)?',
        choices: [
          { id: 'A', text: 'However, interns are forbidden from taking lunch breaks.' },
          { id: 'B', text: 'You will not receive any feedback after the internship ends.' },
          {
            id: 'C',
            text: 'Upon completion, you will also receive an official certificate for your university portfolio.',
          },
          { id: 'D', text: 'April is usually the coldest winter month in Thailand.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคต่อมา Kanya ตอบอย่างตื่นเต้นว่า "That sounds fantastic." แสดงว่าคุณสมชายบอกสิทธิประโยชน์เพิ่มเติมที่น่าสนใจสำหรับนักเรียนมัธยมปลาย',
          distractors: {
            A: 'ห้ามพักกลางวัน ขัดกับคำว่า "cover transit and lunch" และไม่เข้ากับคำตอบว่า fantastic',
            B: 'ให้ข้อมูลเชิงลบ ไม่รับกับคำตอบของ Kanya',
            C: 'ถูกต้อง — มอบเกียรติบัตรอย่างเป็นทางการสำหรับใส่พอร์ตเข้ามหาวิทยาลัย ตรงกลุ่มเป้าหมายและรับกับ "That sounds fantastic"',
            D: 'ข้อเท็จจริงผิดและไม่เกี่ยวกับการฝึกงาน',
          },
        },
      },
    ],
    explanation: {
      summary:
        'การสนทนาเชิงกึ่งทางการ (โทรศัพท์สอบถามการฝึกงาน) จะใช้ศัพท์เฉพาะ เช่น shortlisted (ผ่านการคัดเลือกรอบแรก), stipend (เบี้ยเลี้ยง/ค่าเดินทาง) และ official certificate',
      distractors: {},
    },
    tips: [
      'จับคู่โทนเสียงของประโยคตอบรับ เช่น "That makes the process much smoother!" แปลว่าเงื่อนไขต้องง่ายขึ้น ไม่ใช่ยุ่งยากขึ้น',
    ],
    tags: ['long-dialogue', 'internship', 'career'],
    estimatedSeconds: 180,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-lc-005',
    exam: 'tgat1',
    pool: 'practice',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    subtopic: 'extended-dialogue',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Using AI Study Tools Responsibly',
      kind: 'dialogue',
      body: 'Prem: Have you tried using that new AI tutor app to practice for English writing?\nAom: I tested it last week, actually. It gave helpful tips on sentence flow, though I noticed it occasionally invents fake statistics if you ask for research facts.\nPrem: __(1)__ A classmate almost quoted a nonexistent study in our economics essay until we double-checked the journal name.\nAom: That is exactly why Ms. Clara set those guidelines in homeroom yesterday. She does not mind if we use AI to brainstorm outlines or spot grammar slips, as long as we write the actual draft ourselves.\nPrem: __(2)__ If a tool writes the whole essay for you, you will be completely lost in the timed exam hall where you only have a pen and paper.\nAom: Couldn’t agree more. Lately I have been asking it to quiz me on transition words and explain why my own sentences sound awkward.\nPrem: That is a smart workflow. __(3)__\nAom: Sure! I can share the prompt checklist I made after lunch—it keeps the tool acting like a coach rather than a ghostwriter.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-lc-005-1',
        stem: 'Which sentence best completes blank (1)?',
        choices: [
          { id: 'A', text: 'I ran into the exact same issue!' },
          { id: 'B', text: 'I doubt an AI program could ever make a single mistake.' },
          { id: 'C', text: 'Statistics are completely unnecessary in economics essays.' },
          { id: 'D', text: 'My classmate invented that app two days ago.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'Prem เล่าต่อว่าเพื่อนร่วมห้องเกือบอ้างงานวิจัยที่ไม่มีอยู่จริงในเรียงความเศรษฐศาสตร์ แสดงว่าเขาเคยเจอปัญหาเดียวกันกับที่ Aom พูด',
          distractors: {
            A: 'ถูกต้อง — "I ran into the exact same issue!" แปลว่าเจอปัญหาเดียวกันเป๊ะ เชื่อมโยงกับตัวอย่างของเพื่อนได้ลงตัว',
            B: 'ขัดกับตัวอย่างที่ Prem เล่าต่อเองว่า AI สร้างงานวิจัยปลอม',
            C: 'ไม่ได้เกี่ยวกับประเด็นความคลาดเคลื่อนของ AI',
            D: 'ไม่สมเหตุสมผลและไม่รับกับประโยคที่ตามมา',
          },
        },
      },
      {
        id: 'tgat1-p-lc-005-2',
        stem: 'Which sentence best completes blank (2)?',
        choices: [
          { id: 'A', text: 'Those rules are way too strict and completely pointless.' },
          { id: 'B', text: 'Honestly, that boundary makes total sense to me.' },
          { id: 'C', text: 'We should definitely bring laptops into the exam hall.' },
          { id: 'D', text: 'Grammar slips never affect writing scores anyway.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ประโยคต่อมา Prem ให้เหตุผลสนับสนุนกฎของครูว่าถ้าให้ AI เขียนให้ทั้งหมด พอเข้าห้องสอบจริงจะทำไม่ได้ และ Aom ตอบว่า "Couldn’t agree more."',
          distractors: {
            A: 'วิจารณ์ว่ากฎไร้สาระ ขัดกับเหตุผลสนับสนุนที่ Prem พูดเองในประโยคถัดไป',
            B: 'ถูกต้อง — เห็นด้วยกับขอบเขตการใช้งานที่ครูกำหนด (that boundary makes total sense)',
            C: 'ขัดกับข้อเท็จจริงในประโยคถัดไปว่าในห้องสอบมีแค่ปากกากับกระดาษ',
            D: 'ไม่ตรงประเด็นและขัดกับการเตรียมสอบ',
          },
        },
      },
      {
        id: 'tgat1-p-lc-005-3',
        stem: 'Which sentence best completes blank (3)?',
        choices: [
          { id: 'A', text: 'Please stop using study apps before you ruin your vocabulary.' },
          { id: 'B', text: 'Do you think ghostwriters are better than teachers?' },
          { id: 'C', text: 'Could you write my entire history essay after lunch?' },
          { id: 'D', text: 'Could you show me how you phrase your prompts so I can try it too?' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'Aom ตอบรับว่า "Sure! I can share the prompt checklist I made after lunch..." แสดงว่า Prem ขอให้เธอช่วยแนะนำวิธีเขียนคำสั่ง (prompts)',
          distractors: {
            A: 'ตำหนิการใช้แอป ขัดกับคำชมก่อนหน้าว่า "That is a smart workflow."',
            B: 'ไม่ได้ขอความช่วยเหลือ ไม่รับกับคำตอบว่า "Sure! I can share..."',
            C: 'ขอให้เพื่อนเขียนเรียงความให้ ตรงข้ามกับจุดยืนของทั้งคู่ตลอดบทสนทนา',
            D: 'ถูกต้อง — ขอดูวิธีตั้งคำสั่ง (prompts) เพื่อนำไปลองใช้บ้าง รับกับคำว่า prompt checklist พอดี',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทสนทนาระดับยากมักถกประเด็นร่วมสมัยโดยเน้นจุดยืน (stance) และเหตุผลโต้แย้ง ให้เช็กว่าผู้พูดเห็นด้วยหรือคัดค้านกันในแต่ละช่วง',
      distractors: {},
    },
    tips: [
      'จำสำนวนเห็นด้วยอย่างยิ่ง: "Couldn’t agree more" (= I completely agree) ระวังอย่าแปลคำว่า couldn’t ว่าไม่เห็นด้วย!',
    ],
    tags: ['long-dialogue', 'technology', 'study-skills'],
    estimatedSeconds: 185,
    source: 'original',
    version: 1,
  },
];
