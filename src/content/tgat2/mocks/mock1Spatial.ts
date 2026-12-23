import type { Question } from '../../../lib/schema';
import {
  buildValidIsoCubeFromNet,
  clockInner,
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
  renderOrthoGridSvg,
  renderPaperFoldSequenceSvg,
  renderSequence4Svg,
  renderSingleFrameChoiceSvg,
  renderUnfoldedPaperChoiceSvg,
  type BlockCoord,
  type NetCell,
  type Punch,
} from '../svg';

// Mock 003: Distinct 2-3-1 cube net P-U (opposites: P-S, Q-U, R-T)
const mockOffsetNet003: NetCell[] = [
  { r: 0, c: 0, motif: { kind: 'label', text: 'P', color: '#1E293B' } },
  { r: 0, c: 1, motif: { kind: 'label', text: 'Q', color: '#4338CA', fill: '#EEF2FF' } },
  { r: 1, c: 1, motif: { kind: 'label', text: 'R', color: '#1E293B' } },
  { r: 1, c: 2, motif: { kind: 'label', text: 'S', color: '#1E293B' } },
  { r: 1, c: 3, motif: { kind: 'label', text: 'T', color: '#1E293B' } },
  { r: 2, c: 3, motif: { kind: 'label', text: 'U', color: '#1E293B' } },
];

// Mock 004: 12-block stepped 3D stack
const mBlocks004: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [2, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [2, 1, 0],
  [0, 2, 0],
  [0, 0, 1],
  [1, 0, 1],
  [2, 0, 1],
  [0, 1, 1],
  [0, 0, 2],
];

// Mock 005: 2-fold inner corner punch
const mFolds005 = ['left-to-right', 'top-to-bottom'] as const;
const mPunch005: Punch[] = [{ x: 0.65, y: 0.65, shape: 'circle' }];
const mUnfolded005 = computeUnfoldedPunches([...mFolds005], mPunch005);

// Mock 006: T-shaped cube net with Thai labels
const mNet006: NetCell[] = [
  { r: 0, c: 0, motif: { kind: 'label', text: 'ก', color: '#1E293B' } },
  { r: 0, c: 1, motif: { kind: 'label', text: 'ข', color: '#1E293B' } },
  { r: 0, c: 2, motif: { kind: 'label', text: 'ค', color: '#1E293B' } },
  { r: 1, c: 1, motif: { kind: 'label', text: 'ง', color: '#4338CA', fill: '#EEF2FF' } },
  { r: 2, c: 1, motif: { kind: 'label', text: 'จ', color: '#1E293B' } },
  { r: 3, c: 1, motif: { kind: 'label', text: 'ฉ', color: '#1E293B' } },
];

// Mock 007: Compass-key with vertical mirror line on the right
const mMirror007 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120" width="180" height="120">
  <rect width="180" height="120" rx="12" fill="#F8FAFC"/>
  <g transform="translate(68,54)">
    <circle cx="-16" cy="0" r="16" fill="#EEF2FF" stroke="#1E293B" stroke-width="2.2"/>
    <circle cx="-16" cy="0" r="5" fill="#4338CA"/>
    <rect x="0" y="-5" width="32" height="10" fill="#1E293B"/>
    <rect x="18" y="5" width="7" height="15" fill="#4338CA"/>
    <rect x="27" y="5" width="5" height="9" fill="#0F766E"/>
  </g>
  <line x1="138" y1="16" x2="138" y2="96" stroke="#BE123C" stroke-width="2.4" stroke-dasharray="5 3"/>
  <text x="138" y="111" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="11" font-weight="600" fill="#BE123C">แนวกระจก</text>
  <text x="68" y="111" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="11" fill="#475569">รูปต้นแบบ</text>
</svg>`;

// Mock 008: Z-shaped footprint for Top View
const mBlocks008: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [1, 2, 0],
  [2, 2, 0],
  [1, 0, 1],
  [1, 1, 1],
];

// Mock 009: Stepped stack for Right-Side View (front-to-back heights = 1, 2, 3)
const mBlocks009: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [0, 0, 1],
  [0, 0, 2],
  [0, 1, 0],
  [1, 1, 0],
  [1, 1, 1],
  [1, 2, 0],
];

// Mock 010: Offset 1-4-1 net (opposites: dot-plus, square-circle, triangle-cross)
const mNet010: NetCell[] = [
  { r: 0, c: 0, motif: { kind: 'dot', color: '#4338CA' } },
  { r: 1, c: 0, motif: { kind: 'square', color: '#0F766E' } },
  { r: 1, c: 1, motif: { kind: 'triangle', color: '#B45309' } },
  { r: 1, c: 2, motif: { kind: 'circle', color: '#BE123C' } },
  { r: 1, c: 3, motif: { kind: 'cross', color: '#334155' } },
  { r: 2, c: 2, motif: { kind: 'plus', color: '#4338CA' } },
];
const mValidCube010 = buildValidIsoCubeFromNet(mNet010, 0, 1);

// Mock 012: Thai-lettered cube from 2 views (opposites: ก-ฉ, ข-จ, ค-ง)
const mNet012: NetCell[] = [
  { r: 1, c: 1, motif: { kind: 'label', text: 'ก', color: '#4338CA' } },
  { r: 1, c: 2, motif: { kind: 'label', text: 'ข', color: '#0F766E' } },
  { r: 1, c: 3, motif: { kind: 'label', text: 'ฉ', color: '#334155' } },
  { r: 1, c: 0, motif: { kind: 'label', text: 'จ', color: '#B45309' } },
  { r: 0, c: 1, motif: { kind: 'label', text: 'ค', color: '#BE123C' } },
  { r: 2, c: 1, motif: { kind: 'label', text: 'ง', color: '#1E293B' } },
];

// Mock 013: 2-fold paper with 2 shapes (circle + diamond)
const mFolds013 = ['right-to-left', 'top-to-bottom'] as const;
const mPunch013: Punch[] = [
  { x: 0.24, y: 0.84, shape: 'circle' },
  { x: 0.36, y: 0.64, shape: 'diamond' },
];
const mUnfolded013 = computeUnfoldedPunches([...mFolds013], mPunch013);

// Mock 016: 5-cell stretched-Z base + 5 candidate 6th-cell slots (only D at (0,1) is valid!)
const mMissingFaceNet016 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 212" width="280" height="212">
  <rect width="280" height="212" rx="12" fill="#F8FAFC"/>
  <g fill="#C7D2FE" stroke="#1E293B" stroke-width="2">
    <rect x="52" y="54" width="40" height="40"/>
    <rect x="92" y="54" width="40" height="40"/>
    <rect x="132" y="54" width="40" height="40"/>
    <rect x="132" y="94" width="40" height="40"/>
    <rect x="172" y="94" width="40" height="40"/>
  </g>
  <g fill="#FFFFFF" stroke="#4338CA" stroke-width="1.8" stroke-dasharray="4 3">
    <rect x="52" y="94" width="40" height="40"/>
    <rect x="92" y="94" width="40" height="40"/>
    <rect x="172" y="54" width="40" height="40"/>
    <rect x="92" y="14" width="40" height="40"/>
    <rect x="132" y="134" width="40" height="40"/>
  </g>
  <g font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#4338CA">
    <text x="72" y="120">A</text>
    <text x="112" y="120">B</text>
    <text x="192" y="80">C</text>
    <text x="112" y="40">D</text>
    <text x="152" y="160">E</text>
  </g>
  <text x="140" y="198" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" fill="#475569">เลือกช่องที่ 6 เพื่อให้พับเป็นลูกบาศก์ได้</text>
</svg>`;

// Mock 017: Directional 1-3-2 net (opposites: arrow-circle, stripe-h-half-top, dot-square)
const mNet017: NetCell[] = [
  { r: 0, c: 1, motif: { kind: 'arrow', color: '#4338CA' } },
  { r: 1, c: 0, motif: { kind: 'stripe-h', color: '#0F766E' } },
  { r: 1, c: 1, motif: { kind: 'dot', color: '#BE123C' } },
  { r: 1, c: 2, motif: { kind: 'half-top', color: '#B45309' } },
  { r: 2, c: 2, motif: { kind: 'circle', color: '#4338CA' } },
  { r: 2, c: 3, motif: { kind: 'square', color: '#334155' } },
];
const mValidCube017 = buildValidIsoCubeFromNet(mNet017, 0, 2);

// Mock 018: 3-step fold (left-to-right, bottom-to-top, diag-tr-bl)
const mFolds018 = ['left-to-right', 'bottom-to-top', 'diag-tr-bl'] as const;
const mPunch018: Punch[] = [{ x: 0.86, y: 0.36, shape: 'circle' }];
const mUnfolded018 = computeUnfoldedPunches([...mFolds018], mPunch018);

// Mock 019: Partial 3×3×2 cuboid (12 blocks present -> needs 6 more to reach 18)
const mBlocks019: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [2, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [2, 1, 0],
  [0, 2, 0],
  [1, 2, 0],
  [0, 0, 1],
  [1, 0, 1],
  [2, 0, 1],
  [0, 1, 1],
];

// Mock 020: 3×3 Visual XOR Matrix (Col 3 = Col 1 XOR Col 2)
const mMatrix020Cells = [
  miniGrid3x3Inner([0, 1, 3, 4]),
  miniGrid3x3Inner([1, 2, 4, 5]),
  miniGrid3x3Inner([0, 2, 3, 5]),
  miniGrid3x3Inner([0, 2, 4, 8]),
  miniGrid3x3Inner([2, 4, 6, 8]),
  miniGrid3x3Inner([0, 6]),
  miniGrid3x3Inner([0, 3, 4, 6]),
  miniGrid3x3Inner([0, 1, 2, 4]),
  '',
];

export const mock1Spatial: Question[] = [
  {
    id: 'tgat2-m1-spa-001',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การหมุนภาพ 2 มิติ',
    subtopic: 'folding-rotation',
    difficulty: 1,
    type: 'figure-mcq',
    stem: 'หากหมุนภาพบล็อกรูปตัว L ดังภาพไป $180^\\circ$ บนระนาบ 2 มิติ (โดยไม่พลิกกลับด้าน) จะได้ภาพใด?',
    figureSvg: renderAsymmetricShapeSvg('tetris-J', { rotDeg: 0, size: 116, caption: 'ภาพต้นแบบ' }),
    figureAltTh:
      'บล็อกตัว L 4 ช่อง: ด้านบนสุดเป็นช่องสีน้ำเงินมีจุดขาว และปลายฐานด้านขวาล่างเป็นช่องสีเขียวมีสามเหลี่ยมขาว',
    choices: [
      {
        id: 'A',
        svg: renderAsymmetricShapeSvg('tetris-J', { rotDeg: 180, size: 92 }),
        svgAltTh: 'ภาพหมุน 180 องศา ช่องสีเขียวสามเหลี่ยมกลับหัวอยู่มุมซ้ายบน ช่องน้ำเงินจุดขาวอยู่ด้านล่าง',
      },
      {
        id: 'B',
        svg: renderAsymmetricShapeSvg('tetris-J', { rotDeg: 90, size: 92 }),
        svgAltTh: 'ภาพหมุนตามเข็มนาฬิกา 90 องศา',
      },
      {
        id: 'C',
        svg: renderAsymmetricShapeSvg('tetris-J', { rotDeg: 270, size: 92 }),
        svgAltTh: 'ภาพหมุนทวนเข็มนาฬิกา 90 องศา',
      },
      {
        id: 'D',
        svg: renderAsymmetricShapeSvg('tetris-J', { rotDeg: 180, mirrorX: true, size: 92 }),
        svgAltTh: 'ภาพสะท้อนบน-ล่างแทนที่จะเป็นการหมุน 180 องศา',
      },
      {
        id: 'E',
        svg: renderAsymmetricShapeSvg('tetris-J', { rotDeg: 0, mirrorX: true, size: 92 }),
        svgAltTh: 'ภาพสะท้อนซ้าย-ขวาโดยไม่หมุน',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'การหมุน $180^\\circ$ จะกลับทิศทั้งบน-ล่างและซ้าย-ขวาพร้อมกัน: ช่องสีน้ำเงินมีจุดขาวที่เดิมอยู่บนซ้ายจะย้ายไปอยู่ล่างขวา และช่องสีเขียวมีสามเหลี่ยมที่เดิมอยู่ล่างขวาจะย้ายไปอยู่บนซ้ายพร้อมสามเหลี่ยมชี้ลง ตรงกับตัวเลือก A',
      distractors: {
        A: 'ถูกต้อง — เป็นการหมุน $180^\\circ$ สมบูรณ์ทั้งตำแหน่งและทิศทางสามเหลี่ยม',
        B: 'เป็นการหมุนตามเข็มนาฬิกา $90^\\circ$',
        C: 'เป็นการหมุนทวนเข็มนาฬิกา $90^\\circ$',
        D: 'เป็นภาพสะท้อนบน-ล่าง (ไม่ได้สลับซ้าย-ขวา)',
        E: 'เป็นภาพสะท้อนซ้าย-ขวา (ไม่ได้สลับบน-ล่าง)',
      },
    },
    tips: ['การหมุน $180^\\circ$ คือการกลับหัว-ท้ายและซ้าย-ขวาพร้อมกัน (มุมล่างขวาต้องย้ายไปมุมบนซ้าย)'],
    tags: ['mock', 'spatial', 'rotation'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-002',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'อนุกรมภาพวงกลมแบ่งส่วน',
    subtopic: 'folding-rotation',
    difficulty: 1,
    type: 'figure-mcq',
    stem: 'พิจารณาแบบรูปการเคลื่อนที่ของส่วนที่แรเงาสีน้ำเงินในรูปที่ 1 ถึง 3 ภาพในรูปที่ 4 ควรตรงกับข้อใด?',
    figureSvg: renderSequence4Svg([
      pieSectorsInner(8, [0]),
      pieSectorsInner(8, [2]),
      pieSectorsInner(8, [4]),
    ]),
    figureAltTh:
      'วงกลมแบ่ง 8 ส่วน 4 กรอบ: รูปที่ 1 แรเงาช่อง 12-1:30 น., รูปที่ 2 แรเงาช่อง 3-4:30 น., รูปที่ 3 แรเงาช่อง 6-7:30 น., รูปที่ 4 เป็นเครื่องหมายคำถาม',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [5])),
        svgAltTh: 'แรเงาช่องที่ 6 (7:30-9:00 น.)',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [6])),
        svgAltTh: 'แรเงาช่องที่ 7 (9:00-10:30 น.)',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [7])),
        svgAltTh: 'แรเงาช่องที่ 8 (10:30-12:00 น.)',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [0])),
        svgAltTh: 'แรเงาช่องที่ 1 (ซ้ำรูปที่ 1)',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(pieSectorsInner(8, [3])),
        svgAltTh: 'แรเงาช่องที่ 4 (4:30-6:00 น.)',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'วงกลมถูกแบ่งออกเป็น $8$ ส่วนเท่า ๆ กัน (ส่วนละ $45^\\circ$) ส่วนที่แรเงาหมุนตามเข็มนาฬิกาครั้งละ $2$ ช่อง ($90^\\circ$): ช่องที่ $1 \\to 3 \\to 5 \\to 7$ (ช่วง 9:00–10:30 น.) ซึ่งตรงกับตัวเลือก B',
      distractors: {
        A: 'เลื่อนตามเข็มนาฬิกาไปเพียง $1$ ช่อง แทนที่จะเป็น $2$ ช่อง',
        B: 'ถูกต้อง — หมุนตามเข็มนาฬิกาต่ออีก $2$ ช่อง ($90^\\circ$) ไปอยู่ช่องที่ $7$',
        C: 'เลื่อนเกินไป $3$ ช่อง',
        D: 'ซ้ำกับรูปที่ 1 (ซึ่งจะเป็นตำแหน่งของรูปที่ 5)',
        E: 'หมุนย้อนกลับผิดทิศทาง',
      },
    },
    tips: ['กำหนดหมายเลขช่อง $1$ ถึง $8$ ตามเข็มนาฬิกาแล้วแปลงเป็นอนุกรมเลข ($1, 3, 5, 7$) จะเห็นคำตอบทันที'],
    tags: ['mock', 'spatial', 'pattern', 'rotation'],
    estimatedSeconds: 30,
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
    stem: 'จากแผ่นคลี่ลูกบาศก์แบบ 2-3-1 ดังภาพ เมื่อพับเป็นทรงลูกบาศก์สมบูรณ์แล้ว ด้านที่มีตัวอักษร **Q** จะอยู่ตรงข้ามกับด้านใด?',
    figureSvg: renderCubeNetSvg(mockOffsetNet003, { cellSize: 44 }),
    figureAltTh:
      'แผ่นคลี่ลูกบาศก์แบบ 2-3-1 ตัวอักษร P ถึง U: แถวบนมี P, Q แถวกลางมี R, S, T (R อยู่ใต้ Q) และแถวล่างมี U อยู่ใต้ T',
    choices: [
      { id: 'A', text: 'ด้าน P' },
      { id: 'B', text: 'ด้าน R' },
      { id: 'C', text: 'ด้าน S' },
      { id: 'D', text: 'ด้าน T' },
      { id: 'E', text: 'ด้าน U' },
    ],
    answer: 'E',
    explanation: {
      summary:
        'หาคู่ด้านตรงข้ามจากแผ่นคลี่แบบ 2-3-1:\n- แถวกลาง R-S-T เว้น $1$ ช่อง → **R ตรงข้าม T**\n- รูปตัว Z (P-Q-R-S) → **P ตรงข้าม S**\n- รูปตัว Z (Q-R-S-T-U หรือคู่ที่เหลือ) → **Q ตรงข้าม U** (เมื่อพับ R-S-T เป็น $3$ ด้านข้างและ P เป็นด้านที่ $4$ แล้ว Q จะปิดฝาด้านหนึ่งและ U จะปิดฝาฝั่งตรงข้ามพอดี)',
      distractors: {
        A: 'ด้าน P อยู่ติดกับด้าน Q (และตรงข้ามกับด้าน S)',
        B: 'ด้าน R อยู่ติดกับด้าน Q ด้านล่าง (และตรงข้ามกับด้าน T)',
        C: 'ด้าน S ตรงข้ามกับด้าน P และพับมาอยู่ติดกับด้าน Q',
        D: 'ด้าน T ตรงข้ามกับด้าน R และพับมาอยู่ติดกับด้าน Q',
        E: 'ถูกต้อง — ด้าน Q อยู่ตรงข้ามกับด้าน U พอดี',
      },
    },
    tips: [
      'ในแผ่นคลี่แบบ 2-3-1 ให้ตัดคู่ที่เห็นชัดก่อน (เว้น 1 ช่อง R↔T และตัว Z สั้น P↔S) เหลือ $2$ ด้านสุดท้าย (Q↔U) ย่อมเป็นคู่ตรงข้ามกันทันที',
    ],
    tags: ['mock', 'spatial', 'cube-folding'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-004',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การนับลูกบาศก์ 3 มิติ',
    subtopic: 'folding-rotation',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'กองลูกบาศก์ดังภาพประกอบด้วยลูกบาศก์ขนาดเท่ากันทั้งหมดกี่ลูก? (กำหนดให้ลูกบาศก์ชั้นบนทุกลูกมีลูกบาศก์รองรับอยู่ด้านล่างเต็มทุกตำแหน่ง)',
    figureSvg: renderIsoBlocksSvg(mBlocks004, { caption: 'กองลูกบาศก์ 3 ชั้นแบบขั้นบันได' }),
    figureAltTh: 'กองลูกบาศก์ 3 มิติ: ชั้นล่างมี 7 ลูก ชั้นกลางมี 4 ลูก และชั้นบนสุดมี 1 ลูกที่มุมหลังซ้าย',
    choices: [
      { id: 'A', text: '$10$ ลูก' },
      { id: 'B', text: '$11$ ลูก' },
      { id: 'C', text: '$12$ ลูก' },
      { id: 'D', text: '$13$ ลูก' },
      { id: 'E', text: '$14$ ลูก' },
    ],
    answer: 'C',
    explanation: {
      summary:
        'นับแยกตามชั้นแนวนอนจากล่างขึ้นบน:\n- ชั้นล่าง (ชั้นที่ 1): แถวหลัง $3$ + แถวกลาง $3$ + แถวหน้าซ้าย $1$ = $7$ ลูก\n- ชั้นกลาง (ชั้นที่ 2): แถวหลัง $3$ + แถวกลางซ้าย $1$ = $4$ ลูก\n- ชั้นบนสุด (ชั้นที่ 3): มุมหลังซ้าย $1$ ลูก\nรวมทั้งสิ้น $= 7 + 4 + 1 = 12$ ลูก',
      distractors: {
        A: 'ลืมลูกบาศก์ที่ถูกซ่อนอยู่ด้านล่างของเสาสูงจำนวน $2$ ลูก',
        B: 'นับขาดลูกที่ถูกบังไป $1$ ลูก',
        C: 'ถูกต้อง — $7 + 4 + 1 = 12$ ลูก',
        D: 'นับเกินมา $1$ ลูกในชั้นกลาง',
        E: 'นับเกินโดยเผลอคิดว่าชั้นล่างเป็นฐาน $3 \\times 3$ เต็ม',
      },
    },
    tips: [
      'เขียนแผนผังความสูงทีละช่องจากด้านหลังมาด้านหน้า: แถวหลัง (3, 2, 2) + แถวกลาง (2, 1, 1) + แถวหน้า (1) = 12 ลูก',
    ],
    tags: ['mock', 'spatial', '3d-blocks', 'counting'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-005',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกระดาษและเจาะรู',
    subtopic: 'folding-rotation',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'พับกระดาษสี่เหลี่ยมจัตุรัสสองครั้งตามลำดับแล้วเจาะรูวงกลม $1$ รูใกล้มุมรอยพับด้านในดังภาพ เมื่อคลี่กระดาษออกจนเต็มแผ่นจะได้ภาพใด?',
    figureSvg: renderPaperFoldSequenceSvg([...mFolds005], mPunch005),
    figureAltTh:
      'พับกระดาษจากซ้ายไปขวา แล้วพับจากบนลงล่าง จากนั้นเจาะรูวงกลมใกล้มุมซ้ายบนของจตุภาคขวาล่าง (มุมกึ่งกลางแผ่น)',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.18, y: 0.18 },
          { x: 0.82, y: 0.18 },
          { x: 0.18, y: 0.82 },
          { x: 0.82, y: 0.82 },
        ]),
        svgAltTh: 'รูเจาะ 4 รูอยู่ใกล้ทั้งสี่มุมด้านนอกของแผ่นกระดาษ',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.65, y: 0.35 },
          { x: 0.65, y: 0.65 },
        ]),
        svgAltTh: 'รูเจาะเพียง 2 รูทางครึ่งขวาของแผ่นกระดาษ',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.35, y: 0.65 },
          { x: 0.65, y: 0.65 },
        ]),
        svgAltTh: 'รูเจาะเพียง 2 รูทางครึ่งล่างของแผ่นกระดาษ',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg(mUnfolded005),
        svgAltTh: 'รูเจาะ 4 รูเรียงเป็นรูปสี่เหลี่ยมจัตุรัสเล็กกระจุกใกล้จุดกึ่งกลางแผ่นกระดาษ',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.5, y: 0.2 },
          { x: 0.8, y: 0.5 },
          { x: 0.5, y: 0.8 },
          { x: 0.2, y: 0.5 },
        ]),
        svgAltTh: 'รูเจาะ 4 รูอยู่กึ่งกลางขอบทั้งสี่ด้าน',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'มุมซ้ายบนของจตุภาคขวาล่างคือจุดตัดของรอยพับทั้งสอง (จุดกึ่งกลางแผ่นกระดาษ) เมื่อเจาะรูใกล้มุมด้านในนี้แล้วคลี่ขึ้นบนและคลี่ไปซ้าย รูทั้ง $4$ รูจึงเรียงสมมาตรกระจุกอยู่รอบจุดกึ่งกลางแผ่น ตรงกับตัวเลือก D',
      distractors: {
        A: 'เป็นกรณีที่เจาะใกล้มุมขอบนอก (ขวาล่างสุด) ไม่ใช่มุมรอยพับด้านใน',
        B: 'ลืมคลี่รอยพับแนวตั้ง (ครั้งที่ 1)',
        C: 'ลืมคลี่รอยพับแนวนอน (ครั้งที่ 2)',
        D: 'ถูกต้อง — เกิดรู $4$ รูรอบจุดกึ่งกลางแผ่นอย่างสมมาตร',
        E: 'เกิดเมื่อเจาะบนแนวรอยพับด้านนอก ไม่ใช่บริเวณมุมตัดกลาง',
      },
    },
    tips: [
      'เช็กตำแหน่งเจาะรูเทียบกับ "จุดตัดของรอยพับ" ถ้ารูใกล้จุดตัดรอยพับ เมื่อคลี่ออกทุกรูจะกระจุกอยู่รอบกึ่งกลางแผ่นเสมอ',
    ],
    tags: ['mock', 'spatial', 'paper-folding'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-006',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกล่อง (แผ่นคลี่ตัว T)',
    subtopic: 'folding-rotation',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่ลูกบาศก์รูปตัว T ดังภาพให้เป็นทรงลูกบาศก์สมบูรณ์ ด้านที่มีอักษร **"ง"** จะอยู่ตรงข้ามกับด้านใด?',
    figureSvg: renderCubeNetSvg(mNet006, { cellSize: 42 }),
    figureAltTh: 'แผ่นคลี่ลูกบาศก์รูปตัว T แถวบนเรียง ก, ข, ค และแถวตั้งใต้ ข เรียงลงมาเป็น ง, จ, ฉ',
    choices: [
      { id: 'A', text: 'ด้าน ฉ' },
      { id: 'B', text: 'ด้าน ก' },
      { id: 'C', text: 'ด้าน ข' },
      { id: 'D', text: 'ด้าน ค' },
      { id: 'E', text: 'ด้าน จ' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'หาคู่ด้านตรงข้ามโดยเว้น $1$ ช่องในแนวตรงเดียวกัน:\n- แนวนอน ก-ข-ค: ก ตรงข้าม ค\n- แนวตั้ง ข-ง-จ-ฉ: ข ตรงข้าม จ และ **ง ตรงข้าม ฉ**',
      distractors: {
        A: 'ถูกต้อง — ง และ ฉ อยู่ในแนวตั้งเดียวกันเว้นคั่นด้วย จ จึงอยู่ตรงข้ามกัน',
        B: 'ก อยู่ตรงข้ามกับ ค และพับมาอยู่ติดด้านข้างของ ง',
        C: 'ข อยู่ติดกับ ง ด้านบน (และตรงข้ามกับ จ)',
        D: 'ค อยู่ตรงข้ามกับ ก และพับมาติดด้านข้างของ ง',
        E: 'จ อยู่ติดกับ ง ด้านล่าง (และตรงข้ามกับ ข)',
      },
    },
    tips: [
      'ในแผ่นคลี่รูปตัว T แนวตั้ง $4$ ช่อง (ข-ง-จ-ฉ) ใช้กฎเว้น $1$ ช่องได้ทันที: ช่อง 1 ตรงข้าม 3 และช่อง 2 ตรงข้าม 4',
    ],
    tags: ['mock', 'spatial', 'cube-folding'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-007',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การสะท้อนกระจกเงา',
    subtopic: 'folding-rotation',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'หากสะท้อนรูปกุญแจต้นแบบดังภาพข้าม **เส้นแนวกระจกสีแดงทางด้านขวา** ภาพในกระจกเงาจะตรงกับตัวเลือกใด?',
    figureSvg: mMirror007,
    figureAltTh:
      'รูปกุญแจหัวกลมอยู่ด้านซ้าย ก้านชี้ไปทางขวา มีเขี้ยวสีน้ำเงินและสีเขียวห้อยลงด้านล่าง และมีเส้นประแนวตั้งสีแดงเป็นแนวกระจกอยู่ทางขวา',
    choices: [
      {
        id: 'A',
        svg: renderAsymmetricShapeSvg('compass-key', { rotDeg: 180, size: 92 }),
        svgAltTh: 'รูปกุญแจหมุน 180 องศา หัวกลมอยู่ขวา แต่เขี้ยวกุญแจหงายขึ้นด้านบน',
      },
      {
        id: 'B',
        svg: renderAsymmetricShapeSvg('compass-key', { rotDeg: 90, size: 92 }),
        svgAltTh: 'รูปกุญแจหมุนตั้งขึ้น 90 องศา',
      },
      {
        id: 'C',
        svg: renderAsymmetricShapeSvg('compass-key', { rotDeg: 270, size: 92 }),
        svgAltTh: 'รูปกุญแจหมุนตั้งขึ้น 270 องศา',
      },
      {
        id: 'D',
        svg: renderAsymmetricShapeSvg('compass-key', { rotDeg: 180, mirrorX: true, size: 92 }),
        svgAltTh: 'รูปกุญแจสะท้อนบน-ล่าง หัวกลมยังอยู่ซ้ายแต่เขี้ยวกุญแจหงายขึ้นด้านบน',
      },
      {
        id: 'E',
        svg: renderAsymmetricShapeSvg('compass-key', { rotDeg: 0, mirrorX: true, size: 92 }),
        svgAltTh: 'รูปกุญแจสะท้อนซ้าย-ขวา หัวกลมย้ายไปด้านขวา เขี้ยวกุญแจยังห้อยลงด้านล่างโดยเขี้ยวเขียวอยู่ใกล้ซ้ายสุด',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'การสะท้อนข้ามกระจกแนวตั้งจะสลับเฉพาะ "ซ้าย ↔ ขวา" โดยไม่กลับหัว-ท้าย:\n- หัวกุญแจกลมที่อยู่ไกลกระจก (ซ้าย) จะย้ายไปอยู่ไกลกระจกอีกฝั่ง (ขวา)\n- เขี้ยวกุญแจยังคงห้อยชี้ลงด้านล่างเช่นเดิม โดยมีเขี้ยวสั้นสีเขียวอยู่ชิดกระจก (ฝั่งซ้ายของภาพสะท้อน) ตรงกับตัวเลือก E',
      distractors: {
        A: 'เป็นการหมุน $180^\\circ$ ทำให้เขี้ยวกุญแจหงายขึ้นบนผิดกฎกระจกแนวตั้ง',
        B: 'เป็นการหมุน $90^\\circ$ ไม่ใช่การสะท้อน',
        C: 'เป็นการหมุน $270^\\circ$ ไม่ใช่การสะท้อน',
        D: 'เป็นการสะท้อนข้ามกระจกแนวนอน (บน-ล่าง) ไม่ใช่แนวตั้ง',
        E: 'ถูกต้อง — สลับซ้าย-ขวาอย่างสมบูรณ์โดยคงทิศบน-ล่างไว้เหมือนเดิม',
      },
    },
    tips: ['กฎกระจกแนวตั้ง: สิ่งที่ "ใกล้เส้นกระจก" จะยังคงอยู่ "ใกล้เส้นกระจก" และทิศบน-ล่างห้ามเปลี่ยนเด็ดขาด'],
    tags: ['mock', 'spatial', 'reflection'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-008',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'ภาพฉาย 2 มิติ (มุมมองด้านบน)',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'หากมองรูปทรงลูกบาศก์ 3 มิติดังภาพตรงลงมาจาก **ด้านบน (Top View)** โดยหันด้านหน้าลงทางขอบล่างของภาพ จะเห็นผังฐานตรงกับข้อใด?',
    figureSvg: renderIsoBlocksSvg(mBlocks008, { showArrows: true, caption: 'รูปทรงลูกบาศก์ 3 มิติ' }),
    figureAltTh:
      'กองลูกบาศก์ 3 มิติ ฐานรูปตัว Z: แถวหลังมี 2 ช่องฝั่งซ้าย-กลาง แถวกลางมี 1 ช่องตรงกลาง และแถวหน้ามี 2 ช่องฝั่งกลาง-ขวา',
    choices: [
      {
        id: 'A',
        svg: renderOrthoGridSvg([
          [false, true, true],
          [false, true, false],
          [true, true, false],
        ]),
        svgAltTh: 'ผังรูปตัว S (สะท้อนซ้าย-ขวาของตัว Z)',
      },
      {
        id: 'B',
        svg: renderOrthoGridSvg(projectBlocksOrthographic(mBlocks008, 'top')),
        svgAltTh: 'ผังรูปตัว Z: แถวบนมีช่องซ้ายกับกลาง แถวกลางมีช่องกลาง แถวล่างมีช่องกลางกับขวา',
      },
      {
        id: 'C',
        svg: renderOrthoGridSvg([
          [true, true, true],
          [false, true, false],
          [false, true, true],
        ]),
        svgAltTh: 'ผังที่แถวบนมีครบ 3 ช่อง',
      },
      {
        id: 'D',
        svg: renderOrthoGridSvg([
          [true, true, false],
          [true, true, false],
          [false, true, true],
        ]),
        svgAltTh: 'ผังที่มีช่องเกินตรงแถวกลางฝั่งซ้าย',
      },
      {
        id: 'E',
        svg: renderOrthoGridSvg([
          [true, false, false],
          [true, true, true],
          [false, false, true],
        ]),
        svgAltTh: 'ผังตัว Z ที่หมุนตะแคง 90 องศา',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ไล่ตำแหน่งช่องที่มีลูกบาศก์จากแถวหลังมาแถวหน้า (บนลงล่าง):\n- แถวหลัง (บน): ช่องซ้าย และช่องกลาง\n- แถวกลาง: ช่องกลางเพียงช่องเดียว\n- แถวหน้า (ล่าง): ช่องกลาง และช่องขวา\nประกอบกันเป็นรูปตัว Z ตรงกับตัวเลือก B',
      distractors: {
        A: 'กลับซ้าย-ขวาเป็นรูปตัว S',
        B: 'ถูกต้อง — ผังพื้นรูปตัว Z ตรงตามตำแหน่งทุกแถว',
        C: 'แถวหลังฝั่งขวาไม่มีลูกบาศก์',
        D: 'แถวกลางฝั่งซ้ายไม่มีลูกบาศก์',
        E: 'วางผังหมุนผิดแกน $90^\\circ$',
      },
    },
    tips: ['แบ่งตรวจทีละแถว (หลัง → กลาง → หน้า) แล้วเช็กตำแหน่งลูกที่ยื่นออกซ้ายหรือขวา'],
    tags: ['mock', 'spatial', 'orthographic', 'top-view'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-009',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'ภาพฉาย 2 มิติ (มุมมองด้านข้างขวา)',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'หากย้ายมุมมองไปยืนดูรูปทรงลูกบาศก์ดังภาพจาก **ด้านข้างขวา (Right-Side View)** โดยให้ด้านหน้าอยู่ทางซ้ายมือและด้านหลังอยู่ทางขวามือของผู้มอง จะเห็นภาพฉายตรงกับข้อใด?',
    figureSvg: renderIsoBlocksSvg(mBlocks009, { showArrows: true }),
    figureAltTh: 'กองลูกบาศก์ 3 มิติ แถวหน้าสูง 1 ชั้น แถวกลางสูง 2 ชั้น และแถวหลังสูง 3 ชั้น พร้อมลูกศรระบุทิศด้านหน้า',
    choices: [
      {
        id: 'A',
        svg: renderOrthoGridSvg([
          [true, false, false],
          [true, true, false],
          [true, true, true],
        ]),
        svgAltTh: 'ขั้นบันไดลดระดับจากซ้ายไปขวา (3, 2, 1)',
      },
      {
        id: 'B',
        svg: renderOrthoGridSvg([
          [false, false, true],
          [true, false, true],
          [true, true, true],
        ]),
        svgAltTh: 'ความสูงจากซ้ายไปขวาคือ 2, 1, 3',
      },
      {
        id: 'C',
        svg: renderOrthoGridSvg(projectBlocksOrthographic(mBlocks009, 'right')),
        svgAltTh: 'ขั้นบันไดไต่ระดับขึ้นจากซ้ายไปขวา (1, 2, 3)',
      },
      {
        id: 'D',
        svg: renderOrthoGridSvg([
          [false, false, true],
          [true, true, true],
          [true, true, true],
        ]),
        svgAltTh: 'ความสูงจากซ้ายไปขวาคือ 2, 2, 3',
      },
      {
        id: 'E',
        svg: renderOrthoGridSvg([
          [false, true, false],
          [false, true, true],
          [true, true, true],
        ]),
        svgAltTh: 'ความสูงจากซ้ายไปขวาคือ 1, 3, 2',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'เมื่อยืนมองจากด้านข้างขวา ด้านหน้าจะอยู่ซ้ายมือและด้านหลังจะอยู่ขวามือ:\n- แถวหน้า (ซ้ายสุด): สูงสุด $1$ ชั้น\n- แถวกลาง (ตรงกลาง): สูงสุด $2$ ชั้น\n- แถวหลัง (ขวาสุด): สูงสุด $3$ ชั้น\nจึงเห็นเป็นขั้นบันไดไต่ระดับ $1 - 2 - 3$ จากซ้ายไปขวา ตรงกับตัวเลือก C',
      distractors: {
        A: 'เป็นมุมมองจากด้านข้างซ้าย ($3 - 2 - 1$) ซึ่งสลับทิศหน้า-หลัง',
        B: 'สลับความสูงของแถวหน้าและแถวกลาง',
        C: 'ถูกต้อง — ระดับความสูงจากหน้าไปหลัง (ซ้ายไปขวา) คือ $1, 2, 3$',
        D: 'แถวหน้าสูงเพียง $1$ ชั้น ไม่ใช่ $2$ ชั้น',
        E: 'แถวหลังสุดสูง $3$ ชั้น ไม่ใช่แถวกลาง',
      },
    },
    tips: [
      'จำหลักง่าย ๆ ของ Right-Side View: ขอบซ้ายของภาพ = ด้านหน้าของวัตถุ, ขอบขวาของภาพ = ด้านหลังของวัตถุ',
    ],
    tags: ['mock', 'spatial', 'orthographic', 'side-view'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-010',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกล่อง 3 มิติ',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่ลูกบาศก์ดังภาพให้ลายอยู่ด้านนอก ทรงลูกบาศก์ 3 มิติในตัวเลือกใดสามารถพับขึ้นจากแผ่นคลี่นี้ได้จริง?',
    figureSvg: renderCubeNetSvg(mNet010, { cellSize: 44, caption: 'แผ่นคลี่ลูกบาศก์ (ลายอยู่ด้านนอก)' }),
    figureAltTh:
      'แผ่นคลี่ลูกบาศก์ 1-4-1: แถวกลางมีสี่เหลี่ยม สามเหลี่ยม วงกลม กากบาท ด้านบนสี่เหลี่ยมมีจุดทึบ และด้านล่างวงกลมมีเครื่องหมายบวก',
    choices: [
      {
        id: 'A',
        svg: renderIsoCubeSvg({
          top: { motif: mNet010[0]!.motif },
          left: { motif: mNet010[5]!.motif },
          right: { motif: mNet010[1]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ที่แสดงจุดทึบกับเครื่องหมายบวกติดกัน',
      },
      {
        id: 'B',
        svg: renderIsoCubeSvg({
          top: { motif: mNet010[1]!.motif },
          left: { motif: mNet010[3]!.motif },
          right: { motif: mNet010[0]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ที่แสดงสี่เหลี่ยมกับวงกลมติดกัน',
      },
      {
        id: 'C',
        svg: renderIsoCubeSvg({
          top: { motif: mNet010[2]!.motif },
          left: { motif: mNet010[4]!.motif },
          right: { motif: mNet010[5]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ที่แสดงสามเหลี่ยมกับกากบาทติดกัน',
      },
      {
        id: 'D',
        svg: renderIsoCubeSvg(mValidCube010),
        svgAltTh: 'ลูกบาศก์ด้านบนเป็นจุดทึบ ด้านหน้าซ้ายเป็นสี่เหลี่ยมสีเขียว ด้านหน้าขวาเป็นสามเหลี่ยมสีส้ม',
      },
      {
        id: 'E',
        svg: renderIsoCubeSvg({
          top: { motif: mNet010[0]!.motif },
          left: { motif: mNet010[2]!.motif, rotDeg: 270 },
          right: { motif: mNet010[1]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ด้านบนเป็นจุดทึบ ด้านหน้าซ้ายเป็นสามเหลี่ยม และด้านหน้าขวาเป็นสี่เหลี่ยม (สลับฝั่ง)',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'หาคู่ด้านตรงข้ามจากแผ่นคลี่ 1-4-1:\n- จุดทึบ ตรงข้าม เครื่องหมายบวก (ตัด A)\n- สี่เหลี่ยม ตรงข้าม วงกลม (ตัด B)\n- สามเหลี่ยม ตรงข้าม กากบาท (ตัด C)\nเหลือ D และ E: เมื่อวางจุดทึบไว้ด้านบนและพับแถวกลางลงมา ด้านสี่เหลี่ยมจะอยู่ทางหน้าซ้ายและสามเหลี่ยมอยู่ทางหน้าขวา (วนตามเข็มนาฬิการอบจุดมุม: จุดทึบ → สามเหลี่ยม → สี่เหลี่ยม) จึงตรงกับตัวเลือก D',
      distractors: {
        A: 'ผิด — จุดทึบและเครื่องหมายบวกเป็นด้านตรงข้ามกัน',
        B: 'ผิด — สี่เหลี่ยมและวงกลมเป็นด้านตรงข้ามกัน',
        C: 'ผิด — สามเหลี่ยมและกากบาทเป็นด้านตรงข้ามกัน',
        D: 'ถูกต้อง — คู่ด้านติดกันและลำดับการเรียงรอบมุมตรงตามแผ่นคลี่ทุกประการ',
        E: 'ผิด — สลับตำแหน่งซ้าย-ขวาระหว่างสี่เหลี่ยมกับสามเหลี่ยม',
      },
    },
    tips: [
      'หากไม่มั่นใจระหว่าง 2 ตัวเลือกที่เหลือ ให้จินตนาการยืนอยู่บนหน้าด้านบน (จุดทึบ) แล้วมองลงขอบที่ติดกับสี่เหลี่ยม จะเห็นสามเหลี่ยมอยู่ทางขวามือเสมอ',
    ],
    tags: ['mock', 'spatial', 'cube-folding', '3d'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-011',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'อนุกรมภาพรูปหลายเหลี่ยม',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พิจารณาความสัมพันธ์ของจำนวนเหลี่ยมและจำนวนจุดภายในรูปที่ 1 ถึง 3 ภาพในรูปที่ 4 ควรตรงกับข้อใด?',
    figureSvg: renderSequence4Svg([
      polygonInner(3, { innerDots: 1 }),
      polygonInner(4, { innerDots: 2, rotDeg: 45 }),
      polygonInner(5, { innerDots: 3 }),
    ]),
    figureAltTh:
      'ลำดับ 4 กรอบ: รูปที่ 1 สามเหลี่ยมมี 1 จุด, รูปที่ 2 สี่เหลี่ยมมี 2 จุด, รูปที่ 3 ห้าเหลี่ยมมี 3 จุด, รูปที่ 4 เป็นเครื่องหมายคำถาม',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(polygonInner(6, { innerDots: 4 })),
        svgAltTh: 'รูปหกเหลี่ยมที่มีจุดสีน้ำเงินด้านใน 4 จุด',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(polygonInner(6, { innerDots: 3 })),
        svgAltTh: 'รูปหกเหลี่ยมที่มีจุดสีน้ำเงินด้านใน 3 จุด',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(polygonInner(5, { innerDots: 4 })),
        svgAltTh: 'รูปห้าเหลี่ยมที่มีจุดสีน้ำเงินด้านใน 4 จุด',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(polygonInner(6, { innerDots: 1 })),
        svgAltTh: 'รูปหกเหลี่ยมที่มีจุดสีน้ำเงินด้านใน 1 จุด',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(polygonInner(4, { innerDots: 4, rotDeg: 45 })),
        svgAltTh: 'รูปสี่เหลี่ยมที่มีจุดสีน้ำเงินด้านใน 4 จุด',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'ทั้งสององค์ประกอบเพิ่มขึ้นทีละ $1$ ในแต่ละขั้น:\n- จำนวนด้านของรูปหลายเหลี่ยม: $3 \\to 4 \\to 5 \\to 6$ (รูปหกเหลี่ยม)\n- จำนวนจุดสีน้ำเงินภายใน: $1 \\to 2 \\to 3 \\to 4$ จุด (สังเกตว่าจำนวนจุด $=$ จำนวนด้าน $- 2$)\nดังนั้นรูปที่ 4 คือรูปหกเหลี่ยมที่มี $4$ จุด ตรงกับตัวเลือก A',
      distractors: {
        A: 'ถูกต้อง — รูปหกเหลี่ยมพร้อมจุดภายใน $4$ จุด',
        B: 'จำนวนจุดค้างอยู่ที่ $3$ จุดเหมือนรูปที่ 3',
        C: 'จำนวนด้านค้างอยู่ที่ห้าเหลี่ยมเหมือนรูปที่ 3',
        D: 'จำนวนจุดลดลงเหลือ $1$ จุดไม่สอดคล้องกับลำดับ',
        E: 'จำนวนด้านลดลงเหลือสี่เหลี่ยม',
      },
    },
    tips: [
      'แปลงสมบัติภาพเป็นคู่ตัวเลข (ด้าน, จุด): $(3,1) \\to (4,2) \\to (5,3) \\to (6,4)$ จะเห็นกฎชัดเจนทันที',
    ],
    tags: ['mock', 'spatial', 'pattern', 'polygons'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-012',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การวิเคราะห์ลูกบาศก์จากหลายมุมมอง',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'ภาพทั้งสองแสดงมุมมองของลูกบาศก์ลูกเดียวกันซึ่งมีอักษร ก, ข, ค, ง, จ, ฉ กำกับไม่ซ้ำกันทั้ง $6$ ด้าน ด้านที่มีอักษร **"ข"** อยู่ตรงข้ามกับอักษรใด?',
    figureSvg: renderMultiIsoCubesSvg([
      { spec: buildValidIsoCubeFromNet(mNet012, 0, 5), caption: 'มุมมองที่ 1' },
      { spec: buildValidIsoCubeFromNet(mNet012, 0, 3), caption: 'มุมมองที่ 2' },
    ]),
    figureAltTh:
      'ลูกบาศก์ 2 มุมมอง: มุมมองที่ 1 ด้านบนคือ ก หน้าซ้ายคือ ง หน้าขวาคือ ข; มุมมองที่ 2 ด้านบนคือ ก หน้าซ้ายคือ จ หน้าขวาคือ ง',
    choices: [
      { id: 'A', text: 'อักษร ก' },
      { id: 'B', text: 'อักษร จ' },
      { id: 'C', text: 'อักษร ค' },
      { id: 'D', text: 'อักษร ง' },
      { id: 'E', text: 'อักษร ฉ' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ทั้งสองภาพมีด้าน **ก** อยู่ด้านบนเหมือนกัน เมื่อพิจารณาแถบด้านข้างรอบลูกบาศก์:\n- มุมมองที่ 2: จ อยู่ทางซ้ายของ ง\n- มุมมองที่ 1: ข อยู่ทางขวาของ ง\nเรียงต่อกันรอบข้างได้ จ - ง - ข แสดงว่า **จ** และ **ข** อยู่คนละฝั่งตรงข้ามกันพอดี',
      distractors: {
        A: 'ก อยู่ด้านบนติดกับ ข',
        B: 'ถูกต้อง — จ และ ข ขนาบสองฝั่งของ ง จึงอยู่ตรงข้ามกัน',
        C: 'ค อยู่ตรงข้ามกับ ง ไม่ใช่ ข',
        D: 'ง อยู่ติดกับ ข ในมุมมองที่ 1',
        E: 'ฉ อยู่ด้านล่างตรงข้ามกับ ก',
      },
    },
    tips: [
      'เมื่อเจอภาพที่มีด้านบนซ้ำกัน (ก) และมีด้านข้างซ้ำอีก $1$ ด้าน (ง) ให้วางด้านที่ซ้ำไว้ตรงกลางแล้วต่อซ้าย-ขวา (จ - ง - ข) จะได้คู่ตรงข้ามทันที',
    ],
    tags: ['mock', 'spatial', 'cube-views'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-013',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกระดาษและเจาะรูสองรูปทรง',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พับกระดาษสี่เหลี่ยมจัตุรัสสองครั้งตามลำดับแล้วเจาะรูวงกลมใกล้ขอบล่าง และรูปข้าวหลามตัดใกล้กลางแผ่นดังภาพ เมื่อคลี่กระดาษออกเต็มแผ่นจะได้ภาพใด?',
    figureSvg: renderPaperFoldSequenceSvg([...mFolds013], mPunch013),
    figureAltTh:
      'พับกระดาษจากขวาไปซ้าย แล้วพับจากบนลงล่าง จากนั้นเจาะรูวงกลมใกล้ขอบล่าง และรูปข้าวหลามตัดใกล้จุดกึ่งกลางแผ่นในจตุภาคซ้ายล่าง',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.24, y: 0.84, shape: 'diamond' },
          { x: 0.76, y: 0.84, shape: 'diamond' },
          { x: 0.24, y: 0.16, shape: 'diamond' },
          { x: 0.76, y: 0.16, shape: 'diamond' },
          { x: 0.36, y: 0.64, shape: 'circle' },
          { x: 0.64, y: 0.64, shape: 'circle' },
          { x: 0.36, y: 0.36, shape: 'circle' },
          { x: 0.64, y: 0.36, shape: 'circle' },
        ]),
        svgAltTh: 'สลับตำแหน่งรูปวงกลมเข้าด้านในและข้าวหลามตัดออกด้านนอก',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.24, y: 0.84, shape: 'circle' },
          { x: 0.76, y: 0.84, shape: 'circle' },
          { x: 0.36, y: 0.64, shape: 'diamond' },
          { x: 0.64, y: 0.64, shape: 'diamond' },
        ]),
        svgAltTh: 'มีรูเจาะเฉพาะครึ่งล่างของแผ่นกระดาษ',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.24, y: 0.84, shape: 'circle' },
          { x: 0.24, y: 0.16, shape: 'circle' },
          { x: 0.36, y: 0.64, shape: 'diamond' },
          { x: 0.36, y: 0.36, shape: 'diamond' },
        ]),
        svgAltTh: 'มีรูเจาะเฉพาะครึ่งซ้ายของแผ่นกระดาษ',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.24, y: 0.84, shape: 'circle' },
          { x: 0.76, y: 0.84, shape: 'circle' },
          { x: 0.24, y: 0.16, shape: 'circle' },
          { x: 0.76, y: 0.16, shape: 'circle' },
          { x: 0.36, y: 0.64, shape: 'diamond' },
          { x: 0.64, y: 0.36, shape: 'diamond' },
        ]),
        svgAltTh: 'รูวงกลมครบ 4 แต่ข้าวหลามตัดมีเพียง 2 รูแนวทแยง',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg(mUnfolded013),
        svgAltTh:
          'รูวงกลม 4 รูอยู่ด้านนอกใกล้ขอบบนและขอบล่าง ส่วนรูปข้าวหลามตัด 4 รูเรียงเป็นกรอบสี่เหลี่ยมด้านในรอบจุดกึ่งกลาง',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'พับ $2$ ครั้งซ้อนกัน $4$ ชั้น จึงเกิดวงกลม $4$ รูและข้าวหลามตัด $4$ รู:\n- รูปข้าวหลามตัดเจาะใกล้มุมรอยพับตรงกลาง เมื่อคลี่ออกจึงรวมตัวเป็น $4$ รูด้านในรอบจุดกึ่งกลางแผ่น\n- รูปวงกลมเจาะใกล้ขอบล่าง เมื่อคลี่ขึ้นบนและออกขวาจึงเกิด $4$ รูอยู่ด้านนอกใกล้ขอบบนและขอบล่าง\nตรงกับตัวเลือก E',
      distractors: {
        A: 'สลับตำแหน่งวงกลมกับข้าวหลามตัด (วงกลมต้องอยู่นอก ข้าวหลามตัดต้องอยู่ด้านใน)',
        B: 'ลืมคลี่รอยพับแนวนอนขึ้นด้านบน',
        C: 'ลืมคลี่รอยพับแนวตั้งไปด้านขวา',
        D: 'จำนวนรูปข้าวหลามตัดหายไป $2$ รูไม่สมมาตร',
        E: 'ถูกต้อง — วงกลม $4$ รูอยู่นอกและข้าวหลามตัด $4$ รูอยู่ด้านในอย่างสมมาตรทั้งสองแกน',
      },
    },
    tips: ['แยกเช็กรูปทรงที่อยู่ใกล้กึ่งกลางก่อน (ข้าวหลามตัด $4$ รูด้านใน) จะตัดตัวเลือกผิดได้ทันที 4 ข้อ'],
    tags: ['mock', 'spatial', 'paper-folding'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-014',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การหมุนภาพ 2 มิติ (ทวนเข็มนาฬิกา)',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'หากหมุนภาพต้นแบบดังภาพไปในทิศทาง **ทวนเข็มนาฬิกา $90^\\circ$** (โดยไม่พลิกกลับด้าน) จะได้ภาพใด?',
    figureSvg: renderAsymmetricShapeSvg('flag-L', {
      rotDeg: 180,
      size: 116,
      caption: 'ภาพต้นแบบ',
    }),
    figureAltTh:
      'รูปตัว L กลับหัว แนวตั้งอยู่ฝั่งขวา ธงสามเหลี่ยมสีน้ำเงินชี้ไปทางซ้ายด้านล่าง และจุดสีแดงอยู่ปลายขาด้านซ้ายบน',
    choices: [
      {
        id: 'A',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 270, size: 92 }),
        svgAltTh: 'รูปที่หมุนตามเข็มนาฬิกา 90 องศา ธงชี้ขึ้นด้านบน',
      },
      {
        id: 'B',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 0, size: 92 }),
        svgAltTh: 'รูปที่หมุน 180 องศา ธงชี้ไปทางขวาด้านบน',
      },
      {
        id: 'C',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 90, size: 92 }),
        svgAltTh: 'รูปที่หมุนทวนเข็มนาฬิกา 90 องศา ธงชี้ลงด้านล่างและจุดแดงอยู่ขาฝั่งซ้ายล่าง',
      },
      {
        id: 'D',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 90, mirrorX: true, size: 92 }),
        svgAltTh: 'รูปที่ธงชี้ลงด้านล่างแต่ถูกสะท้อนกลับด้านทำให้จุดแดงอยู่ฝั่งขวาล่าง',
      },
      {
        id: 'E',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 270, mirrorX: true, size: 92 }),
        svgAltTh: 'รูปที่ถูกสะท้อนและหมุนให้ธงชี้ขึ้นด้านบน',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'ในภาพต้นแบบ ธงสามเหลี่ยมชี้ไปทางซ้าย (9 นาฬิกา) และจุดสีแดงอยู่มุมซ้ายบน เมื่อหมุน **ทวนเข็มนาฬิกา $90^\\circ$** (ย้อนกลับ 3 ชั่วโมง):\n- ปลายธงจาก 9 นาฬิกาจะหมุนลงมาชี้ที่ 6 นาฬิกา (ชี้ลงล่าง)\n- ขาที่มีจุดสีแดงจากมุมซ้ายบนจะหมุนลงมาอยู่ที่มุมซ้ายล่าง\nตรงกับตัวเลือก C',
      distractors: {
        A: 'หมุนผิดทิศเป็น **ตามเข็มนาฬิกา** $90^\\circ$ (ธงชี้ขึ้นบน)',
        B: 'เป็นการหมุน $180^\\circ$',
        C: 'ถูกต้อง — หมุนทวนเข็มนาฬิกา $90^\\circ$ ทั้งปลายธงและจุดแดงตรงตำแหน่งทุกจุด',
        D: 'ถูกพลิกสะท้อนกลับด้าน ทำให้จุดสีแดงย้ายไปฝั่งขวาผิดตำแหน่ง',
        E: 'ทั้งหมุนผิดทิศและสะท้อนกลับด้าน',
      },
    },
    tips: ['ระวังคำว่า "ทวนเข็มนาฬิกา" (ซ้าย → ลง → ขวา → ขึ้น) ตรงข้ามกับ "ตามเข็มนาฬิกา"'],
    tags: ['mock', 'spatial', 'rotation'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-015',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'อนุกรมภาพหน้าปัดนาฬิกา',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พิจารณาแบบรูปการเดินของเข็มสั้นและเข็มยาวบนหน้าปัดนาฬิกาในรูปที่ 1 ถึง 3 หน้าปัดในรูปที่ 4 ควรตรงกับข้อใด?',
    figureSvg: renderSequence4Svg([clockInner(2, 0), clockInner(3, 15), clockInner(4, 30)]),
    figureAltTh:
      'หน้าปัดนาฬิกา 4 กรอบ: รูปที่ 1 แสดงเวลา 02:00, รูปที่ 2 แสดงเวลา 03:15, รูปที่ 3 แสดงเวลา 04:30, รูปที่ 4 เป็นเครื่องหมายคำถาม',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(clockInner(5, 30)),
        svgAltTh: 'นาฬิกาแสดงเวลา 05:30',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(clockInner(6, 0)),
        svgAltTh: 'นาฬิกาแสดงเวลา 06:00',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(clockInner(5, 15)),
        svgAltTh: 'นาฬิกาแสดงเวลา 05:15',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(clockInner(5, 45)),
        svgAltTh: 'นาฬิกาแสดงเวลา 05:45 (เข็มยาวชี้เลข 9 เข็มสั้นเกือบถึงเลข 6)',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(clockInner(6, 45)),
        svgAltTh: 'นาฬิกาแสดงเวลา 06:45',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'อ่านเวลาบนหน้าปัดแต่ละรูป:\n- รูปที่ 1: $02.00$ น.\n- รูปที่ 2: $03.15$ น. ($+1$ ชม. $15$ นาที)\n- รูปที่ 3: $04.30$ น. ($+1$ ชม. $15$ นาที)\nดังนั้นรูปที่ 4 ต้องบวกเพิ่มอีก $1$ ชั่วโมง $15$ นาที เป็น $05.45$ น. (เข็มยาวสีน้ำเงินชี้เลข $9$ และเข็มสั้นอยู่ระหว่างเลข $5$ กับ $6$ ค่อนไปทางเลข $6$) ตรงกับตัวเลือก D',
      distractors: {
        A: 'บวกเพียง $1$ ชั่วโมง ($05.30$ น.) โดยลืมบวกอีก $15$ นาที',
        B: 'บวกเกินไปเป็น $1$ ชั่วโมง $30$ นาที ($06.00$ น.)',
        C: 'เข็มยาวหมุนย้อนกลับไป $15$ นาที ($05.15$ น.)',
        D: 'ถูกต้อง — เวลา $05.45$ น.',
        E: 'บวกชั่วโมงเกินไปเป็น $06.45$ น.',
      },
    },
    tips: [
      'แปลงหน้าปัดนาฬิกาเป็นตัวเลขเวลาแล้วหาผลต่างคงที่ และตรวจตำแหน่งเข็มยาวก่อน (เลข $12 \\to 3 \\to 6 \\to 9$)',
    ],
    tags: ['mock', 'spatial', 'pattern', 'clock'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-016',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'โครงสร้างแผ่นคลี่ลูกบาศก์',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'แผ่นคลี่ลูกบาศก์ดังภาพมีส่วนประกอบแล้ว $5$ ช่อง (สีม่วง) ต้องเติมช่องสี่เหลี่ยมชิ้นที่ $6$ ลงที่ตำแหน่งใดระหว่าง A ถึง E จึงจะพับประกอบเป็นทรงลูกบาศก์ปิดสนิทได้พอดี?',
    figureSvg: mMissingFaceNet016,
    figureAltTh:
      'แผ่นคลี่สีม่วง 5 ช่อง: แถวกลางมี 3 ช่อง แถวล่างเยื้องขวามี 2 ช่อง พร้อมตำแหน่งตัวเลือก A-E แบบเส้นประรอบนอก',
    choices: [
      { id: 'A', text: 'ตำแหน่ง A' },
      { id: 'B', text: 'ตำแหน่ง B' },
      { id: 'C', text: 'ตำแหน่ง C' },
      { id: 'D', text: 'ตำแหน่ง D' },
      { id: 'E', text: 'ตำแหน่ง E' },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ตรวจด้วยกฎแผ่นคลี่ลูกบาศก์:\n- ตำแหน่ง B และ C จะสร้างกลุ่มสี่เหลี่ยมจัตุรัสขนาด $2 \\times 2$ ซึ่งพับเป็นลูกบาศก์ไม่ได้เด็ดขาด\n- แถวกลาง $3$ ช่องกับแถวล่าง $2$ ช่อง (รูปแบบ 3-2) ปิดครบ $5$ ด้านโดยเหลือเพียงฝาฝั่งด้านบน (ฝั่งตรงข้ามกับแถวล่าง)\n- ตำแหน่ง A และ E พับลงมาซ้อนทับด้านที่มีอยู่แล้ว\n- ตำแหน่ง **D** อยู่ฝั่งตรงข้ามแถวล่างพอดี กลายเป็นแผ่นคลี่มาตรฐานแบบ 1-3-2 ที่พับได้สมบูรณ์',
      distractors: {
        A: 'เมื่อพับจะทับกับช่องแรกของแถวล่าง (ด้านหน้า)',
        B: 'เกิดบล็อก $2 \\times 2$ ซึ่งพับเป็นมุมฉากลูกบาศก์ไม่ได้',
        C: 'เกิดบล็อก $2 \\times 2$ ซึ่งพับเป็นมุมฉากลูกบาศก์ไม่ได้',
        D: 'ถูกต้อง — เป็นแผ่นคลี่แบบ 1-3-2 ที่พับปิดครบทั้ง $6$ ด้านพอดี',
        E: 'เมื่อพับจะวนกลับมาซ้อนทับช่องซ้ายสุดของแถวกลาง',
      },
    },
    tips: [
      'กฎเหล็กตัดช้อยส์แผ่นคลี่: แผ่นคลี่ลูกบาศก์ที่ถูกต้อง "ห้ามมีบล็อกสี่เหลี่ยมขนาด $2 \\times 2$" อยู่ภายในเด็ดขาด (ตัด B และ C ได้ใน 3 วินาที)',
    ],
    tags: ['mock', 'spatial', 'cube-folding', 'nets'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-017',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกล่อง 3 มิติพร้อมทิศทางลาย',
    subtopic: 'folding-rotation',
    difficulty: 4,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่แบบ 1-3-2 ดังภาพให้ลายอยู่ด้านนอก ทรงลูกบาศก์ 3 มิติในข้อใดที่ตำแหน่งด้านและ **ทิศทางของลูกศรและแถบสีส้ม** ถูกต้องทุกประการ?',
    figureSvg: renderCubeNetSvg(mNet017, {
      cellSize: 42,
      caption: 'แผ่นคลี่ 1-3-2 (สังเกตทิศลูกศรและแถบสีส้ม)',
    }),
    figureAltTh:
      'แผ่นคลี่ 1-3-2: แถวบนมีลูกศรชี้ขึ้น แถวกลางมีแถบเขียวแนวนอน จุดแดง และครึ่งบนสีส้ม แถวล่างมีวงกลมและสี่เหลี่ยม',
    choices: [
      {
        id: 'A',
        svg: renderIsoCubeSvg({
          ...mValidCube017,
          top: { ...mValidCube017.top, rotDeg: ((mValidCube017.top.rotDeg ?? 0) + 90) % 360 },
        }),
        svgAltTh: 'ลูกบาศก์ที่หัวลูกศรด้านบนหมุนผิดทิศไปชี้หาหน้าแถบสีส้ม',
      },
      {
        id: 'B',
        svg: renderIsoCubeSvg(mValidCube017),
        svgAltTh:
          'ลูกบาศก์ด้านบนเป็นลูกศรชี้ออกจากจุดแดง ด้านหน้าซ้ายเป็นจุดแดง และด้านหน้าขวาเป็นแถบสีส้มชิดขอบด้านบนที่ติดกับหน้าลูกศร',
      },
      {
        id: 'C',
        svg: renderIsoCubeSvg({
          ...mValidCube017,
          right: {
            ...mValidCube017.right,
            rotDeg: ((mValidCube017.right.rotDeg ?? 0) + 180) % 360,
          },
        }),
        svgAltTh: 'ลูกบาศก์ที่แถบสีส้มด้านหน้าขวาพลิกไปอยู่ครึ่งล่างห่างจากหน้าลูกศร',
      },
      {
        id: 'D',
        svg: renderIsoCubeSvg({
          top: { motif: mNet017[0]!.motif, rotDeg: 0 },
          left: { motif: mNet017[4]!.motif, rotDeg: 0 },
          right: { motif: mNet017[2]!.motif, rotDeg: 0 },
        }),
        svgAltTh: 'ลูกบาศก์ที่แสดงหน้าลูกศรกับหน้าวงกลมอยู่ติดกัน',
      },
      {
        id: 'E',
        svg: renderIsoCubeSvg({
          top: { motif: mNet017[1]!.motif, rotDeg: 0 },
          left: { motif: mNet017[3]!.motif, rotDeg: 0 },
          right: { motif: mNet017[2]!.motif, rotDeg: 0 },
        }),
        svgAltTh: 'ลูกบาศก์ที่แสดงหน้าแถบเขียวแนวนอนกับหน้าครึ่งสีส้มอยู่ติดกัน',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ตรวจทีละเงื่อนไขจากแผ่นคลี่:\n1) คู่ตรงข้ามคือ {ลูกศร ↔ วงกลม}, {แถบเขียว ↔ ครึ่งสีส้ม}, {จุดแดง ↔ สี่เหลี่ยม} จึงตัดตัวเลือก D และ E ทิ้ง\n2) หางลูกศรติดกับขอบด้านจุดแดง ดังนั้นหัวลูกศรต้องชี้ออกจากหน้าจุดแดง (ตัด A ที่หัวลูกศรหันไปชี้หน้าครึ่งสีส้ม)\n3) เมื่อพับหน้าครึ่งบนสีส้มลงมาประกบกับหน้าลูกศร ด้านที่ระบายสีส้ม (ครึ่งบน) จะแนบชิดกับขอบของหน้าลูกศรพอดี (ตัด C ที่แถบสีส้มไปอยู่ด้านล่าง)\nดังนั้นตัวเลือก B ถูกต้องทั้งหมด',
      distractors: {
        A: 'หัวลูกศรหมุนผิด $90^\\circ$ ไปชี้หาด้านครึ่งสีส้มแทนที่จะชี้ออกจากด้านจุดแดง',
        B: 'ถูกต้อง — ทั้งตำแหน่งด้าน ทิศหัวลูกศร และขอบแถบสีส้มที่ชิดหน้าลูกศรตรงตามแผ่นคลี่ทุกประการ',
        C: 'หน้าครึ่งสีส้มกลับหัวทำให้แถบสีส้มอยู่ด้านล่างแทนที่จะแตะขอบหน้าลูกศร',
        D: 'ลูกศรกับวงกลมเป็นด้านตรงข้ามกัน',
        E: 'แถบเขียวกับครึ่งสีส้มเป็นด้านตรงข้ามกัน',
      },
    },
    tips: ['เมื่อพับขอบสองด้านที่ทำมุมฉากกันในแผ่นคลี่ให้มาประกบกัน ให้เช็กว่า "ส่วนที่ระบายสี" อยู่ฝั่งที่ชนกับขอบพับหรือไม่'],
    tags: ['mock', 'spatial', 'cube-folding', 'orientation'],
    estimatedSeconds: 55,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-018',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกระดาษ 3 ขั้นตอน',
    subtopic: 'folding-rotation',
    difficulty: 4,
    type: 'figure-mcq',
    stem: 'พับกระดาษสี่เหลี่ยมจัตุรัส $3$ ครั้งตามลำดับ (ซ้ายไปขวา → ล่างขึ้นบน → พับทแยงมุมลงด้านขวาล่างของจตุภาคขวาบน) แล้วเจาะรูวงกลม $1$ รูใกล้ขอบขวาดังภาพ เมื่อคลี่กระดาษออกเต็มแผ่นจะได้ภาพใด?',
    figureSvg: renderPaperFoldSequenceSvg([...mFolds018], mPunch018),
    figureAltTh:
      'พับกระดาษ 3 ขั้น: ซ้ายไปขวา, ล่างขึ้นบน, และพับทแยงมุมซ้ายบนลงขวาล่างในจตุภาคขวาบน แล้วเจาะรูวงกลม 1 รูใกล้ขอบขวา',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.86, y: 0.36 },
          { x: 0.14, y: 0.36 },
          { x: 0.86, y: 0.64 },
          { x: 0.14, y: 0.64 },
        ]),
        svgAltTh: 'รูเจาะเพียง 4 รูใกล้ขอบซ้ายและขอบขวา',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.86, y: 0.36 },
          { x: 0.64, y: 0.14 },
          { x: 0.14, y: 0.36 },
          { x: 0.36, y: 0.14 },
        ]),
        svgAltTh: 'รูเจาะ 4 รูเฉพาะครึ่งบนของแผ่นกระดาษ',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg(mUnfolded018),
        svgAltTh: 'รูเจาะ 8 รูเรียงเป็นรูปแปดเหลี่ยมสมมาตรใกล้ขอบนอกทั้งสี่ด้านของแผ่นกระดาษ',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.36, y: 0.36 },
          { x: 0.64, y: 0.36 },
          { x: 0.36, y: 0.64 },
          { x: 0.64, y: 0.64 },
          { x: 0.5, y: 0.25 },
          { x: 0.5, y: 0.75 },
          { x: 0.25, y: 0.5 },
          { x: 0.75, y: 0.5 },
        ]),
        svgAltTh: 'รูเจาะ 8 รูเรียงเป็นวงด้านในใกล้กึ่งกลางแผ่น',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.86, y: 0.36 },
          { x: 0.64, y: 0.14 },
          { x: 0.86, y: 0.64 },
          { x: 0.64, y: 0.86 },
        ]),
        svgAltTh: 'รูเจาะ 4 รูเฉพาะครึ่งขวาของแผ่นกระดาษ',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'พับทบ $3$ ครั้งซ้อนกัน $8$ ชั้น จึงต้องมีรูเจาะ $8$ รู:\n1) คลี่รอยพับทแยง (ครั้งที่ 3): รูใกล้ขอบขวาในจตุภาคขวาบนสะท้อนข้ามเส้นทแยงไปเกิดอีกรูใกล้ขอบบนของจตุภาคเดียวกัน\n2) คลี่ลงด้านล่าง (ครั้งที่ 2): สะท้อนบน-ล่างได้รวม $4$ รูทางครึ่งขวา\n3) คลี่ไปทางซ้าย (ครั้งที่ 1): สะท้อนซ้าย-ขวาได้ครบ $8$ รูใกล้ขอบนอกทั้งสี่ด้านอย่างสมมาตร ตรงกับตัวเลือก C',
      distractors: {
        A: 'มีเพียง $4$ รู ลืมคลี่รอยพับทแยงครั้งที่ 3',
        B: 'มีเพียง $4$ รูเฉพาะครึ่งบน ลืมคลี่รอยพับแนวนอนลงล่าง',
        C: 'ถูกต้อง — ครบ $8$ รูสมมาตรใกล้ขอบนอกทั้งสี่ด้าน',
        D: 'รูเจาะกระจุกใกล้กลางแผ่นไม่ตรงตำแหน่งที่เจาะใกล้ขอบนอก',
        E: 'มีเพียง $4$ รูเฉพาะครึ่งขวา ลืมคลี่รอยพับแนวตั้งไปซ้าย',
      },
    },
    tips: [
      'เช็ก $2$ ข้อพร้อมกัน: จำนวนรูต้องเท่ากับ $2^3 = 8$ รู และระยะห่างจากขอบนอกต้องใกล้ขอบ (ไม่ใช่กลางแผ่น)',
    ],
    tags: ['mock', 'spatial', 'paper-folding', 'symmetry'],
    estimatedSeconds: 55,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-019',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การเติมรูปทรง 3 มิติให้เต็ม',
    subtopic: 'folding-rotation',
    difficulty: 4,
    type: 'figure-mcq',
    stem: 'หากต้องการเติมลูกบาศก์ขนาดเท่ากันเข้าไปเพิ่มเพื่อให้กองลูกบาศก์ดังภาพเต็มเป็นทรงสี่เหลี่ยมมุมฉากขนาด $3 \\times 3 \\times 2$ (กว้าง $3$ ยาว $3$ สูง $2$) โดยไม่มีช่องว่าง จะต้องเติมลูกบาศก์เพิ่มอีกกี่ลูก?',
    figureSvg: renderIsoBlocksSvg(mBlocks019, { caption: 'เติมให้เต็มขนาด 3×3×2' }),
    figureAltTh:
      'กองลูกบาศก์ฐานเกือบเต็ม 3 คูณ 3 (ขาดมุมหน้าสุด 1 ลูก เหลือ 8 ลูกในชั้นล่าง) และชั้นบนมี 4 ลูก (แถวหลัง 3 ลูกกับแถวกลางซ้าย 1 ลูก)',
    choices: [
      { id: 'A', text: '$4$ ลูก' },
      { id: 'B', text: '$5$ ลูก' },
      { id: 'C', text: '$7$ ลูก' },
      { id: 'D', text: '$8$ ลูก' },
      { id: 'E', text: '$6$ ลูก' },
    ],
    answer: 'E',
    explanation: {
      summary:
        'ทรงสี่เหลี่ยมมุมฉากขนาด $3 \\times 3 \\times 2$ ใช้ลูกบาศก์ทั้งหมด $18$ ลูก (ชั้นละ $9$ ลูก)\nนับจำนวนลูกที่ขาดในแต่ละชั้น:\n- ชั้นล่าง (ชั้นที่ 1): มีอยู่แล้ว $8$ ลูก (ขาดมุมหน้าสุด $1$ ลูก)\n- ชั้นบน (ชั้นที่ 2): มีอยู่แล้ว $4$ ลูก (ขาดอีก $9 - 4 = 5$ ลูก)\nดังนั้นต้องเติมเพิ่มอีก $1 + 5 = 6$ ลูก (หรือ $18 - 12 = 6$ ลูก)',
      distractors: {
        A: 'นับจำนวนที่ขาดในชั้นบนผิดพลาดและลืมชั้นล่าง',
        B: 'นับเฉพาะชั้นบนที่ขาด $5$ ลูก โดยลืมมุมหน้าสุดของชั้นล่างที่ขาดอีก $1$ ลูก',
        C: 'นับจำนวนที่มีอยู่แล้วผิดเป็น $11$ ลูก',
        D: 'นับจำนวนที่มีอยู่แล้วผิดเป็น $10$ ลูก',
        E: 'ถูกต้อง — ขาดชั้นล่าง $1$ ลูก + ชั้นบน $5$ ลูก รวม $6$ ลูก',
      },
    },
    tips: [
      'นับแยกทีละชั้นเทียบกับชั้นเต็ม ($9$ ลูก): ชั้นล่างขาด $1$, ชั้นบนขาด $5$ รวม $6$ ลูก เร็วและแม่นยำกว่านับทั้งก้อน',
    ],
    tags: ['mock', 'spatial', '3d-blocks', 'volume'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-m1-spa-020',
    exam: 'tgat2',
    pool: 'mock',
    mockSetId: 'tgat2-mock-1',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'เมทริกซ์ภาพ 3×3 (การซ้อนทับหักล้าง)',
    subtopic: 'folding-rotation',
    difficulty: 5,
    type: 'figure-mcq',
    stem: 'พิจารณาความสัมพันธ์ของตารางสีน้ำเงินในแต่ละแถวแนวนอนของเมทริกซ์ $3 \\times 3$ ดังภาพ ภาพที่ควรแทนเครื่องหมาย `?` ที่มุมขวาล่างคือข้อใด?',
    figureSvg: renderMatrix3x3Svg(mMatrix020Cells),
    figureAltTh:
      'เมทริกซ์ภาพ 3 คูณ 3 ที่แต่ละช่องเป็นตารางย่อย 3 คูณ 3 ระบายสีน้ำเงิน ช่องขวาสุดของแต่ละแถวเกิดจากการนำสองช่องแรกมาซ้อนทับกันโดยช่องที่ซ้ำกันจะหักล้างเป็นสีขาว',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([1, 2, 3, 6])),
        svgAltTh: 'ตาราง 3 คูณ 3 ระบายสีช่องบนกลาง บนขวา กลางซ้าย และล่างซ้าย',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([0, 1, 2, 3, 4, 6])),
        svgAltTh: 'ตาราง 3 คูณ 3 ที่รวมทุกช่องเข้าด้วยกันโดยไม่หักล้างช่องที่ซ้ำกัน',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([0, 4])),
        svgAltTh: 'ตาราง 3 คูณ 3 ที่เก็บเฉพาะช่องที่ซ้ำกันคือซ้ายบนและตรงกลาง',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([1, 2, 4, 6])),
        svgAltTh: 'ตาราง 3 คูณ 3 ที่ลืมหักล้างช่องตรงกลางและขาดช่องกลางซ้าย',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(miniGrid3x3Inner([0, 1, 3, 6])),
        svgAltTh: 'ตาราง 3 คูณ 3 ที่ลืมหักล้างช่องซ้ายบนและขาดช่องขวาบน',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'กฎของแต่ละแถวแนวนอนคือการซ้อนทับแบบหักล้าง (XOR): นำตารางช่องที่ 1 กับช่องที่ 2 มาซ้อนกัน ช่องที่มีสีเพียงภาพเดียวจะคงสีน้ำเงินไว้ ส่วนช่องที่ซ้ำกันทั้งสองภาพจะหักล้างหายเป็นสีขาว\nตรวจสอบแถวที่ 3:\n- ช่องซ้ายบน และช่องตรงกลาง: ซ้ำกันทั้งสองภาพ → หักล้างเป็นสีขาว\n- ช่องกลางซ้าย และล่างซ้าย: มีเฉพาะภาพที่ 1 → คงสีน้ำเงิน\n- ช่องบนกลาง และบนขวา: มีเฉพาะภาพที่ 2 → คงสีน้ำเงิน\nจึงได้ $4$ ช่องสีน้ำเงินตรงกับตัวเลือก A',
      distractors: {
        A: 'ถูกต้อง — คงเฉพาะช่องที่ไม่ซ้ำกันทั้ง $4$ ช่อง',
        B: 'ใช้กฎรวมทั้งหมด (Union) โดยไม่หักล้างช่องซ้ายบนและตรงกลางที่ซ้ำกัน',
        C: 'ใช้กฎตัดส่วนร่วม (Intersection) เก็บเฉพาะช่องที่ซ้ำกัน ซึ่งขัดกับแถวที่ 1 และ 2',
        D: 'หักล้างช่องตรงกลางไม่ครบและตกช่องกลางซ้าย',
        E: 'หักล้างช่องซ้ายบนไม่ครบและตกช่องบนขวา',
      },
    },
    tips: [
      'เมื่อเจอเมทริกซ์ตารางย่อย $3 \\times 3$ ให้ตรวจ $3$ กฎหลักในแถวแรกทันที: รวมกัน (Union), ซ้ำกัน (Intersection), หรือซ้ำแล้วหาย (XOR)',
    ],
    tags: ['mock', 'spatial', 'matrix', 'xor'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },
];
