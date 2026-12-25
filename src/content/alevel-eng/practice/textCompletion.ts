import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Writing: Text Completion (eng-text-completion)
 * 5 standalone mcq + 3 cloze passage-groups × 4 subQuestions = 17 blueprint items
 */
export const practiceTextCompletion: Question[] = [
  // Standalone MCQ 1 (kept ID alevel-eng-p-tc-004 for backwards compatibility)
  {
    id: 'alevel-eng-p-tc-004',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 3,
    type: 'mcq',
    stem: 'Although the urban rooftop garden started with only twelve volunteers, it has rapidly expanded into a neighborhood hub _______ residents swap surplus herbs and attend weekend workshops.',
    choices: [
      { id: 'A', text: 'which' },
      { id: 'B', text: 'whom' },
      { id: 'C', text: 'where' },
      { id: 'D', text: 'whose' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'คำนามข้างหน้าคือ "a neighborhood hub" (สถานที่) และอนุประโยคข้างหลังมีประธานและกรรมครบถ้วน ("residents swap surplus herbs") จึงต้องใช้ relative adverb "where"',
      distractors: {
        A: 'ผิด — which ต้องตามด้วยประโยคที่ขาดประธานหรือกรรม (หรือใช้ in which)',
        B: 'ผิด — whom ใช้กับบุคคลที่เป็นกรรม',
        C: 'ถูกต้อง — where ทำหน้าที่แทน in which ขยายสถานที่ neighborhood hub',
        D: 'ผิด — whose ใช้แสดงความเป็นเจ้าของและต้องตามด้วยคำนามทันที',
      },
    },
    tips: ['หลังช่องว่างครบ Subject + Verb + Object และขยายสถานที่ → เลือก where'],
    tags: ['writing', 'grammar', 'relative-clauses'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },

  // Standalone MCQ 2
  {
    id: 'alevel-eng-p-tc-005',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 1,
    type: 'mcq',
    stem: 'Neither the head librarian nor the two student assistants _______ where the missing archive folder was placed yesterday.',
    choices: [
      { id: 'A', text: 'know' },
      { id: 'B', text: 'knows' },
      { id: 'C', text: 'knowing' },
      { id: 'D', text: 'has known' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'โครงสร้าง "Neither A nor B" กริยาต้องผันตามประธานตัวที่ใกล้กริยามากที่สุด (B = the two student assistants ซึ่งเป็นพหูพจน์) จึงใช้ "know"',
      distractors: {
        A: 'ถูกต้อง — สอดคล้องกับประธานพหูพจน์ "the two student assistants"',
        B: 'ผิด — knows เป็นรูปเอกพจน์',
        C: 'ผิด — knowing ไม่ใช่กริยาแท้ของประโยค',
        D: 'ผิด — has known เป็นรูปเอกพจน์และไม่เข้าบริบท',
      },
    },
    tips: ['จำกฎ Neither...nor / Either...or / Not only...but also: กริยาผันตามประธานตัวหลังเสมอ'],
    tags: ['writing', 'grammar', 'subject-verb-agreement'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },

  // Standalone MCQ 3
  {
    id: 'alevel-eng-p-tc-006',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 2,
    type: 'mcq',
    stem: '_______ the library had limited funding this year, the staff managed to digitize over three thousand historic photographs.',
    choices: [
      { id: 'A', text: 'Despite' },
      { id: 'B', text: 'Because of' },
      { id: 'C', text: 'Even though' },
      { id: 'D', text: 'However' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'หลังช่องว่างเป็นประโยคเต็ม ("the library had limited funding") ที่มีความหมายขัดแย้งกับประโยคหลัก จึงต้องใช้คำสันธาน "Even though"',
      distractors: {
        A: 'ผิด — Despite เป็นบุพบท ต้องตามด้วยคำนามหรือ V-ing ไม่ใช่ประโยคเต็ม',
        B: 'ผิด — Because of แสดงเหตุผล (ไม่ขัดแย้ง) และต้องตามด้วยคำนาม',
        C: 'ถูกต้อง — Even though ตามด้วย Subject + Verb เพื่อแสดงความขัดแย้ง',
        D: 'ผิด — However ใช้เชื่อมระหว่างสองประโยคด้วยเครื่องหมายวรรคตอน ไม่นำหน้าอนุประโยครองแบบนี้',
      },
    },
    tips: ['เช็ก 2 อย่างเสมอ: ความหมาย (ขัดแย้ง vs เหตุผล) + โครงสร้างหลังช่องว่าง (ประโยค vs นามวลี)'],
    tags: ['writing', 'grammar', 'conjunctions'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },

  // Standalone MCQ 4
  {
    id: 'alevel-eng-p-tc-007',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 2,
    type: 'mcq',
    stem: 'Had the coastal ferry departed twenty minutes earlier, the passengers _______ the sudden thunderstorm completely.',
    choices: [
      { id: 'A', text: 'would avoid' },
      { id: 'B', text: 'will have avoided' },
      { id: 'C', text: 'had avoided' },
      { id: 'D', text: 'would have avoided' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ประโยคเป็น If-Clause แบบที่ 3 แบบละ If (Inversion): "Had + S + V3" (= If the coastal ferry had departed...) ดังนั้นประโยคหลักต้องใช้ "would have + V3" คือ "would have avoided"',
      distractors: {
        A: 'ผิด — would + V.inf เป็นผลของเงื่อนไขแบบที่ 2 (ปัจจุบัน) ไม่ใช่เรื่องที่จบในอดีต',
        B: 'ผิด — will have avoided เป็น Future Perfect ไม่คู่กับ Had + V3',
        C: 'ผิด — ขาด would ในประโยคผลลัพธ์',
        D: 'ถูกต้อง — Third Conditional: Had + S + V3, S + would have + V3',
      },
    },
    tips: [
      'จำสูตร Inversion ของ If-Clause: Should... (Type 1), Were... (Type 2), Had + S + V3... (Type 3 → would have + V3)',
    ],
    tags: ['writing', 'grammar', 'conditionals'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },

  // Standalone MCQ 5
  {
    id: 'alevel-eng-p-tc-008',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 3,
    type: 'mcq',
    stem: 'The municipal council recommended that every new public school _______ rainwater harvesting tanks before the next dry season.',
    choices: [
      { id: 'A', text: 'install' },
      { id: 'B', text: 'installs' },
      { id: 'C', text: 'installed' },
      { id: 'D', text: 'installing' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'หลังคำกริยาแสดงการแนะนำ/เสนอแนะ ("recommended that...") ต้องใช้รูป Subjunctive คือ V.inf ไม่ผันตามประธานเอกพจน์ ("every new public school install")',
      distractors: {
        A: 'ถูกต้อง — Subjunctive Mood ใช้ V.inf ไม่เติม -s แม้ประธานเป็นเอกพจน์',
        B: 'ผิด — เติม -s ผิดกฎ Subjunctive หลัง recommend that',
        C: 'ผิด — ไม่ผันเป็น Past Simple ในโครงสร้าง Subjunctive',
        D: 'ผิด — V-ing ไม่ใช่กริยาแท้ของ that-clause',
      },
    },
    tips: [
      'จำกลุ่มกริยา Subjunctive ที่ออก A-Level บ่อย: recommend / suggest / insist / demand / propose + that + S + (should) + V.inf',
    ],
    tags: ['writing', 'grammar', 'subjunctive'],
    estimatedSeconds: 55,
    source: 'original',
    version: 1,
  },

  // Cloze Passage 1 (4 items)
  {
    id: 'alevel-eng-p-tc-009',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Cloze Practice 1: Vertical Farming in Repurposed Warehouses',
      kind: 'passage',
      body: `Across several densely crowded cities, abandoned shipping warehouses are being converted into multi-story indoor farms. Instead of planting rows of lettuce in open soil, growers stack hydroponic trays vertically and nourish roots with mineral-rich water mist. Because this closed-loop method recycles condensation, it uses up to ninety percent ___(1)___ water than conventional field agriculture.

LED light bars tuned specifically to red and blue wavelengths replace sunlight, enabling crops to mature regardless of seasonal storms. ___(2)___ harvests occur only a few kilometers from grocery shelves, leafy greens retain more vitamins and require far fewer refrigerated delivery trucks. However, high electricity bills remain a major hurdle, ___(3)___ operators to pair vertical farms with rooftop solar arrays and off-peak energy storage. As renewable power becomes cheaper, indoor farms are expected to ___(4)___ traditional rural harvests rather than replace them entirely.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-tc-009-1',
        stem: 'Choose the best option for blank (1).',
        choices: [
          { id: 'A', text: 'fewer' },
          { id: 'B', text: 'less' },
          { id: 'C', text: 'least' },
          { id: 'D', text: 'little' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'มีคำว่า "than" (ขั้นกว่า) และคำนามที่ขยายคือ "water" (นามนับไม่ได้) จึงต้องใช้ขั้นกว่าสำหรับนามนับไม่ได้คือ "less"',
          distractors: {
            A: 'ผิด — fewer ใช้กับนามพหูพจน์นับได้',
            B: 'ถูกต้อง — less + นามนับไม่ได้ + than',
            C: 'ผิด — least เป็นขั้นสูงสุด ไม่ใช้กับ than',
            D: 'ผิด — little เป็นขั้นปกติ ไม่ใช้กับ than',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-009-2',
        stem: 'Choose the best option for blank (2).',
        choices: [
          { id: 'A', text: 'Since' },
          { id: 'B', text: 'Although' },
          { id: 'C', text: 'Unless' },
          { id: 'D', text: 'Whereas' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'การเก็บเกี่ยวห่างจากร้านค้าเพียงไม่กี่กิโลเมตรเป็น "เหตุผล" ที่ทำให้ผักคงวิตามินได้มากกว่าและใช้รถขนส่งน้อยลง จึงใช้ "Since" (= Because)',
          distractors: {
            A: 'ถูกต้อง — Since แปลว่า "เนื่องจาก" เชื่อมเหตุและผล',
            B: 'ผิด — Although แสดงความขัดแย้ง',
            C: 'ผิด — Unless แปลว่าเว้นแต่ ไม่ตรงความหมาย',
            D: 'ผิด — Whereas ใช้เปรียบเทียบความแตกต่างสองสิ่ง',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-009-3',
        stem: 'Choose the best option for blank (3).',
        choices: [
          { id: 'A', text: 'prompted' },
          { id: 'B', text: 'prompt' },
          { id: 'C', text: 'prompting' },
          { id: 'D', text: 'prompts' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หลังลูกน้ำเป็นผลลัพธ์ที่เกิดจากประโยคหลักก่อนหน้า (Participial Result Clause รูป Active: which prompts operators...) จึงใช้ Present Participle "prompting"',
          distractors: {
            A: 'ผิด — prompted เป็นรูป Passive ไม่เข้ากับกรรม operators',
            B: 'ผิด — กริยาแท้ซ้อนหลังลูกน้ำโดยไม่มีคำเชื่อมไม่ได้',
            C: 'ถูกต้อง — ", prompting operators to..." แปลว่า "ซึ่งกระตุ้นให้ผู้ประกอบการ..."',
            D: 'ผิด — กริยาแท้ซ้อนหลังลูกน้ำโดยไม่มีคำเชื่อมไม่ได้ (comma splice)',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-009-4',
        stem: 'Choose the best option for blank (4).',
        choices: [
          { id: 'A', text: 'compliment' },
          { id: 'B', text: 'complement' },
          { id: 'C', text: 'abandon' },
          { id: 'D', text: 'obstruct' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'บริบท "___ traditional rural harvests rather than replace them entirely" ต้องการกริยาที่แปลว่า "เสริมเติมเต็มกัน" ซึ่งคือ "complement"',
          distractors: {
            A: 'ผิด — compliment (ตัว i) แปลว่ากล่าวชื่นชม (คำพ้องเสียงลวง)',
            B: 'ถูกต้อง — complement (ตัว e) แปลว่าเติมเต็ม/ส่งเสริมซึ่งกันและกัน',
            C: 'ผิด — abandon แปลว่าละทิ้ง ไม่เข้าบริบท',
            D: 'ผิด — obstruct แปลว่าขัดขวาง ความหมายขัดแย้ง',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความเติมคำชุดนี้เน้นคู่สับสนที่ออกบ่อย: less vs fewer, Since (เหตุผล), Result Participle (, V-ing) และ complement vs compliment',
      distractors: {},
    },
    tips: [
      'จำง่าย ๆ: complEment = Enhances/Completes (เสริมให้สมบูรณ์), complIment = I praise you (ชมเชย)',
    ],
    tags: ['writing', 'text-completion', 'vocabulary'],
    estimatedSeconds: 180,
    source: 'original',
    version: 1,
  },

  // Cloze Passage 2 (4 items)
  {
    id: 'alevel-eng-p-tc-010',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Cloze Practice 2: The Surprising History of Punctuation',
      kind: 'passage',
      body: `If you opened an ancient Greek or Roman scroll two thousand years ago, you would immediately notice something jarring: there were no spaces between words, no commas, and no question marks. Because literature was primarily meant ___(1)___ aloud by trained orators, readers had to rehearse a text carefully in advance just to tell where one sentence ended and the next began.

The shift toward modern punctuation started in the third century BCE, when Aristophanes of Byzantium—head librarian at Alexandria—invented a system of three dots placed at different heights to signal short, medium, and long pauses for breath. Centuries later, Irish and Scottish monks who were copying Latin manuscripts as a foreign language began inserting blank spaces between words, making silent reading far more ___(2)___.

Once the printing press arrived in Europe during the fifteenth century, printers realized they needed standardized rules ___(3)___ readers across different regions could interpret pages consistently. Today, even casual text messages continue to evolve punctuation conventions: a single period at the end of a brief chat reply can unexpectedly ___(4)___ an abrupt or irritated tone.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-tc-010-1',
        stem: 'Choose the best option for blank (1).',
        choices: [
          { id: 'A', text: 'reading' },
          { id: 'B', text: 'to read' },
          { id: 'C', text: 'being read' },
          { id: 'D', text: 'to be read' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประธานคือ "literature" (วรรณกรรม — ถูกอ่านออกเสียงโดยนักพูด) และโครงสร้าง "be meant + to V" ในรูป Passive คือ "to be read aloud by trained orators"',
          distractors: {
            A: 'ผิด — ไม่ใช้ be meant + V-ing',
            B: 'ผิด — to read เป็น Active แต่วรรณกรรมไม่สามารถอ่านตัวเองได้',
            C: 'ผิด — โครงสร้าง be meant ต้องตามด้วย to-infinitive',
            D: 'ถูกต้อง — be meant to be read aloud by... (Passive Infinitive)',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-010-2',
        stem: 'Choose the best option for blank (2).',
        choices: [
          { id: 'A', text: 'access' },
          { id: 'B', text: 'accessibility' },
          { id: 'C', text: 'accessibly' },
          { id: 'D', text: 'accessible' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'โครงสร้าง "make + Object + Adjective" ("making silent reading far more ___") ต้องเติมคำคุณศัพท์คือ "accessible" (เข้าถึงได้ง่าย/อ่านเข้าใจง่าย)',
          distractors: {
            A: 'ผิด — access เป็น Noun หรือ Verb',
            B: 'ผิด — accessibility เป็น Noun',
            C: 'ผิด — accessibly เป็น Adverb ไม่ใช้เป็นส่วนเติมเต็มกรรมหลัง make',
            D: 'ถูกต้อง — make + O + Adj (far more accessible)',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-010-3',
        stem: 'Choose the best option for blank (3).',
        choices: [
          { id: 'A', text: 'in case of' },
          { id: 'B', text: 'in order that' },
          { id: 'C', text: 'regardless of' },
          { id: 'D', text: 'due to' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'หลังช่องว่างเป็นประโยคเต็มบอกจุดประสงค์ ("readers across different regions could interpret pages consistently") จึงใช้คำสันธานบอกจุดประสงค์ "in order that" (= so that)',
          distractors: {
            A: 'ผิด — in case of ต้องตามด้วยคำนาม ไม่ใช่ประโยคเต็ม',
            B: 'ถูกต้อง — in order that + S + could/can + V บอกจุดประสงค์',
            C: 'ผิด — regardless of ตามด้วยคำนามและมีความหมายว่าโดยไม่คำนึงถึง',
            D: 'ผิด — due to ตามด้วยคำนามและบอกสาเหตุ',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-010-4',
        stem: 'Choose the best option for blank (4).',
        choices: [
          { id: 'A', text: 'manufacture' },
          { id: 'B', text: 'abolish' },
          { id: 'C', text: 'convey' },
          { id: 'D', text: 'postpone' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'คำคู่กริยา–กรรมมาตรฐาน (Collocation) กับคำว่า "a tone / a message / a feeling" คือ "convey" (สื่อความหมาย/สื่ออารมณ์)',
          distractors: {
            A: 'ผิด — manufacture (ผลิตในโรงงาน) ไม่ใช้กับน้ำเสียงในแชต',
            B: 'ผิด — abolish (ยกเลิก) ไม่เข้ากับ tone',
            C: 'ถูกต้อง — convey an abrupt or irritated tone (สื่อน้ำเสียงห้วนหรือหงุดหงิด)',
            D: 'ผิด — postpone (เลื่อนเวลา) ไม่เข้าความหมาย',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความประวัติเครื่องหมายวรรคตอนทดสอบ Passive Infinitive (to be read), โครงสร้าง make + O + Adj, คำเชื่อมจุดประสงค์ และ Collocation "convey a tone"',
      distractors: {},
    },
    tips: ['เช็กคำว่า by + ผู้กระทำ (by trained orators) หลังช่องว่าง ซึ่งเป็นสัญญาณสำคัญของ Passive Voice'],
    tags: ['writing', 'text-completion', 'history'],
    estimatedSeconds: 190,
    source: 'original',
    version: 1,
  },

  // Cloze Passage 3 (4 items)
  {
    id: 'alevel-eng-p-tc-011',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Cloze Practice 3: Biodegradable Packaging from Seaweed',
      kind: 'passage',
      body: `Single-use plastic sachets for sauces, instant coffee, and travel toiletries are notoriously difficult to recycle because their thin multi-layer films jam municipal sorting machines. Seeking a scalable substitute, material scientists in Southeast Asia have turned to red and brown seaweed—marine crops that grow rapidly without freshwater, arable land, or synthetic fertilizers.

By extracting natural polymers such as agar and alginate from dried seaweed, startups can cast transparent sheets that dissolve harmlessly in warm water or break down in backyard compost within six weeks. Rarely ___(1)___ a sustainable material offer both rapid biodegradability and zero competition with food farmland.

Nevertheless, transitioning from laboratory prototypes to supermarket aisles poses practical hurdles. Seaweed films naturally absorb atmospheric moisture, ___(2)___ can shorten the shelf life of crisp snacks during humid monsoon months. To overcome this weakness, researchers are experimenting with thin plant-wax coatings ___(3)___ from carnauba palms. If production costs continue to decline as coastal farms expand, seaweed-based wrappers could soon become a ___(4)___ alternative for billions of disposable packets worldwide.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-p-tc-011-1',
        stem: 'Choose the best option for blank (1).',
        choices: [
          { id: 'A', text: 'does' },
          { id: 'B', text: 'do' },
          { id: 'C', text: 'is' },
          { id: 'D', text: 'has' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคขึ้นต้นด้วยคำกริยาวิเศษณ์เชิงปฏิเสธ "Rarely" จึงต้องกลับรูป Inversion: "Rarely + does + a sustainable material (เอกพจน์) + offer (V.inf)"',
          distractors: {
            A: 'ถูกต้อง — Inversion กับประธานเอกพจน์ a sustainable material และกริยาช่อง 1 offer',
            B: 'ผิด — do ใช้กับประธานพหูพจน์',
            C: 'ผิด — is ใช้คู่กับ offer (V.inf) ไม่ได้',
            D: 'ผิด — has ต้องตามด้วย V3 (offered) ไม่ใช่ offer',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-011-2',
        stem: 'Choose the best option for blank (2).',
        choices: [
          { id: 'A', text: 'that' },
          { id: 'B', text: 'what' },
          { id: 'C', text: 'which' },
          { id: 'D', text: 'where' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หลังลูกน้ำ (Non-defining Relative Clause) ที่อ้างอิงถึงข้อความทั้งประโยคก่อนหน้า ("การที่ฟิล์มสาหร่ายดูดความชื้นในอากาศได้ง่าย") ต้องใช้ ", which" เท่านั้น ห้ามใช้ that หลังลูกน้ำ',
          distractors: {
            A: 'ผิด — ห้ามใช้ that ใน Non-defining Relative Clause หลังลูกน้ำ',
            B: 'ผิด — what ไม่ใช้เป็น relative pronoun หลังลูกน้ำแบบนี้',
            C: 'ถูกต้อง — ", which" อ้างอิงข้อเท็จจริงทั้งประโยคก่อนหน้าได้ถูกต้อง',
            D: 'ผิด — where ใช้ขยายสถานที่และต้องตามด้วยประโยคครบโครงสร้าง',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-011-3',
        stem: 'Choose the best option for blank (3).',
        choices: [
          { id: 'A', text: 'deriving' },
          { id: 'B', text: 'derivation' },
          { id: 'C', text: 'derive' },
          { id: 'D', text: 'derived' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ลดรูป Passive Relative Clause จาก "plant-wax coatings (which are) derived from carnauba palms" (สารเคลือบแว็กซ์พืชซึ่งสกัดมาจากปาล์มคาร์นูบา) จึงใช้ Past Participle "derived"',
          distractors: {
            A: 'ผิด — deriving เป็น Active แต่สารเคลือบ "ถูกสกัดมาจาก" พืช',
            B: 'ผิด — derivation เป็นคำนาม',
            C: 'ผิด — ใช้กริยาแท้ซ้อนไม่ได้',
            D: 'ถูกต้อง — derived from = ซึ่งได้มาจาก/สกัดมาจาก',
          },
        },
      },
      {
        id: 'alevel-eng-p-tc-011-4',
        stem: 'Choose the best option for blank (4).',
        choices: [
          { id: 'A', text: 'viable' },
          { id: 'B', text: 'hostile' },
          { id: 'C', text: 'fragile' },
          { id: 'D', text: 'obsolete' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'บริบทกล่าวว่าหากต้นทุนการผลิตลดลงต่อเนื่อง แผ่นห่อจากสาหร่ายจะกลายเป็น "ทางเลือกที่ใช้ได้จริงในเชิงพาณิชย์" ซึ่งตรงกับคำว่า "viable" (a viable alternative)',
          distractors: {
            A: 'ถูกต้อง — viable alternative = ทางเลือกที่ใช้งานได้จริงและไปต่อได้',
            B: 'ผิด — hostile (เป็นปฏิปักษ์) ไม่เข้ากับ alternative',
            C: 'ผิด — fragile (เปราะบาง) ขัดกับบริบทความสำเร็จเชิงบวก',
            D: 'ผิด — obsolete (ล้าสมัย) ความหมายตรงข้าม',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความเติมคำระดับยากรวม 4 จุดเด่นข้อสอบจริง: Negative Inversion (Rarely does...), Sentential Relative Clause (, which), Passive Participle (derived from) และ Academic Collocation (viable alternative)',
      distractors: {},
    },
    tips: [
      'หลังเครื่องหมายลูกน้ำ (,) เมื่อจะอ้างถึงใจความทั้งประโยคก่อนหน้า ให้เลือก ", which" ทันที (ห้ามเลือก that เด็ดขาด)',
    ],
    tags: ['writing', 'text-completion', 'sustainability'],
    estimatedSeconds: 210,
    source: 'original',
    version: 1,
  },
];
