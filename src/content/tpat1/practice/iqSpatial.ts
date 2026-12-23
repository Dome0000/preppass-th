import type { Question } from '../../../lib/schema';
import {
  buildValidIsoCubeFromNet,
  clockHandsInner,
  computeUnfoldedPunches,
  miniGrid3x3Inner,
  pieSectorsInner,
  polygonInner,
  projectBlocksOrthographic,
  renderAsymmetricShapeSvg,
  renderCubeNetSvg,
  renderIsoBlocksSvg,
  renderIsoCubeSvg,
  renderMatrix3x3Svg,
  renderMultiIsoCubesSvg,
  renderNumberGrid3x3Svg,
  renderOrthoGridSvg,
  renderPaperFoldSequenceSvg,
  renderSequence4Svg,
  renderSingleFrameChoiceSvg,
  renderUnfoldedPaperChoiceSvg,
  type BlockCoord,
  type NetCell,
  type Punch,
} from '../svg';

// iqs-003: Cross net with Thai labels (opposites: ก-ฉ, ข-ง, ค-จ)
const pNet003: NetCell[] = [
  { r: 0, c: 1, motif: { kind: 'label', text: 'ก', color: '#1E293B' } },
  { r: 1, c: 0, motif: { kind: 'label', text: 'ข', color: '#1E293B' } },
  { r: 1, c: 1, motif: { kind: 'label', text: 'ค', color: '#BE123C', fill: '#FFE4E6' } },
  { r: 1, c: 2, motif: { kind: 'label', text: 'ง', color: '#1E293B' } },
  { r: 1, c: 3, motif: { kind: 'label', text: 'จ', color: '#1E293B' } },
  { r: 2, c: 1, motif: { kind: 'label', text: 'ฉ', color: '#1E293B' } },
];

// iqs-004: 10-block stepped stack (back taller than front -> zero hidden ambiguity)
const pBlocks004: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [2, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [2, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [0, 1, 1],
  [0, 0, 2],
];

// iqs-006: 2-fold outer corner punch
const pFolds006 = ['right-to-left', 'bottom-to-top'] as const;
const pPunch006: Punch[] = [{ x: 0.2, y: 0.2, shape: 'circle' }];
const pUnfolded006 = computeUnfoldedPunches([...pFolds006], pPunch006);

// iqs-007: Z-staircase cube net (opposites: dot-ring, triangle-plus, square-x-mark)
const pNet007: NetCell[] = [
  { r: 0, c: 0, motif: { kind: 'dot', color: '#BE123C' } },
  { r: 0, c: 1, motif: { kind: 'triangle', color: '#0F766E' } },
  { r: 1, c: 1, motif: { kind: 'square', color: '#D97706' } },
  { r: 1, c: 2, motif: { kind: 'ring', color: '#1E293B' } },
  { r: 2, c: 2, motif: { kind: 'plus', color: '#BE123C' } },
  { r: 2, c: 3, motif: { kind: 'x-mark', color: '#0F766E' } },
];
const pValidCube007 = buildValidIsoCubeFromNet(pNet007, 0, 2);

// iqs-008: Stepped stack for Front View (heights left-to-right = 3, 1, 2)
const pBlocks008: BlockCoord[] = [
  [0, 0, 0],
  [0, 0, 1],
  [0, 0, 2],
  [0, 1, 0],
  [1, 0, 0],
  [1, 1, 0],
  [2, 0, 0],
  [2, 0, 1],
];

// iqs-009: 3x3 Latin square matrix (shape x fill)
const pMatrix009 = [
  polygonInner(3, { fill: '#BE123C' }),
  polygonInner(4, { fill: '#0F766E' }),
  polygonInner(6, { fill: '#FFFFFF' }),
  polygonInner(4, { fill: '#FFFFFF' }),
  polygonInner(6, { fill: '#BE123C' }),
  polygonInner(3, { fill: '#0F766E' }),
  polygonInner(6, { fill: '#0F766E' }),
  polygonInner(3, { fill: '#FFFFFF' }),
  '',
];

// iqs-012: T-shaped block stack for Top View
const pBlocks012: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [2, 0, 0],
  [1, 1, 0],
  [1, 2, 0],
  [0, 0, 1],
  [1, 1, 1],
];

// iqs-013: Diagonal fold + 2 distinct shapes
const pFolds013 = ['diag-tl-br'] as const;
const pPunch013: Punch[] = [
  { x: 0.22, y: 0.78, shape: 'circle' },
  { x: 0.22, y: 0.5, shape: 'square' },
];
const pUnfolded013 = computeUnfoldedPunches([...pFolds013], pPunch013);

// iqs-014: 3x3 XOR matrix (exact XOR along BOTH rows and columns -> [2, 5, 6])
const pMatrix014 = [
  miniGrid3x3Inner([0, 1, 4]),
  miniGrid3x3Inner([1, 2, 4]),
  miniGrid3x3Inner([0, 2]),
  miniGrid3x3Inner([0, 3, 4, 6]),
  miniGrid3x3Inner([3, 4, 5]),
  miniGrid3x3Inner([0, 5, 6]),
  miniGrid3x3Inner([1, 3, 6]),
  miniGrid3x3Inner([1, 2, 3, 5]),
  '',
];

// iqs-015: 3-view cube deduction (opposites: dot-ring, square-diamond, plus-triangle)
const pNet015: NetCell[] = [
  { r: 1, c: 1, motif: { kind: 'dot', color: '#BE123C' } }, // 0: n=(0,0,1)
  { r: 1, c: 2, motif: { kind: 'square', color: '#1E293B' } }, // 1: n=(1,0,0)
  { r: 1, c: 3, motif: { kind: 'ring', color: '#0F766E' } }, // 2: n=(0,0,-1)
  { r: 1, c: 0, motif: { kind: 'diamond', color: '#D97706' } }, // 3: n=(-1,0,0)
  { r: 0, c: 1, motif: { kind: 'plus', color: '#BE123C' } }, // 4: n=(0,1,0)
  { r: 2, c: 1, motif: { kind: 'triangle', color: '#0F766E' } }, // 5: n=(0,-1,0)
];
const pView015A = buildValidIsoCubeFromNet(pNet015, 4, 0); // top=plus, left=dot, right=square
const pView015B = buildValidIsoCubeFromNet(pNet015, 4, 1); // top=plus, left=square, right=ring
const pView015C = buildValidIsoCubeFromNet(pNet015, 0, 4); // top=dot, left=plus, right=diamond

export const practiceIqSpatial: Question[] = [
  {
    id: 'tpat1-p-iqs-001',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'ตารางตัวเลขและแบบรูป',
    subtopic: 'iq-spatial',
    difficulty: 1,
    type: 'figure-mcq',
    stem: 'จากตารางตัวเลข $3 \\times 3$ ดังภาพ จงหาจำนวนที่ควรเติมแทนเครื่องหมาย ?',
    figureSvg: renderNumberGrid3x3Svg(['4', '9', '13', '7', '5', '12', '6', '11', '?']),
    figureAltTh: 'ตารางตัวเลข 3x3 แถวที่ 1: 4, 9, 13; แถวที่ 2: 7, 5, 12; แถวที่ 3: 6, 11, ?',
    choices: [
      { id: 'A', text: '$15$' },
      { id: 'B', text: '$16$' },
      { id: 'C', text: '$17$' },
      { id: 'D', text: '$18$' },
      { id: 'E', text: '$19$' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'ในแต่ละแถวแนวนอน จำนวนในคอลัมน์ที่ 3 เท่ากับผลบวกของคอลัมน์ที่ 1 และ 2 ($4 + 9 = 13$, $7 + 5 = 12$) ดังนั้นแถวที่ 3 คือ $6 + 11 = 17$',
      distractors: {
        A: 'บวกเลขคลาดเคลื่อนต่ำกว่าจริง $2$',
        B: 'บวกเลขคลาดเคลื่อนต่ำกว่าจริง $1$',
        C: 'ถูกต้อง — $6 + 11 = 17$',
        D: 'บวกเกินไป $1$',
        E: 'บวกเกินไป $2$',
      },
    },
    tips: ['ตารางตัวเลข $3 \\times 3$ ให้ตรวจความสัมพันธ์แนวนอนก่อน แล้วค่อยตรวจแนวตั้งและแนวทแยง'],
    tags: ['tpat1', 'spatial', 'number-matrix'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-002',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'การหมุนภาพ 2 มิติ',
    subtopic: 'iq-spatial',
    difficulty: 1,
    type: 'figure-mcq',
    stem: 'หากหมุนรูปต้นแบบดังภาพไปในทิศทาง **ตามเข็มนาฬิกา $90^\\circ$** (โดยไม่พลิกกลับด้าน) จะได้ภาพใด?',
    figureSvg: renderAsymmetricShapeSvg('clinic-flag', {
      rotDeg: 0,
      size: 116,
      caption: 'รูปต้นแบบ',
    }),
    figureAltTh: 'รูปตัว L แนวตั้งมีธงสามเหลี่ยมสีแดงชี้ไปทางขวาด้านบน และจุดวงกลมสีเขียวอยู่ที่ปลายฐานขวาล่าง',
    choices: [
      {
        id: 'A',
        svg: renderAsymmetricShapeSvg('clinic-flag', { rotDeg: 0, mirrorX: true }),
        svgAltTh: 'ภาพสะท้อนกระจกแนวนอนของรูปต้นแบบ',
      },
      {
        id: 'B',
        svg: renderAsymmetricShapeSvg('clinic-flag', { rotDeg: 90 }),
        svgAltTh: 'รูปต้นแบบหมุนตามเข็มนาฬิกา 90 องศา ธงชี้ลงด้านล่างฝั่งขวา จุดเขียวอยู่ด้านซ้ายล่าง',
      },
      {
        id: 'C',
        svg: renderAsymmetricShapeSvg('clinic-flag', { rotDeg: 270 }),
        svgAltTh: 'รูปต้นแบบหมุนทวนเข็มนาฬิกา 90 องศา',
      },
      {
        id: 'D',
        svg: renderAsymmetricShapeSvg('clinic-flag', { rotDeg: 180 }),
        svgAltTh: 'รูปต้นแบบหมุน 180 องศา',
      },
      {
        id: 'E',
        svg: renderAsymmetricShapeSvg('clinic-flag', { rotDeg: 90, mirrorX: true }),
        svgAltTh: 'ภาพสะท้อนแล้วหมุน 90 องศา',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'เดิมแกนหลักแนวตั้งชี้ขึ้นด้านบน (12 นาฬิกา) และธงชี้ไปทางขวา (3 นาฬิกา) เมื่อหมุนตามเข็มนาฬิกา $90^\\circ$ แกนหลักจะชี้ไปทางขวา (3 นาฬิกา) ธงชี้ลงด้านล่าง (6 นาฬิกา) และฐานพร้อมจุดสีเขียวอยู่ฝั่งซ้ายชี้ลงล่าง ตรงกับตัวเลือก B',
      distractors: {
        A: 'เป็นภาพสะท้อนกระจก ไม่ใช่การหมุน',
        B: 'ถูกต้อง — หมุนตามเข็มนาฬิกา $90^\\circ$ โดยไม่พลิกกลับด้าน',
        C: 'หมุนผิดทิศเป็นทวนเข็มนาฬิกา $90^\\circ$',
        D: 'หมุนเกินไปเป็น $180^\\circ$',
        E: 'มีการพลิกกลับด้าน (สะท้อนกระจก) ปนอยู่ด้วย',
      },
    },
    tips: ['จับตำแหน่งจุดเด่น 2 จุด (ปลายธงกับจุดสีเขียว) แล้วหมุนตามเข็มนาฬิกา 3 ชั่วโมงบนหน้าปัด'],
    tags: ['tpat1', 'spatial', 'rotation'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-003',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'การพับกล่องลูกบาศก์ (ด้านตรงข้าม)',
    subtopic: 'iq-spatial',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่รูปกากบาทดังภาพให้เป็นลูกบาศก์ 3 มิติ ด้านใดจะอยู่ **ตรงข้าม** กับด้าน **ค**?',
    figureSvg: renderCubeNetSvg(pNet003, { caption: 'แผ่นคลี่ลูกบาศก์ ก–ฉ' }),
    figureAltTh:
      'แผ่นคลี่ลูกบาศก์รูปกากบาท แถวกลางเรียงจากซ้ายไปขวาคือ ข, ค, ง, จ โดยมี ก อยู่เหนือ ค และ ฉ อยู่ใต้ ค',
    choices: [
      { id: 'A', text: 'ด้าน ก' },
      { id: 'B', text: 'ด้าน ข' },
      { id: 'C', text: 'ด้าน ง' },
      { id: 'D', text: 'ด้าน จ' },
      { id: 'E', text: 'ด้าน ฉ' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ในแถวแนวนอน 4 ช่องเรียงกัน (ข–ค–ง–จ) ช่องที่เว้นคั่นกัน $1$ ช่องจะเป็นด้านตรงข้ามกันเสมอ ได้แก่ ข ตรงข้าม ง และ ค ตรงข้าม จ (ส่วน ก อยู่ตรงข้าม ฉ)',
      distractors: {
        A: 'ด้าน ก ติดกับด้าน ค โดยตรง (ด้าน ก ตรงข้ามด้าน ฉ)',
        B: 'ด้าน ข ติดกับด้าน ค โดยตรง (ด้าน ข ตรงข้ามด้าน ง)',
        C: 'ด้าน ง ติดกับด้าน ค โดยตรง',
        D: 'ถูกต้อง — ค และ จ เว้นคั่นกัน 1 ช่อง (ง) จึงเป็นด้านตรงข้ามกัน',
        E: 'ด้าน ฉ ติดกับด้าน ค โดยตรง (ด้าน ฉ ตรงข้ามด้าน ก)',
      },
    },
    tips: ['กฎเว้น 1 ช่อง: ในแถวตรงเดียวกัน ช่องที่คั่นกลางด้วย 1 ช่องคือคู่ด้านตรงข้ามเสมอ'],
    tags: ['tpat1', 'spatial', 'cube-net'],
    estimatedSeconds: 25,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-004',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'การนับลูกบาศก์ 3 มิติ',
    subtopic: 'iq-spatial',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'กองลูกบาศก์ขนาดเท่ากันดังภาพ (โดยไม่มีช่องว่างกลวงซ่อนอยู่ใต้ลูกบาศก์ชั้นบน) ประกอบด้วยลูกบาศก์ทั้งหมดกี่ลูก?',
    figureSvg: renderIsoBlocksSvg(pBlocks004, { caption: 'กองลูกบาศก์ 3 ชั้น' }),
    figureAltTh:
      'ภาพไอโซเมตริกกองลูกบาศก์ฐาน 3x2 มีความสูงไล่ระดับจากด้านหลังซ้าย 3 ชั้น ลดหลั่นลงมาเป็น 2 ชั้นและ 1 ชั้น',
    choices: [
      { id: 'A', text: '$10$ ลูก' },
      { id: 'B', text: '$9$ ลูก' },
      { id: 'C', text: '$11$ ลูก' },
      { id: 'D', text: '$12$ ลูก' },
      { id: 'E', text: '$8$ ลูก' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'นับแยกทีละชั้นแนวนอน:\n- ชั้นล่างสุด (ชั้นที่ 1): ฐานเต็ม $3 \\times 2 = 6$ ลูก\n- ชั้นกลาง (ชั้นที่ 2): วางซ้อน $3$ ลูก (มุมหลังซ้ายและสองช่องติดกัน)\n- ชั้นบนสุด (ชั้นที่ 3): วางซ้อน $1$ ลูกที่มุมหลังซ้าย\nรวมทั้งหมด $= 6 + 3 + 1 = 10$ ลูก',
      distractors: {
        A: 'ถูกต้อง — $6 + 3 + 1 = 10$ ลูก',
        B: 'ลืมนับลูกบาศก์ที่ถูกบังอยู่ชั้นล่างใต้เสาสูง $1$ ลูก',
        C: 'นับซ้ำลูกบาศก์ชั้นกลางเกินมา $1$ ลูก',
        D: 'คำนวณชั้นกลางเกินจริงเป็น $5$ ลูก',
        E: 'นับเฉพาะลูกที่มองเห็นครบทุกด้าน ลืมลูกที่ซ่อนอยู่ใต้ชั้นบน $2$ ลูก',
      },
    },
    tips: [
      'นับแยกเป็น "ชั้นที่ 1 + ชั้นที่ 2 + ชั้นที่ 3" หรือจดตัวเลขความสูงของแต่ละเสาบนผังพื้น $3 \\times 2$ ($3+2+1+2+1+1=10$)',
    ],
    tags: ['tpat1', 'spatial', '3d-blocks'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-005',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'อนุกรมภาพวงกลมแบ่งส่วน',
    subtopic: 'iq-spatial',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'พิจารณาแบบรูปการเคลื่อนที่และสีของช่องแรเงาในรูปที่ 1 ถึง 3 รูปที่ 4 ควรตรงกับข้อใด?',
    figureSvg: renderSequence4Svg([
      pieSectorsInner(8, [0], '#BE123C'),
      pieSectorsInner(8, [2], '#0F766E'),
      pieSectorsInner(8, [4], '#BE123C'),
    ]),
    figureAltTh:
      'ลำดับวงกลม 8 ช่อง: รูปที่ 1 แรเงาสีแดงที่ช่อง 12-1.5 นาฬิกา, รูปที่ 2 แรเงาสีเขียวที่ช่อง 3-4.5 นาฬิกา, รูปที่ 3 แรเงาสีแดงที่ช่อง 6-7.5 นาฬิกา, รูปที่ 4 เป็นเครื่องหมายคำถาม',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [6], '#BE123C')),
        svgAltTh: 'วงกลม 8 ช่อง แรเงาสีแดงที่ช่อง 9-10.5 นาฬิกา',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [5], '#0F766E')),
        svgAltTh: 'วงกลม 8 ช่อง แรเงาสีเขียวที่ช่อง 7.5-9 นาฬิกา',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [7], '#0F766E')),
        svgAltTh: 'วงกลม 8 ช่อง แรเงาสีเขียวที่ช่อง 10.5-12 นาฬิกา',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [0], '#0F766E')),
        svgAltTh: 'วงกลม 8 ช่อง แรเงาสีเขียวที่ช่อง 12-1.5 นาฬิกา',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [6], '#0F766E')),
        svgAltTh: 'วงกลม 8 ช่อง แรเงาสีเขียวที่ช่อง 9-10.5 นาฬิกา',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'มีกฎคู่ขนาน $2$ ข้อ:\n1) ตำแหน่งช่องแรเงาหมุนตามเข็มนาฬิกาทีละ $2$ ช่อง ($90^\\circ$): ช่อง 0 → ช่อง 2 → ช่อง 4 → ช่อง 6 (ช่วง 9–10.5 นาฬิกา)\n2) สีสลับกันทีละรูป: แดง → เขียว → แดง → เขียว\nดังนั้นรูปที่ 4 คือช่องที่ 6 สีเขียว ตรงกับตัวเลือก E',
      distractors: {
        A: 'ตำแหน่งถูกต้องแต่สีซ้ำเป็นสีแดง',
        B: 'เลื่อนตามเข็มเพียง $1$ ช่องแทนที่จะเป็น $2$ ช่อง',
        C: 'เลื่อนเกินไป $3$ ช่อง',
        D: 'ข้ามกลับมาตำแหน่งเริ่มต้น ($4$ ช่อง)',
        E: 'ถูกต้อง — เลื่อนตามเข็ม $90^\\circ$ ไปยังช่อง 6 และสลับเป็นสีเขียว',
      },
    },
    tips: ['อนุกรมภาพหลายกฎให้เช็กทีละมิติ (สี → ตำแหน่ง) เพื่อตัดตัวเลือกผิดให้เร็วที่สุด'],
    tags: ['tpat1', 'spatial', 'visual-sequence'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-006',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'การพับกระดาษและเจาะรู',
    subtopic: 'iq-spatial',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พับกระดาษสี่เหลี่ยมจัตุรัสตามลำดับ $2$ ครั้งแล้วเจาะรูวงกลม $1$ รูดังภาพ เมื่อคลี่กระดาษออกเต็มแผ่นจะได้ภาพใด?',
    figureSvg: renderPaperFoldSequenceSvg([...pFolds006], pPunch006),
    figureAltTh:
      'ขั้นที่ 1 พับครึ่งจากขวาไปซ้าย, ขั้นที่ 2 พับครึ่งจากล่างขึ้นบน, ขั้นที่ 3 เจาะรูวงกลมใกล้มุมซ้ายบนของแผ่นที่พับแล้ว',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.36, y: 0.36 },
          { x: 0.64, y: 0.36 },
          { x: 0.36, y: 0.64 },
          { x: 0.64, y: 0.64 },
        ]),
        svgAltTh: 'รูวงกลม 4 รูกระจุกอยู่ใกล้จุดกึ่งกลางแผ่น',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg(pUnfolded006),
        svgAltTh: 'รูวงกลม 4 รูอยู่ที่ใกล้มุมขอบนอกทั้งสี่มุมของแผ่นกระดาษ',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.2, y: 0.2 },
          { x: 0.2, y: 0.8 },
        ]),
        svgAltTh: 'รูวงกลม 2 รูฝั่งซ้ายเท่านั้น',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.2, y: 0.2 },
          { x: 0.8, y: 0.2 },
        ]),
        svgAltTh: 'รูวงกลม 2 รูด้านบนเท่านั้น',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.5, y: 0.2 },
          { x: 0.5, y: 0.8 },
          { x: 0.2, y: 0.5 },
          { x: 0.8, y: 0.5 },
        ]),
        svgAltTh: 'รูวงกลม 4 รูอยู่กึ่งกลางขอบทั้งสี่ด้าน',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'พับครึ่ง $2$ ครั้งได้กระดาษ $4$ ชั้น ดังนั้นเจาะ $1$ รูไม่ทับรอยพับจะต้องได้ $4$ รู ตำแหน่งเจาะอยู่ที่มุมซ้ายบนซึ่งเป็น "มุมขอบนอก" (ตรงข้ามจุดตัดรอยพับที่อยู่ขวาล่างของแผ่นพับ) เมื่อคลี่ย้อนกลับลงล่างและคลี่ขวา จะได้รู $4$ รูที่มุมขอบนอกทั้งสี่มุม ตรงกับตัวเลือก B',
      distractors: {
        A: 'เกิดจากการเจาะใกล้มุมรอยพับด้านใน (ขวาล่างของแผ่นพับ) ไม่ใช่มุมขอบนอก',
        B: 'ถูกต้อง — 4 รูที่มุมขอบนอกทั้ง 4 มุม',
        C: 'ลืมคลี่รอยพับขั้นแรก (ขวาไปซ้าย)',
        D: 'ลืมคลี่รอยพับขั้นที่สอง (ล่างขึ้นบน)',
        E: 'ตำแหน่งรูเลื่อนมาอยู่กลางขอบซึ่งไม่สมมาตรกับจุดเจาะ',
      },
    },
    tips: [
      'เช็กจุดเจาะเทียบกับ "จุดตัดรอยพับกลางแผ่น" เสมอ: เจาะห่างจุดตัด = รูอยู่มุมนอก, เจาะใกล้จุดตัด = รูกระจุกกลางแผ่น',
    ],
    tags: ['tpat1', 'spatial', 'paper-folding'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-007',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'การพับกล่องลูกบาศก์ 3 มิติ (ขั้นบันได)',
    subtopic: 'iq-spatial',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่รูปขั้นบันไดดังภาพให้เป็นลูกบาศก์ (โดยให้ด้านที่มีลวดลายอยู่ภายนอก) ลูกบาศก์ในข้อใดที่สามารถพับได้จริง?',
    figureSvg: renderCubeNetSvg(pNet007, { caption: 'แผ่นคลี่ขั้นบันได 6 หน้า' }),
    figureAltTh:
      'แผ่นคลี่รูปขั้นบันได: แถวบนมีจุดแดงและสามเหลี่ยมเขียว, แถวกลางมีสี่เหลี่ยมเหลืองและวงแหวนดำ, แถวล่างมีเครื่องหมายบวกแดงและกากบาทเขียว',
    choices: [
      {
        id: 'A',
        svg: renderIsoCubeSvg({
          top: { motif: pNet007[0]!.motif },
          left: { motif: pNet007[3]!.motif },
          right: { motif: pNet007[2]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์แสดงหน้าจุดแดง วงแหวนดำ และสี่เหลี่ยมเหลืองพร้อมกัน',
      },
      {
        id: 'B',
        svg: renderIsoCubeSvg({
          top: { motif: pNet007[1]!.motif },
          left: { motif: pNet007[4]!.motif },
          right: { motif: pNet007[2]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์แสดงหน้าสามเหลี่ยมเขียว เครื่องหมายบวกแดง และสี่เหลี่ยมเหลืองพร้อมกัน',
      },
      {
        id: 'C',
        svg: renderIsoCubeSvg(pValidCube007),
        svgAltTh:
          'ลูกบาศก์แสดงหน้าจุดแดงอยู่ด้านบน สี่เหลี่ยมเหลืองอยู่หน้าซ้าย และสามเหลี่ยมเขียวอยู่หน้าขวาในทิศทางที่ถูกต้อง',
      },
      {
        id: 'D',
        svg: renderIsoCubeSvg({
          top: { motif: pNet007[2]!.motif },
          left: { motif: pNet007[5]!.motif },
          right: { motif: pNet007[0]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์แสดงหน้าสี่เหลี่ยมเหลือง กากบาทเขียว และจุดแดงพร้อมกัน',
      },
      {
        id: 'E',
        svg: renderIsoCubeSvg({
          top: pValidCube007.top,
          left: pValidCube007.right,
          right: pValidCube007.left,
        }),
        svgAltTh:
          'ลูกบาศก์แสดงหน้าจุดแดงอยู่ด้านบน สามเหลี่ยมเขียวอยู่หน้าซ้าย และสี่เหลี่ยมเหลืองอยู่หน้าขวา (สลับลำดับซ้าย-ขวา)',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'หาคู่ด้านตรงข้ามจากรูปตัว Z ของแผ่นคลี่ขั้นบันได:\n- จุดแดง ตรงข้าม วงแหวนดำ (ตัด A)\n- สามเหลี่ยมเขียว ตรงข้าม เครื่องหมายบวกแดง (ตัด B)\n- สี่เหลี่ยมเหลือง ตรงข้าม กากบาทเขียว (ตัด D)\nเหลือ C กับ E: เมื่อยืนมองที่จุดแดงเป็นด้านบน ลำดับตามเข็มนาฬิการอบมุมร่วมต้องวนจาก จุดแดง → สามเหลี่ยมเขียว (ขวา) → สี่เหลี่ยมเหลือง (ซ้าย) จึงตรงกับ C ส่วน E สลับลำดับซ้าย-ขวาเป็นภาพสะท้อนกระจกซึ่งพับไม่ได้จริง',
      distractors: {
        A: 'แสดงคู่ด้านตรงข้าม (จุดแดง–วงแหวนดำ) ติดกัน ซึ่งเป็นไปไม่ได้',
        B: 'แสดงคู่ด้านตรงข้าม (สามเหลี่ยมเขียว–บวกแดง) ติดกัน ซึ่งเป็นไปไม่ได้',
        C: 'ถูกต้อง — ไม่มีคู่ตรงข้ามติดกันและลำดับวนรอบมุมถูกต้องตามการพับ 3 มิติ',
        D: 'แสดงคู่ด้านตรงข้าม (สี่เหลี่ยมเหลือง–กากบาทเขียว) ติดกัน ซึ่งเป็นไปไม่ได้',
        E: 'ลำดับหน้าซ้ายและหน้าขวาสลับทิศ (ภาพสะท้อนกระจก)',
      },
    },
    tips: ['ขั้นที่ 1 ตัดช้อยส์ที่มีคู่ด้านตรงข้ามก่อนทุกครั้ง ขั้นที่ 2 ค่อยเช็กลำดับการวนตามเข็มนาฬิการอบจุดยอดร่วม'],
    tags: ['tpat1', 'spatial', 'cube-folding'],
    estimatedSeconds: 55,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-008',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'ภาพฉายด้านหน้า (Front View)',
    subtopic: 'iq-spatial',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'เมื่อมองกองลูกบาศก์ดังภาพจากทิศ **ด้านหน้า** (ตามแนวลูกศรสีแดง) จะเห็นภาพฉาย 2 มิติตรงกับข้อใด?',
    figureSvg: renderIsoBlocksSvg(pBlocks008, {
      showFrontArrow: true,
      caption: 'มองตามทิศลูกศรด้านหน้า',
    }),
    figureAltTh:
      'กองลูกบาศก์ 3 คอลัมน์เรียงจากซ้ายไปขวาตามมุมมองด้านหน้า: ซ้ายสุดสูง 3 ชั้น, กลางสูง 1 ชั้น, ขวาสุดสูง 2 ชั้น',
    choices: [
      {
        id: 'A',
        svg: renderOrthoGridSvg(projectBlocksOrthographic(pBlocks008, 'front')),
        svgAltTh: 'ภาพฉาย 3 คอลัมน์ ความสูงจากซ้ายไปขวาคือ 3, 1, 2 ช่อง',
      },
      {
        id: 'B',
        svg: renderOrthoGridSvg([
          [false, false, true],
          [true, false, true],
          [true, true, true],
        ]),
        svgAltTh: 'ภาพฉาย 3 คอลัมน์ ความสูงจากซ้ายไปขวาคือ 2, 1, 3 ช่อง (กลับซ้ายขวา)',
      },
      {
        id: 'C',
        svg: renderOrthoGridSvg([
          [true, false, false],
          [true, true, false],
          [true, true, true],
        ]),
        svgAltTh: 'ภาพฉาย 3 คอลัมน์ ความสูงจากซ้ายไปขวาคือ 3, 2, 1 ช่อง',
      },
      {
        id: 'D',
        svg: renderOrthoGridSvg([
          [true, false, true],
          [true, true, true],
        ]),
        svgAltTh: 'ภาพฉาย 3 คอลัมน์ ความสูงจากซ้ายไปขวาคือ 2, 1, 2 ช่อง',
      },
      {
        id: 'E',
        svg: renderOrthoGridSvg(projectBlocksOrthographic(pBlocks008, 'top')),
        svgAltTh: 'ภาพฉายด้านบน (Top View) แทนด้านหน้า',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'อ่านความสูงสูงสุดของแต่ละคอลัมน์จากซ้ายไปขวาเมื่อมองจากด้านหน้า:\n- คอลัมน์ซ้ายสุด: สูง $3$ ชั้น\n- คอลัมน์กลาง: สูง $1$ ชั้น\n- คอลัมน์ขวาสุด: สูง $2$ ชั้น\nจะได้รูปแบบความสูง $3 - 1 - 2$ ตรงกับตัวเลือก A',
      distractors: {
        A: 'ถูกต้อง — ความสูงคอลัมน์จากซ้ายไปขวาคือ $3 - 1 - 2$',
        B: 'สลับซ้าย-ขวาเป็น $2 - 1 - 3$',
        C: 'เรียงเป็นขั้นบันได $3 - 2 - 1$ ไม่ตรงความจริง',
        D: 'ขาดชั้นบนสุดของคอลัมน์ซ้าย',
        E: 'เป็นภาพมองจากด้านบน (Top View) ไม่ใช่ด้านหน้า',
      },
    },
    tips: [
      'ภาพด้านหน้าให้จดความสูงสูงสุดของแต่ละคอลัมน์จากซ้ายไปขวาเป็นเลขชุดสั้น ๆ (เช่น 3-1-2) แล้วเทียบกับตัวเลือกทันที',
    ],
    tags: ['tpat1', 'spatial', 'orthographic'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-009',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'เมทริกซ์ภาพ 3×3 (จัตุรัสละติน)',
    subtopic: 'iq-spatial',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พิจารณาแบบรูปในตารางเมทริกซ์ $3 \\times 3$ ดังภาพ รูปที่ควรเติมลงในช่องเครื่องหมาย ? คือข้อใด?',
    figureSvg: renderMatrix3x3Svg(pMatrix009),
    figureAltTh:
      'เมทริกซ์ 3x3: แถว 1 สามเหลี่ยมแดง ข้าวหลามตัดเขียว หกเหลี่ยมขาว; แถว 2 ข้าวหลามตัดขาว หกเหลี่ยมแดง สามเหลี่ยมเขียว; แถว 3 หกเหลี่ยมเขียว สามเหลี่ยมขาว และเครื่องหมายคำถาม',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(polygonInner(4, { fill: '#0F766E' })),
        svgAltTh: 'สี่เหลี่ยมข้าวหลามตัดสีเขียว',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(polygonInner(6, { fill: '#BE123C' })),
        svgAltTh: 'รูปหกเหลี่ยมสีแดง',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(polygonInner(3, { fill: '#BE123C' })),
        svgAltTh: 'รูปสามเหลี่ยมสีแดง',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(polygonInner(4, { fill: '#BE123C' })),
        svgAltTh: 'สี่เหลี่ยมข้าวหลามตัดสีแดง',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(polygonInner(4, { fill: '#FFFFFF' })),
        svgAltTh: 'สี่เหลี่ยมข้าวหลามตัดสีขาว',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ทุกแถวและทุกคอลัมน์ประกอบด้วยรูปทรงครบทั้ง $3$ แบบ (สามเหลี่ยม, ข้าวหลามตัด, หกเหลี่ยม) และสีครบทั้ง $3$ สี (แดง, เขียว, ขาว) โดยไม่ซ้ำกัน:\n- แถวที่ 3 มี หกเหลี่ยม และ สามเหลี่ยม แล้ว → ขาด **ข้าวหลามตัด**\n- แถวที่ 3 มี สีเขียว และ สีขาว แล้ว → ขาด **สีแดง**\n(ตรวจคอลัมน์ที่ 3: มี หกเหลี่ยมขาว, สามเหลี่ยมเขียว → ขาดข้าวหลามตัดสีแดงตรงกัน) ตอบ D',
      distractors: {
        A: 'รูปทรงถูกแต่สีเขียวซ้ำกับช่องแรกในแถวที่ 3',
        B: 'สีถูกแต่รูปหกเหลี่ยมซ้ำในแถวที่ 3 และคอลัมน์ที่ 3',
        C: 'สีถูกแต่รูปสามเหลี่ยมซ้ำในแถวที่ 3 และคอลัมน์ที่ 3',
        D: 'ถูกต้อง — สี่เหลี่ยมข้าวหลามตัดสีแดงครบทั้งแถวและคอลัมน์',
        E: 'รูปทรงถูกแต่สีขาวซ้ำในแถวที่ 3 และคอลัมน์ที่ 3',
      },
    },
    tips: [
      'เมทริกซ์ $3 \\times 3$ แนว Latin Square ให้เช็กแยกทีละคุณสมบัติ (รูปทรงก่อน แล้วค่อยสี) จะตัดช้อยส์ได้ครบ 100%',
    ],
    tags: ['tpat1', 'spatial', 'matrix'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-010',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'แยกแยะการหมุนกับการสะท้อนกระจก',
    subtopic: 'iq-spatial',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'ภาพในข้อใดเพียงข้อเดียวที่เกิดจากการ **หมุน** รูปต้นแบบในระนาบ 2 มิติ (โดยไม่มีการพลิกกลับด้าน/สะท้อนกระจก)?',
    figureSvg: renderAsymmetricShapeSvg('step-F', {
      rotDeg: 0,
      size: 116,
      caption: 'รูปต้นแบบ',
    }),
    figureAltTh: 'รูปตัว F สีเขียวเข้ม หันแขนสองข้างไปทางขวา มีจุดขาวที่ปลายแขนบนและแถบชมพูที่ปลายขาล่าง',
    choices: [
      {
        id: 'A',
        svg: renderAsymmetricShapeSvg('step-F', { rotDeg: 0, mirrorX: true }),
        svgAltTh: 'รูปตัว F พลิกสะท้อนซ้าย-ขวา (แขนชี้ไปทางซ้าย)',
      },
      {
        id: 'B',
        svg: renderAsymmetricShapeSvg('step-F', { rotDeg: 90, mirrorX: true }),
        svgAltTh: 'รูปตัว F พลิกสะท้อนแล้วหมุน 90 องศา',
      },
      {
        id: 'C',
        svg: renderAsymmetricShapeSvg('step-F', { rotDeg: 180, mirrorX: true }),
        svgAltTh: 'รูปตัว F พลิกสะท้อนแล้วหมุน 180 องศา',
      },
      {
        id: 'D',
        svg: renderAsymmetricShapeSvg('step-F', { rotDeg: 270, mirrorX: true }),
        svgAltTh: 'รูปตัว F พลิกสะท้อนแล้วหมุน 270 องศา',
      },
      {
        id: 'E',
        svg: renderAsymmetricShapeSvg('step-F', { rotDeg: 180, mirrorX: false }),
        svgAltTh: 'รูปตัว F หมุน 180 องศาโดยไม่พลิกกลับด้าน แขนสองข้างชี้ไปทางซ้ายด้านล่างและแถบชมพูอยู่ด้านบนขวา',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'ใช้เทคนิค "เดินตามเส้น": เริ่มเดินจากปลายขาล่าง (แถบชมพู) ขึ้นไปตามสันหลังยาว เมื่อถึงมุมหัวตัว F แขนบนที่มีจุดขาวจะหักเลี้ยวไปทาง **ขวา** เสมอสำหรับภาพหมุนแท้ เมื่อตรวจทุกตัวเลือก พบว่า A, B, C, D แขนที่มีจุดขาวหักเลี้ยวไปทางซ้าย (เป็นภาพสะท้อนกระจกทั้งหมด) มีเพียงตัวเลือก E (หมุน $180^\\circ$) ที่ยังคงหักเลี้ยวไปทางขวาเหมือนรูปต้นแบบ',
      distractors: {
        A: 'เป็นภาพสะท้อนกระจกแนวนอน (แขนหักเลี้ยวซ้าย)',
        B: 'เป็นภาพสะท้อนกระจกแล้วหมุน $90^\\circ$',
        C: 'เป็นภาพสะท้อนกระจกแล้วหมุน $180^\\circ$',
        D: 'เป็นภาพสะท้อนกระจกแล้วหมุน $270^\\circ$',
        E: 'ถูกต้อง — เป็นการหมุนแท้ $180^\\circ$ โดยไม่พลิกกลับด้าน',
      },
    },
    tips: ['เทคนิคเดินตามเส้น: การหมุนแท้จะรักษาทิศหักเลี้ยวซ้าย/ขวาเดิมเสมอ ส่วนภาพสะท้อนจะกลับทิศเลี้ยวตรงข้ามทันที'],
    tags: ['tpat1', 'spatial', 'rotation-vs-reflection'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-011',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'อนุกรมภาพหน้าปัดนาฬิกา',
    subtopic: 'iq-spatial',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พิจารณาแบบรูปการเดินของเข็มสั้น (สีแดง) และเข็มยาว (สีเขียว) ในรูปที่ 1 ถึง 3 หน้าปัดในรูปที่ 4 ควรตรงกับข้อใด?',
    figureSvg: renderSequence4Svg([
      clockHandsInner(0, 0),
      clockHandsInner(45, 180),
      clockHandsInner(90, 0),
    ]),
    figureAltTh:
      'ลำดับหน้าปัดนาฬิกา: รูปที่ 1 เวลา 12:00 น., รูปที่ 2 เวลา 01:30 น., รูปที่ 3 เวลา 03:00 น., รูปที่ 4 เป็นเครื่องหมายคำถาม',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(clockHandsInner(120, 0)),
        svgAltTh: 'หน้าปัดเวลา 04:00 น.',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(clockHandsInner(135, 180)),
        svgAltTh: 'หน้าปัดเวลา 04:30 น. (เข็มสั้นชี้กึ่งกลางเลข 4 กับ 5 และเข็มยาวชี้เลข 6)',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(clockHandsInner(165, 180)),
        svgAltTh: 'หน้าปัดเวลา 05:30 น.',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(clockHandsInner(105, 180)),
        svgAltTh: 'หน้าปัดเวลา 03:30 น.',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(clockHandsInner(180, 0)),
        svgAltTh: 'หน้าปัดเวลา 06:00 น.',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'เวลาในแต่ละรูปเพิ่มขึ้นทีละ $1$ ชั่วโมง $30$ นาทีอย่างสม่ำเสมอ:\n- รูปที่ 1: $12{:}00$ น. (เข็มสั้น $0^\\circ$, เข็มยาว $0^\\circ$)\n- รูปที่ 2: $01{:}30$ น. (เข็มสั้น $+45^\\circ$, เข็มยาว $+180^\\circ$)\n- รูปที่ 3: $03{:}00$ น. (เข็มสั้น $90^\\circ$, เข็มยาว $0^\\circ$)\n- รูปที่ 4: $04{:}30$ น. (เข็มสั้น $135^\\circ$, เข็มยาว $180^\\circ$) ตรงกับตัวเลือก B',
      distractors: {
        A: 'เพิ่มเวลาเพียง $1$ ชั่วโมง ($04{:}00$ น.)',
        B: 'ถูกต้อง — $03{:}00 + 1$ ชม. $30$ นาที $= 04{:}30$ น.',
        C: 'เพิ่มเวลาเกินไปเป็น $2$ ชั่วโมง $30$ นาที',
        D: 'เพิ่มเวลาเพียง $30$ นาที ($03{:}30$ น.)',
        E: 'เพิ่มเวลาเกินไปเป็น $3$ ชั่วโมง',
      },
    },
    tips: ['โจทย์เข็มนาฬิกาให้แปลงภาพเป็นตัวเลขเวลา (12:00 → 1:30 → 3:00) จะเห็นช่วงเวลาที่เพิ่มขึ้นชัดเจนทันที'],
    tags: ['tpat1', 'spatial', 'clock-sequence'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-012',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'ภาพฉายด้านบน (Top View)',
    subtopic: 'iq-spatial',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'เมื่อมองกองลูกบาศก์ดังภาพจาก **ด้านบนตรงลงมา (Top View)** โดยให้แนวด้านหน้าอยู่ด้านล่างของภาพ จะเห็นผังฐานตรงกับข้อใด?',
    figureSvg: renderIsoBlocksSvg(pBlocks012, {
      showFrontArrow: true,
      caption: 'มองจากด้านบนตรงลงมา',
    }),
    figureAltTh:
      'กองลูกบาศก์รูปตัว T แนวหลังมี 3 ช่องเรียงขวาง และมีแกนกลางยื่นออกมาด้านหน้าอีก 2 ช่อง พร้อมชั้นบนวางเสริมบางจุด',
    choices: [
      {
        id: 'A',
        svg: renderOrthoGridSvg([
          [false, true, false],
          [false, true, false],
          [true, true, true],
        ]),
        svgAltTh: 'รูปตัว T กลับหัว (แถวยาวอยู่ด้านล่าง)',
      },
      {
        id: 'B',
        svg: renderOrthoGridSvg([
          [true, false, false],
          [true, false, false],
          [true, true, true],
        ]),
        svgAltTh: 'รูปตัว L',
      },
      {
        id: 'C',
        svg: renderOrthoGridSvg(projectBlocksOrthographic(pBlocks012, 'top')),
        svgAltTh: 'รูปตัว T ตั้งตรง แถวบนสุดมี 3 ช่อง และคอลัมน์กลางยื่นลงมาด้านล่างอีก 2 ช่อง',
      },
      {
        id: 'D',
        svg: renderOrthoGridSvg([
          [false, true, false],
          [true, true, true],
          [false, true, false],
        ]),
        svgAltTh: 'รูปเครื่องหมายบวกสมมาตร',
      },
      {
        id: 'E',
        svg: renderOrthoGridSvg([
          [true, true, true],
          [true, true, true],
        ]),
        svgAltTh: 'รูปสี่เหลี่ยมผืนผ้า 3x2 เต็มแผ่น',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'ภาพด้านบน (Top View) ดูเฉพาะเงาฐานบนพื้นโดยไม่สนใจความสูง: แถวด้านหลังสุดมีลูกบาศก์เรียงเต็ม $3$ ช่อง (ซ้าย–กลาง–ขวา) และเฉพาะคอลัมน์กลางที่ยื่นออกมาทางด้านหน้าอีก $2$ ช่อง เกิดเป็นผังรูปตัว T ตั้งตรง ตรงกับตัวเลือก C',
      distractors: {
        A: 'กลับหน้า-หลังเป็นตัว T กลับหัว',
        B: 'แกนที่ยื่นออกอยู่คอลัมน์ซ้ายแทนที่จะเป็นคอลัมน์กลาง',
        C: 'ถูกต้อง — รูปตัว T แถวหลัง 3 ช่องและแกนกลางยื่นมาหน้า 2 ช่อง',
        D: 'เป็นรูปกากบาทซึ่งแถวหลังไม่ได้มี 3 ช่องเต็ม',
        E: 'ฐานไม่ใช่สี่เหลี่ยมทึบเพราะด้านหน้าซ้ายและขวาเว้นว่าง',
      },
    },
    tips: ['Top View ให้สนใจเฉพาะ "พื้นที่ฐานที่ถูกวางลูกบาศก์" โดยตัดความสูงชั้นบนออกจากการพิจารณาทั้งหมด'],
    tags: ['tpat1', 'spatial', 'orthographic', 'top-view'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-013',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'การพับกระดาษแนวทแยงและเจาะ 2 รูปทรง',
    subtopic: 'iq-spatial',
    difficulty: 4,
    type: 'figure-mcq',
    stem: 'พับกระดาษสี่เหลี่ยมจัตุรัสตามเส้นทแยงมุมจากมุมขวาบนลงมาทับมุมซ้ายล่าง แล้วเจาะรูวงกลมและสี่เหลี่ยมดังภาพ เมื่อคลี่กระดาษออกเต็มแผ่นจะได้ภาพใด?',
    figureSvg: renderPaperFoldSequenceSvg([...pFolds013], pPunch013),
    figureAltTh:
      'พับกระดาษตามเส้นทแยงมุมซ้ายบนถึงขวาล่าง แล้วเจาะรูวงกลมใกล้แนวขอบซ้ายล่างและรูสี่เหลี่ยมใกล้กึ่งกลางขอบซ้าย',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.22, y: 0.78, shape: 'circle' },
          { x: 0.78, y: 0.78, shape: 'circle' },
          { x: 0.22, y: 0.5, shape: 'square' },
          { x: 0.78, y: 0.5, shape: 'square' },
        ]),
        svgAltTh: 'รูสะท้อนข้ามแกนตั้ง (ซ้าย-ขวา) แทนเส้นทแยงมุม',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.22, y: 0.78, shape: 'circle' },
          { x: 0.22, y: 0.22, shape: 'circle' },
          { x: 0.22, y: 0.5, shape: 'square' },
        ]),
        svgAltTh: 'รูสะท้อนข้ามแกนนอน (บน-ล่าง) แทนเส้นทแยงมุม',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.22, y: 0.78, shape: 'circle' },
          { x: 0.5, y: 0.22, shape: 'circle' },
          { x: 0.22, y: 0.5, shape: 'square' },
          { x: 0.78, y: 0.22, shape: 'square' },
        ]),
        svgAltTh: 'สลับตำแหน่งรูปวงกลมกับสี่เหลี่ยมบนซีกขวาบน',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg(pUnfolded013),
        svgAltTh: 'รูวงกลมที่ซ้ายล่างและขวาบนสมมาตรข้ามเส้นทแยงมุม และรูสี่เหลี่ยมที่กลางขอบซ้ายคู่กับกลางขอบบน',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.22, y: 0.78, shape: 'circle' },
          { x: 0.78, y: 0.22, shape: 'circle' },
          { x: 0.22, y: 0.22, shape: 'circle' },
          { x: 0.78, y: 0.78, shape: 'circle' },
          { x: 0.22, y: 0.5, shape: 'square' },
          { x: 0.5, y: 0.22, shape: 'square' },
        ]),
        svgAltTh: 'มีรูวงกลมครบ 4 มุมเกินจำนวนชั้นพับ',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'รอยพับคือเส้นทแยงมุม $y = x$ (ซ้ายบนถึงขวาล่าง) ซึ่งสะท้อนพิกัด $(x, y) \\mapsto (y, x)$:\n- รูวงกลมที่มุมซ้ายล่าง $(0.22, 0.78)$ สะท้อนไปอยู่ที่มุมขวาบน $(0.78, 0.22)$\n- รูสี่เหลี่ยมที่กึ่งกลางขอบซ้าย $(0.22, 0.50)$ สะท้อนไปอยู่ที่กึ่งกลางขอบบน $(0.50, 0.22)$\nและพับเพียง $1$ ครั้ง จึงมีอย่างละ $2$ รู ตรงกับตัวเลือก D',
      distractors: {
        A: 'สะท้อนข้ามแกนตั้งแทนเส้นทแยงมุม',
        B: 'สะท้อนข้ามแกนนอนแทนเส้นทแยงมุม',
        C: 'สลับรูปทรงระหว่างวงกลมกับสี่เหลี่ยมฝั่งขวาบน',
        D: 'ถูกต้อง — สมมาตรตรงตามเส้นทแยงมุม $y = x$ ทั้งสองรูปทรง',
        E: 'พับเพียง 1 ครั้ง (2 ชั้น) จึงไม่สามารถเกิดวงกลม 4 รูได้',
      },
    },
    tips: ['รอยพับทแยงมุมซ้ายบน–ขวาล่าง จำง่าย ๆ ว่า "ขอบซ้าย ↔ ขอบบน" และ "มุมซ้ายล่าง ↔ มุมขวาบน"'],
    tags: ['tpat1', 'spatial', 'paper-folding', 'diagonal'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-014',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'เมทริกซ์ภาพ 3×3 (กฎซ้อนทับตัดทิ้ง XOR)',
    subtopic: 'iq-spatial',
    difficulty: 4,
    type: 'figure-mcq',
    stem: 'พิจารณาตารางเมทริกซ์ $3 \\times 3$ ดังภาพ โดยแต่ละช่องเป็นตารางย่อย $3 \\times 3$ ที่มีความสัมพันธ์สอดคล้องกันทั้งแนวนอนและแนวตั้ง รูปที่ควรเติมแทนเครื่องหมาย ? คือข้อใด?',
    figureSvg: renderMatrix3x3Svg(pMatrix014),
    figureAltTh:
      'เมทริกซ์ 3x3 ของตารางย่อย 3x3 ที่ใช้กฎ XOR: ในแต่ละแถวและคอลัมน์ ช่องที่ 3 เกิดจากการนำช่อง 1 และช่อง 2 มาซ้อนกันโดยตัดช่องที่แรเงาซ้ำออก',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([2, 5, 6])),
        svgAltTh: 'ตารางย่อย 3x3 แรเงา 3 ช่องที่ตำแหน่งขวาบน กลางขวา และซ้ายล่าง',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([1, 3])),
        svgAltTh: 'ตารางย่อย 3x3 แรเงาเฉพาะช่องที่ซ้ำกัน (บนกลางและซ้ายกลาง)',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([1, 2, 3, 5, 6])),
        svgAltTh: 'ตารางย่อย 3x3 แรเงารวมทุกช่องโดยไม่ตัดช่องซ้ำ (5 ช่อง)',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([0, 2, 5, 6])),
        svgAltTh: 'ตารางย่อย 3x3 แรเงา 4 ช่องที่ซ้ายบน ขวาบน กลางขวา และซ้ายล่าง',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([2, 4, 6])),
        svgAltTh: 'ตารางย่อย 3x3 แรเงาแนวทแยงขวาบน กลาง และซ้ายล่าง',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'กฎของเมทริกซ์คือการซ้อนทับแบบ **XOR (ซ้ำกันให้หักล้างหายไป คงไว้เฉพาะช่องที่ปรากฏเพียงภาพเดียว)** ซึ่งใช้ได้ทั้งแนวนอนและแนวตั้ง:\n- แถวที่ 1: ช่องกลางบนและกลางแผ่นซ้ำกันจึงหายไป เหลือซ้ายบนกับขวาบน\n- แถวที่ 3: ภาพที่ 1 มี {บนกลาง, ซ้ายกลาง, ซ้ายล่าง} ซ้อนกับภาพที่ 2 {บนกลาง, ขวาบน, ซ้ายกลาง, ขวากลาง} ตัดตำแหน่งที่ซ้ำ {บนกลาง, ซ้ายกลาง} ออก เหลือ **{ขวาบน, ขวากลาง, ซ้ายล่าง}** (ตรวจแนวตั้งคอลัมน์ที่ 3: {ซ้ายบน, ขวาบน} XOR {ซ้ายบน, ขวากลาง, ซ้ายล่าง} ได้ผลลัพธ์เดียวกันเป๊ะ!) ตรงกับตัวเลือก A',
      distractors: {
        A: 'ถูกต้อง — ผลลัพธ์ XOR ทั้งแนวนอนและแนวตั้งคือ {ขวาบน, ขวากลาง, ซ้ายล่าง}',
        B: 'ใช้กฎ AND (เก็บเฉพาะช่องที่ซ้ำ) ซึ่งขัดกับแถวที่ 1 และ 2',
        C: 'ใช้กฎ OR (รวมทั้งหมดไม่ตัดซ้ำ) ซึ่งขัดกับแถวที่ 1 และ 2',
        D: 'ลืมตัดช่องซ้ายบนออกเมื่อคิดจากคอลัมน์ที่ 3',
        E: 'เกิดช่องกลางแผ่นโดยไม่มีอยู่ในแถวที่ 3 เลย',
      },
    },
    tips: [
      'เมื่อเห็นตารางย่อย 3×3 ในเมทริกซ์ ให้ทดสอบกฎซ้อนทับ 3 แบบทันที: รวม (OR), ซ้ำ (AND), หรือหักล้างช่องซ้ำ (XOR)',
    ],
    tags: ['tpat1', 'spatial', 'matrix', 'xor'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },
  {
    id: 'tpat1-p-iqs-015',
    exam: 'tpat1',
    pool: 'practice',
    part: 'part1-reasoning',
    section: 'iq-numerical-logic',
    topic: 'การอนุมานด้านตรงข้ามจากมุมมองลูกบาศก์ 3 มิติ',
    subtopic: 'iq-spatial',
    difficulty: 5,
    type: 'figure-mcq',
    stem: 'ภาพทั้ง $3$ มุมมองด้านล่างเป็นลูกบาศก์ลูกเดียวกันซึ่งแต่ละด้านมีสัญลักษณ์แตกต่างกันทั้ง $6$ ด้าน ได้แก่ จุดแดง, สี่เหลี่ยมดำ, วงแหวนเขียว, ข้าวหลามตัดเหลือง, เครื่องหมายบวกแดง และสามเหลี่ยมเขียว จงหาว่าด้านที่อยู่ **ตรงข้ามกับสี่เหลี่ยมดำ** คือสัญลักษณ์ใด?',
    figureSvg: renderMultiIsoCubesSvg([
      { spec: pView015A, caption: 'มุมมองที่ 1' },
      { spec: pView015B, caption: 'มุมมองที่ 2' },
      { spec: pView015C, caption: 'มุมมองที่ 3' },
    ]),
    figureAltTh:
      'ลูกบาศก์ 3 มุมมอง: มุมมอง 1 ด้านบน=บวกแดง หน้าซ้าย=จุดแดง หน้าขวา=สี่เหลี่ยมดำ; มุมมอง 2 ด้านบน=บวกแดง หน้าซ้าย=สี่เหลี่ยมดำ หน้าขวา=วงแหวนเขียว; มุมมอง 3 ด้านบน=จุดแดง หน้าซ้าย=บวกแดง หน้าขวา=ข้าวหลามตัดเหลือง',
    choices: [
      { id: 'A', text: 'จุดแดง' },
      { id: 'B', text: 'วงแหวนเขียว' },
      { id: 'C', text: 'เครื่องหมายบวกแดง' },
      { id: 'D', text: 'สามเหลี่ยมเขียว' },
      { id: 'E', text: 'ข้าวหลามตัดเหลือง' },
    ],
    answer: 'E',
    explanation: {
      summary:
        '1) จากมุมมองที่ 1, 2 และ 3 พบว่า **เครื่องหมายบวกแดง** อยู่ติดกับทั้ง จุดแดง, สี่เหลี่ยมดำ, วงแหวนเขียว และข้าวหลามตัดเหลือง ครบ $4$ ด้านข้างรอบตัว ดังนั้นด้านตรงข้ามของบวกแดงคือ **สามเหลี่ยมเขียว**\n2) เมื่อวางบวกแดงไว้ด้านบน ลำดับ $4$ ด้านข้างรอบเอวจากซ้ายไปขวา (จากมุมมอง 1 และ 2) คือ **จุดแดง → สี่เหลี่ยมดำ → วงแหวนเขียว** ดังนั้นด้านที่อยู่ตรงข้ามจุดแดงคือ **วงแหวนเขียว**\n3) เมื่อเหลือเพียง $2$ ด้านข้างที่ยังไม่มีคู่ตรงข้าม คือ สี่เหลี่ยมดำ กับ ข้าวหลามตัดเหลือง จึงสรุปได้แน่นอนว่าด้านตรงข้ามสี่เหลี่ยมดำคือ **ข้าวหลามตัดเหลือง**',
      distractors: {
        A: 'จุดแดงอยู่ติดกับสี่เหลี่ยมดำโดยตรงในมุมมองที่ 1 จึงอยู่ตรงข้ามไม่ได้',
        B: 'วงแหวนเขียวอยู่ติดกับสี่เหลี่ยมดำโดยตรงในมุมมองที่ 2 (วงแหวนเขียวตรงข้ามจุดแดง)',
        C: 'เครื่องหมายบวกแดงอยู่ติดกับสี่เหลี่ยมดำในมุมมองที่ 1 และ 2',
        D: 'สามเหลี่ยมเขียวอยู่ตรงข้ามเครื่องหมายบวกแดง ไม่ใช่สี่เหลี่ยมดำ',
        E: 'ถูกต้อง — คู่ด้านตรงข้ามทั้ง 3 คู่คือ บวกแดง↔สามเหลี่ยมเขียว, จุดแดง↔วงแหวนเขียว และ สี่เหลี่ยมดำ↔ข้าวหลามตัดเหลือง',
      },
    },
    tips: [
      'หาด้านที่ปรากฏบ่อยที่สุดก่อน (ในข้อนี้คือ บวกแดง) เพื่อลิสต์ด้านข้างทั้ง 4 ด้านรอบตัวมัน จะได้คู่ตรงข้ามครบทั้ง 3 คู่อย่างรวดเร็ว',
    ],
    tags: ['tpat1', 'spatial', 'multi-view-cube'],
    estimatedSeconds: 70,
    source: 'original',
    version: 1,
  },
];
