import type { ExamContentPack } from '../../data/registry';
import type { Question } from '../../lib/schema';
import { alevelEngLessons } from './lessons';

const practice: Question[] = [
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
            B: 'ไม่เข้าบริบทร้านซ่อมจักรยาน',
            C: 'กล่าวหาช่างซึ่งขัดกับบทสนทนาที่สุภาพ',
            D: 'ออกนอกประเด็นและไม่เชื่อมกับคำตอบของช่าง',
          },
        },
      },
      {
        id: 'alevel-eng-p-sc-001-2',
        stem: 'Choose the most appropriate expression for blank (2).',
        choices: [
          { id: 'A', text: 'Would you mind if I came back right before then?' },
          { id: 'B', text: 'Are you planning to cancel my science lab?' },
          { id: 'C', text: 'How many bicycles are parked outside right now?' },
          { id: 'D', text: 'I refuse to wear any safety gear while cycling.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ช่างตอบว่า "No problem at all. You can... pick everything up at quarter to ten." จึงต้องเป็นการขออนุญาตอย่างสุภาพว่าจะกลับมารับก่อนสิบโมง',
          distractors: {
            A: 'ถูกต้อง — ใช้รูปสุภาพ Would you mind if I... และรับกับคำตอบ No problem at all',
            B: 'ไม่สมเหตุสมผลที่ช่างจะยกเลิกคาบแล็บ',
            C: 'ไม่เกี่ยวกับการนัดรับจักรยาน',
            D: 'ขัดกับประโยคถัดไปที่พูดถึงหมวกกันน็อก',
          },
        },
      },
    ],
    explanation: {
      summary: 'อ่านคำตอบของคู่สนทนาหลังช่องว่างทุกครั้งเพื่อจับคำใบ้เรื่องเวลา ความสุภาพ และจุดประสงค์',
      distractors: {},
    },
    tips: ['ในบทสนทนา A-Level ให้สังเกตคีย์เวิร์ดในประโยคถัดไป เช่น fifteen minutes หรือ No problem'],
    tags: ['dialogue', 'speaking'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-ad-002',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'advertisement',
    topic: 'Advertisement Reading',
    subtopic: 'eng-ad',
    difficulty: 2,
    type: 'mcq',
    stem: 'Read the notice: "GREENLEAF NIGHT MARKET — Every Friday & Saturday, 5:00 PM–10:00 PM. Bring a reusable container and receive 15% off at all participating food stalls. Free shuttle buses depart from Central Station every 20 minutes."\n\nHow can visitors qualify for the 15% discount?',
    choices: [
      { id: 'A', text: 'By arriving on the free shuttle bus from Central Station' },
      { id: 'B', text: 'By bringing their own reusable food container' },
      { id: 'C', text: 'By visiting the market before 5:00 PM on Sunday' },
      { id: 'D', text: 'By registering online as a food stall vendor' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ประกาศระบุชัดเจนว่า "Bring a reusable container and receive 15% off at all participating food stalls."',
      distractors: {
        A: 'รถรับส่งฟรีเป็นบริการแยก ไม่ใช่เงื่อนไขส่วนลด',
        B: 'ถูกต้อง — นำภาชนะใช้ซ้ำมาเองเพื่อรับส่วนลด 15%',
        C: 'ตลาดเปิดศุกร์–เสาร์ ไม่ใช่วันอาทิตย์ และเปิด 17:00 น.',
        D: 'ไม่ได้ระบุเงื่อนไขการลงทะเบียนผู้ขาย',
      },
    },
    tips: ['สแกนหาคำสำคัญ "15%" หรือ "discount" ในประกาศเพื่อตอบอย่างรวดเร็ว'],
    tags: ['reading', 'advertisement'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-vis-003',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Reading',
    subtopic: 'eng-visual',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'According to the chart showing weekly commuter choices at Riverside District, which statement is TRUE?',
    figureSvg:
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 190" width="360" height="190"><rect width="360" height="190" rx="12" fill="#F8FAFC" stroke="#CBD5E1"/><text x="180" y="24" text-anchor="middle" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0F172A">Riverside District Commute Mode (%)</text><rect x="45" y="60" width="52" height="90" rx="4" fill="#0284C7"/><text x="71" y="54" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">45%</text><text x="71" y="168" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Rail</text><rect x="122" y="100" width="52" height="50" rx="4" fill="#0EA5E9"/><text x="148" y="94" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">25%</text><text x="148" y="168" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Bus</text><rect x="199" y="114" width="52" height="36" rx="4" fill="#38BDF8"/><text x="225" y="108" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">18%</text><text x="225" y="168" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Car</text><rect x="276" y="126" width="52" height="24" rx="4" fill="#7DD3FC"/><text x="302" y="120" text-anchor="middle" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0369A1">12%</text><text x="302" y="168" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#334155">Bike</text></svg>',
    figureAltTh:
      'กราฟแท่งแสดงสัดส่วนการเดินทางในย่าน Riverside District: รถไฟฟ้า 45%, รถประจำทาง 25%, รถยนต์ส่วนตัว 18%, จักรยาน 12%',
    choices: [
      { id: 'A', text: 'More than two-thirds of commuters travel by rail or bus combined.' },
      { id: 'B', text: 'Cars are used more frequently than public buses.' },
      { id: 'C', text: 'Cycling accounts for exactly one-quarter of all commutes.' },
      { id: 'D', text: 'Rail and car commuters together make up less than half the total.' },
    ],
    answer: 'A',
    explanation: {
      summary: 'รถไฟฟ้า (45%) รวมกับรถประจำทาง (25%) เท่ากับ 70% ซึ่งมากกว่าสองในสาม (66.7%) อย่างชัดเจน',
      distractors: {
        A: 'ถูกต้อง — $45\\% + 25\\% = 70\\% > 66.7\\%$',
        B: 'ผิด — รถยนต์ 18% น้อยกว่ารถประจำทาง 25%',
        C: 'ผิด — จักรยานมีเพียง 12% ไม่ใช่ 25% (one-quarter)',
        D: 'ผิด — รถไฟฟ้า + รถยนต์ = 63% ซึ่งมากกว่าครึ่งหนึ่ง',
      },
    },
    tips: ['แปลงสำนวนสัดส่วนให้เร็ว: one-quarter = 25%, two-thirds ≈ 66.7%, half = 50%'],
    tags: ['visual-reading', 'chart'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },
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
      { id: 'B', text: 'where' },
      { id: 'C', text: 'whom' },
      { id: 'D', text: 'whose' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'คำนามข้างหน้าคือ "a neighborhood hub" (สถานที่) และอนุประโยคข้างหลังมีประธานและกรรมครบถ้วน ("residents swap surplus herbs") จึงต้องใช้ relative adverb "where"',
      distractors: {
        A: 'which ต้องตามด้วยประโยคที่ขาดประธานหรือกรรม (หรือใช้ in which)',
        B: 'ถูกต้อง — where ทำหน้าที่แทน in which ขยายสถานที่ neighborhood hub',
        C: 'whom ใช้กับบุคคลที่เป็นกรรม',
        D: 'whose ใช้แสดงความเป็นเจ้าของและต้องตามด้วยคำนามทันที',
      },
    },
    tips: ['หลังช่องว่างครบ Subject + Verb + Object และขยายสถานที่ → เลือก where'],
    tags: ['writing', 'grammar', 'relative-clauses'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-005',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 4,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) As a result, coastal towns have begun restoring mangrove belts as a natural buffer.
(2) Rising sea temperatures have intensified seasonal storms along tropical coastlines.
(3) In addition to absorbing wave energy, these roots create nurseries for juvenile fish.
(4) Stronger waves erode unprotected beaches and threaten nearby homes.`,
    choices: [
      { id: 'A', text: '1 - 2 - 4 - 3' },
      { id: 'B', text: '2 - 4 - 1 - 3' },
      { id: 'C', text: '2 - 1 - 3 - 4' },
      { id: 'D', text: '4 - 2 - 1 - 3' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'เรียงตามเหตุ→ผล→ทางแก้→ประโยชน์เสริม: (2) อุณหภูมิน้ำทะเลสูงทำให้พายุแรงขึ้น → (4) คลื่นแรงกัดเซาะชายฝั่ง → (1) ด้วยเหตุนี้จึงฟื้นฟูป่าชายเลน (mangrove belts) → (3) นอกจากซับแรงคลื่นแล้ว รากเหล่านี้ (these roots) ยังเป็นแหล่งอนุบาลลูกปลา',
      distractors: {
        A: 'ขึ้นต้นด้วย As a result ไม่ได้เพราะยังไม่มีเหตุมาก่อน',
        B: 'ถูกต้อง — 2 → 4 → 1 → 3 เชื่อมโยงเหตุผลและคำอ้างอิง these roots สมบูรณ์',
        C: 'เอา (4) ไว้ท้ายสุดทำให้ขัดลำดับเหตุผลและตัดตอนจาก (2)',
        D: 'Stronger waves ใน (4) ควรตามหลังพายุแรงขึ้นใน (2)',
      },
    },
    tips: ['สังเกตคู่เชื่อม "mangrove belts" ใน (1) → "these roots" ใน (3) จะตัดตัวเลือกผิดได้ทันที'],
    tags: ['writing', 'paragraph-organization'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
];

const mock1Questions: Question[] = [
  {
    id: 'alevel-eng-s1-sc-000',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-seed-1',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    subtopic: 'eng-short-dialogue',
    difficulty: 2,
    type: 'mcq',
    stem: 'Read the short dialogue:\nA: "I heard the science museum is hosting an astronomy night this Friday. Are you planning to go?"\nB: "_______ I have to finish my group presentation before midnight."',
    choices: [
      { id: 'A', text: 'Count me in! I will bring my telescope right away.' },
      { id: 'B', text: 'I wish I could, but my schedule is packed.' },
      { id: 'C', text: 'The museum closed permanently last summer.' },
      { id: 'D', text: 'Why did you forget to invite the physics teacher?' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ประโยคถัดไปของ B ระบุเหตุผลที่ไปไม่ได้ ("I have to finish my group presentation before midnight.") จึงต้องตอบปฏิเสธอย่างสุภาพด้วย "I wish I could, but my schedule is packed."',
      distractors: {
        A: 'ตอบตกลงซึ่งขัดกับเหตุผลข้างหลังที่ต้องทำงานกลุ่มให้เสร็จก่อนเที่ยงคืน',
        B: 'ถูกต้อง — ปฏิเสธอย่างสุภาพและรับกับเหตุผลเรื่องตารางงานแน่น',
        C: 'ขัดกับข้อมูลที่เพิ่งแจ้งว่าพิพิธภัณฑ์จัดงานวันศุกร์นี้',
        D: 'เปลี่ยนประเด็นไม่ตอบคำถามของ A',
      },
    },
    tips: ['ประโยคให้เหตุผลข้างหลัง ("I have to...") มักเป็นสัญญาณของการตอบปฏิเสธอย่างสุภาพ'],
    tags: ['speaking', 'dialogue'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-s1-art-001',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-seed-1',
    part: 'reading',
    section: 'general-article',
    topic: 'General Article',
    subtopic: 'eng-article',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'Why Night Skies Matter for Pollinators',
      kind: 'passage',
      body: `While honeybees and butterflies attract most public attention during daylight hours, nocturnal pollinators such as hawkmoths play an equally vital role in wildflower reproduction. Recent field trials across northern meadows revealed that plots illuminated by bright streetlamps experienced nearly sixty percent fewer nighttime pollinator visits than dark control plots.

Interestingly, the disruption did not end at sunrise. Because fewer flowers were pollinated overnight, those same meadows produced noticeably fewer seeds over the summer, reducing food availability even for daytime insects. Ecologists suggest that simple steps—such as shielding outdoor fixtures so light points downward and switching to warmer amber bulbs—can preserve human safety without dimming the ecological night shift.`,
    },
    subQuestions: [
      {
        id: 'alevel-eng-s1-art-001-1',
        stem: 'What is the main finding of the meadow field trials described in the passage?',
        choices: [
          { id: 'A', text: 'Artificial night lighting sharply reduces nocturnal pollination.' },
          { id: 'B', text: 'Honeybees prefer illuminated meadows over dark ones.' },
          { id: 'C', text: 'Hawkmoths only pollinate flowers during warm winter nights.' },
          { id: 'D', text: 'Streetlamps increase overall wildflower seed production.' },
        ],
        answer: 'A',
        explanation: {
          summary:
            'ย่อหน้าแรกระบุว่าแปลงที่ได้รับแสงไฟถนนมีแมลงผสมเกสรกลางคืนมาเยือนลดลงเกือบ 60% เมื่อเทียบกับแปลงที่มืด',
          distractors: {
            A: 'ถูกต้อง — ตรงกับผลการทดลองที่แสงประดิษฐ์ลดการผสมเกสรกลางคืนอย่างชัดเจน',
            B: 'บทความไม่ได้ระบุว่าผึ้งชอบแปลงที่มีไฟส่อง',
            C: 'ไม่ตรงกับข้อมูลและพูดถึงฤดูร้อน (summer) ไม่ใช่ฤดูหนาว',
            D: 'ตรงกันข้าม บทความระบุว่าเมล็ดพันธุ์ลดลงอย่างเห็นได้ชัด',
          },
        },
      },
      {
        id: 'alevel-eng-s1-art-001-2',
        stem: 'Which measure do ecologists recommend to protect nocturnal pollinators?',
        choices: [
          { id: 'A', text: 'Removing all outdoor lighting from towns permanently' },
          { id: 'B', text: 'Using downward-shielded fixtures with warmer amber bulbs' },
          { id: 'C', text: 'Introducing more butterflies to replace hawkmoths' },
          { id: 'D', text: 'Watering meadows exclusively before dawn' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'ย่อหน้าสุดท้ายเสนอให้ใช้โคมไฟที่บังแสงให้ส่องลงด้านล่าง (shielding outdoor fixtures) และเปลี่ยนเป็นหลอดสีเหลืองอำพัน (warmer amber bulbs)',
          distractors: {
            A: 'สุดโต่งเกินจริง บทความเน้นรักษาความปลอดภัยของคนควบคู่ไปด้วย',
            B: 'ถูกต้อง — ตรงตามข้อเสนอแนะในประโยคสุดท้าย',
            C: 'ไม่มีการเสนอให้ใช้ผีเสื้อแทนผีเสื้อกลางคืน',
            D: 'ไม่ได้กล่าวถึงการรดน้ำทุ่งหญ้า',
          },
        },
      },
    ],
    explanation: {
      summary:
        'บทความ A-Level มักมีโครงสร้าง ปัญหา/งานวิจัย (ย่อหน้า 1) → ผลกระทบต่อเนื่องและทางออก (ย่อหน้า 2)',
      distractors: {},
    },
    tips: ['อ่านประโยคแรกและประโยคสุดท้ายของแต่ละย่อหน้าเพื่อจับโครงเรื่องอย่างรวดเร็ว'],
    tags: ['reading', 'ecology'],
    estimatedSeconds: 120,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-s1-wr-002',
    exam: 'alevel-eng',
    pool: 'mock',
    mockSetId: 'alevel-eng-seed-1',
    part: 'writing',
    section: 'text-completion',
    topic: 'Text Completion',
    subtopic: 'eng-text-completion',
    difficulty: 3,
    type: 'mcq',
    stem: '_______ the library had limited funding this year, the staff managed to digitize over three thousand historic photographs.',
    choices: [
      { id: 'A', text: 'Despite' },
      { id: 'B', text: 'Even though' },
      { id: 'C', text: 'Because of' },
      { id: 'D', text: 'However' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'หลังช่องว่างเป็นประโยคเต็ม ("the library had limited funding") ที่มีความหมายขัดแย้งกับประโยคหลัก จึงต้องใช้คำสันธาน "Even though"',
      distractors: {
        A: 'Despite เป็นบุพบท ต้องตามด้วยคำนามหรือ V-ing ไม่ใช่ประโยคเต็ม',
        B: 'ถูกต้อง — Even though ตามด้วย Subject + Verb เพื่อแสดงความขัดแย้ง',
        C: 'Because of แสดงเหตุผล (ไม่ขัดแย้ง) และต้องตามด้วยคำนาม',
        D: 'However ใช้เชื่อมระหว่างสองประโยคด้วยเครื่องหมายวรรคตอน ไม่นำหน้าอนุประโยครองแบบนี้',
      },
    },
    tips: ['เช็ก 2 อย่างเสมอ: ความหมาย (ขัดแย้ง vs เหตุผล) + โครงสร้างหลังช่องว่าง (ประโยค vs นามวลี)'],
    tags: ['writing', 'conjunctions'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
];

export const alevelEngPack: ExamContentPack = {
  exam: 'alevel-eng',
  practice,
  mocks: {
    'alevel-eng-seed-1': {
      id: 'alevel-eng-seed-1',
      titleTh: 'A-Level 82 ภาษาอังกฤษ — ชุดตัวอย่าง (Seed)',
      descriptionTh: 'ชุดตัวอย่างครบทั้งบทสนทนา การอ่านบทความ/ภาพ และทักษะการเขียน (ปรนัย 4 ตัวเลือก)',
      questions: mock1Questions,
    },
  },
  lessons: alevelEngLessons,
};
