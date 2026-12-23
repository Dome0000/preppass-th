import type { Question } from '../../../lib/schema';

export const practiceTextCompletion: Question[] = [
  {
    id: 'tgat1-p-tc-001',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 1,
    type: 'mcq',
    stem: 'The collection of antique botanical illustrations __________ carefully preserved in the university archive since 1985.',
    choices: [
      { id: 'A', text: 'have been' },
      { id: 'B', text: 'are being' },
      { id: 'C', text: 'has been' },
      { id: 'D', text: 'were' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'ประธานหลักของประโยคคือ "The collection" (เอกพจน์) ไม่ใช่ "illustrations" ที่อยู่ในบุพบทวลี และมีคำบอกเวลา "since 1985" จึงต้องใช้ Present Perfect Passive เอกพจน์คือ "has been"',
      distractors: {
        A: 'ผิดพจน์ — have been ใช้กับประธานพหูพจน์',
        B: 'ผิด Tense — Present Continuous ใช้กับเหตุการณ์ที่กำลังเกิดตอนนี้ ไม่เข้ากับ since 1985',
        C: 'ถูกต้อง — has been preserved สอดคล้องทั้งประธานเอกพจน์ (The collection) และ since 1985',
        D: 'ผิดทั้งพจน์และ Tense — were เป็นพหูพจน์อดีต ไม่เข้ากับ since 1985',
      },
    },
    tips: ['ตัดกลุ่มคำบุพบท (of + คำนาม) ออกก่อนเสมอ เพื่อหาประธานตัวจริงหน้ากริยา'],
    tags: ['grammar', 'subject-verb-agreement', 'tense'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-tc-002',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 2,
    type: 'mcq',
    stem: '__________ the heavy afternoon downpour, more than two hundred runners completed the charity fun run.',
    choices: [
      { id: 'A', text: 'Despite' },
      { id: 'B', text: 'Although' },
      { id: 'C', text: 'Because' },
      { id: 'D', text: 'However' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'ข้อความสองส่วนขัดแย้งกัน (ฝนตกหนัก vs นักวิ่งกว่าสองร้อยคนวิ่งเข้าเส้นชัย) และหลังช่องว่างเป็นนามวลี ("the heavy afternoon downpour") ไม่ใช่ประโยค จึงต้องใช้บุพบทเชื่อมความขัดแย้งคือ "Despite"',
      distractors: {
        A: 'ถูกต้อง — Despite + นามวลี แปลว่า "ทั้งๆ ที่..." ตรงทั้งความหมายและโครงสร้าง',
        B: 'ผิดโครงสร้าง — Although ต้องตามด้วยประโยคสมบูรณ์ (S + V)',
        C: 'ผิดทั้งความหมายและโครงสร้าง — Because บอกเหตุผลและต้องตามด้วย S + V',
        D: 'ผิดโครงสร้าง — However เป็น Adverb เชื่อมประโยค ใช้ตามด้วยนามวลีโดยตรงไม่ได้',
      },
    },
    tips: [
      'เช็กคำหลังช่องว่างทุกครั้ง: นามวลีใช้ Despite / In spite of, ประโยค (S+V) ใช้ Although / Even though',
    ],
    tags: ['grammar', 'connectors'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-tc-003',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 3,
    type: 'mcq',
    stem: '__________ more than a century ago, the teak railway bridge still carries regional commuter trains safely every day.',
    choices: [
      { id: 'A', text: 'Building' },
      { id: 'B', text: 'To build' },
      { id: 'C', text: 'Having built' },
      { id: 'D', text: 'Built' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ประธานของประโยคหลักคือ "the teak railway bridge" (สะพานไม้สัก) ซึ่งเป็นผู้ถูกสร้าง (Passive) เมื่อกว่าหนึ่งศตวรรษก่อน จึงลดรูปอนุประโยคด้วย Past Participle (V.3) คือ "Built"',
      distractors: {
        A: 'Building (V.ing) เป็นรูป Active จะแปลว่าสะพานเป็นผู้สร้างเอง ซึ่งผิดความหมาย',
        B: 'To build บอกวัตถุประสงค์ ไม่เข้ากับคำบอกเวลา "more than a century ago"',
        C: 'Having built เป็น Active Perfect Participle แปลว่าสะพานสร้างบางอย่างเสร็จแล้ว ผิดความหมาย',
        D: 'ถูกต้อง — Built (ลดรูปจาก Which was built) แสดงความหมายถูกสร้างในอดีต',
      },
    },
    tips: [
      'เมื่อเจอ Participial Phrase ต้นประโยค ให้ดึงประธานหลังคอมมามาตรวจว่า "ทำเอง (V.ing)" หรือ "ถูกทำ (V.3)"',
    ],
    tags: ['grammar', 'participles'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-tc-004',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 3,
    type: 'mcq',
    stem: 'After reviewing the student survey, the school committee decided to __________ a reusable cup program in the cafeteria.',
    choices: [
      { id: 'A', text: 'imply' },
      { id: 'B', text: 'implement' },
      { id: 'C', text: 'impress' },
      { id: 'D', text: 'imitate' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'บริบทกล่าวถึงคณะกรรมการโรงเรียนตัดสินใจ "นำโครงการแก้วใช้ซ้ำไปปฏิบัติจริง" ในโรงอาหาร คำกริยาที่ใช้คู่กับ program / policy คือ "implement"',
      distractors: {
        A: 'imply แปลว่าบอกเป็นนัย ไม่เข้ากับโครงการในโรงอาหาร',
        B: 'ถูกต้อง — implement a program แปลว่านำโครงการไปดำเนินการจริง เป็นคำที่ใช้คู่กันตามธรรมชาติ (Collocation)',
        C: 'impress แปลว่าทำให้ประทับใจ ใช้กับคน ไม่ใช่การเริ่มโครงการ',
        D: 'imitate แปลว่าเลียนแบบ ไม่ตรงกับเจตนาของประโยค',
      },
    },
    tips: [
      'ฝึกจำคำคู่ (Collocations) ที่ออก TGAT1 บ่อย เช่น implement a policy/program, conduct a survey, address an issue',
    ],
    tags: ['vocabulary', 'collocations'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-tc-005',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 4,
    type: 'mcq',
    stem: '__________ the coastal sensors detected the rising tide ten minutes earlier, the harbor crew would have moved all fishing boats to safety.',
    choices: [
      { id: 'A', text: 'Should' },
      { id: 'B', text: 'Were' },
      { id: 'C', text: 'If' },
      { id: 'D', text: 'Had' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ประโยคหลักใช้ "would have moved" (If-clause Type 3: เหตุการณ์ตรงข้ามความจริงในอดีต) และอนุประโยคหน้ามีกริยา "detected" (V.3) อยู่แล้ว จึงต้องใช้รูป Inversion ตัด If โดยนำ "Had" มาไว้หน้าประธาน',
      distractors: {
        A: 'Should ใช้กับ Inversion Type 1 (ตามด้วย V.inf เช่น Should sensors detect...)',
        B: 'Were ใช้กับ Inversion Type 2 (ตามด้วย to V.inf หรือคำคุณศัพท์/นาม)',
        C: 'หากใช้ If จะขาดกริยาช่วย had หน้า detected (ต้องเป็น If the coastal sensors had detected...)',
        D: 'ถูกต้อง — Had + S + V.3 เป็นรูปละ If ของ Conditional Type 3 สอดคล้องกับ would have moved',
      },
    },
    tips: [
      'จำสูตร Inversion ของ If-clause ทั้ง 3 แบบ: Type 1 = Should + S + V1, Type 2 = Were + S + to V1, Type 3 = Had + S + V3',
    ],
    tags: ['grammar', 'conditionals', 'inversion'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-tc-006',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 2,
    type: 'passage-group',
    stimulus: {
      title: 'Why Night Markets Thrive Across Southeast Asia',
      kind: 'passage',
      body: 'As daytime heat fades into evening, open-air night markets come alive across Southeast Asian cities. For decades, these bustling streets __(1)__ far more than convenient places to buy affordable street food or handmade crafts. They function as vibrant community hubs __(2)__ neighbors, students, and travelers gather to share meals and unwind.\n\nUnlike enclosed shopping malls, night markets allow small vendors to start businesses __(3)__ paying high monthly rent. Many popular local brands actually began as a single folding table under a string of warm lightbulbs. Because menus and displays can change __(4)__ from week to week, vendors quickly adapt to seasonal ingredients and customer feedback. Today, municipal planners increasingly recognize that supporting clean, walkable night markets helps __(5)__ both local tourism and neighborhood livelihoods.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-tc-006-1',
        stem: 'Which option best completes blank (1)?',
        choices: [
          { id: 'A', text: 'will serve as' },
          { id: 'B', text: 'have served as' },
          { id: 'C', text: 'are serving as' },
          { id: 'D', text: 'were served as' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'มีคำบอกเวลา "For decades" แสดงความต่อเนื่องตั้งแต่อดีตจนถึงปัจจุบัน และประธาน "these bustling streets" เป็นพหูพจน์ จึงใช้ Present Perfect "have served as"',
          distractors: {
            A: 'ผิด Tense — will serve เป็นอนาคต ไม่เข้ากับ For decades',
            B: 'ถูกต้อง — have served as สอดคล้องกับ For decades และประธานพหูพจน์',
            C: 'ผิด Tense — Present Continuous ใช้กับสิ่งที่เกิดเฉพาะชั่วคราวตอนนี้',
            D: 'ผิด Voice และ Tense — serve as ใช้รูป Active ไม่ใช่ Passive',
          },
        },
      },
      {
        id: 'tgat1-p-tc-006-2',
        stem: 'Which option best completes blank (2)?',
        choices: [
          { id: 'A', text: 'which' },
          { id: 'B', text: 'whom' },
          { id: 'C', text: 'where' },
          { id: 'D', text: 'whose' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'คำนามข้างหน้าคือ "community hubs" (สถานที่) และประโยคข้างหลัง "neighbors, students, and travelers gather..." สมบูรณ์แล้ว (ขาดเพียงคำบอกสถานที่ว่า "ที่ซึ่ง") จึงใช้ Relative Adverb "where"',
          distractors: {
            A: 'which ต้องใช้เมื่ออนุประโยคหลังขาดประธานหรือกรรม (หากจะใช้ต้องเป็น in which)',
            B: 'whom ใช้แทนคนที่เป็นกรรม',
            C: 'ถูกต้อง — where (= in which) ขยายสถานที่ community hubs ได้อย่างสมบูรณ์',
            D: 'whose ใช้แสดงความเป็นเจ้าของ ต้องตามด้วยคำนามทันที',
          },
        },
      },
      {
        id: 'tgat1-p-tc-006-3',
        stem: 'Which option best completes blank (3)?',
        choices: [
          { id: 'A', text: 'without' },
          { id: 'B', text: 'unless' },
          { id: 'C', text: 'between' },
          { id: 'D', text: 'during' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประโยคเปรียบเทียบตลาดกลางคืนกับห้างสรรพสินค้า ("Unlike enclosed shopping malls") ตลาดกลางคืนช่วยให้ร้านเล็กๆ เริ่มกิจการได้ "โดยไม่ต้อง" จ่ายค่าเช่ารายเดือนแพงๆ และหลังช่องว่างเป็น V.ing (paying)',
          distractors: {
            A: 'ถูกต้อง — without + V.ing แปลว่า "โดยไม่ต้อง..." ตรงทั้งความหมายและไวยากรณ์',
            B: 'unless เป็นคำสันธาน แปลว่า "เว้นแต่ว่า" ต้องตามด้วยประโยคหรืออนุประโยคเงื่อนไข',
            C: 'between แปลว่าระหว่าง ไม่เข้ากับความหมาย',
            D: 'during แปลว่าระหว่างช่วงเวลา และปกติตามด้วยคำนามไม่ใช่ V.ing',
          },
        },
      },
      {
        id: 'tgat1-p-tc-006-4',
        stem: 'Which option best completes blank (4)?',
        choices: [
          { id: 'A', text: 'flexibility' },
          { id: 'B', text: 'flexible' },
          { id: 'C', text: 'flex' },
          { id: 'D', text: 'flexibly' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ตำแหน่งนี้ขยายคำกริยา "can change" ว่าสามารถปรับเปลี่ยนได้อย่างยืดหยุ่น จึงต้องใช้คำกริยาวิเศษณ์ (Adverb) คือ "flexibly"',
          distractors: {
            A: 'flexibility เป็นคำนาม ใช้ขยายกริยา change ไม่ได้',
            B: 'flexible เป็นคำคุณศัพท์ ใช้ขยายคำนาม ไม่ใช่กริยา change',
            C: 'flex เป็นคำกริยา (งอ/ยืดหยุ่นกล้ามเนื้อ) ผิดหน้าที่คำ',
            D: 'ถูกต้อง — flexibly (Adv.) ขยายกริยา change ได้ถูกต้องตามหลัก Part of Speech',
          },
        },
      },
      {
        id: 'tgat1-p-tc-006-5',
        stem: 'Which option best completes blank (5)?',
        choices: [
          { id: 'A', text: 'eliminate' },
          { id: 'B', text: 'sustain' },
          { id: 'C', text: 'postpone' },
          { id: 'D', text: 'interrupt' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'บริบทเชิงบวกกล่าวว่านักผังเมืองสนับสนุนตลาดกลางคืนที่สะอาดและเดินสะดวก เพื่อช่วย "หล่อเลี้ยง/ส่งเสริมให้ยั่งยืน" ทั้งการท่องเที่ยวและปากท้องคนในชุมชน',
          distractors: {
            A: 'eliminate แปลว่ากำจัด ขัดกับเจตนาสนับสนุน',
            B: 'ถูกต้อง — sustain แปลว่าค้ำจุน/ทำให้ยั่งยืน เข้ากับ tourism และ livelihoods อย่างยิ่ง',
            C: 'postpone แปลว่าเลื่อนออกไป ไม่ตรงบริบท',
            D: 'interrupt แปลว่าขัดจังหวะ ความหมายเชิงลบไม่เข้ากับประโยค',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความ Cloze ระดับพื้นฐานถึงกลางจะผสมผสาน Tense, Relative Clause, Preposition, Part of Speech และ Vocabulary ในบริบทอย่างละ 1 ข้อ',
      distractors: {},
    },
    tips: ['ก่อนเลือกคำใน Cloze ให้อ่านทั้งประโยคตั้งแต่ต้นจนจบจุดฟูลสตอป เพื่อดูโครงสร้างและโทนความหมายบวก/ลบ'],
    tags: ['cloze', 'grammar', 'culture'],
    estimatedSeconds: 210,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat1-p-tc-007',
    exam: 'tgat1',
    pool: 'practice',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'grammar-vocab-cloze',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Designing Quieter Streets for Pedestrians',
      kind: 'passage',
      body: 'Urban noise from constant traffic is often treated as an unavoidable price of modern city life. __(1)__, recent studies in acoustic planning show that small street-level changes can lower perceived noise significantly without closing main roads. Planting layered hedges along sidewalks, for instance, __(2)__ as a visual barrier that softens harsh engine sounds and makes walking feel calmer.\n\nEqually effective is resurfacing worn asphalt with porous materials __(3)__ to absorb tire vibration. In neighborhoods where schools and clinics sit close to busy avenues, city councils have also lowered speed limits to 30 kilometers per hour. Not only does slower traffic cut engine roar, but it also reduces accident severity by more than half. Ultimately, quieter streets are not merely a luxury; they are a __(4)__ investment in public health, helping residents sleep better and focus more __(5)__ during the day.',
    },
    subQuestions: [
      {
        id: 'tgat1-p-tc-007-1',
        stem: 'Which option best completes blank (1)?',
        choices: [
          { id: 'A', text: 'Therefore' },
          { id: 'B', text: 'Likewise' },
          { id: 'C', text: 'Nevertheless' },
          { id: 'D', text: 'Furthermore' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคแรกบอกว่าเสียงจราจรมักถูกมองว่าหลีกเลี่ยงไม่ได้ แต่ประโยคที่สองหักมุมว่างานวิจัยชี้ว่าปรับเล็กน้อยก็ลดเสียงได้มาก จึงต้องใช้คำเชื่อมแสดงความขัดแย้ง',
          distractors: {
            A: 'Therefore ใช้เชื่อมผลลัพธ์ ไม่ตรงกับความขัดแย้ง',
            B: 'Likewise แปลว่าในทำนองเดียวกัน ใช้เสริมเรื่องที่เหมือนกัน',
            C: 'ถูกต้อง — Nevertheless แปลว่า "อย่างไรก็ตาม" เชื่อมประโยคที่หักล้างความเชื่อเดิมได้อย่างแม่นยำ',
            D: 'Furthermore ใช้เพิ่มข้อมูลในทิศทางเดียวกัน',
          },
        },
      },
      {
        id: 'tgat1-p-tc-007-2',
        stem: 'Which option best completes blank (2)?',
        choices: [
          { id: 'A', text: 'acts' },
          { id: 'B', text: 'act' },
          { id: 'C', text: 'acting' },
          { id: 'D', text: 'to act' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ประธานของประโยคคือ Gerund Phrase "Planting layered hedges along sidewalks" ซึ่งถือเป็นประธานเอกพจน์เสมอ (การปลูกพุ่มไม้หลายชั้น) และประโยคยังขาดกริยาแท้ จึงต้องใช้ "acts"',
          distractors: {
            A: 'ถูกต้อง — Gerund Phrase เป็นประธานเอกพจน์ กริยาแท้ใน Present Simple จึงเติม -s เป็น acts',
            B: 'ผิดพจน์ — หลอกให้มองคำว่า hedges หรือ sidewalks เป็นประธานพหูพจน์',
            C: 'เป็นแค่ Participle ทำให้ประโยคขาดกริยาแท้',
            D: 'เป็น Infinitive ทำให้ประโยคขาดกริยาแท้',
          },
        },
      },
      {
        id: 'tgat1-p-tc-007-3',
        stem: 'Which option best completes blank (3)?',
        choices: [
          { id: 'A', text: 'designing' },
          { id: 'B', text: 'design' },
          { id: 'C', text: 'designs' },
          { id: 'D', text: 'designed' },
        ],
        answer: 'D',
        explanation: {
          summary:
            'ขยายคำนาม "porous materials" (วัสดุที่มีรูพรุน) ซึ่ง "ถูกออกแบบมา" เพื่อดูดซับแรงสั่นสะเทือนของยาง จึงใช้ Past Participle (Passive Reduced Relative Clause) คือ "designed"',
          distractors: {
            A: 'designing เป็น Active แปลว่าวัสดุเป็นคนออกแบบเอง ผิดความหมาย',
            B: 'design เป็นกริยาช่อง 1 ไม่สามารถนำมาซ้อนหลังคำนามโดยไม่มีคำเชื่อมได้',
            C: 'designs เป็นกริยาแท้เอกพจน์ ผิดทั้งพจน์และโครงสร้างประโยค',
            D: 'ถูกต้อง — designed (ลดรูปจาก which are designed) แปลว่าที่ถูกออกแบบมาเพื่อ...',
          },
        },
      },
      {
        id: 'tgat1-p-tc-007-4',
        stem: 'Which option best completes blank (4)?',
        choices: [
          { id: 'A', text: 'practically' },
          { id: 'B', text: 'practical' },
          { id: 'C', text: 'practice' },
          { id: 'D', text: 'practitioner' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ตำแหน่งอยู่ระหว่างคำนำหน้านาม "a" และคำนาม "investment" จึงต้องเติมคำคุณศัพท์ (Adjective) เพื่อขยาย investment',
          distractors: {
            A: 'practically เป็นคำกริยาวิเศษณ์ (Adv.) ไม่ใช้วางขยายคำนามโดยตรงในตำแหน่งนี้',
            B: 'ถูกต้อง — practical (Adj.) แปลว่าที่ใช้งานได้จริง/คุ้มค่าในทางปฏิบัติ ขยาย investment',
            C: 'practice เป็นคำนามหรือกริยา ไม่ได้สื่อความหมายคุณศัพท์ว่าคุ้มค่าใช้งานได้จริง',
            D: 'practitioner แปลว่าผู้ประกอบวิชาชีพ เป็นคำนามคน ไม่เข้ากับบริบท',
          },
        },
      },
      {
        id: 'tgat1-p-tc-007-5',
        stem: 'Which option best completes blank (5)?',
        choices: [
          { id: 'A', text: 'nervously' },
          { id: 'B', text: 'carelessly' },
          { id: 'C', text: 'consistently' },
          { id: 'D', text: 'rarely' },
        ],
        answer: 'C',
        explanation: {
          summary:
            'ประโยคกล่าวถึงประโยชน์ของถนนที่เงียบสงบต่อสุขภาพ คือช่วยให้นอนหลับดีขึ้นและมีสมาธิจดจ่อได้ "อย่างสม่ำเสมอ/ต่อเนื่อง" ในตอนกลางวัน',
          distractors: {
            A: 'nervously แปลว่าอย่างประหม่า เป็นความหมายเชิงลบขัดกับบริบท',
            B: 'carelessly แปลว่าอย่างสะเพร่า ขัดกับประโยชน์ด้านสุขภาพ',
            C: 'ถูกต้อง — consistently แปลว่าอย่างสม่ำเสมอ สอดคล้องกับ focus more ... during the day',
            D: 'rarely แปลว่าแทบจะไม่ ใช้คู่กับ more ไม่ได้และขัดความหมาย',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความ Cloze ระดับกลางมักวัดจุดที่นักเรียนพลาดบ่อยคือ Gerund เป็นประธานเอกพจน์ (Planting... acts) และ Reduced Relative Clause แบบ Passive (materials designed to...)',
      distractors: {},
    },
    tips: [
      'หากประโยคขึ้นต้นด้วย V.ing (Gerund) ให้ถือว่าประธานคือ "การกระทำนั้น" ซึ่งนับเป็นเอกพจน์เสมอ ไม่ว่าจะมีคำนามพหูพจน์ตามมากี่คำก็ตาม',
    ],
    tags: ['cloze', 'grammar', 'urban-design'],
    estimatedSeconds: 230,
    source: 'original',
    version: 1,
  },
];
