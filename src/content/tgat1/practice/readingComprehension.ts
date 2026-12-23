import type { Question } from '../../../lib/schema';

export const practiceReadingComprehension: Question[] = [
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
  {
    id: 'tgat1-p-rc-006',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Campus Repair Cafés',
      kind: 'passage',
      body: 'Every second Saturday of the month, the student union hall at Chiang Mai Technical College turns into a lively workshop called a Repair Café. Instead of discarding a desk lamp with a loose switch or a backpack with a broken zipper, students bring their damaged belongings to tables staffed by volunteer engineers, tailoring instructors, and skilled upperclassmen.\n\nWhat sets a Repair Café apart from a regular repair shop is its hands-on rule: owners do not simply drop off an item and walk away. Volunteers guide visitors through diagnosing the fault and fixing it together, using shared screwdrivers, soldering irons, and sewing machines. Admission is free, though visitors often donate a small amount to cover replacement fuses or thread.\n\nOver the past academic year, the campus group has rescued more than 320 items from ending up in landfills. Beyond saving students money, organizers say the real reward is confidence—once a teenager learns how to mend a torn seam or replace a worn cable, everyday objects stop feeling disposable.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-rc-006-1',
        stem: 'What is the passage mainly about?',
        choices: [
          { id: 'A', text: 'How to start a profitable electronics store on campus' },
          { id: 'B', text: 'Why desk lamps and backpacks break so frequently' },
          {
            id: 'C',
            text: 'A volunteer campus initiative that teaches students to repair their own items',
          },
          { id: 'D', text: 'A comparison of landfill regulations across Thai universities' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ทั้ง 3 ย่อหน้าอธิบายโครงการ Repair Café ของวิทยาลัยที่อาสาสมัครชวนนักเรียนมาลงมือซ่อมของใช้เอง เพื่อลดขยะและสร้างความมั่นใจ',
          distractors: {
            A: 'ผิด — กิจกรรมเข้าฟรี ไม่ใช่ร้านค้าทำกำไร',
            B: 'เป็นแค่ตัวอย่างสิ่งของในย่อหน้าแรก แคบเกินไป',
            C: 'ถูกต้อง — ครอบคลุมทั้งอาสาสมัคร การสอนลงมือซ่อม และผลลัพธ์ของโครงการ',
            D: 'ไม่ได้กล่าวถึงกฎหมายบ่อขยะของมหาวิทยาลัย',
          },
        },
      },
      {
        id: 'tgat1-p-rc-006-2',
        stem: 'How does the Repair Café differ from an ordinary repair shop?',
        choices: [
          { id: 'A', text: 'It only repairs expensive smartphones and laptops.' },
          { id: 'B', text: 'It charges twice as much for replacement parts.' },
          { id: 'C', text: 'It requires visitors to leave their items for two weeks.' },
          { id: 'D', text: 'It involves owners directly in diagnosing and fixing their items.' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้าที่สองระบุชัดเจนว่าจุดแตกต่างคือ "hands-on rule: owners do not simply drop off an item and walk away. Volunteers guide visitors through diagnosing the fault and fixing it together..."',
          distractors: {
            A: 'ผิด — ซ่อมของใช้ทั่วไปตั้งแต่โคมไฟจนถึงซิปกระเป๋า',
            B: 'ผิด — เข้าฟรี มีเพียงการบริจาคเล็กน้อยสำหรับอะไหล่',
            C: 'ผิด — ไม่ได้ให้ฝากของทิ้งไว้ ตรงข้ามกับ hands-on rule',
            D: 'ถูกต้อง — เจ้าของสิ่งของมีส่วนร่วมในการตรวจหาปัญหาและซ่อมแซมด้วยตนเอง',
          },
        },
      },
      {
        id: 'tgat1-p-rc-006-3',
        stem: 'The word "discarding" in the first paragraph is closest in meaning to ________.',
        choices: [
          { id: 'A', text: 'throwing away' },
          { id: 'B', text: 'borrowing' },
          { id: 'C', text: 'polishing' },
          { id: 'D', text: 'advertising' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บริบทคือ "Instead of discarding a desk lamp with a loose switch..., students bring their damaged belongings..." แสดงว่า discarding แปลว่าทิ้งขว้าง',
          distractors: {
            A: 'ถูกต้อง — throwing away ตรงกับความหมายของ discard และสอดคล้องกับ "ending up in landfills"',
            B: 'borrowing แปลว่ายืม ไม่เข้ากับบริบทของพัง',
            C: 'polishing แปลว่าขัดเงา ไม่ตรงข้ามกับการนำมาซ่อม',
            D: 'advertising แปลว่าโฆษณา ไม่เกี่ยวข้อง',
          },
        },
      },
      {
        id: 'tgat1-p-rc-006-4',
        stem: 'According to the organizers, what is the biggest long-term benefit for students?',
        choices: [
          { id: 'A', text: 'Receiving free tools to take home permanently' },
          {
            id: 'B',
            text: 'Gaining confidence and no longer viewing everyday items as throwaway goods',
          },
          { id: 'C', text: 'Earning extra course credits in engineering classes' },
          { id: 'D', text: 'Avoiding the need to buy replacement fuses or thread' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายระบุว่า "Beyond saving students money, organizers say the real reward is confidence... everyday objects stop feeling disposable."',
          distractors: {
            A: 'ผิด — อุปกรณ์เป็นของใช้ร่วมกัน (shared) ไม่ได้แจกกลับบ้าน',
            B: 'ถูกต้อง — ได้ความมั่นใจและเลิกมองของใช้รอบตัวว่าเป็นของใช้แล้วทิ้ง (disposable)',
            C: 'ไม่มีข้อมูลเรื่องหน่วยกิตวิชาวิศวกรรมในบทความ',
            D: 'ผิด — บทความบอกว่าผู้ร่วมงานยังบริจาคค่าอะไหล่เล็กน้อยได้',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความแนวสารคดีสั้นมักวางใจความสำคัญในย่อหน้าแรก ขั้นตอนการทำงานในย่อหน้ากลาง และผลลัพธ์เชิงคุณค่าในย่อหน้าสุดท้าย',
      distractors: {},
    },
    tips: [
      'เมื่อเจอคำว่า "What sets X apart from Y" ในบทความ ให้ขีดเส้นใต้ไว้ทันที เพราะมักถูกนำมาออกเป็นข้อสอบเปรียบเทียบ',
    ],
    tags: ['reading', 'sustainability', 'community'],
    estimatedSeconds: 200,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-rc-007',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'How Soundscapes Shape Study Focus',
      kind: 'passage',
      body: 'Walk into any high school library today and you will see dozens of students wearing headphones. Many assume that complete silence is the gold standard for concentration, yet cognitive acoustics researchers have found a more nuanced picture. For reading comprehension and essay writing, sudden unpredictable sounds—such as a chair scraping or a distant phone chime—disrupt working memory far more severely than steady background noise.\n\nThis explains why some learners work effectively in a softly humming café or with "pink noise," an acoustic profile similar to gentle rainfall that masks sharp spikes in volume. However, the type of audio matters enormously. Studies comparing background conditions consistently show that songs with familiar lyrics compete with the brain’s language-processing centers, lowering reading speed and recall accuracy. Instrumental tracks with a steady tempo, by contrast, rarely interfere with verbal tasks.\n\nRather than prescribing one universal rule, psychologists advise students to match their sound environment to the task at hand: keep speech and lyrics out when reading complex texts, and save favorite vocal playlists for routine chores or study breaks.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-rc-007-1',
        stem: 'Why can a softly humming café sometimes feel easier to study in than a mostly quiet room?',
        choices: [
          { id: 'A', text: 'Cafés always play loud lyrical songs that boost memory.' },
          { id: 'B', text: 'Complete silence causes physical damage to working memory.' },
          { id: 'C', text: 'Students read faster whenever friends are talking nearby.' },
          {
            id: 'D',
            text: 'Steady background sound helps mask sudden, unpredictable noises that break focus.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้าแรกและสองอธิบายว่าเสียงที่กระชากและคาดเดาไม่ได้ (sudden unpredictable sounds) รบกวนความจำใช้งานมากที่สุด ขณะที่เสียงพื้นหลังสม่ำเสมอช่วยกลบเสียงแหลมฉับพลันเหล่านั้น',
          distractors: {
            A: 'ผิด — บทความชี้ชัดว่าเพลงที่มีเนื้อร้องรบกวนการอ่านและความจำ',
            B: 'ผิด — บทความไม่ได้บอกว่าความเงียบทำลายความจำ เพียงแต่ในความเงียบเสียงแทรกฉับพลันจะเด่นชัดขึ้น',
            C: 'ผิด — คำพูด (speech) แย่งพื้นที่การประมวลผลภาษา',
            D: 'ถูกต้อง — เสียงพื้นหลังสม่ำเสมอช่วยกลบ (masks) เสียงแทรกที่พุ่งขึ้นกะทันหัน',
          },
        },
      },
      {
        id: 'tgat1-p-rc-007-2',
        stem: 'What does the passage imply about listening to pop songs with lyrics while reading a biology chapter?',
        choices: [
          { id: 'A', text: 'It improves recall accuracy for all high school students.' },
          { id: 'B', text: 'It has the exact same effect as listening to gentle rainfall.' },
          {
            id: 'C',
            text: 'It is likely to slow down reading and reduce how much information is remembered.',
          },
          { id: 'D', text: 'It is recommended by psychologists for complex verbal assignments.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้าสองระบุว่าเพลงที่มีเนื้อร้องคุ้นเคยจะแย่งการทำงานของศูนย์ประมวลผลภาษา ทำให้ความเร็วในการอ่านและความแม่นยำในการจำลดลง',
          distractors: {
            A: 'ตรงข้ามกับผลการวิจัยในบทความ',
            B: 'ผิด — ฝนตกปรอยๆ คือ pink noise ส่วนเพลงมีเนื้อร้องรบกวนศูนย์ภาษา',
            C: 'ถูกต้อง — อนุมานได้จาก "lowering reading speed and recall accuracy"',
            D: 'ผิด — นักจิตวิทยาแนะนำให้เก็บเพลงมีเนื้อร้องไว้ฟังตอนพักหรือทำงานบ้าน',
          },
        },
      },
      {
        id: 'tgat1-p-rc-007-3',
        stem: 'Which phrase is closest in meaning to "prescribing one universal rule" in the last paragraph?',
        choices: [
          { id: 'A', text: 'recommending a single fixed method for everyone' },
          { id: 'B', text: 'banning headphones inside school libraries' },
          { id: 'C', text: 'measuring rainfall volume with scientific tools' },
          { id: 'D', text: 'writing lyrics for instrumental study tracks' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'คำว่า prescribe ในที่นี้แปลว่าแนะนำ/กำหนดสูตร และ universal rule แปลว่ากฎตายตัวที่ใช้กับทุกคน บริบทถัดมาชี้ว่าให้ปรับสภาพแวดล้อมเสียงให้เหมาะกับงานแต่ละประเภทแทน',
          distractors: {
            A: 'ถูกต้อง — เสนอวิธีตายตัวเพียงแบบเดียวสำหรับทุกคน',
            B: 'ไม่มีการพูดถึงการห้ามใส่หูฟัง',
            C: 'ไม่ได้เกี่ยวกับการวัดปริมาณฝน',
            D: 'ไม่ตรงความหมายในบริบท',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความวิทยาศาสตร์ประยุกต์มักแบ่งเป็น 3 ขั้น: หักล้างความเชื่อเดิม → อธิบายกลไก/เปรียบเทียบเงื่อนไข → ข้อแนะนำเชิงปฏิบัติในย่อหน้าสุดท้าย',
      distractors: {},
    },
    tips: [
      'จับคู่คำเปรียบเทียบในบทความ เช่น "by contrast" และ "Rather than..." เพราะคำถาม Inference มักออกตรงจุดที่เปรียบเทียบสองสิ่งนี้',
    ],
    tags: ['reading', 'psychology', 'study-skills'],
    estimatedSeconds: 185,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-rc-008',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Floating Solar Farms on Reservoirs',
      kind: 'passage',
      body: 'Expanding renewable energy often runs into an unexpected bottleneck: land scarcity. Large ground-mounted solar arrays require vast open fields that might otherwise support agriculture or wildlife habitats. To sidestep this trade-off, energy engineers across Asia—including projects on major Thai hydroelectric reservoirs—are deploying floating solar farms mounted on anchored buoyant pontoons.\n\nPlacing panels over artificial water bodies creates a surprising mutual benefit. Water naturally cools the underside of the photovoltaic panels, preventing heat buildup that typically reduces electricity output on scorching afternoons. At the same time, the shade cast by the floating platforms slows surface water evaporation during dry months, helping reservoirs retain more water for irrigation and hydropower.\n\nEven so, floating installations are not trouble-free. Engineers must design corrosion-resistant wiring, anchor arrays securely against seasonal wind gusts, and monitor water quality so shaded zones do not disrupt aquatic oxygen levels. When sited thoughtfully on human-made reservoirs rather than fragile natural wetlands, however, floating solar offers a promising double dividend of clean power and water conservation.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-rc-008-1',
        stem: 'Why do floating solar panels often generate electricity more efficiently than ground-mounted panels in hot weather?',
        choices: [
          { id: 'A', text: 'Reservoirs receive more hours of sunlight than open fields.' },
          {
            id: 'B',
            text: 'The water beneath them helps cool the panels and limits heat-related output loss.',
          },
          { id: 'C', text: 'Wind gusts spin the buoyant pontoons to create extra power.' },
          { id: 'D', text: 'Corrosion-resistant wiring doubles the voltage of sunlight.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าสองระบุชัดเจนว่า "Water naturally cools the underside of the photovoltaic panels, preventing heat buildup that typically reduces electricity output on scorching afternoons."',
          distractors: {
            A: 'ไม่ได้ระบุว่าอ่างเก็บน้ำได้รับแสงแดดนานกว่า',
            B: 'ถูกต้อง — น้ำช่วยระบายความร้อนใต้แผงโซลาร์ ลดการสูญเสียประสิทธิภาพจากความร้อนจัด',
            C: 'ผิด — ลมแรงถูกกล่าวถึงในฐานะความท้าทายที่ต้องยึดสมอให้แน่น ไม่ใช่ตัวสร้างไฟ',
            D: 'ผิด — สายไฟทนการกัดกร่อนเป็นมาตรการป้องกันความเสียหาย ไม่ใช่ตัวเพิ่มแรงดันไฟ',
          },
        },
      },
      {
        id: 'tgat1-p-rc-008-2',
        stem: 'Which of the following is NOT mentioned as a challenge of floating solar installations?',
        choices: [
          { id: 'A', text: 'Protecting electrical wiring from corrosion' },
          { id: 'B', text: 'Securing floating platforms against strong seasonal winds' },
          { id: 'C', text: 'Tracking water quality and oxygen levels beneath shaded areas' },
          { id: 'D', text: 'Relocating agricultural farms away from hydroelectric dams' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้าสามระบุความท้าทาย 3 ข้อคือ corrosion-resistant wiring (A), anchor against wind gusts (B) และ monitor water quality/oxygen levels (C) ส่วนการย้ายพื้นที่เกษตรไม่ได้ถูกกล่าวถึงเป็นความท้าทายของระบบลอยน้ำ',
          distractors: {
            A: 'กล่าวถึงในย่อหน้าสาม ("corrosion-resistant wiring")',
            B: 'กล่าวถึงในย่อหน้าสาม ("anchor arrays securely against seasonal wind gusts")',
            C: 'กล่าวถึงในย่อหน้าสาม ("monitor water quality so shaded zones do not disrupt aquatic oxygen levels")',
            D: 'ถูกต้อง (ไม่ได้กล่าวถึง) — ตรงกันข้าม โซลาร์ลอยน้ำช่วยหลีกเลี่ยงการใช้พื้นที่เกษตร',
          },
        },
      },
      {
        id: 'tgat1-p-rc-008-3',
        stem: 'What does the author mean by a "double dividend" in the final sentence?',
        choices: [
          { id: 'A', text: 'Building solar arrays on both natural wetlands and farmland' },
          { id: 'B', text: 'Paying engineers twice to inspect underwater anchors' },
          {
            id: 'C',
            text: 'Gaining two simultaneous benefits: clean electricity and reduced water loss',
          },
          { id: 'D', text: 'Replacing hydroelectric dams completely with buoyant pontoons' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคสุดท้ายขยายความทันทีหลังคำว่า "double dividend of clean power and water conservation" จึงหมายถึงผลประโยชน์สองต่อพร้อมกันคือพลังงานสะอาดและการสงวนน้ำ',
          distractors: {
            A: 'ผิด — ผู้เขียนเตือนว่าไม่ควรติดตั้งบนพื้นที่ชุ่มน้ำธรรมชาติที่เปราะบาง (fragile natural wetlands)',
            B: 'แปลคำว่า dividend เป็นเงินจ่ายวิศวกรซึ่งผิดบริบท',
            C: 'ถูกต้อง — ตรงกับวลีขยาย "of clean power and water conservation"',
            D: 'ผิด — โซลาร์ลอยน้ำทำงานร่วมกับเขื่อนพลังน้ำ ไม่ได้แทนที่ทั้งหมด',
          },
        },
      },
    ],
    explanation: {
      summary:
        'สำหรับข้อสอบ NOT mentioned / EXCEPT ให้สแกนหาย่อหน้าที่มีการเรียงรายการด้วยเครื่องหมายจุลภาค (A, B, and C) แล้วขีดฆ่าทีละข้ออย่างเป็นระบบ',
      distractors: {},
    },
    tips: [
      'คำว่า "of + X and Y" หลังคำนามที่ไม่คุ้น (เช่น "double dividend of clean power and water conservation") มักเป็นคำนิยามในตัวของคำศัพท์นั้นเลย',
    ],
    tags: ['reading', 'renewable-energy', 'environment'],
    estimatedSeconds: 195,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-rc-009',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'The Paradox of Too Many Choices',
      kind: 'passage',
      body: 'Intuitively, more options should make consumers happier: a wider menu means a better chance of finding the exact meal, course, or gadget that fits our preferences. Yet behavioral research suggests that beyond a modest threshold, abundant choices can trigger decision fatigue rather than freedom. When faced with dozens of nearly identical study apps or university electives, people spend more energy comparing minor trade-offs and are more likely to postpone deciding altogether.\n\nPsychologist Barry Schwartz famously distinguished between two decision-making habits: "maximizers," who feel compelled to inspect every single alternative to secure the absolute best outcome, and "satisficers," who set clear criteria and stop searching once they find an option that meets them. Interestingly, even when maximizers end up with objectively strong choices, they consistently report lower satisfaction afterward because they keep imagining the appealing features of the options they rejected.\n\nThis does not mean consumers should surrender autonomy or accept poor quality. Instead, researchers recommend intentionally narrowing the field before comparing details—for example, picking three non-negotiable standards such as budget, schedule, and core skills, and eliminating everything else immediately. By setting self-imposed boundaries, decision-makers regain both their time and their peace of mind.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-rc-009-1',
        stem: 'What is the central paradox highlighted in the first paragraph?',
        choices: [
          {
            id: 'A',
            text: 'Having too many choices can create exhaustion and hesitation instead of greater happiness.',
          },
          {
            id: 'B',
            text: 'Consumers always prefer the cheapest product even when quality is low.',
          },
          {
            id: 'C',
            text: 'University electives are easier to choose than restaurant meals.',
          },
          {
            id: 'D',
            text: 'People who buy study apps never experience decision fatigue.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้าแรกชี้ความย้อนแย้งว่า โดยสัญชาตญาณทางเลือกมากน่าจะทำให้มีความสุขมากขึ้น แต่ในความเป็นจริงเมื่อเกินจุดหนึ่งกลับก่อให้เกิดความล้าในการตัดสินใจ (decision fatigue) และผัดวันประกันพรุ่ง',
          distractors: {
            A: 'ถูกต้อง — สรุปความย้อนแย้งระหว่างความคาดหวังกับผลลัพธ์จริงได้ครบถ้วน',
            B: 'ไม่ได้กล่าวถึงเรื่องราคาถูกที่สุด',
            C: 'ไม่ได้เปรียบเทียบความง่ายระหว่างวิชาเลือกกับเมนูอาหาร',
            D: 'ตรงข้ามกับตัวอย่าง study apps ที่ยกมาประกอบ decision fatigue',
          },
        },
      },
      {
        id: 'tgat1-p-rc-009-2',
        stem: 'Why do "maximizers" often feel less satisfied even after making an objectively good decision?',
        choices: [
          { id: 'A', text: 'They never compare any alternatives before choosing.' },
          { id: 'B', text: 'They forget what their original budget was.' },
          {
            id: 'C',
            text: 'They keep dwelling on the attractive features of the options they did not pick.',
          },
          { id: 'D', text: 'They rely entirely on friends to choose for them.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้าสองระบุชัดว่า "they consistently report lower satisfaction afterward because they keep imagining the appealing features of the options they rejected."',
          distractors: {
            A: 'ตรงข้าม — maximizers ตรวจสอบแทบทุกทางเลือก',
            B: 'ไม่ได้กล่าวไว้ในบทความ',
            C: 'ถูกต้อง — มัวแต่นึกเสียดายจุดเด่นของตัวเลือกที่ตัดทิ้งไป (opportunity cost regret)',
            D: 'ไม่ได้กล่าวว่าให้เพื่อนเลือกแทน',
          },
        },
      },
      {
        id: 'tgat1-p-rc-009-3',
        stem: 'The word "autonomy" in the third paragraph is closest in meaning to ________.',
        choices: [
          { id: 'A', text: 'exhaustion' },
          { id: 'B', text: 'speed' },
          { id: 'C', text: 'curiosity' },
          { id: 'D', text: 'freedom to choose independently' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคว่า "This does not mean consumers should surrender autonomy..." เชื่อมโยงกับแนวคิดเรื่องเสรีภาพในการเลือกของตนเองในย่อหน้าแรกและวิธีตั้งขอบเขตด้วยตนเอง (self-imposed boundaries)',
          distractors: {
            A: 'exhaustion แปลว่าความเหนื่อยล้า ไม่ใช่สิ่งที่ผู้บริโภคไม่อยากสละ',
            B: 'speed แปลว่าความเร็ว ไม่เข้ากับบริบท',
            C: 'curiosity แปลว่าความอยากรู้อยากเห็น แคบกว่าความหมายจริง',
            D: 'ถูกต้อง — autonomy หมายถึงความเป็นอิสระในการตัดสินใจเลือกด้วยตนเอง',
          },
        },
      },
      {
        id: 'tgat1-p-rc-009-4',
        stem: 'Which strategy would the author most likely recommend to a student overwhelmed by forty university programs?',
        choices: [
          {
            id: 'A',
            text: 'Memorize every course syllabus from all forty programs before narrowing the list.',
          },
          {
            id: 'B',
            text: 'Define three essential criteria first and immediately rule out programs that fail to meet them.',
          },
          {
            id: 'C',
            text: 'Pick a program at random without checking any requirements.',
          },
          {
            id: 'D',
            text: 'Postpone applying for another year until fewer programs exist.',
          },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายแนะนำตรงๆ ว่าให้กำหนดเกณฑ์สำคัญที่ต่อรองไม่ได้สักสามข้อ (non-negotiable standards) แล้วตัดตัวเลือกอื่นทิ้งทันทีเพื่อลดขอบเขตก่อนเทียบรายละเอียด',
          distractors: {
            A: 'เป็นพฤติกรรมแบบ maximizer ที่บทความชี้ว่าทำให้ล้าและเครียด',
            B: 'ถูกต้อง — ประยุกต์ตรงตามคำแนะนำของนักวิจัยในย่อหน้าสุดท้าย',
            C: 'ขัดกับประโยคที่ว่าไม่ควรยอมรับคุณภาพต่ำหรือทิ้งความเป็นอิสระในการพิจารณา',
            D: 'การผัดวันประกันพรุ่งคืออาการของปัญหา ไม่ใช่ทางแก้ที่ผู้เขียนแนะนำ',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความจิตวิทยาเชิงวิเคราะห์มักออกคำถามประยุกต์ (Application/Inference) ให้เราลองนำหลักการในย่อหน้าสุดท้ายไปใช้กับสถานการณ์ใหม่ เช่น การเลือกคณะมหาวิทยาลัย',
      distractors: {},
    },
    tips: [
      'หากโจทย์ถามว่า "ผู้เขียนน่าจะแนะนำวิธีใดให้กับ..." ให้ย้อนไปอ่านประโยค "Instead, researchers recommend..." ในย่อหน้าสรุปทันที',
    ],
    tags: ['reading', 'psychology', 'decision-making', 'inference'],
    estimatedSeconds: 240,
    source: 'original',
    version: 1,
  },
];
