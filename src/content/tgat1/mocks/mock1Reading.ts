import type { Question } from '../../../lib/schema';

export const mock1Reading: Question[] = [
  // === Section 4: Text Completion (5 MCQ + 2 Cloze × 5 = 15 items) ===
  {
    id: 'tgat1-m1-tc-001',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 2,
    type: 'mcq',
    stem: 'The youth mentorship program aims to build self-confidence, strengthen teamwork, and __________ career awareness among rural students.',
    choices: [
      { id: 'A', text: 'broaden' },
      { id: 'B', text: 'broadening' },
      { id: 'C', text: 'broadened' },
      { id: 'D', text: 'broadly' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'ประโยคใช้โครงสร้างคู่ขนาน (Parallel Structure) หลัง "aims to": build ..., strengthen ..., and + V.inf จึงต้องเลือกกริยาช่อง 1 ไม่ผันคือ "broaden"',
      distractors: {
        A: 'ถูกต้อง — broaden (V.inf) คู่ขนานกับ build และ strengthen หลัง to',
        B: 'ผิดโครงสร้างคู่ขนาน — เป็นรูป V.ing',
        C: 'ผิดโครงสร้างคู่ขนาน — เป็นรูปอดีต/V.3',
        D: 'ผิดชนิดคำ — เป็น Adverb ไม่ใช่คำกริยา',
      },
    },
    tips: [
      'เจอคำเชื่อม "and / or" ในรายการ 3 อย่าง ให้เช็กรูปคำของ 2 ตัวแรกทันทีเพื่อรักษา Parallel Structure',
    ],
    tags: ['mock', 'grammar', 'parallelism'],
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
    id: 'tgat1-m1-tc-003',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 3,
    type: 'mcq',
    stem: 'The museum curator recommended that every fragile palm-leaf manuscript __________ in a humidity-controlled display case.',
    choices: [
      { id: 'A', text: 'stores' },
      { id: 'B', text: 'was stored' },
      { id: 'C', text: 'is storing' },
      { id: 'D', text: 'be stored' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'กริยาเสนอแนะอย่าง "recommend that + S + (should) + V.inf" ใช้โครงสร้าง Subjunctive และใบลานเป็นฝ่าย "ถูกเก็บรักษา" (Passive) จึงต้องใช้ "be stored"',
      distractors: {
        A: 'ผิดทั้ง Subjunctive และ Voice (Active แปลว่าใบลานไปเก็บของเอง)',
        B: 'ไม่ใช้กริยาผันอดีต (was) ในโครงสร้าง Subjunctive หลัง recommend that',
        C: 'ผิดทั้ง Subjunctive และ Voice',
        D: 'ถูกต้อง — (should) be stored ถูกทั้งโครงสร้าง Subjunctive และ Passive Voice',
      },
    },
    tips: [
      'จำกลุ่มกริยา Subjunctive: suggest / recommend / insist / demand + that + S + V.inf (หรือ be + V.3)',
    ],
    tags: ['mock', 'grammar', 'subjunctive'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-tc-004',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 4,
    type: 'mcq',
    stem: 'The youth symphony orchestra, several of __________ members attend public high schools in the province, received a standing ovation.',
    choices: [
      { id: 'A', text: 'which' },
      { id: 'B', text: 'whom' },
      { id: 'C', text: 'whose' },
      { id: 'D', text: 'that' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'โครงสร้าง "several of + [คำแสดงความเป็นเจ้าของ] + members" หมายถึง "สมาชิกหลายคนของวงออร์เคสตรา" หลังช่องว่างมีคำนาม "members" ตามมาทันที จึงต้องใช้ "whose"',
      distractors: {
        A: 'which ไม่สามารถวางหน้าคำนาม members เพื่อแสดงความเป็นเจ้าของได้',
        B: 'whom ใช้แทนคนและวางหน้าคำนาม members ไม่ได้',
        C: 'ถูกต้อง — several of whose members แปลว่าสมาชิกหลายคนของวงนั้น ถูกหลัก Relative Clause ขั้นสูง',
        D: 'that ไม่ใช้หลังเครื่องหมายจุลภาค (Non-defining) และไม่ใช้หลังบุพบท of',
      },
    },
    tips: [
      'หากหลังช่องว่างใน Relative Clause มี "คำนามที่ขาดตัวแสดงเจ้าของ" ตามมาติดๆ (เช่น ___ members) ให้คิดถึง whose เป็นอันดับแรก',
    ],
    tags: ['mock', 'grammar', 'relative-clauses'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-tc-005',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 4,
    type: 'mcq',
    stem: 'Expanding mangrove belts along the coastline is one of the most cost-effective ways to __________ storm surge damage during monsoon season.',
    choices: [
      { id: 'A', text: 'mitigate' },
      { id: 'B', text: 'aggravate' },
      { id: 'C', text: 'fabricate' },
      { id: 'D', text: 'hesitate' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'การขยายแนวป่าชายเลนช่วย "บรรเทา/ลดความรุนแรง" ของความเสียหายจากคลื่นพายุซัดฝั่ง คำศัพท์วิชาการที่แปลว่าบรรเทาผลกระทบคือ "mitigate"',
      distractors: {
        A: 'ถูกต้อง — mitigate damage แปลว่าบรรเทาหรือลดความเสียหาย ตรงตามบริบทและเป็น Collocation มาตรฐาน',
        B: 'aggravate แปลว่าทำให้แย่ลง ตรงข้ามกับประโยชน์ของป่าชายเลน',
        C: 'fabricate แปลว่ากุเรื่องหรือประกอบขึ้น ไม่เข้ากับ storm surge damage',
        D: 'hesitate แปลว่าลังเล เป็นอกรรมกริยาและไม่ตรงความหมาย',
      },
    },
    tips: [
      'จำคู่ศัพท์ตรงข้ามยอดฮิตในข้อสอบวิชาการ: mitigate / alleviate (บรรเทา) ↔ aggravate / exacerbate (ซ้ำเติมให้แย่ลง)',
    ],
    tags: ['mock', 'vocabulary', 'academic'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-tc-006',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'How Public Libraries Became Community Makerspaces',
      kind: 'passage',
      body: 'Not long ago, visiting a public library meant whispering among rows of tall wooden bookshelves. Today, however, many municipal libraries __(1)__ into lively makerspaces equipped with 3D printers, audio recording booths, and sewing stations. Rather than replacing printed books, these hands-on zones reflect a broader mission: giving every resident equal access to tools for learning and creativity.\n\nFor teenagers from low-income households, the impact can be __(2)__. A student interested in podcasting or circuit design no longer needs to purchase expensive hardware just to test an idea. __(3)__, trained librarians and retired craftspeople host free weekend workshops that demystify new equipment step by step. Early skepticism about noise levels quickly faded once planners placed loud fabrication tools behind glass partitions, __(4)__ quiet reading rooms undisturbed. As technology evolves faster than ever, community makerspaces prove that public libraries remain __(5)__ centers of lifelong curiosity.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-tc-006-1',
        stem: 'Which option best completes blank (1)?',
        choices: [
          { id: 'A', text: 'had evolved' },
          { id: 'B', text: 'were evolving' },
          { id: 'C', text: 'are evolved' },
          { id: 'D', text: 'have evolved' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคเปรียบเทียบอดีต ("Not long ago") กับผลที่เกิดขึ้นจนถึงปัจจุบัน ("Today, however") และ evolve เป็นอกรรมกริยา ใช้ Present Perfect Active "have evolved"',
          distractors: {
            A: 'Past Perfect ใช้กับเหตุการณ์ก่อนอดีตอีกจุดหนึ่ง ไม่เข้ากับ Today',
            B: 'Past Continuous เล่าเหตุการณ์กำลังเกิดในอดีต ขัดกับคำว่า Today',
            C: 'evolve ปกติใช้ในรูป Active (วิวัฒนาการไปเอง) ไม่ใช้ Passive are evolved',
            D: 'ถูกต้อง — have evolved แสดงการเปลี่ยนแปลงจากอดีตมาสู่สภาพปัจจุบัน',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-006-2',
        stem: 'Which option best completes blank (2)?',
        choices: [
          { id: 'A', text: 'transform' },
          { id: 'B', text: 'transformative' },
          { id: 'C', text: 'transformation' },
          { id: 'D', text: 'transforming' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ตำแหน่งหลัง Linking Verb "can be" ต้องการคำคุณศัพท์ (Adjective) มาขยายคำนาม "the impact" ว่ามีพลังสร้างความเปลี่ยนแปลงอย่างมาก',
          distractors: {
            A: 'transform เป็นคำกริยา ไม่สามารถวางหลัง can be ในความหมายนี้ได้',
            B: 'ถูกต้อง — transformative (Adj.) แปลว่าที่ก่อให้เกิดการเปลี่ยนแปลงอย่างลึกซึ้ง',
            C: 'transformation เป็นคำนาม (ผลกระทบไม่สามารถ "เป็น" ตัวการเปลี่ยนแปลงได้ตรงเท่าคุณศัพท์)',
            D: 'transforming สื่อความหมายไม่เป็นธรรมชาติเท่า transformative เมื่อขยายคำว่า impact',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-006-3',
        stem: 'Which option best completes blank (3)?',
        choices: [
          { id: 'A', text: 'In addition' },
          { id: 'B', text: 'Otherwise' },
          { id: 'C', text: 'On the contrary' },
          { id: 'D', text: 'Instead' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคก่อนหน้าพูดถึงการเข้าถึงอุปกรณ์ฟรี ประโยคนี้เสริมข้อดีเพิ่มเติมว่ามีบรรณารักษ์และผู้เชี่ยวชาญช่วยจัดเวิร์กช็อปฟรีด้วย จึงใช้คำเชื่อมเสริมข้อมูล',
          distractors: {
            A: 'ถูกต้อง — In addition แปลว่า "นอกจากนี้" เสริมข้อดีในทิศทางเดียวกัน',
            B: 'Otherwise แปลว่า "มิฉะนั้น" ใช้บอกผลเสียหากไม่ทำตามเงื่อนไข',
            C: 'On the contrary ใช้โต้แย้งตรงกันข้าม',
            D: 'Instead แปลว่า "แทนที่จะเป็นเช่นนั้น" ไม่ใช่การเสริมข้อมูล',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-006-4',
        stem: 'Which option best completes blank (4)?',
        choices: [
          { id: 'A', text: 'kept' },
          { id: 'B', text: 'keep' },
          { id: 'C', text: 'keeping' },
          { id: 'D', text: 'to be kept' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หลังเครื่องหมายจุลภาคเป็นการขยายผลลัพธ์ (Participial Result Clause) ของการติดตั้งฉากกั้นกระจก ("ซึ่งช่วยรักษาให้ห้องอ่านหนังสือยังคงเงียบสงบ") จึงใช้ Active Participle "keeping"',
          distractors: {
            A: 'kept เป็น Passive ไม่สามารถตามด้วยกรรม "quiet reading rooms" ได้',
            B: 'keep เป็นกริยาช่อง 1 ไม่สามารถนำมาต่อท้ายประโยคหลังคอมมาโดยไม่มีคำเชื่อม',
            C: 'ถูกต้อง — keeping + O + Adj. (keeping quiet reading rooms undisturbed) แสดงผลลัพธ์จากการกั้นฉากกระจก',
            D: 'to be kept เป็น Passive Infinitive ขัดกับโครงสร้างที่มีกรรมตามหลัง',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-006-5',
        stem: 'Which option best completes blank (5)?',
        choices: [
          { id: 'A', text: 'obsolete' },
          { id: 'B', text: 'fragile' },
          { id: 'C', text: 'reluctant' },
          { id: 'D', text: 'vital' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคสรุปเชิงบวกเน้นว่าห้องสมุดประชาชนยังคงเป็นศูนย์กลางที่ "สำคัญยิ่ง/ขาดไม่ได้" ของการเรียนรู้ตลอดชีวิต',
          distractors: {
            A: 'obsolete แปลว่าล้าสมัย ตรงข้ามกับใจความทั้งบทความ',
            B: 'fragile แปลว่าเปราะบาง ไม่เข้ากับโทนยกย่องความสำเร็จ',
            C: 'reluctant แปลว่าลังเล/ไม่เต็มใจ ใช้กับคน ไม่ใช่สถานที่',
            D: 'ถูกต้อง — vital แปลว่าสำคัญยิ่งยวด ตรงกับความหมายและโทนสรุปของบทความ',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความ Cloze นี้วัดทักษะสำคัญครบ 5 มิติ: Present Perfect (have evolved), Adjective suffix (-ive), Transition (In addition), Result Participle (keeping) และศัพท์ตามโทนบทความ (vital)',
      distractors: {},
    },
    tips: [
      'หลังคอมมาท้ายประโยคที่อธิบายผลลัพธ์ของเหตุการณ์ข้างหน้าและมีกรรมตามหลัง มักใช้ V.ing (เช่น ", keeping the room quiet")',
    ],
    tags: ['mock', 'cloze', 'education', 'technology'],
    estimatedSeconds: 225,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-tc-007',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Seaweed Wrappers: Rethinking Single-Use Packaging',
      kind: 'passage',
      body: 'Single-use plastic food wrappers remain convenient for busy commuters, yet millions of tons end up polluting rivers and coastlines each year. In response, materials scientists are developing biodegradable films made __(1)__ fast-growing brown seaweed. Unlike terrestrial crops such as corn, seaweed requires neither freshwater irrigation __(2)__ chemical fertilizers to flourish.\n\nOnce harvested, the algae are dried, milled, and blended with natural plant starches to form flexible sheets __(3)__ can seal dry snacks and noodle seasoning sachets. __(4)__ early seaweed wrappers dissolved too easily in humid tropical kitchens, newer coatings derived from plant wax now keep moisture out for several months. If manufacturing costs continue to drop through larger coastal farms, seaweed packaging could become a __(5)__ alternative for everyday takeaway meals.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-tc-007-1',
        stem: 'Which option best completes blank (1)?',
        choices: [
          { id: 'A', text: 'into' },
          { id: 'B', text: 'from' },
          { id: 'C', text: 'between' },
          { id: 'D', text: 'upon' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'แผ่นฟิล์มย่อยสลายได้ถูกผลิตขึ้นโดยแปรรูปสภาพจากสาหร่ายทะเลสีน้ำตาลจนไม่เหลือรูปเดิม ใช้สำนวนบุพบท "made from"',
          distractors: {
            A: 'made into ใช้สลับทิศทาง (วัตถุดิบ is made into ผลิตภัณฑ์)',
            B: 'ถูกต้อง — made from ใช้เมื่อวัตถุดิบถูกแปรสภาพทางเคมีหรือกายภาพจนเปลี่ยนรูปไปเป็นสิ่งใหม่',
            C: 'between แปลว่าระหว่าง ไม่ใช้คู่กับ made',
            D: 'upon ไม่ใช้กับ made ในความหมายผลิตจากวัตถุดิบ',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-007-2',
        stem: 'Which option best completes blank (2)?',
        choices: [
          { id: 'A', text: 'or' },
          { id: 'B', text: 'and' },
          { id: 'C', text: 'nor' },
          { id: 'D', text: 'but' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'สังเกตคำสันธานคู่ (Correlative Conjunction) "neither ... nor ..." ซึ่งแปลว่า "ไม่ทั้ง ... และไม่ ..."',
          distractors: {
            A: 'or ใช้คู่กับ either (either ... or ...)',
            B: 'and ใช้คู่กับ both (both ... and ...)',
            C: 'ถูกต้อง — neither ... nor ... เป็นคู่คำเชื่อมมาตรฐานที่ต้องใช้คู่กันเสมอ',
            D: 'but ใช้คู่กับ not only (not only ... but also ...)',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-007-3',
        stem: 'Which option best completes blank (3)?',
        choices: [
          { id: 'A', text: 'who' },
          { id: 'B', text: 'where' },
          { id: 'C', text: 'what' },
          { id: 'D', text: 'that' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ขยายคำนามสิ่งของ "flexible sheets" และอนุประโยคข้างหลังขาดประธานหน้ากริยา "can seal" จึงต้องใช้ Relative Pronoun "that" (หรือ which)',
          distractors: {
            A: 'who ใช้ขยายคน ไม่ใช่แผ่นฟิล์ม',
            B: 'where ใช้ขยายสถานที่และต้องตามด้วยประโยคที่มีประธานครบแล้ว',
            C: 'what ไม่ใช้ขยายคำนามข้างหน้า (sheets)',
            D: 'ถูกต้อง — that ทำหน้าที่เป็นประธานของอนุประโยคขยาย flexible sheets',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-007-4',
        stem: 'Which option best completes blank (4)?',
        choices: [
          { id: 'A', text: 'While' },
          { id: 'B', text: 'Because' },
          { id: 'C', text: 'Unless' },
          { id: 'D', text: 'Since' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคเปรียบเทียบข้อด้อยในอดีต ("early wrappers dissolved too easily") กับรุ่นใหม่ที่ดีขึ้น ("newer coatings now keep moisture out") จึงใช้คำเชื่อมขัดแย้ง/เปรียบเทียบ "While" (= แม้ว่า/ในขณะที่)',
          distractors: {
            A: 'ถูกต้อง — While เชื่อมประโยคเปรียบเทียบข้อจำกัดรุ่นแรกกับความก้าวหน้ารุ่นใหม่ได้สมบูรณ์',
            B: 'Because บอกเหตุผล ซึ่งขัดกับความหมายที่สองฝั่งตรงข้ามกัน',
            C: 'Unless แปลว่าเว้นแต่ว่า เป็นเงื่อนไขไม่เข้ากับประโยคข้อเท็จจริงในอดีต',
            D: 'Since ในความหมายเพราะว่าหรือตั้งแต่ ไม่สอดคล้องกับความขัดแย้งของสองอนุประโยค',
          },
        },
      },
      {
        id: 'tgat1-m1-tc-007-5',
        stem: 'Which option best completes blank (5)?',
        choices: [
          { id: 'A', text: 'hazardous' },
          { id: 'B', text: 'viable' },
          { id: 'C', text: 'tedious' },
          { id: 'D', text: 'hostile' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'หากต้นทุนการผลิตลดลง บรรจุภัณฑ์สาหร่ายจะกลายเป็นทางเลือกที่ "ใช้งานได้จริงและคุ้มค่าในเชิงปฏิบัติ" สำหรับอาหารซื้อกลับบ้าน คำศัพท์ที่คู่กับ alternative คือ "viable"',
          distractors: {
            A: 'hazardous แปลว่าเป็นอันตราย ขัดกับเป้าหมายบรรจุภัณฑ์อาหารปลอดภัย',
            B: 'ถูกต้อง — viable alternative แปลว่าทางเลือกที่เป็นไปได้จริงและยั่งยืน เป็นคำคู่ยอดนิยมในข้อสอบอ่าน',
            C: 'tedious แปลว่าน่าเบื่อหน่าย ไม่เข้ากับบรรจุภัณฑ์',
            D: 'hostile แปลว่าเป็นศัตรู/ไม่เป็นมิตร ไม่ตรงบริบท',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความวิทยาศาสตร์สิ่งแวดล้อมนี้เน้นโครงสร้างคู่คำเชื่อม (neither...nor), บุพบท (made from), Relative Pronoun (that) และคำคู่ยอดฮิต (viable alternative)',
      distractors: {},
    },
    tips: [
      'จำคู่ Correlative Conjunctions ให้ขึ้นใจ: both...and, either...or, neither...nor, not only...but also',
    ],
    tags: ['mock', 'cloze', 'sustainability', 'science'],
    estimatedSeconds: 225,
    source: 'original',
    version: 1,
  },

  // === Section 5: Reading Comprehension (3 passages × 5 = 15 items) ===
  {
    id: 'tgat1-m1-rc-004',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Campus Bike-Sharing in University Towns',
      kind: 'passage',
      body: 'Across several Thai and regional university towns, short car trips between dormitories, lecture halls, and nearby markets contribute heavily to morning traffic congestion. To ease bottlenecks and encourage active commuting, campus administrators have launched docked bike-sharing networks that allow students to unlock a bicycle with a student card or phone app for a modest fee of 10 baht per half hour.\n\nIn the first year at one northern campus, ridership surpassed 40,000 trips per semester. Surveys revealed that students appreciated not only the faster travel times along shaded bike lanes, but also the relief from hunting for scarce motorbike parking before eight-o’clock classes. Health researchers at the university likewise observed that regular riders averaged twenty-five additional minutes of moderate exercise each week without rearranging their schedules.\n\nStill, keeping a fleet running smoothly requires more than placing shiny bicycles on racks. Early programs struggled when bikes piled up at downhill stations while uphill dormitories ran empty before morning lectures. Successful campuses solved this "rebalancing" problem by introducing small reward credits for riders who return bicycles to high-demand uphill docks, alongside scheduled maintenance checks for brakes, tires, and night reflectors.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-rc-004-1',
        stem: 'What is the main focus of this passage?',
        choices: [
          { id: 'A', text: 'Why university students refuse to walk between lecture halls' },
          { id: 'B', text: 'How to repair bicycle brakes and night reflectors at home' },
          {
            id: 'C',
            text: 'The benefits and operational challenges of university bike-sharing programs',
          },
          { id: 'D', text: 'A history of motorbike parking rules in northern Thailand' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้าแรกแนะนำโครงการจักรยานสาธารณะในมหาวิทยาลัย ย่อหน้าสองสรุปประโยชน์ (ลดรถติด ไม่ต้องหาที่จอด เพิ่มการออกกำลังกาย) และย่อหน้าสามอธิบายความท้าทายและวิธีแก้ปัญหาการกระจายรถ',
          distractors: {
            A: 'ไม่ได้ระบุว่านักศึกษาปฏิเสธการเดิน',
            B: 'เป็นแค่รายละเอียดเล็กน้อยในประโยคสุดท้าย แคบเกินไป',
            C: 'ถูกต้อง — ครอบคลุมทั้งข้อดีและความท้าทายด้านการบริหารจัดการครบทั้งสามย่อหน้า',
            D: 'ไม่ได้เล่าประวัติศาสตร์กฎที่จอดรถจักรยานยนต์',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-004-2',
        stem: 'According to the second paragraph, which benefit did students highlight in campus surveys?',
        choices: [
          { id: 'A', text: 'Free repairs for their personal motorbikes' },
          { id: 'B', text: 'Longer morning sleep due to canceled eight-o’clock classes' },
          { id: 'C', text: 'Cash prizes awarded to the fastest riders each week' },
          {
            id: 'D',
            text: 'Quicker commutes on shaded lanes and avoiding the search for scarce motorbike parking',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้าสองระบุชัดว่า "students appreciated not only the faster travel times along shaded bike lanes, but also the relief from hunting for scarce motorbike parking..."',
          distractors: {
            A: 'ไม่มีการซ่อมรถจักรยานยนต์ส่วนตัวฟรี',
            B: 'ไม่มีการยกเลิกคาบเรียนแปดโมงเช้า',
            C: 'ไม่มีรางวัลเงินสดสำหรับคนปั่นเร็วที่สุด',
            D: 'ถูกต้อง — ตรงกับรายละเอียดในผลสำรวจของนักศึกษาทั้งสองประเด็น',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-004-3',
        stem: 'The word "scarce" in the second paragraph is closest in meaning to ________.',
        choices: [
          { id: 'A', text: 'limited and hard to find' },
          { id: 'B', text: 'unsafe and poorly lit' },
          { id: 'C', text: 'expensive to paint' },
          { id: 'D', text: 'widely available' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'วลี "relief from hunting for scarce motorbike parking" (โล่งใจที่ไม่ต้องตระเวนหาที่จอดมอเตอร์ไซค์ที่หายาก) ชี้ชัดว่า scarce แปลว่าขาดแคลน/มีจำกัด',
          distractors: {
            A: 'ถูกต้อง — scarce แปลว่ามีน้อยและหายาก สอดคล้องกับคำว่า hunting for',
            B: 'ไม่ได้สื่อเรื่องแสงสว่างหรือความปลอดภัย',
            C: 'ไม่เกี่ยวข้องกับค่าทาสี',
            D: 'ความหมายตรงข้าม (widely available = มีอยู่ทั่วไป)',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-004-4',
        stem: 'What caused the "rebalancing" problem mentioned in the third paragraph?',
        choices: [
          { id: 'A', text: 'Students forgot how to unlock bicycles with their phone apps.' },
          {
            id: 'B',
            text: 'Bicycles accumulated at downhill stations while uphill dorm docks ran empty.',
          },
          { id: 'C', text: 'Bicycles were too heavy to fit inside campus parking garages.' },
          { id: 'D', text: 'Maintenance crews removed all tires during rainy weeks.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าสามระบุชัดเจนว่า "bikes piled up at downhill stations while uphill dormitories ran empty before morning lectures" ซึ่งเป็นสาเหตุของปัญหาการกระจายรถ (rebalancing)',
          distractors: {
            A: 'ไม่ได้เกี่ยวกับการปลดล็อกผ่านแอป',
            B: 'ถูกต้อง — จักรยานไปกองอยู่จุดจอดด้านล่างขณะที่หอพักบนเนินไม่มีรถเหลือให้ปั่น',
            C: 'ไม่ได้กล่าวถึงโรงจอดรถหรือน้ำหนักจักรยาน',
            D: 'ไม่มีการถอดล้อออกในช่วงหน้าฝน',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-004-5',
        stem: 'How did successful campuses encourage riders to return bicycles to uphill stations?',
        choices: [
          { id: 'A', text: 'By raising the half-hour rental fee to 100 baht' },
          { id: 'B', text: 'By closing all downhill bike stations permanently' },
          { id: 'C', text: 'By hiring students to carry bicycles up the stairs' },
          {
            id: 'D',
            text: 'By offering small reward credits for docking bikes at high-demand uphill racks',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคสุดท้ายระบุว่า "introducing small reward credits for riders who return bicycles to high-demand uphill docks"',
          distractors: {
            A: 'ไม่มีการขึ้นค่าเช่าเป็น 100 บาท',
            B: 'ไม่ได้ปิดจุดจอดด้านล่างถาวร',
            C: 'ไม่ได้จ้างคนแบกขึ้นบันได',
            D: 'ถูกต้อง — ให้เครดิตรางวัลเล็กๆ น้อยๆ เป็นแรงจูงใจเมื่อปั่นไปคืนจุดจอดบนเนินที่มีความต้องการสูง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความแนวกรณีศึกษา (Case Study) มักเรียงลำดับ ปัญหาตั้งต้น → ผลลัพธ์เชิงบวก → อุปสรรคจริงและแนวทางแก้ไข การจับโครงสร้างนี้ช่วยให้ค้นหาคำตอบทั้ง 5 ข้อได้อย่างรวดเร็ว',
      distractors: {},
    },
    tips: ['เมื่อเจอคำในเครื่องหมายคำพูด เช่น "rebalancing" มักจะมีคำอธิบายความหมายอยู่ในประโยคก่อนหน้าทันที'],
    tags: ['mock', 'reading', 'campus-life', 'transport'],
    estimatedSeconds: 260,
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
      body: 'Many high school students assume that staying up all night before an exam maximizes their preparation. However, neuroscience research consistently demonstrates that deep sleep plays an essential role in transferring newly learned facts from short-term storage into stable long-term memory. Students who review material steadily and sleep at least seven hours retain significantly more information than peers who cram overnight.\n\nScientists divide this overnight process into distinct stages. During slow-wave sleep early in the night, the brain replays new vocabulary, formulas, and historical dates, strengthening neural connections in the hippocampus and cortex. Later cycles dominated by rapid eye movement (REM) sleep help integrate those isolated facts with prior knowledge, improving problem-solving and creative connections the following morning.\n\nUnfortunately, late-night habits can quietly undermine both stages. Scrolling through bright smartphone screens right before bed delays the release of melatonin, pushing bedtime later while morning school bells remain fixed. Even a brief twenty-minute afternoon nap can restore alertness after a busy day, researchers note, yet naps cannot substitute for consistent nighttime rest when exam week arrives.',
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
        stem: 'The word "cram" in the first paragraph is closest in meaning to ________.',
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
      {
        id: 'tgat1-m1-rc-003-3',
        stem: 'How does REM sleep differ from early slow-wave sleep according to the second paragraph?',
        choices: [
          { id: 'A', text: 'REM sleep occurs only during twenty-minute afternoon naps.' },
          { id: 'B', text: 'REM sleep erases historical dates to make room for new formulas.' },
          {
            id: 'C',
            text: 'Slow-wave sleep prevents neural connections from forming in the cortex.',
          },
          {
            id: 'D',
            text: 'REM sleep links new facts with existing knowledge to support problem-solving.',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ย่อหน้าสองแยกหน้าที่ชัดว่า slow-wave sleep ทวนข้อเท็จจริงใหม่ๆ เพื่อเสริมโครงข่ายประสาท ส่วน REM sleep ช่วยเชื่อมโยงข้อมูลใหม่เข้ากับความรู้เดิมเพื่อพัฒนาการแก้ปัญหาและความคิดสร้างสรรค์',
          distractors: {
            A: 'ผิด — REM เกิดในช่วงรอบหลังของการนอนกลางคืน ไม่ใช่เฉพาะการงีบบ่าย',
            B: 'ผิด — ไม่ได้ลบข้อมูลทิ้ง แต่ช่วยบูรณาการความรู้',
            C: 'ตรงข้าม — slow-wave sleep ช่วยเสริมความแข็งแรง (strengthening) ของโครงข่ายประสาท',
            D: 'ถูกต้อง — ตรงกับประโยค "integrate those isolated facts with prior knowledge, improving problem-solving"',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-003-4',
        stem: 'What can be inferred from the third paragraph about using smartphones late at night?',
        choices: [
          { id: 'A', text: 'It causes morning school bells to ring later than usual.' },
          { id: 'B', text: 'It speeds up melatonin production so students fall asleep faster.' },
          {
            id: 'C',
            text: 'It reduces total sleep duration because bedtime shifts later while wake-up times stay fixed.',
          },
          { id: 'D', text: 'It completely fixes the effects of skipping nighttime sleep.' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้าสามระบุว่าแสงหน้าจอชะลอการหลั่งเมลาโทนิน ทำให้หลับดึกขึ้นขณะที่เวลาตื่นไปโรงเรียนยังเท่าเดิม จึงอนุมานได้ว่าระยะเวลานอนรวมจะลดลง',
          distractors: {
            A: 'ขัดกับคำว่า "morning school bells remain fixed"',
            B: 'ตรงข้าม — แสงจอชะลอ (delays) การหลั่งเมลาโทนิน ไม่ได้เร่ง',
            C: 'ถูกต้อง — หลับช้าลงแต่ตื่นเวลาเดิม เท่ากับชั่วโมงนอนลดลงและกระทบช่วงหลับลึก/REM',
            D: 'ไม่ตรงความจริงและไม่ได้กล่าวไว้ในบทความ',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-003-5',
        stem: 'What is the researchers’ view of brief twenty-minute afternoon naps?',
        choices: [
          { id: 'A', text: 'They are harmful and should be avoided by all teenagers.' },
          {
            id: 'B',
            text: 'They help restore daytime alertness, but cannot replace steady nighttime sleep.',
          },
          {
            id: 'C',
            text: 'They provide more memory consolidation than seven hours of night sleep.',
          },
          { id: 'D', text: 'They eliminate the need to put smartphones away before bed.' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ประโยคสุดท้ายระบุชัดว่า "Even a brief twenty-minute afternoon nap can restore alertness... yet naps cannot substitute for consistent nighttime rest"',
          distractors: {
            A: 'ผิด — นักวิจัยบอกว่าช่วยคืนความตื่นตัวได้ ไม่ได้บอกว่าเป็นอันตราย',
            B: 'ถูกต้อง — สรุปมุมมองทั้งสองด้าน (ช่วยฟื้นความตื่นตัว แต่แทนการนอนกลางคืนสม่ำเสมอไม่ได้)',
            C: 'ตรงข้ามกับคำว่า cannot substitute for consistent nighttime rest',
            D: 'ไม่ได้กล่าวว่าช่วยลบล้างผลจากหน้าจอมือถือ',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความประสาทวิทยาศาสตร์มักเปรียบเทียบกลไกหลายช่วง (Slow-wave vs REM) และจบด้วยข้อควรระวังเชิงพฤติกรรม ให้สังเกตคำเชื่อม "However", "Unfortunately" และ "yet"',
      distractors: {},
    },
    tips: [
      'เมื่อเจอคำถาม Inference ให้เชื่อมข้อมูล 2 ส่วนในประโยคเดียวกัน เช่น "bedtime shifts later" + "wake-up times fixed" → ชั่วโมงนอนลดลง',
    ],
    tags: ['mock', 'reading', 'neuroscience', 'vocab-in-context'],
    estimatedSeconds: 270,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-m1-rc-005',
    exam: 'tgat1',
    pool: 'mock',
    mockSetId: 'tgat1-mock-1',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    subtopic: 'main-idea-inference',
    difficulty: 5,
    type: 'passage-group',
    stimulus: {
      title: 'Algorithmic Feeds and the Illusion of Consensus',
      kind: 'passage',
      body: 'Open almost any video or news platform today and an invisible curator immediately arranges what appears on screen. Recommendation algorithms are engineered to maximize engagement—measured in watch time, clicks, and comments—by serving content similar to what a viewer has previously reacted to. While this personalization feels effortless when searching for guitar tutorials or recipes, it carries subtle consequences for how citizens perceive public debates.\n\nBecause emotionally charged posts generate faster reactions than measured analysis, automated feeds frequently amplify outrage and fringe claims. Over weeks of scrolling, a user may encounter dozens of clips supporting a single viewpoint and almost none questioning it. Media scholars call the resulting distortion the "illusion of consensus": the mistaken belief that one’s own feed reflects what the overwhelming majority of society thinks, when in reality it merely mirrors an algorithmically narrowed slice of the population.\n\nEscaping this echo chamber does not require abandoning digital platforms altogether. Researchers in media literacy suggest practical counter-habits: deliberately following credible sources with differing perspectives, pausing to inspect original data before sharing provocative headlines, and switching occasionally from algorithmic "For You" tabs to chronological lists of trusted publications. Just as a balanced diet requires conscious selection rather than eating whatever is placed nearest at hand, an informed worldview demands intentional curation by the reader.',
    },
    subQuestions: [
      {
        id: 'tgat1-m1-rc-005-1',
        stem: 'Which statement best captures the central thesis of the passage?',
        choices: [
          {
            id: 'A',
            text: 'Engagement-driven algorithms can distort our perception of public opinion, so users must cultivate deliberate media habits.',
          },
          {
            id: 'B',
            text: 'Digital platforms should be banned completely because personalization ruins guitar tutorials and recipes.',
          },
          {
            id: 'C',
            text: 'Most citizens already agree on major public debates, making independent fact-checking unnecessary.',
          },
          {
            id: 'D',
            text: 'Chronological news feeds automatically guarantee that every post is scientifically accurate.',
          },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บทความชี้กลไกของอัลกอริทึมที่เน้นยอดมีส่วนร่วม (ย่อหน้า 1) ผลกระทบที่ทำให้เกิดภาพลวงตาว่าทุกคนคิดเหมือนกัน (ย่อหน้า 2) และวิธีสร้างนิสัยเสพสื่ออย่างรู้เท่าทัน (ย่อหน้า 3)',
          distractors: {
            A: 'ถูกต้อง — ครอบคลุมทั้งปัญหาและทางออกที่ผู้เขียนนำเสนอครบทั้งสามย่อหน้า',
            B: 'ขัดกับข้อความจริง — ย่อหน้า 1 บอกว่า personalization มีประโยชน์กับคลิปสอนกีตาร์ และย่อหน้า 3 บอกว่าไม่ต้องเลิกใช้แพลตฟอร์ม',
            C: 'ตรงข้ามกับแนวคิด "illusion of consensus" ที่ชี้ว่าเป็นแค่ภาพลวงตา',
            D: 'สุดโต่งเกินจริง — บทความไม่ได้บอกว่าฟีดตามลำดับเวลาการันตีความถูกต้องทางวิทยาศาสตร์ทุกโพสต์',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-005-2',
        stem: 'Why do recommendation algorithms often elevate emotionally charged posts over calm, measured analysis?',
        choices: [
          { id: 'A', text: 'Calm analysis is illegal on most video-sharing platforms.' },
          { id: 'B', text: 'Software engineers manually delete every neutral news article.' },
          {
            id: 'C',
            text: 'Posts that trigger strong emotions tend to attract quicker interactions, boosting engagement metrics.',
          },
          {
            id: 'D',
            text: 'Users specifically request to see only fringe claims in their settings.',
          },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ย่อหน้าหนึ่งระบุว่าอัลกอริทึมถูกออกแบบมาเพื่อเพิ่มยอด engagement สูงสุด และย่อหน้าสองอธิบายต่อว่า "Because emotionally charged posts generate faster reactions than measured analysis, automated feeds frequently amplify outrage..."',
          distractors: {
            A: 'ไม่ได้ระบุว่าบทวิเคราะห์เชิงเหตุผลผิดกฎหมาย',
            B: 'ไม่ได้บอกว่าวิศวกรไล่ลบบทความที่เป็นกลางด้วยมือ',
            C: 'ถูกต้อง — โพสต์ที่กระตุ้นอารมณ์เรียกปฏิกิริยาตอบสนองได้เร็ว จึงตอบโจทย์ตัวชี้วัด engagement ของอัลกอริทึม',
            D: 'ไม่ได้เกิดจากผู้ใช้ไปกดตั้งค่าเลือกฟังข่าวสุดโต่งเอง',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-005-3',
        stem: 'The word "amplify" in the second paragraph is closest in meaning to ________.',
        choices: [
          { id: 'A', text: 'verify carefully' },
          { id: 'B', text: 'increase the reach and intensity of' },
          { id: 'C', text: 'quietly conceal' },
          { id: 'D', text: 'replace with neutral data' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ในบริบท "automated feeds frequently amplify outrage and fringe claims" คำว่า amplify แปลว่าขยายเสียง/ขยายวงกว้างให้กระแสความโกรธเด่นชัดและแพร่กระจายมากขึ้น',
          distractors: {
            A: 'verify carefully แปลว่าตรวจสอบอย่างรอบคอบ ไม่ใช่สิ่งที่ฟีดอัตโนมัติทำกับกระแสโกรธแค้น',
            B: 'ถูกต้อง — amplify หมายถึงขยายขอบเขตและความรุนแรงให้กว้างขวางยิ่งขึ้น',
            C: 'quietly conceal แปลว่าซ่อนเร้น ความหมายตรงข้าม',
            D: 'ไม่ตรงกับความหมายของ amplify ในบริบท',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-005-4',
        stem: 'What is the purpose of the "balanced diet" analogy in the final sentence?',
        choices: [
          { id: 'A', text: 'To warn readers against watching cooking videos on social media' },
          { id: 'B', text: 'To prove that chronological feeds improve physical nutrition' },
          { id: 'C', text: 'To argue that reading news takes less effort than preparing meals' },
          {
            id: 'D',
            text: 'To illustrate that staying well-informed requires active, intentional choices rather than passive consumption',
          },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประโยคสุดท้ายเปรียบเปรยว่า เช่นเดียวกับการกินอาหารให้สมดุลต้องตั้งใจเลือก ไม่ใช่กินทุกอย่างที่วางใกล้มือ การมีมุมมองรอบด้านก็ต้องอาศัยการคัดสรรสื่ออย่างตั้งใจของผู้อ่านเอง',
          distractors: {
            A: 'ตีความการเปรียบเทียบตรงตัวเกินไป ไม่เกี่ยวกับคลิปทำอาหาร',
            B: 'ไม่ได้เชื่อมโยงฟีดข่าวกับโภชนาการร่างกายจริง',
            C: 'ตรงข้าม — ผู้เขียนเน้นว่าการรับข่าวสารที่ดีต้องใช้ความตั้งใจ (conscious selection / intentional curation)',
            D: 'ถูกต้อง — อธิบายบทบาทของอุปมา (analogy) เพื่อเน้นการเลือกรับข้อมูลอย่างตื่นตัวและมีสติ',
          },
        },
      },
      {
        id: 'tgat1-m1-rc-005-5',
        stem: 'Which of the following best describes the author’s tone throughout the passage?',
        choices: [
          { id: 'A', text: 'Panic-stricken and hostile toward all modern technology' },
          { id: 'B', text: 'Playful and sarcastic toward media scholars' },
          { id: 'C', text: 'Analytical, balanced, and constructive' },
          { id: 'D', text: 'Dismissive of the influence of recommendation feeds' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ผู้เขียนยอมรับข้อดีของระบบแนะนำในบางกรณี (เช่น คลิปสอนกีตาร์) วิเคราะห์ผลกระทบด้านลบด้วยหลักเหตุผล และเสนอทางปฏิบัติที่เป็นไปได้จริง น้ำเสียงจึงเป็นเชิงวิเคราะห์ สมดุล และสร้างสรรค์',
          distractors: {
            A: 'สุดโต่งเกินไป — ผู้เขียนไม่ได้ต่อต้านเทคโนโลยีทั้งหมดและไม่ใช้อารมณ์ตื่นตระหนก',
            B: 'ไม่ได้ประชดประชันนักวิชาการสื่อ แต่นำแนวคิดมาสนับสนุน',
            C: 'ถูกต้อง — Analytical (วิเคราะห์อย่างมีเหตุผล), balanced (ชี้ทั้งข้อดีข้อเสีย), constructive (เสนอแนวทางแก้ปัญหา)',
            D: 'ตรงข้าม — ผู้เขียนชี้ให้เห็นอิทธิพลที่ละเอียดอ่อนแต่สำคัญของฟีดอัลกอริทึม',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความระดับยาก (Difficulty 5) มักทดสอบคำถามระดับสูงครบชุด ได้แก่ Central Thesis, Cause-Effect Inference, Vocabulary in Context, Rhetorical Analogy และ Author’s Tone',
      distractors: {},
    },
    tips: [
      'เมื่อเจอคำถามเรื่อง "analogy" (การเปรียบเทียบ เช่น "Just as X..., Y...") ให้ดูว่าผู้เขียนเอาคุณสมบัติใดของ X มาอธิบาย Y ในครึ่งประโยคหลัง',
    ],
    tags: ['mock', 'reading', 'media-literacy', 'inference', 'tone'],
    estimatedSeconds: 300,
    source: 'original',
    version: 1,
  },
];
