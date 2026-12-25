import type { Question } from '../../../lib/schema';

/**
 * A-Level 82 Mock 1 — Part 3: Writing (20 items)
 * - text-completion (eng-text-completion): 3 cloze passages × 5 subQuestions = 15 items
 * - paragraph-organization (eng-paragraph-org): 5 standalone mcq items
 */
export const mock1Writing: Question[] = [
  // Cloze Passage 1 (5 items)
  {
    id: 'alevel-eng-m1-tc-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Cloze Passage 1: Community Repair Cafés',
      kind: 'passage',
      body: `Every first Sunday of the month, the basement hall of Oakridge Community Center transforms into a lively workshop. Residents arrive carrying wobbly wooden chairs, silent toasters, and sweaters with torn elbows, hoping to keep everyday possessions out of landfills. Volunteer electricians, tailors, and carpenters sit at long folding tables, eager to share their skills ___(1)___ anyone willing to learn.

Unlike commercial repair shops, a repair café does not ask visitors to drop off an item and pick it up later. Instead, owners sit beside the volunteers, observing each step ___(2)___ they can handle minor fixes themselves in the future. Since the Oakridge chapter ___(3)___ three years ago, organizers estimate that more than 1,400 household objects have been saved from the trash.

The financial savings are welcome, yet regular attendees say the social connection matters just as much. Retired engineers who once felt isolated now find genuine purpose mentoring teenagers, ___(4)___ students gain practical confidence rarely taught in textbooks. Best of all, the café operates entirely on voluntary donations, proving that meaningful environmental action ___(5)___ expensive technology to succeed.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-tc-001-1',
        stem: 'Choose the best option for blank (1).',
        choices: [
          { id: 'A', text: 'against' },
          { id: 'B', text: 'with' },
          { id: 'C', text: 'between' },
          { id: 'D', text: 'under' },
        ],
        answer: 'B',
        explanation: {
          summary: 'โครงสร้างคำกริยาคู่บุพบทมาตรฐานคือ "share something with someone" (แบ่งปันสิ่งใดกับใคร)',
          distractors: {
            A: 'ผิด — against แปลว่าต่อต้าน ไม่เข้ากับ share',
            B: 'ถูกต้อง — share their skills with anyone',
            C: 'ผิด — between ใช้กับคนหรือสิ่งของสองฝ่าย (between A and B)',
            D: 'ผิด — under ไม่เข้ากับความหมายและโครงสร้าง',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-001-2',
        stem: 'Choose the best option for blank (2).',
        choices: [
          { id: 'A', text: 'so that' },
          { id: 'B', text: 'in spite of' },
          { id: 'C', text: 'as though' },
          { id: 'D', text: 'unless' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคหลังช่องว่าง "they can handle minor fixes themselves in the future" แสดงจุดประสงค์ (purpose) ของการนั่งดูทุกขั้นตอน จึงต้องใช้ "so that" (เพื่อที่จะ)',
          distractors: {
            A: 'ถูกต้อง — so that + S + can/will เพื่อบอกจุดประสงค์',
            B: 'ผิด — in spite of เป็นบุพบทแสดงความขัดแย้งและต้องตามด้วยนามวลี',
            C: 'ผิด — as though แปลว่าราวกับว่า ไม่ตรงความหมาย',
            D: 'ผิด — unless แปลว่าเว้นแต่ ไม่ตรงเจตนาของประโยค',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-001-3',
        stem: 'Choose the best option for blank (3).',
        choices: [
          { id: 'A', text: 'opens' },
          { id: 'B', text: 'has opened' },
          { id: 'C', text: 'opened' },
          { id: 'D', text: 'will open' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'อนุประโยคหลัง "Since" มีคำบอกเวลาอดีตชัดเจนคือ "three years ago" (3 ปีที่แล้ว) และประโยคหลักเป็น Present Perfect จึงต้องใช้ Past Simple ("opened")',
          distractors: {
            A: 'ผิด — Present Simple ขัดกับคำบอกเวลา three years ago',
            B: 'ผิด — ไม่ใช้ Present Perfect คู่กับคำระบุเวลาอดีตที่จบลงแล้วอย่าง three years ago',
            C: 'ถูกต้อง — Since + Past Simple (opened three years ago)',
            D: 'ผิด — Future Simple ขัดกับเวลาในอดีต',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-001-4',
        stem: 'Choose the best option for blank (4).',
        choices: [
          { id: 'A', text: 'because of' },
          { id: 'B', text: 'while' },
          { id: 'C', text: 'despite' },
          { id: 'D', text: 'therefore' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ประโยคเปรียบเทียบผลดีสองฝั่งควบคู่กัน (วิศวกรเกษียณได้เป้าหมายชีวิต ส่วนนักเรียนได้ความมั่นใจเชิงปฏิบัติ) และเชื่อมด้วยลูกน้ำ จึงใช้คำสันธาน "while"',
          distractors: {
            A: 'ผิด — because of ตามด้วยนามวลี ไม่ใช่ประโยคเต็ม',
            B: 'ถูกต้อง — while เชื่อมสองอนุประโยคที่เกิดขึ้นควบคู่หรือเทียบเคียงกันได้ถูกต้องตามไวยากรณ์',
            C: 'ผิด — despite ตามด้วยนามวลีและสื่อความขัดแย้ง',
            D: 'ผิด — therefore เป็น conjunctive adverb เชื่อมหลังลูกน้ำอย่างเดียวไม่ได้ (comma splice)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-001-5',
        stem: 'Choose the best option for blank (5).',
        choices: [
          { id: 'A', text: 'are not required' },
          { id: 'B', text: 'do not require' },
          { id: 'C', text: 'is not requiring' },
          { id: 'D', text: 'does not require' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ประธานคือ "meaningful environmental action" (นามเอกพจน์นับไม่ได้) และกริยา require เป็น stative verb ในประโยคบอกข้อเท็จจริงทั่วไป (active voice) จึงใช้ "does not require"',
          distractors: {
            A: 'ผิด — ผิดทั้งพจน์ (are) และผิด voice (passive) เพราะมีกรรม expensive technology ตามหลัง',
            B: 'ผิด — do ใช้กับประธานพหูพจน์',
            C: 'ผิด — require เป็นกริยาแสดงสภาวะ ไม่นิยมใช้รูป Continuous',
            D: 'ถูกต้อง — เอกพจน์ + Present Simple ปฏิเสธ (does not require)',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความเติมคำชุดแรกทดสอบไวยากรณ์พื้นฐานที่ออกบ่อยใน A-Level: Preposition, Purpose Conjunction, Since + Past Simple, Clause Connector และ Subject-Verb Agreement',
      distractors: {},
    },
    tips: ['เช็กคำบอกเวลา (three years ago) และพจน์ของประธาน (action = เอกพจน์) ก่อนตัดสินใจทุกครั้ง'],
    tags: ['writing', 'text-completion', 'grammar'],
    estimatedSeconds: 200,
    source: 'original',
    version: 1,
  },

  // Cloze Passage 2 (5 items)
  {
    id: 'alevel-eng-m1-tc-002',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Cloze Passage 2: The Surprising Physics of Sandcastles',
      kind: 'passage',
      body: `Anyone who has spent an afternoon at the beach knows that dry sand slips effortlessly through your fingers, whereas soaking-wet sand collapses into a soggy puddle. To sculpt a tall, crisp sandcastle, builders instinctively search for damp sand—yet few realize the delicate physics ___(1)___ those towers upright.

When a small amount of water is mixed into dry sand, microscopic liquid bridges form at the contact points between neighboring grains. Surface tension inside these tiny bridges pulls the grains tightly together, creating a cohesive force strong enough ___(2)___ a vertical wall several meters high. Surprisingly, researchers who tested sand-and-water ratios in the laboratory discovered that the optimal water content is far lower than most beachgoers assume: just one percent water by volume produces maximum ___(3)___.

Add too much water, however, and those individual bridges merge into a continuous pool, eliminating the surface-tension grip and causing the structure to slump. ___(4)___ this insight sounds trivial, civil engineers actually study wet granular materials closely to predict landslides after heavy rainstorms. Understanding how moisture alters friction between particles helps teams design safer hillside foundations and ___(5)___ vulnerable communities before slopes give way.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-tc-002-1',
        stem: 'Choose the best option for blank (1).',
        choices: [
          { id: 'A', text: 'kept' },
          { id: 'B', text: 'to be kept' },
          { id: 'C', text: 'keeps' },
          { id: 'D', text: 'keeping' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ขยายนาม "the delicate physics" ในความหมายกระทำเอง ("which keeps those towers upright") เมื่อลดรูป Relative Clause (Active) จึงใช้ Present Participle "keeping"',
          distractors: {
            A: 'ผิด — kept เป็นรูป Passive (ถูกทำให้ตั้งอยู่) ซึ่งไม่ตรงความหมาย',
            B: 'ผิด — to be kept เป็น Passive infinitive ไม่เข้าโครงสร้าง',
            C: 'ผิด — keeps เป็นกริยาแท้ ใช้ตรงนี้ไม่ได้เพราะไม่มี relative pronoun (which/that)',
            D: 'ถูกต้อง — Reduced Relative Clause รูป Active (keeping = which keeps)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-002-2',
        stem: 'Choose the best option for blank (2).',
        choices: [
          { id: 'A', text: 'supporting' },
          { id: 'B', text: 'to support' },
          { id: 'C', text: 'supported' },
          { id: 'D', text: 'support' },
        ],
        answer: 'B',
        explanation: {
          summary: 'โครงสร้างมาตรฐานคือ "adjective + enough + to + V.inf" (strong enough to support)',
          distractors: {
            A: 'ผิด — หลัง enough ไม่ตามด้วย V-ing',
            B: 'ถูกต้อง — strong enough to support (แข็งแรงพอที่จะพยุง)',
            C: 'ผิด — ไม่ใช้ V3 หลัง enough',
            D: 'ผิด — ขาดคำว่า to',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-002-3',
        stem: 'Choose the best option for blank (3).',
        choices: [
          { id: 'A', text: 'stable' },
          { id: 'B', text: 'stably' },
          { id: 'C', text: 'stability' },
          { id: 'D', text: 'stabilize' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'หลังคำคุณศัพท์ "maximum" ในตำแหน่งกรรมของกริยา "produces" ต้องเป็นคำนาม (Noun) ซึ่งคือ "stability" (ความมั่นคง/เสถียรภาพ)',
          distractors: {
            A: 'ผิด — stable เป็น Adjective',
            B: 'ผิด — stably เป็น Adverb',
            C: 'ถูกต้อง — stability เป็น Noun ที่เข้ากับ maximum stability',
            D: 'ผิด — stabilize เป็น Verb',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-002-4',
        stem: 'Choose the best option for blank (4).',
        choices: [
          { id: 'A', text: 'Although' },
          { id: 'B', text: 'Because' },
          { id: 'C', text: 'Despite' },
          { id: 'D', text: 'Unless' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคแสดงความขัดแย้งระหว่าง "this insight sounds trivial" (ฟังดูเป็นเรื่องเล็กน้อย) กับการที่วิศวกรโยธานำไปศึกษาทำนายดินถล่มจริง และตามด้วยประโยคเต็ม จึงใช้ "Although"',
          distractors: {
            A: 'ถูกต้อง — Although + S + V แสดงความขัดแย้งชัดเจน',
            B: 'ผิด — Because แสดงเหตุผล ไม่ใช่ความขัดแย้ง',
            C: 'ผิด — Despite ตามด้วยนามวลี ไม่ใช่ประโยคเต็ม',
            D: 'ผิด — Unless แปลว่าเว้นแต่ ไม่ตรงความหมาย',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-002-5',
        stem: 'Choose the best option for blank (5).',
        choices: [
          { id: 'A', text: 'warning' },
          { id: 'B', text: 'warned' },
          { id: 'C', text: 'warn' },
          { id: 'D', text: 'warnings' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'โครงสร้างคู่ขนาน (Parallelism) หลัง "helps teams": "design safer hillside foundations and ___ vulnerable communities" ดังนั้นต้องใช้ V.inf รูปเดียวกับ design คือ "warn"',
          distractors: {
            A: 'ผิด — ไม่ขนานกับ design',
            B: 'ผิด — ไม่ขนานกับ design',
            C: 'ถูกต้อง — ขนานกับกริยาช่อง 1 (design ... and warn ...)',
            D: 'ผิด — เป็นคำนาม ไม่ใช่กริยา',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความเติมคำชุดที่ 2 ทดสอบ Participial Modifier, Adjective + enough + to V, Word Form, Concession Conjunction และ Parallel Structure',
      distractors: {},
    },
    tips: ['เมื่อเจอคำเชื่อม and ให้ย้อนกลับไปดูรูปคำหน้า and เสมอเพื่อล็อกโครงสร้างคู่ขนาน (Parallelism)'],
    tags: ['writing', 'text-completion', 'science'],
    estimatedSeconds: 220,
    source: 'original',
    version: 1,
  },

  // Cloze Passage 3 (5 items)
  {
    id: 'alevel-eng-m1-tc-003',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 4,
    type: 'passage-group',
    stimulus: {
      title: 'Cloze Passage 3: How Music Shapes Memory Recall',
      kind: 'passage',
      body: `Have you ever heard the opening chords of a song from ten years ago and instantly remembered the exact room where you first listened to it? Neuroscientists call this phenomenon "music-evoked autobiographical memory," and recent brain-imaging studies are shedding light on ___(1)___ melodies unlock past experiences so vividly.

Unlike plain spoken facts, which are stored primarily in language-processing regions, music activates a wide network spanning auditory, emotional, and motor circuits simultaneously. Because the hippocampus—the brain region ___(2)___ for indexing personal memories—sits directly adjacent to emotional centers such as the amygdala, an emotionally charged chorus acts like a durable bookmark. Even patients ___(3)___ severe memory decline often recognize songs from their adolescence long after forgetting recent daily events.

Capitalizing on this discovery, several geriatric clinics now build personalized playlists for older adults. Staff members interview relatives to identify tracks popular during each patient's teenage and young-adult years, a period psychologists refer to as the "reminiscence bump." Not only ___(4)___ familiar songs spark lively conversations, but caregivers also report noticeable drops in afternoon agitation. While music therapy cannot reverse neurological conditions, researchers emphasize that its ability to ___(5)___ personal identity makes it an invaluable companion to conventional care.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-m1-tc-003-1',
        stem: 'Choose the best option for blank (1).',
        choices: [
          { id: 'A', text: 'whose' },
          { id: 'B', text: 'which' },
          { id: 'C', text: 'whom' },
          { id: 'D', text: 'why' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'หลังบุพบท "on" เป็น Noun Clause ที่ครบโครงสร้าง Subject + Verb + Object ("melodies unlock past experiences so vividly") และอธิบายเหตุผลว่าทำไมทำนองเพลงจึงปลุกความทรงจำได้ชัด จึงใช้ "why"',
          distractors: {
            A: 'ผิด — whose ต้องตามด้วยคำนามที่แสดงความเป็นเจ้าของ',
            B: 'ผิด — which ใช้เมื่อในอนุประโยคขาดประธานหรือกรรม',
            C: 'ผิด — whom ใช้กับคน',
            D: 'ถูกต้อง — shedding light on why melodies unlock... (ไขความกระจ่างว่าทำไมทำนองเพลงจึง...)',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-003-2',
        stem: 'Choose the best option for blank (2).',
        choices: [
          { id: 'A', text: 'responsible' },
          { id: 'B', text: 'responsibly' },
          { id: 'C', text: 'responsibility' },
          { id: 'D', text: 'respond' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'โครงสร้างลดรูปจาก "the brain region (which is) responsible for indexing..." และบุพบท "for" คู่กับคำคุณศัพท์ "responsible for"',
          distractors: {
            A: 'ถูกต้อง — (which is) responsible for + V-ing (ทำหน้าที่รับผิดชอบในการ...)',
            B: 'ผิด — responsibly เป็น Adverb ไม่ใช้ขยายคำนาม region',
            C: 'ผิด — responsibility เป็น Noun ใช้ซ้อนหลัง region ตรงนี้ไม่ได้',
            D: 'ผิด — respond เป็น Verb และใช้คู่กับ to ไม่ใช่ for',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-003-3',
        stem: 'Choose the best option for blank (3).',
        choices: [
          { id: 'A', text: 'experienced' },
          { id: 'B', text: 'experiencing' },
          { id: 'C', text: 'experience' },
          { id: 'D', text: 'to experience' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ประโยคมีกริยาแท้แล้วคือ "recognize" ดังนั้นส่วนขยาย "patients ___ severe memory decline" ต้องเป็น Participial Phrase รูป Active (who are experiencing) คือ "experiencing"',
          distractors: {
            A: 'ผิด — experienced เป็น Passive/อดีต แต่ผู้ป่วยกำลังเผชิญกับกรรม severe memory decline อยู่ (Active)',
            B: 'ถูกต้อง — Reduced Relative Clause รูป Active (patients experiencing...)',
            C: 'ผิด — ใช้กริยาแท้ซ้อนในประโยคเดียวไม่ได้',
            D: 'ผิด — Infinitive ไม่สื่อความหมายว่ากำลังเผชิญภาวะนี้อยู่',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-003-4',
        stem: 'Choose the best option for blank (4).',
        choices: [
          { id: 'A', text: 'do' },
          { id: 'B', text: 'familiar songs do' },
          { id: 'C', text: 'does' },
          { id: 'D', text: 'are' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคขึ้นต้นด้วยคำปฏิเสธ "Not only" จึงต้องใช้การกลับรูปประธาน–กริยา (Inversion): "Not only + do + familiar songs (พหูพจน์) + spark (V.inf)"',
          distractors: {
            A: 'ถูกต้อง — Inversion กับประธานพหูพจน์ familiar songs และกริยาแท้ spark',
            B: 'ผิด — ซ้ำคำว่า familiar songs ที่มีอยู่แล้วหลังช่องว่างและไม่ได้กลับรูป Inversion',
            C: 'ผิด — does ใช้กับประธานเอกพจน์',
            D: 'ผิด — are ใช้คู่กับกริยาช่อง 1 (spark) ไม่ได้',
          },
        },
      },
      {
        id: 'alevel-eng-m1-tc-003-5',
        stem: 'Choose the best option for blank (5).',
        choices: [
          { id: 'A', text: 'erase' },
          { id: 'B', text: 'prohibit' },
          { id: 'C', text: 'rekindle' },
          { id: 'D', text: 'postpone' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'บริบทกล่าวชื่นชมว่าแม้ดนตรีบำบัดจะรักษาโรคทางระบบประสาทให้หายขาดไม่ได้ แต่ความสามารถในการจุดประกาย/ปลุกตัวตนของผู้ป่วยขึ้นมาใหม่ทำให้เป็นเครื่องมืออันทรงคุณค่า จึงใช้ "rekindle" (จุดประกายขึ้นมาใหม่)',
          distractors: {
            A: 'ผิด — erase (ลบเลือน) ความหมายตรงข้าม',
            B: 'ผิด — prohibit (ห้าม) ไม่เข้าบริบท',
            C: 'ถูกต้อง — rekindle (ปลุก/จุดประกายให้กลับมามีชีวิตชีวาอีกครั้ง)',
            D: 'ผิด — postpone (เลื่อนออกไป) ไม่เข้ากับ personal identity',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความเติมคำระดับยาก (Cloze 3) รวมโครงสร้างเด่นของ A-Level: Noun Clause, Reduced Adjective Phrase, Active Participle, Negative Inversion (Not only + do) และคำศัพท์ระดับสูงในบริบท (rekindle)',
      distractors: {},
    },
    tips: [
      'จำสูตรทอง: เมื่อประโยคขึ้นต้นด้วย Not only, Never, Seldom, Rarely ต้องกลับรูปเป็น Aux + Subject + Verb เสมอ',
    ],
    tags: ['writing', 'text-completion', 'inversion'],
    estimatedSeconds: 240,
    source: 'original',
    version: 1,
  },

  // Paragraph Organization (5 standalone mcq items)
  {
    id: 'alevel-eng-m1-po-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 2,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Once dried, these sheets are pressed together and trimmed into durable notebooks.
(2) In northern Thailand, artisans have long transformed elephant dung into eco-friendly paper.
(3) After boiling the fibers to sterilize them, workers blend the pulp with natural plant dyes and spread it onto mesh screens.
(4) Because elephants digest less than half the grass and bamboo they eat, their waste is rich in intact plant fibers.`,
    choices: [
      { id: 'A', text: '2 - 4 - 3 - 1' },
      { id: 'B', text: '4 - 2 - 1 - 3' },
      { id: 'C', text: '2 - 3 - 4 - 1' },
      { id: 'D', text: '1 - 2 - 4 - 3' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'เรียงจากประโยคเปิด → เหตุผลทางชีววิทยา → ขั้นตอนผลิต → ขั้นตอนสุดท้าย: (2) แนะนำการทำกระดาษจากมูลช้าง → (4) อธิบายว่าทำไมมูลช้างจึงมีเส้นใยพืชมาก (intact plant fibers) → (3) นำเส้นใยนั้น (the fibers) มาต้ม ปั่น ผสมสี และตากบนตะแกรง → (1) เมื่อแห้งแล้ว (Once dried) นำแผ่นกระดาษเหล่านั้นมาอัดทำสมุด',
      distractors: {
        A: 'ถูกต้อง — 2 → 4 → 3 → 1 ลำดับเหตุผลและขั้นตอนต่อเนื่องสมบูรณ์',
        B: 'ผิด — (1) "these sheets" มาก่อนการทำแผ่นกระดาษบนตะแกรงใน (3) ไม่ได้',
        C: 'ผิด — (3) พูดถึง "the fibers" ก่อนที่จะอธิบายที่มาของเส้นใยใน (4)',
        D: 'ผิด — ขึ้นต้นด้วย "Once dried, these sheets" ไม่ได้เพราะยังไม่มีการกล่าวถึงแผ่นกระดาษ',
      },
    },
    tips: [
      'จับคู่โซ่คำอ้างอิง: intact plant fibers (4) → the fibers (3) → mesh screens (3) → Once dried, these sheets (1)',
    ],
    tags: ['writing', 'paragraph-organization', 'process'],
    estimatedSeconds: 70,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-m1-po-002',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Yet researchers found that participants who took a twenty-minute walk outdoors scored significantly higher on idea-generation tests than those who remained seated.
(2) Many office workers assume that staring longer at a computer screen is the fastest way to crack a creative problem.
(3) Consequently, several design firms now schedule brief "walking brainstorms" whenever teams hit a mental roadblock.
(4) Interestingly, the boost persisted even after walkers returned to their desks, suggesting that mild movement refreshes attention rather than merely offering visual novelty.`,
    choices: [
      { id: 'A', text: '1 - 2 - 4 - 3' },
      { id: 'B', text: '2 - 1 - 4 - 3' },
      { id: 'C', text: '2 - 4 - 1 - 3' },
      { id: 'D', text: '3 - 2 - 1 - 4' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'โครงสร้าง ความเชื่อทั่วไป → ข้อค้นพบที่ขัดแย้ง → รายละเอียดเสริม → ผลที่ตามมา: (2) ความเชื่อเดิมของคนทำงาน → (1) Yet นักวิจัยพบว่าการเดิน 20 นาทีช่วยเพิ่มคะแนนคิดสร้างสรรค์ → (4) ที่น่าสนใจคือผลดีนั้น (the boost) ยังคงอยู่หลังกลับมานั่งโต๊ะ → (3) ดังนั้น (Consequently) บริษัทออกแบบจึงจัดเดินระดมสมอง',
      distractors: {
        A: 'ผิด — ขึ้นต้นด้วย Yet ไม่ได้เพราะยังไม่มีประโยคที่ขัดแย้งมาก่อน',
        B: 'ถูกต้อง — 2 → 1 → 4 → 3 เชื่อมโยง Yet, the boost และ Consequently ลงตัวทุกจุด',
        C: 'ผิด — (4) พูดถึง "the boost" ก่อนที่ (1) จะกล่าวถึงผลคะแนนที่สูงขึ้น',
        D: 'ผิด — ขึ้นต้นด้วย Consequently ไม่ได้เพราะเป็นประโยคสรุปผล',
      },
    },
    tips: [
      'มองหาคำเชื่อมบอกลำดับ: ประโยคความเชื่อ (2) → ขัดแย้งด้วย Yet (1) → ขยายด้วย the boost (4) → สรุปด้วย Consequently (3)',
    ],
    tags: ['writing', 'paragraph-organization', 'contrast'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-m1-po-003',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Unlike traditional paper tickets, these smart cards calculate the cheapest daily fare automatically once a rider hits the spending cap.
(2) In 2023, the metropolitan transit authority replaced separate bus and rail passes with a single contactless smart card.
(3) This simplified pricing quickly appealed to occasional travelers who had previously been confused by overlapping zone maps.
(4) Within six months of the rollout, weekend ridership across suburban feeder buses rose by eighteen percent.`,
    choices: [
      { id: 'A', text: '2 - 1 - 3 - 4' },
      { id: 'B', text: '2 - 3 - 1 - 4' },
      { id: 'C', text: '1 - 2 - 3 - 4' },
      { id: 'D', text: '4 - 2 - 1 - 3' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(2) เปิดเรื่องการเปิดตัว contactless smart card → (1) อธิบายคุณสมบัติของบัตรเหล่านี้ (these smart cards) ที่คำนวณค่าโดยสารถูกสุดอัตโนมัติ → (3) ระบบราคาแบบง่ายนี้ (This simplified pricing) ดึงดูดผู้เดินทางขาจร → (4) ผลลัพธ์ภายใน 6 เดือนยอดผู้โดยสารวันหยุดพุ่งขึ้น 18%',
      distractors: {
        A: 'ถูกต้อง — 2 → 1 → 3 → 4 เรียงตามโซ่คำอ้างอิงและลำดับเวลาชัดเจน',
        B: 'ผิด — (3) พูดถึง "This simplified pricing" ก่อนที่ (1) จะอธิบายระบบคำนวณค่าโดยสาร',
        C: 'ผิด — (1) ขึ้นต้นด้วย "these smart cards" โดยยังไม่แนะนำคำนามหลัก',
        D: 'ผิด — (4) พูดถึง "the rollout" ซึ่งต้องตามหลังการเปิดตัวใน (2)',
      },
    },
    tips: [
      'ตามรอยคำชี้เฉพาะ: a single contactless smart card (2) → these smart cards (1) → This simplified pricing (3)',
    ],
    tags: ['writing', 'paragraph-organization', 'cohesion'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-m1-po-004',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 4,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Before anyone could celebrate, however, engineers realized that the mirrors were collecting fine desert dust far faster than anticipated.
(2) Rather than wasting scarce groundwater to wash thousands of glass panels, the team engineered an electrostatic screen that repels dust particles overnight.
(3) When the Helios Solar Farm opened in an arid highland basin, operators projected it would power forty thousand homes.
(4) Within a single windy month, that thin gritty film cut electricity output by nearly a quarter.
(5) Thanks to this waterless innovation, the plant now maintains peak efficiency throughout the dry season.`,
    choices: [
      { id: 'A', text: '3 - 4 - 1 - 2 - 5' },
      { id: 'B', text: '3 - 1 - 4 - 2 - 5' },
      { id: 'C', text: '1 - 3 - 4 - 5 - 2' },
      { id: 'D', text: '3 - 1 - 2 - 4 - 5' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'โครงเรื่อง ปัญหา–ทางแก้ 5 ประโยค: (3) เปิดโรงไฟฟ้าแสงอาทิตย์พร้อมเป้าหมายผลิตไฟ → (1) แต่ก่อนจะฉลอง วิศวกรพบปัญหาฝุ่นทะเลทรายเกาะกระจกเร็วเกินคาด → (4) ภายในเดือนเดียวชั้นฝุ่นนั้น (that thin gritty film) ลดกำลังผลิตไฟลงเกือบ 1 ใน 4 → (2) แทนที่จะใช้น้ำบาดาลหายากล้าง ทีมจึงสร้างแผ่นไฟฟ้าสถิตไล่ฝุ่น → (5) ด้วยนวัตกรรมไร้การใช้น้ำนี้ (this waterless innovation) โรงไฟฟ้าจึงคงประสิทธิภาพสูงสุดได้',
      distractors: {
        A: 'ผิด — (4) พูดถึง "that thin gritty film" ก่อนที่ (1) จะแนะนำเรื่องฝุ่นทะเลทราย',
        B: 'ถูกต้อง — 3 → 1 → 4 → 2 → 5 ครบทุกคู่เชื่อมโยงอย่างแนบเนียน',
        C: 'ผิด — ขึ้นต้นด้วย however ไม่ได้ และ (5) มาก่อนวิธีแก้ปัญหาใน (2) ไม่ได้',
        D: 'ผิด — เอาผลกระทบฝุ่นใน (4) ไปวางหลังวิธีแก้ปัญหาใน (2) ทำให้ขาดคู่เชื่อม (2)→(5)',
      },
    },
    tips: [
      'ประโยค 5 ข้อให้จับคู่หัว–ท้ายก่อน: (3) เปิดเรื่องชัดเจน และ (2) → (5) คู่กันด้วยคำว่า waterless innovation',
    ],
    tags: ['writing', 'paragraph-organization', 'problem-solution'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-m1-po-005',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-mock-1',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 5,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Such rapid adaptation proves that linguistic borrowing is rarely a one-way threat; instead, it reflects how speakers creatively reshape words to fit local needs.
(2) Over time, however, borrowed terms frequently drift far from their original meanings once they enter everyday speech.
(3) Languages have always absorbed vocabulary from neighboring cultures through trade, migration, and diplomacy.
(4) In Japanese, for instance, the loanword "manshon"—drawn from the English "mansion"—simply refers to a modern concrete apartment rather than a sprawling estate.
(5) Similarly, the English word "anime" narrows a broader Japanese term for all animation to describe works specifically produced in Japan.`,
    choices: [
      { id: 'A', text: '3 - 2 - 4 - 5 - 1' },
      { id: 'B', text: '3 - 4 - 5 - 2 - 1' },
      { id: 'C', text: '2 - 3 - 4 - 5 - 1' },
      { id: 'D', text: '3 - 2 - 5 - 4 - 1' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'โครงสร้าง ประโยคหลัก → ข้อยกเว้น/ความเปลี่ยนแปลง → ตัวอย่างที่ 1 → ตัวอย่างคู่ขนานที่ 2 → สรุป: (3) เปิดเรื่องกว้างเรื่องการยืมคำข้ามภาษา → (2) however คำยืมมักเปลี่ยนความหมายไปจากเดิม → (4) for instance ยกตัวอย่างแรกคำว่า manshon ในภาษาญี่ปุ่น → (5) Similarly ยกตัวอย่างที่สองที่คู่ขนานกันคือคำว่า anime ในภาษาอังกฤษ → (1) Such rapid adaptation สรุปปิดย่อหน้า',
      distractors: {
        A: 'ถูกต้อง — 3 → 2 → 4 → 5 → 1 ลำดับตัวอย่าง for instance ก่อน Similarly ถูกต้องสมบูรณ์',
        B: 'ผิด — ยกตัวอย่างการเปลี่ยนความหมาย (4, 5) ก่อนที่จะตั้งประเด็นใน (2)',
        C: 'ผิด — ขึ้นต้นด้วย Over time, however ไม่ได้',
        D: 'ผิด — เอา Similarly (5) มาก่อนตัวอย่างแรก for instance (4) ผิดหลักลำดับคำเชื่อม',
      },
    },
    tips: [
      'จำลำดับคำเชื่อมยกตัวอย่าง: ประเด็นหลัก → for instance / for example → Similarly / Likewise → Such + นามสรุป',
    ],
    tags: ['writing', 'paragraph-organization', 'linguistics'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
];
