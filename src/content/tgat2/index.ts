import type { ExamContentPack } from '../../data/registry';
import type { Lesson, Question } from '../../lib/schema';

const cubeUnfoldSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200">
  <rect width="320" height="200" rx="12" fill="#F8FAFC"/>
  <g stroke="#1E293B" stroke-width="2" fill="#FFFFFF">
    <rect x="120" y="20" width="50" height="50"/>
    <rect x="70" y="70" width="50" height="50"/>
    <rect x="120" y="70" width="50" height="50" fill="#EEF2FF"/>
    <rect x="170" y="70" width="50" height="50"/>
    <rect x="220" y="70" width="50" height="50"/>
    <rect x="120" y="120" width="50" height="50"/>
  </g>
  <g font-family="Inter, sans-serif" font-size="18" font-weight="700" text-anchor="middle" fill="#1E293B">
    <text x="145" y="51">A</text>
    <text x="95" y="101">B</text>
    <text x="145" y="101" fill="#4338CA">C</text>
    <text x="195" y="101">D</text>
    <text x="245" y="101">E</text>
    <text x="145" y="151">F</text>
  </g>
</svg>`;

const patternMatrixSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 120" width="320" height="120">
  <rect width="320" height="120" rx="12" fill="#F8FAFC"/>
  <g stroke="#334155" stroke-width="2" fill="#FFFFFF">
    <rect x="16" y="20" width="64" height="64" rx="6"/>
    <rect x="92" y="20" width="64" height="64" rx="6"/>
    <rect x="168" y="20" width="64" height="64" rx="6"/>
    <rect x="244" y="20" width="64" height="64" rx="6" stroke-dasharray="5 4" fill="#EEF2FF"/>
  </g>
  <!-- Step 1: top-left dot -->
  <circle cx="34" cy="38" r="7" fill="#4338CA"/>
  <!-- Step 2: top-right dot -->
  <circle cx="138" cy="38" r="7" fill="#4338CA"/>
  <!-- Step 3: bottom-right dot -->
  <circle cx="214" cy="66" r="7" fill="#4338CA"/>
  <!-- Step 4: question mark -->
  <text x="276" y="60" text-anchor="middle" font-size="24" font-weight="700" fill="#4338CA">?</text>
  <text x="48" y="104" text-anchor="middle" font-size="12" fill="#475569">รูปที่ 1</text>
  <text x="124" y="104" text-anchor="middle" font-size="12" fill="#475569">รูปที่ 2</text>
  <text x="200" y="104" text-anchor="middle" font-size="12" fill="#475569">รูปที่ 3</text>
  <text x="276" y="104" text-anchor="middle" font-size="12" fill="#4338CA">รูปที่ 4</text>
</svg>`;

const practice: Question[] = [
  {
    id: 'tgat2-p-num-001',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'numerical',
    topic: 'อนุกรมตัวเลข',
    subtopic: 'number-series-quant',
    difficulty: 2,
    type: 'mcq',
    stem: 'จงหาจำนวนถัดไปในอนุกรมต่อไปนี้: $3, 7, 15, 31, 63, \\dots$',
    choices: [
      { id: 'A', text: '95' },
      { id: 'B', text: '111' },
      { id: 'C', text: '125' },
      { id: 'D', text: '127' },
      { id: 'E', text: '129' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ความสัมพันธ์ของแต่ละพจน์คือ $a_{n+1} = 2a_n + 1$ (หรือผลต่างเพิ่มทีละสองเท่า: $+4, +8, +16, +32, +64$) ดังนั้นพจน์ถัดไปคือ $63 \\times 2 + 1 = 127$',
      distractors: {
        A: 'บวกเพียง 32 แทนที่จะเป็น 64',
        B: 'บวก 48 ซึ่งไม่เป็นลำดับเรขาคณิตของผลต่าง',
        C: 'คำนวณ $63 \\times 2 - 1$ ผิดเครื่องหมาย',
        D: 'ถูกต้อง — $63 + 64 = 127$',
        E: 'คำนวณ $63 \\times 2 + 3$ เกินไป 2',
      },
    },
    tips: ['หาผลต่างขั้นที่ 1 ก่อนเสมอ หากผลต่างเพิ่มเป็น 2 เท่า มักเขียนในรูป $2a_n + c$ ได้ทันที'],
    tags: ['numerical', 'series'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-num-002',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'numerical',
    topic: 'โจทย์ปัญหาเชิงปริมาณ',
    subtopic: 'number-series-quant',
    difficulty: 3,
    type: 'mcq',
    stem: 'ร้านค้าแห่งหนึ่งตั้งราคาขายสินค้าโดยบวกกำไร $25\\%$ จากต้นทุน จากนั้นจัดโปรโมชันลดราคา $20\\%$ จากราคาป้าย อยากทราบว่าร้านค้าจะได้กำไรหรือขาดทุนกี่เปอร์เซ็นต์?',
    choices: [
      { id: 'A', text: 'ได้กำไร $5\\%$' },
      { id: 'B', text: 'เท่าทุน ($0\\%$)' },
      { id: 'C', text: 'ขาดทุน $5\\%$' },
      { id: 'D', text: 'ได้กำไร $2\\%$' },
      { id: 'E', text: 'ขาดทุน $2\\%$' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'สมมติต้นทุน $= 100$ บาท ตั้งราคาป้าย $+25\\%$ ได้ $125$ บาท เมื่อลด $20\\%$ จาก $125$ จะเหลือ $125 \\times 0.8 = 100$ บาท จึงเท่าทุนพอดี ($0\\%$)',
      distractors: {
        A: 'กับดักยอดฮิต — นำ $25\\% - 20\\%$ ลบกันตรง ๆ ทั้งที่ฐานต่างกัน',
        B: 'ถูกต้อง — $100 \\times 1.25 \\times 0.80 = 100$',
        C: 'คำนวณส่วนลดผิดฐาน',
        D: 'คำนวณเปอร์เซ็นต์คลาดเคลื่อน',
        E: 'คำนวณเปอร์เซ็นต์คลาดเคลื่อน',
      },
    },
    tips: ['โจทย์ร้อยละซ้อน ให้สมมติฐานเริ่มต้นเท่ากับ 100 แล้วคูณตัวคูณต่อเนื่อง เช่น $\\times 1.25 \\times 0.8$'],
    tags: ['numerical', 'percentage'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-003',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกล่อง',
    subtopic: 'folding-rotation',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่ลูกบาศก์ดังภาพให้เป็นทรงลูกบาศก์สมบูรณ์ ด้านที่มีตัวอักษรใดจะอยู่ตรงข้ามกับด้าน C?',
    figureSvg: cubeUnfoldSvg,
    figureAltTh: 'แผ่นคลี่ลูกบาศก์รูปกากบาท แถวกลางเรียง B, C, D, E ด้านบนของ C คือ A และด้านล่างของ C คือ F',
    choices: [
      { id: 'A', text: 'ด้าน A' },
      { id: 'B', text: 'ด้าน B' },
      { id: 'C', text: 'ด้าน D' },
      { id: 'D', text: 'ด้าน E' },
      { id: 'E', text: 'ด้าน F' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ในแผ่นคลี่แถวแนวนอน B-C-D-E ด้านที่อยู่เว้นกัน 1 ช่องจะเป็นด้านตรงข้ามกันเสมอ ดังนั้น B ตรงข้าม D, C ตรงข้าม E และ A ตรงข้าม F',
      distractors: {
        A: 'ด้าน A อยู่ติดกับ C (และตรงข้ามกับ F)',
        B: 'ด้าน B อยู่ติดกับ C ทางซ้าย',
        C: 'ด้าน D อยู่ติดกับ C ทางขวา',
        D: 'ถูกต้อง — เว้นจาก C ไป 1 ช่องในแนวเดียวกันคือ E',
        E: 'ด้าน F อยู่ติดกับ C ด้านล่าง',
      },
    },
    tips: ['สูตรพับกล่อง: ช่องที่เรียงตรงกันและเว้นห่างกัน 1 ช่องจะเป็นด้านตรงข้ามกันเสมอ'],
    tags: ['spatial', 'cube-folding'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-004',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'อนุกรมภาพ',
    subtopic: 'folding-rotation',
    difficulty: 1,
    type: 'figure-mcq',
    stem: 'จากแบบรูปการเคลื่อนที่ของจุดสีน้ำเงินในรูปที่ 1 ถึง 3 ตำแหน่งของจุดในรูปที่ 4 ควรอยู่ที่มุมใด?',
    figureSvg: patternMatrixSvg,
    figureAltTh:
      'ลำดับกรอบสี่เหลี่ยม 4 ช่อง จุดสีน้ำเงินเคลื่อนตามเข็มนาฬิกาจากมุมซ้ายบน ไปขวาบน ไปขวาล่าง และช่องที่ 4 เป็นเครื่องหมายคำถาม',
    choices: [
      { id: 'A', text: 'มุมซ้ายบน' },
      { id: 'B', text: 'มุมขวาบน' },
      { id: 'C', text: 'มุมซ้ายล่าง' },
      { id: 'D', text: 'มุมขวาล่าง' },
      { id: 'E', text: 'กึ่งกลางสี่เหลี่ยม' },
    ],
    answer: 'C',
    explanation: {
      summary: 'จุดสีน้ำเงินเคลื่อนที่ตามเข็มนาฬิกาครั้งละ 1 มุม (ซ้ายบน → ขวาบน → ขวาล่าง → ซ้ายล่าง)',
      distractors: {
        A: 'เป็นตำแหน่งของรูปที่ 1 (จะกลับมาอีกครั้งในรูปที่ 5)',
        B: 'เป็นตำแหน่งของรูปที่ 2',
        C: 'ถูกต้อง — ตำแหน่งถัดไปตามเข็มนาฬิกาคือมุมซ้ายล่าง',
        D: 'ซ้ำกับรูปที่ 3',
        E: 'ไม่มีรูปแบบการย้ายเข้ากึ่งกลาง',
      },
    },
    tips: ['แยกติดตามการเคลื่อนที่ทีละองค์ประกอบ (ทิศทางตามเข็ม/ทวนเข็ม และจำนวนก้าว)'],
    tags: ['spatial', 'rotation'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-rea-005',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'reasoning',
    topic: 'ตรรกศาสตร์นิรนัย',
    subtopic: 'logic-deduction',
    difficulty: 4,
    type: 'mcq',
    stem: 'กำหนดเหตุ:\n1) สมาชิกชมรมดาราศาสตร์ทุกคนสนใจฟิสิกส์\n2) นักเรียนที่สนใจฟิสิกส์บางคนเข้าร่วมค่ายโอลิมปิก\nข้อใดสรุปได้อย่างสมเหตุสมผลแน่นอน?',
    choices: [
      { id: 'A', text: 'สมาชิกชมรมดาราศาสตร์ทุกคนเข้าร่วมค่ายโอลิมปิก' },
      { id: 'B', text: 'สมาชิกชมรมดาราศาสตร์บางคนเข้าร่วมค่ายโอลิมปิก' },
      { id: 'C', text: 'ผู้ที่ไม่สนใจฟิสิกส์ย่อมไม่เป็นสมาชิกชมรมดาราศาสตร์' },
      { id: 'D', text: 'ผู้ที่เข้าร่วมค่ายโอลิมปิกทุกคนสนใจฟิสิกส์' },
      { id: 'E', text: 'ไม่มีสมาชิกชมรมดาราศาสตร์คนใดเข้าร่วมค่ายโอลิมปิก' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'จากเหตุ (1) "ถ้าเป็นสมาชิกชมรมดาราศาสตร์ ($P$) แล้วสนใจฟิสิกส์ ($Q$)" สมมูลกับแย้งสลับที่ (Contrapositive): "ถ้าไม่สนใจฟิสิกส์ ($\\neg Q$) แล้วไม่เป็นสมาชิกชมรมดาราศาสตร์ ($\\neg P$)"',
      distractors: {
        A: 'สรุปเกินเหตุ เพราะเหตุ 2 ระบุเพียง "บางคน"',
        B: 'สรุปไม่ได้แน่ชัด เพราะกลุ่ม "บางคน" ที่เข้าค่ายอาจอยู่นอกชมรมดาราศาสตร์ทั้งหมดก็ได้',
        C: 'ถูกต้อง — เป็นประพจน์สมมูล ($P \\to Q \\equiv \\neg Q \\to \\neg P$)',
        D: 'สลับทิศเหตุและผลผิดพลาด',
        E: 'สรุปปฏิเสธเกินจากข้อมูลที่ให้',
      },
    },
    tips: [
      'จำหลักตรรกศาสตร์: $P \\to Q$ สรุปได้แน่นอนเพียง $\\neg Q \\to \\neg P$ ส่วน "บางคน" ห้ามเชื่อมข้ามเซตย่อยเด็ดขาด',
    ],
    tags: ['reasoning', 'logic', 'syllogism'],
    estimatedSeconds: 55,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-ver-006',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'verbal',
    topic: 'การอ่านและสรุปความภาษาไทย',
    subtopic: 'verbal-usage',
    difficulty: 3,
    type: 'passage-group',
    stimulus: {
      title: 'เศรษฐกิจหมุนเวียนในภาคเกษตรกรรม',
      kind: 'passage',
      body: 'การเผาเศษวัสดุเหลือใช้ทางการเกษตร เช่น ฟางข้าวและซังข้าวโพด เป็นสาเหตุหนึ่งของฝุ่นละอองขนาดเล็กในฤดูแล้ง แนวคิดเศรษฐกิจหมุนเวียนจึงเสนอให้แปรรูปเศษวัสดุเหล่านี้เป็นปุ๋ยอินทรีย์ วัสดุเพาะเห็ด หรือเชื้อเพลิงชีวมวล ซึ่งไม่เพียงลดมลพิษทางอากาศ แต่ยังช่วยเพิ่มรายได้เสริมให้เกษตรกรและฟื้นฟูความอุดมสมบูรณ์ของดินในระยะยาว',
    },
    subQuestions: [
      {
        id: 'tgat2-p-ver-006-1',
        stem: 'ใจความสำคัญของข้อความข้างต้นตรงกับข้อใดมากที่สุด?',
        choices: [
          { id: 'A', text: 'เกษตรกรควรเลิกปลูกข้าวและข้าวโพดเพื่อลดฝุ่นละออง' },
          {
            id: 'B',
            text: 'การแปรรูปเศษวัสดุเกษตรตามแนวคิดเศรษฐกิจหมุนเวียนช่วยลดมลพิษและสร้างมูลค่าเพิ่ม',
          },
          { id: 'C', text: 'ฝุ่นละอองในฤดูแล้งเกิดจากการเผาฟางข้าวเพียงสาเหตุเดียว' },
          { id: 'D', text: 'ปุ๋ยอินทรีย์มีราคาแพงกว่าปุ๋ยเคมีในระยะยาว' },
          { id: 'E', text: 'การเพาะเห็ดเป็นวิธีเดียวที่ช่วยฟื้นฟูดินเกษตรได้' },
        ],
        answer: 'B',
        explanation: {
          summary:
            'บทความชี้ปัญหาการเผาเศษวัสดุเกษตรและเสนอทางออกด้วยเศรษฐกิจหมุนเวียนที่ได้ประโยชน์ทั้งลดมลพิษ เพิ่มรายได้ และฟื้นฟูดิน',
          distractors: {
            A: 'ไม่ได้เสนอให้เลิกปลูกพืช',
            B: 'ถูกต้อง — ครอบคลุมประเด็นหลักของทั้งบทความ',
            C: 'ใช้คำสุดโต่งว่า "เพียงสาเหตุเดียว" ซึ่งขัดกับคำว่า "สาเหตุหนึ่ง"',
            D: 'ไม่มีข้อมูลเปรียบเทียบราคาปุ๋ย',
            E: 'บทความยกตัวอย่างถึง 3 วิธี ไม่ใช่วิธีเดียว',
          },
        },
      },
    ],
    explanation: {
      summary: 'ข้อสอบสรุปความ TGAT2 มักหลอกด้วยคำจำกัดความสุดโต่ง เช่น "เพียงสาเหตุเดียว" หรือ "วิธีเดียว"',
      distractors: {},
    },
    tips: ['ระวังคำหลอกในตัวเลือก: "เท่านั้น", "เพียงอย่างเดียว", "ทุกกรณี"'],
    tags: ['verbal', 'reading', 'passage'],
    estimatedSeconds: 70,
    source: 'original',
    version: 1,
  },
];

const mock1Questions: Question[] = [
  {
    id: 'tgat2-m1-ver-001',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'verbal',
    topic: 'อุปมาอุปไมย',
    subtopic: 'verbal-usage',
    difficulty: 2,
    type: 'mcq',
    stem: 'เข็มทิศ : ทิศทาง  ::  เครื่องวัดความดันโลหิต : ______',
    choices: [
      { id: 'A', text: 'โรงพยาบาล' },
      { id: 'B', text: 'แพทย์' },
      { id: 'C', text: 'ความดันเลือด' },
      { id: 'D', text: 'การรักษา' },
      { id: 'E', text: 'หัวใจ' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'ความสัมพันธ์คือ [เครื่องมือ : สิ่งที่วัด/บอกค่า] เข็มทิศใช้วัดบอกทิศทาง เครื่องวัดความดันโลหิตใช้วัดความดันเลือด',
      distractors: {
        A: 'เป็นสถานที่ ไม่ใช่ค่าที่วัดได้',
        B: 'เป็นผู้ใช้เครื่องมือ',
        C: 'ถูกต้อง — ตรงคู่ความสัมพันธ์ [เครื่องมือ : ค่าที่วัด]',
        D: 'เป็นกระบวนการภาพรวม',
        E: 'เป็นอวัยวะ ไม่ใช่ค่าที่เครื่องมืออ่านออกมาโดยตรง',
      },
    },
    tips: ['แต่งประโยคเชื่อมคำคู่แรกให้ชัดก่อน เช่น "A ใช้สำหรับวัด B" แล้วนำไปเทียบทุกตัวเลือก'],
    tags: ['mock', 'verbal', 'analogy'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-num-002',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'numerical',
    topic: 'อนุกรมตัวเลข',
    subtopic: 'number-series-quant',
    difficulty: 3,
    type: 'mcq',
    stem: 'จงหาจำนวนที่หายไปในอนุกรม: $2, 6, 12, 20, 30, \\dots$',
    choices: [
      { id: 'A', text: '38' },
      { id: 'B', text: '40' },
      { id: 'C', text: '42' },
      { id: 'D', text: '44' },
      { id: 'E', text: '46' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'ผลต่างระหว่างพจน์ติดกันคือ $+4, +6, +8, +10$ ดังนั้นถัดไปต้อง $+12$ ได้ $30 + 12 = 42$ (หรือ $n(n+1)$: $6 \\times 7 = 42$)',
      distractors: {
        A: 'บวกเพียง 8',
        B: 'บวกซ้ำ 10',
        C: 'ถูกต้อง — $30 + 12 = 42$',
        D: 'บวกเกินเป็น 14',
        E: 'บวกเกินเป็น 16',
      },
    },
    tips: ['เมื่อผลต่างขั้นที่ 1 เพิ่มคงที่ (เลขคู่เรียงกัน) นี่คืออนุกรมกำลังสอง $n(n+1)$'],
    tags: ['mock', 'numerical'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-003',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกล่อง',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'จากแผ่นคลี่ลูกบาศก์ดังภาพ เมื่อพับเป็นกล่องแล้ว ด้าน A จะอยู่ตรงข้ามกับด้านใด?',
    figureSvg: cubeUnfoldSvg,
    figureAltTh: 'แผ่นคลี่ลูกบาศก์ตัวอักษร A ถึง F',
    choices: [
      { id: 'A', text: 'ด้าน B' },
      { id: 'B', text: 'ด้าน C' },
      { id: 'C', text: 'ด้าน D' },
      { id: 'D', text: 'ด้าน E' },
      { id: 'E', text: 'ด้าน F' },
    ],
    answer: 'E',
    explanation: {
      summary: 'A และ F อยู่ในแนวตั้งเดียวกันและเว้นห่างกัน 1 ช่อง (คั่นด้วย C) จึงพับมาอยู่ตรงข้ามกันพอดี',
      distractors: {
        A: 'อยู่ติดกับ A',
        B: 'อยู่ติดกับ A',
        C: 'อยู่ติดกับ A',
        D: 'ตรงข้ามกับ C ไม่ใช่ A',
        E: 'ถูกต้อง — A ตรงข้ามกับ F',
      },
    },
    tips: ['หาคู่ตรงข้ามในแนวตั้งและแนวนอนก่อนเสมอ จะตัดช้อยส์ได้ทันที 3–4 ข้อ'],
    tags: ['mock', 'spatial'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
];

const lessons: Lesson[] = [
  {
    id: 'tgat2-lesson-spatial-numerical',
    exam: 'tgat2',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'มิติสัมพันธ์และอนุกรม',
    titleTh: 'สูตรลัด TGAT2: พับกล่อง 3 มิติ อนุกรม และตรรกศาสตร์ให้ทัน 45 วินาที/ข้อ',
    summaryTh:
      'บริหารเวลา TGAT2 (80 ข้อ / 60 นาที) ด้วยเทคนิคหาด้านตรงข้ามลูกบาศก์ แกะผลต่างอนุกรม และกฎแย้งสลับที่ทางตรรกศาสตร์',
    estimatedMin: 9,
    keyTakeaways: [
      'TGAT2 มีเวลาเฉลี่ยเพียง 45 วินาทีต่อข้อ — ข้อที่คำนวณยาวควรปักธงแล้วข้ามไปเก็บข้อที่เร็วกว่าก่อน',
      'พับกล่อง: ช่องที่เว้นกัน 1 ช่องในแนวตรงเดียวกันจะเป็นด้านตรงข้าม และด้านตรงข้ามจะไม่มีวันมองเห็นพร้อมกันในภาพ 3 มิติ',
      'ตรรกศาสตร์: ใช้แผนภาพเวนน์-ออยเลอร์ และจำกฎ Contrapositive ($P \\to Q \\equiv \\neg Q \\to \\neg P$)',
    ],
    commonTraps: [
      'บวกลบเปอร์เซ็นต์ซ้อนกันตรง ๆ โดยลืมเปลี่ยนฐานคำนวณ',
      'สรุปคำว่า "บางคน" ข้ามเซตย่อยโดยไม่มีหลักฐานยืนยันในเหตุ',
      'พยายามหมุนกล่องทั้งหมดในหัวแทนการตัดช้อยส์ด้วยคู่ด้านตรงข้าม',
    ],
    checkQuizIds: [
      'tgat2-p-num-001',
      'tgat2-p-num-002',
      'tgat2-p-spa-003',
      'tgat2-p-spa-004',
      'tgat2-p-rea-005',
    ],
    bodyMarkdown: `## ทำไม TGAT2 ถึงเป็นสนาม Speed Test?

TGAT2 มีทั้งหมด **80 ข้อ แต่ให้เวลาเพียง 60 นาที** (เฉลี่ย 45 วินาที/ข้อ) แบ่งเป็น 4 ด้านเท่า ๆ กัน ด้านละ 20 ข้อ ได้แก่ ภาษา ตัวเลข มิติสัมพันธ์ และเหตุผล

## 1. เทคนิคพับกล่อง 3 มิติ (ตัดช้อยส์ใน 10 วินาที)

1. หา **คู่ด้านตรงข้าม** จากแผ่นคลี่ก่อนเสมอ (เว้น 1 ช่องในแนวตรง หรือรูปตัว Z)
2. เมื่อพับเป็นลูกบาศก์แล้ว **คู่ด้านตรงข้ามจะไม่มีวันปรากฏติดกัน** ในมุมมองภาพ 3 มิติ
3. หากเหลือ 2 ตัวเลือก ให้เช็ก **ทิศทางตามเข็มนาฬิกา** ของ 3 ด้านที่ชนมุมเดียวกัน

## 2. แนวทางวิเคราะห์อนุกรมตัวเลขอย่างเป็นระบบ

- **ขั้นที่ 1:** ลองหาผลต่างระหว่างพจน์ติดกัน (ขั้นที่ 1 และขั้นที่ 2)
- **ขั้นที่ 2:** ถ้าเลขกระโดดเร็ว ให้ตรวจหารูปแบบคูณหรือยกกำลัง ($2a_n \\pm c$, $n^2$, $n^3$)
- **ขั้นที่ 3:** ถ้าเลขขึ้นสลับลง ให้แยกดูเป็น **อนุกรมสลับ 2 ชุด** (ตำแหน่งคี่ vs ตำแหน่งคู่)
`,
  },
];

export const tgat2Pack: ExamContentPack = {
  exam: 'tgat2',
  practice,
  mocks: {
    'tgat2-mock-1': {
      id: 'tgat2-mock-1',
      titleTh: 'TGAT2 ชุดสอบจำลองตัวอย่าง #1',
      descriptionTh: 'ครบทั้งอุปมาอุปไมย อนุกรม และมิติสัมพันธ์ SVG (แยกจากคลังฝึกทำ)',
      questions: mock1Questions,
    },
  },
  lessons,
};
