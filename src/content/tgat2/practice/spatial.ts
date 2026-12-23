import type { Question } from '../../../lib/schema';
import {
  arrowInner,
  buildValidIsoCubeFromNet,
  computeUnfoldedPunches,
  projectBlocksOrthographic,
  renderAsymmetricShapeSvg,
  renderCubeNetSvg,
  renderIsoBlocksSvg,
  renderIsoCubeSvg,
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

// Preserved classic cross net A-F
const classicCrossNet: NetCell[] = [
  { r: 0, c: 1, motif: { kind: 'label', text: 'A', color: '#1E293B' } },
  { r: 1, c: 0, motif: { kind: 'label', text: 'B', color: '#1E293B' } },
  { r: 1, c: 1, motif: { kind: 'label', text: 'C', color: '#4338CA', fill: '#EEF2FF' } },
  { r: 1, c: 2, motif: { kind: 'label', text: 'D', color: '#1E293B' } },
  { r: 1, c: 3, motif: { kind: 'label', text: 'E', color: '#1E293B' } },
  { r: 2, c: 1, motif: { kind: 'label', text: 'F', color: '#1E293B' } },
];

// Practice 002: 10-block 3D stack
const pBlocks002: BlockCoord[] = [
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

// Practice 005: 2-fold outer corner punch
const pFolds005 = ['right-to-left', 'bottom-to-top'] as const;
const pPunch005: Punch[] = [{ x: 0.2, y: 0.2, shape: 'circle' }];
const pUnfolded005 = computeUnfoldedPunches([...pFolds005], pPunch005);

// Practice 006: Z-staircase 6-face net
const pNet006: NetCell[] = [
  { r: 0, c: 0, motif: { kind: 'dot', color: '#4338CA' } },
  { r: 0, c: 1, motif: { kind: 'triangle', color: '#0F766E' } },
  { r: 1, c: 1, motif: { kind: 'square', color: '#B45309' } },
  { r: 1, c: 2, motif: { kind: 'circle', color: '#BE123C' } },
  { r: 2, c: 2, motif: { kind: 'plus', color: '#4338CA' } },
  { r: 2, c: 3, motif: { kind: 'cross', color: '#334155' } },
];
const pValidCube006 = buildValidIsoCubeFromNet(pNet006, 0, 2);

// Practice 007: T-shaped block stack for Top View
const pBlocks007: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [2, 0, 0],
  [1, 1, 0],
  [1, 2, 0],
  [0, 0, 1],
  [1, 1, 1],
];

// Practice 008: Stepped stack for Front View (heights left-to-right = 3, 1, 2)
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

// Practice 009: Numbered 1-6 cube net (opposites: 1-6, 2-5, 3-4)
const pNet009: NetCell[] = [
  { r: 1, c: 1, motif: { kind: 'label', text: '1', color: '#4338CA' } },
  { r: 1, c: 2, motif: { kind: 'label', text: '2', color: '#0F766E' } },
  { r: 1, c: 3, motif: { kind: 'label', text: '6', color: '#334155' } },
  { r: 1, c: 0, motif: { kind: 'label', text: '5', color: '#B45309' } },
  { r: 0, c: 1, motif: { kind: 'label', text: '3', color: '#BE123C' } },
  { r: 2, c: 1, motif: { kind: 'label', text: '4', color: '#1E293B' } },
];

// Practice 010: Arrow rotating +45° CW while corner dot moves CCW (TL -> BL -> BR -> TR)
function cornerDotFrame(deg: number, dotX: number, dotY: number): string {
  return `${arrowInner(deg, '#4338CA')}<circle cx="${dotX}" cy="${dotY}" r="5" fill="#BE123C"/>`;
}

// Practice 011: Diagonal fold + 2 distinct shapes
const pFolds011 = ['diag-tl-br'] as const;
const pPunch011: Punch[] = [
  { x: 0.25, y: 0.75, shape: 'circle' },
  { x: 0.25, y: 0.5, shape: 'square' },
];
const pUnfolded011 = computeUnfoldedPunches([...pFolds011], pPunch011);

// Practice 013: 5-cell base + 5 candidate 6th-cell positions (only D at (2,2) forms a valid cube net)
const pMissingFaceNet013 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 180" width="280" height="180">
  <rect width="280" height="180" rx="12" fill="#F8FAFC"/>
  <g fill="#C7D2FE" stroke="#1E293B" stroke-width="2">
    <rect x="76" y="24" width="40" height="40"/>
    <rect x="36" y="64" width="40" height="40"/>
    <rect x="76" y="64" width="40" height="40"/>
    <rect x="116" y="64" width="40" height="40"/>
    <rect x="156" y="64" width="40" height="40"/>
  </g>
  <g fill="#FFFFFF" stroke="#4338CA" stroke-width="1.8" stroke-dasharray="4 3">
    <rect x="36" y="24" width="40" height="40"/>
    <rect x="116" y="24" width="40" height="40"/>
    <rect x="156" y="24" width="40" height="40"/>
    <rect x="116" y="104" width="40" height="40"/>
    <rect x="196" y="64" width="40" height="40"/>
  </g>
  <g font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="16" font-weight="700" text-anchor="middle" fill="#4338CA">
    <text x="56" y="50">A</text>
    <text x="136" y="50">B</text>
    <text x="176" y="50">C</text>
    <text x="136" y="130">D</text>
    <text x="216" y="90">E</text>
  </g>
  <text x="140" y="166" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" fill="#475569">ช่องสีม่วงคือ 5 ด้านที่มีอยู่แล้ว</text>
</svg>`;

// Practice 014: Directional arrow + triangle cube net
const pNet014: NetCell[] = [
  { r: 1, c: 1, motif: { kind: 'arrow', color: '#4338CA' } },
  { r: 1, c: 2, motif: { kind: 'circle', color: '#0F766E' } },
  { r: 1, c: 3, motif: { kind: 'cross', color: '#334155' } },
  { r: 1, c: 0, motif: { kind: 'square', color: '#B45309' } },
  { r: 0, c: 1, motif: { kind: 'dot', color: '#BE123C' } },
  { r: 2, c: 1, motif: { kind: 'triangle', color: '#4338CA' } },
];
const pValidCube014 = buildValidIsoCubeFromNet(pNet014, 0, 5);

// Practice 015: 3-step fold (left-to-right, top-to-bottom, diag-tl-br)
const pFolds015 = ['left-to-right', 'top-to-bottom', 'diag-tl-br'] as const;
const pPunch015: Punch[] = [{ x: 0.62, y: 0.88, shape: 'circle' }];
const pUnfolded015 = computeUnfoldedPunches([...pFolds015], pPunch015);

// Practice 016: 3×2×2 cuboid minus 1 corner [2,1,1] = 11 cubes
const pBlocks016: BlockCoord[] = [
  [0, 0, 0],
  [1, 0, 0],
  [2, 0, 0],
  [0, 1, 0],
  [1, 1, 0],
  [2, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [2, 0, 1],
  [0, 1, 1],
  [1, 1, 1],
];

export const practiceSpatial: Question[] = [
  {
    id: 'tgat2-p-spa-001',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การหมุนภาพ 2 มิติ',
    subtopic: 'folding-rotation',
    difficulty: 1,
    type: 'figure-mcq',
    stem: 'หากหมุนรูปต้นแบบดังภาพไปในทิศทาง **ตามเข็มนาฬิกา $90^\\circ$** (โดยไม่พลิกกลับด้าน) จะได้ภาพใด?',
    figureSvg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 0, size: 116, caption: 'รูปต้นแบบ' }),
    figureAltTh: 'รูปตัว L แนวตั้งมีธงสามเหลี่ยมสีน้ำเงินชี้ไปทางขวาด้านบน และจุดสีแดงอยู่ที่ปลายฐานด้านขวาล่าง',
    choices: [
      {
        id: 'A',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 90, size: 92 }),
        svgAltTh: 'รูปต้นแบบหมุนตามเข็มนาฬิกา 90 องศา ธงชี้ลงด้านล่าง จุดแดงอยู่มุมซ้ายล่าง',
      },
      {
        id: 'B',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 270, size: 92 }),
        svgAltTh: 'รูปต้นแบบหมุนทวนเข็มนาฬิกา 90 องศา ธงชี้ขึ้นด้านบน',
      },
      {
        id: 'C',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 180, size: 92 }),
        svgAltTh: 'รูปต้นแบบหมุน 180 องศา ธงชี้ไปทางซ้ายด้านล่าง',
      },
      {
        id: 'D',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 90, mirrorX: true, size: 92 }),
        svgAltTh: 'รูปต้นแบบที่ถูกสะท้อนกระจกแล้วหมุน 90 องศา จุดแดงและธงกลับด้านกัน',
      },
      {
        id: 'E',
        svg: renderAsymmetricShapeSvg('flag-L', { rotDeg: 0, mirrorX: true, size: 92 }),
        svgAltTh: 'รูปต้นแบบที่ถูกสะท้อนซ้ายขวาโดยไม่หมุน',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'เดิมธงสามเหลี่ยมชี้ไปทางขวา (3 นาฬิกา) และขาฐานชี้ไปทางขวาด้านล่าง เมื่อหมุนตามเข็มนาฬิกา $90^\\circ$ แกนตั้งจะนอนราบอยู่ด้านบน ธงสามเหลี่ยมจะชี้ลงด้านล่าง (6 นาฬิกา) และขาที่มีจุดสีแดงจะชี้ลงทางซ้ายมือ ซึ่งตรงกับตัวเลือก A',
      distractors: {
        A: 'ถูกต้อง — เป็นการหมุนตามเข็มนาฬิกา $90^\\circ$ โดยคงทิศทางสัมพัทธ์ของธงและจุดแดงไว้ครบถ้วน',
        B: 'เป็นการหมุนทวนเข็มนาฬิกา $90^\\circ$ (หรือตามเข็ม $270^\\circ$)',
        C: 'เป็นการหมุน $180^\\circ$',
        D: 'ถูกพลิกสะท้อนกลับด้านก่อนหมุน ทำให้ตำแหน่งธงกับขาฐานสลับฝั่งกัน',
        E: 'เป็นภาพสะท้อนซ้าย-ขวา ไม่ใช่การหมุน',
      },
    },
    tips: ['โฟกัสองค์ประกอบเด่นเพียง 2 จุด (เช่น ทิศปลายธง และตำแหน่งจุดสีแดง) แล้วหมุนตามเข็มนาฬิกา 3 ชั่วโมง'],
    tags: ['spatial', 'rotation', '2d'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-002',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การนับลูกบาศก์ 3 มิติ',
    subtopic: 'folding-rotation',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'รูปทรง 3 มิติดังภาพประกอบขึ้นจากลูกบาศก์ขนาดเท่ากันทั้งหมดกี่ลูก? (กำหนดให้ลูกบาศก์ชั้นบนทุกลูกมีลูกบาศก์รองรับอยู่ด้านล่างจนถึงพื้น ไม่มีช่องว่างซ่อนอยู่)',
    figureSvg: renderIsoBlocksSvg(pBlocks002, { caption: 'กองลูกบาศก์ 3 ชั้น' }),
    figureAltTh: 'กองลูกบาศก์ 3 มิติ ฐานขนาด 3 คูณ 2 ชั้นกลาง 3 ลูก และชั้นบนสุด 1 ลูกที่มุมหลังซ้าย',
    choices: [
      { id: 'A', text: '$8$ ลูก' },
      { id: 'B', text: '$10$ ลูก' },
      { id: 'C', text: '$9$ ลูก' },
      { id: 'D', text: '$11$ ลูก' },
      { id: 'E', text: '$12$ ลูก' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'นับแยกทีละชั้นจากล่างขึ้นบน:\n- ชั้นล่าง (ชั้นที่ 1): เรียงเต็มฐานขนาด $3 \\times 2 = 6$ ลูก (รวม $1$ ลูกที่ซ่อนอยู่มุมในสุดใต้เสาสูง)\n- ชั้นกลาง (ชั้นที่ 2): มี $3$ ลูก\n- ชั้นบน (ชั้นที่ 3): มี $1$ ลูก\nรวมทั้งหมด $= 6 + 3 + 1 = 10$ ลูก',
      distractors: {
        A: 'นับเฉพาะลูกที่มองเห็นด้านนอกโดยลืมลูกที่ถูกบังอยู่ด้านล่างถึง $2$ ลูก',
        B: 'ถูกต้อง — ชั้นล่าง $6$ + ชั้นกลาง $3$ + ชั้นบน $1$ = $10$ ลูก',
        C: 'ลืมลูกบาศก์ที่ซ่อนอยู่ใต้เสาสูงมุมหลังซ้ายจำนวน $1$ ลูก',
        D: 'นับซ้ำลูกบาศก์มุมกลางเกินมา $1$ ลูก',
        E: 'นับเกินจริงโดยคิดว่าชั้นกลางเต็มแถวหน้าด้วย',
      },
    },
    tips: [
      'ให้นับแบบ "แยกชั้นแนวนอน" หรือเขียนตัวเลขความสูงลงบนแผนผังฐาน (3+2+1 และ 2+1+1 = 10) จะไม่มีทางลืมลูกที่ถูกบัง',
    ],
    tags: ['spatial', '3d-blocks', 'counting'],
    estimatedSeconds: 35,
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
    figureSvg: renderCubeNetSvg(classicCrossNet, { cellSize: 48 }),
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
        'ในแผ่นคลี่แถวแนวนอน B-C-D-E ด้านที่อยู่เว้นกัน $1$ ช่องจะเป็นด้านตรงข้ามกันเสมอ ดังนั้น B ตรงข้าม D, C ตรงข้าม E และ A ตรงข้าม F',
      distractors: {
        A: 'ด้าน A อยู่ติดกับด้าน C (และตรงข้ามกับด้าน F)',
        B: 'ด้าน B อยู่ติดกับด้าน C ทางซ้าย (และตรงข้ามกับด้าน D)',
        C: 'ด้าน D อยู่ติดกับด้าน C ทางขวา',
        D: 'ถูกต้อง — เว้นจาก C ไป $1$ ช่องในแนวเดียวกันคือ E',
        E: 'ด้าน F อยู่ติดกับด้าน C ด้านล่าง',
      },
    },
    tips: ['สูตรพับกล่อง: ช่องที่เรียงตรงกันและเว้นห่างกัน $1$ ช่องจะเป็นด้านตรงข้ามกันเสมอ'],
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
    figureSvg: renderSequence4Svg([
      '<circle cx="16" cy="16" r="7" fill="#4338CA"/>',
      '<circle cx="48" cy="16" r="7" fill="#4338CA"/>',
      '<circle cx="48" cy="48" r="7" fill="#4338CA"/>',
    ]),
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
      summary: 'จุดสีน้ำเงินเคลื่อนที่ตามเข็มนาฬิกาครั้งละ $1$ มุม (ซ้ายบน → ขวาบน → ขวาล่าง → ซ้ายล่าง)',
      distractors: {
        A: 'เป็นตำแหน่งของรูปที่ 1 (จะกลับมาอีกครั้งในรูปที่ 5)',
        B: 'เป็นตำแหน่งของรูปที่ 2',
        C: 'ถูกต้อง — ตำแหน่งถัดไปตามเข็มนาฬิกาคือมุมซ้ายล่าง',
        D: 'ซ้ำกับรูปที่ 3',
        E: 'ไม่มีรูปแบบการย้ายเข้ากึ่งกลาง',
      },
    },
    tips: ['แยกติดตามการเคลื่อนที่ทีละองค์ประกอบ (ทิศทางตามเข็ม/ทวนเข็ม และจำนวนก้าว)'],
    tags: ['spatial', 'rotation', 'pattern'],
    estimatedSeconds: 30,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-005',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกระดาษและเจาะรู',
    subtopic: 'folding-rotation',
    difficulty: 2,
    type: 'figure-mcq',
    stem: 'พับกระดาษรูปสี่เหลี่ยมจัตุรัสสองครั้งตามลำดับแล้วเจาะรูวงกลม $1$ รูดังภาพ เมื่อคลี่กระดาษออกจนเต็มแผ่นจะได้ลวดลายรูเจาะตรงกับข้อใด?',
    figureSvg: renderPaperFoldSequenceSvg([...pFolds005], pPunch005),
    figureAltTh: 'พับกระดาษจากขวาไปซ้าย แล้วพับจากล่างขึ้นบน จากนั้นเจาะรูวงกลมใกล้มุมซ้ายบนสุดของกระดาษที่พับแล้ว',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.4, y: 0.4 },
          { x: 0.6, y: 0.4 },
          { x: 0.4, y: 0.6 },
          { x: 0.6, y: 0.6 },
        ]),
        svgAltTh: 'รูเจาะ 4 รูกระจุกตัวใกล้จุดกึ่งกลางแผ่นกระดาษ',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.2, y: 0.2 },
          { x: 0.8, y: 0.2 },
        ]),
        svgAltTh: 'รูเจาะเพียง 2 รูบริเวณมุมบนซ้ายและบนขวา',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.2, y: 0.2 },
          { x: 0.2, y: 0.8 },
        ]),
        svgAltTh: 'รูเจาะเพียง 2 รูบริเวณมุมซ้ายบนและซ้ายล่าง',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.2, y: 0.2 },
          { x: 0.8, y: 0.8 },
        ]),
        svgAltTh: 'รูเจาะ 2 รูในแนวทแยงมุมซ้ายบนกับขวาล่าง',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg(pUnfolded005),
        svgAltTh: 'รูเจาะ 4 รูอยู่ใกล้ทั้งสี่มุมด้านนอกของแผ่นกระดาษอย่างสมมาตร',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'พับครึ่งแนวตั้งแล้วพับครึ่งแนวนอนทำให้กระดาษซ้อนกัน $4$ ชั้น ตำแหน่งเจาะรูอยู่ใกล้มุมด้านนอก (ซ้ายบน) เมื่อคลี่ลงด้านล่างจะเกิดรูที่มุมซ้ายล่างเพิ่ม และเมื่อคลี่ไปด้านขวาจะสะท้อนเกิดรูที่มุมขวาบนและขวาล่าง รวมเป็น $4$ รูใกล้ทั้งสี่มุมด้านนอก',
      distractors: {
        A: 'ตำแหน่งใกล้จุดกลางแผ่นจะเกิดเมื่อเจาะใกล้มุมรอยพับด้านใน ไม่ใช่มุมด้านนอก',
        B: 'ลืมคลี่รอยพับแนวนอน (พับครั้งที่ 2)',
        C: 'ลืมคลี่รอยพับแนวตั้ง (พับครั้งที่ 1)',
        D: 'การคลี่กระดาษแนวตั้งและแนวนอนให้รูที่สมมาตรทั้ง $4$ มุม ไม่ใช่เฉพาะแนวทแยง',
        E: 'ถูกต้อง — เกิดรูสมมาตรทั้ง $4$ มุมด้านนอกของแผ่นกระดาษ',
      },
    },
    tips: ['คลี่ย้อนกลับทีละขั้นตามลำดับย้อนหลัง (คลี่ครั้งที่ 2 ก่อน แล้วค่อยคลี่ครั้งที่ 1) โดยใช้รอยพับเป็นกระจกเงา'],
    tags: ['spatial', 'paper-folding'],
    estimatedSeconds: 35,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-006',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกล่อง 3 มิติ',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่แบบขั้นบันไดดังภาพให้ด้านที่มีสัญลักษณ์อยู่ด้านนอก ทรงลูกบาศก์ 3 มิติในตัวเลือกใดสามารถพับขึ้นจากแผ่นคลี่นี้ได้จริง?',
    figureSvg: renderCubeNetSvg(pNet006, { cellSize: 44, caption: 'แผ่นคลี่ลูกบาศก์ (ลายอยู่ด้านนอก)' }),
    figureAltTh:
      'แผ่นคลี่รูปขั้นบันได 6 ช่อง: แถวบนมีจุดทึบกับสามเหลี่ยม แถวกลางมีสี่เหลี่ยมกับวงกลม แถวล่างมีเครื่องหมายบวกกับกากบาท',
    choices: [
      {
        id: 'A',
        svg: renderIsoCubeSvg(pValidCube006),
        svgAltTh: 'ลูกบาศก์ด้านบนเป็นจุดทึบ ด้านหน้าซ้ายเป็นสี่เหลี่ยมสีส้ม ด้านหน้าขวาเป็นสามเหลี่ยมสีเขียว',
      },
      {
        id: 'B',
        svg: renderIsoCubeSvg({
          top: { motif: pNet006[0]!.motif },
          left: { motif: pNet006[3]!.motif },
          right: { motif: pNet006[2]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ที่ด้านบนเป็นจุดทึบและด้านหน้าซ้ายเป็นวงกลมโปร่งสีแดง',
      },
      {
        id: 'C',
        svg: renderIsoCubeSvg({
          top: { motif: pNet006[1]!.motif },
          left: { motif: pNet006[4]!.motif },
          right: { motif: pNet006[5]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ที่ด้านบนเป็นสามเหลี่ยมและด้านหน้าซ้ายเป็นเครื่องหมายบวก',
      },
      {
        id: 'D',
        svg: renderIsoCubeSvg({
          top: { motif: pNet006[2]!.motif },
          left: { motif: pNet006[5]!.motif },
          right: { motif: pNet006[0]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ที่ด้านบนเป็นสี่เหลี่ยมสีส้มและด้านหน้าซ้ายเป็นกากบาท',
      },
      {
        id: 'E',
        svg: renderIsoCubeSvg({
          top: { motif: pNet006[0]!.motif },
          left: { motif: pNet006[1]!.motif, rotDeg: 270 },
          right: { motif: pNet006[2]!.motif },
        }),
        svgAltTh: 'ลูกบาศก์ที่ด้านบนเป็นจุดทึบ ด้านหน้าซ้ายเป็นสามเหลี่ยม และด้านหน้าขวาเป็นสี่เหลี่ยม (สลับซ้ายขวา)',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'หาคู่ด้านตรงข้ามจากรูปตัว Z ของแผ่นคลี่ขั้นบันได:\n- จุดทึบ ตรงข้าม วงกลมโปร่ง\n- สามเหลี่ยม ตรงข้าม เครื่องหมายบวก\n- สี่เหลี่ยม ตรงข้าม กากบาท\nตัดตัวเลือก B, C, D ได้ทันทีเพราะมีคู่ด้านตรงข้ามมาอยู่ติดกัน ส่วนตัวเลือก A กับ E ต่างกันที่ลำดับการเรียงรอบมุม: เมื่อพับลงจากจุดทึบ (ด้านบน) มองตามเข็มนาฬิกาจะได้ จุดทึบ → สามเหลี่ยม (ขวา) → สี่เหลี่ยม (ซ้าย) ซึ่งตรงกับตัวเลือก A',
      distractors: {
        A: 'ถูกต้อง — ไม่มีคู่ด้านตรงข้ามอยู่ติดกัน และลำดับตามเข็มนาฬิกา (จุดทึบ → สามเหลี่ยม → สี่เหลี่ยม) ถูกต้องตรงกับแผ่นคลี่',
        B: 'ผิด — จุดทึบกับวงกลมโปร่งเป็นด้านตรงข้ามกัน ไม่มีทางเห็นติดกันได้',
        C: 'ผิด — สามเหลี่ยมกับเครื่องหมายบวกเป็นด้านตรงข้ามกัน',
        D: 'ผิด — สี่เหลี่ยมกับกากบาทเป็นด้านตรงข้ามกัน',
        E: 'ผิด — สลับด้านซ้ายกับขวา (เป็นภาพสะท้อนกระจกซึ่งพับไม่ได้จริง)',
      },
    },
    tips: ['ขั้นที่ 1 ตัดตัวเลือกที่มีคู่ด้านตรงข้ามติดกันออกก่อน ขั้นที่ 2 เช็กลำดับตามเข็มนาฬิการอบจุดมุมร่วม'],
    tags: ['spatial', 'cube-folding', '3d'],
    estimatedSeconds: 50,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-007',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'ภาพฉาย 2 มิติ (มุมมองด้านบน)',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'หากมองรูปทรงลูกบาศก์ 3 มิติดังภาพลงมาจาก **ด้านบนตรง ๆ (Top View)** โดยวางแนวด้านหน้าไว้ทางขอบล่างของภาพ จะเห็นผังสี่เหลี่ยมตรงกับข้อใด?',
    figureSvg: renderIsoBlocksSvg(pBlocks007, { showArrows: true, caption: 'รูปทรงลูกบาศก์ 3 มิติ' }),
    figureAltTh: 'รูปทรงลูกบาศก์ 3 มิติ ฐานรูปตัว T แถวหลังยาว 3 ช่องและยื่นก้านกลางออกมาด้านหน้าอีก 2 ช่อง',
    choices: [
      {
        id: 'A',
        svg: renderOrthoGridSvg([
          [false, true, false],
          [false, true, false],
          [true, true, true],
        ]),
        svgAltTh: 'ผังรูปตัว T หัวกลับ แถวยาว 3 ช่องอยู่ด้านล่าง',
      },
      {
        id: 'B',
        svg: renderOrthoGridSvg([
          [true, true, true],
          [true, false, false],
          [true, false, false],
        ]),
        svgAltTh: 'ผังรูปตัว L ก้านยื่นลงด้านซ้าย',
      },
      {
        id: 'C',
        svg: renderOrthoGridSvg(projectBlocksOrthographic(pBlocks007, 'top')),
        svgAltTh: 'ผังรูปตัว T แถวบนยาว 3 ช่อง และมีก้านตรงกลางยื่นลงด้านล่าง 2 ช่อง',
      },
      {
        id: 'D',
        svg: renderOrthoGridSvg([
          [true, true, true],
          [false, true, true],
          [false, true, false],
        ]),
        svgAltTh: 'ผังรูปตัว T ที่มีช่องเสริมด้านขวาของแถวกลาง',
      },
      {
        id: 'E',
        svg: renderOrthoGridSvg([
          [true, false, false],
          [true, true, true],
          [true, false, false],
        ]),
        svgAltTh: 'ผังรูปตัว T นอนตะแคงไปทางขวา',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'เมื่อมองตรงลงมาจากด้านบน ภาพฉายจะแสดงเฉพาะตำแหน่งที่มีลูกบาศก์ในผังพื้นโดยไม่สนใจความสูง: แถวด้านหลังมี $3$ ช่องเรียงเต็ม และแนวกลางยื่นออกมาด้านหน้าอีก $2$ ช่อง เกิดเป็นรูปตัว T หัวตั้งตรงกับตัวเลือก C',
      distractors: {
        A: 'กลับทิศหน้า-หลังเป็นตัว T หัวกลับ',
        B: 'ก้านยื่นอยู่ริมซ้าย (ตัว L) ไม่ใช่แนวกลาง',
        C: 'ถูกต้อง — แถวหลัง $3$ ช่องเต็มและแนวกลางยื่นมาด้านหน้า $2$ ช่อง',
        D: 'มีช่องเกินบริเวณแถวกลางทางขวา',
        E: 'หมุนผังผิดทิศ $90^\\circ$',
      },
    },
    tips: ['ภาพมองจากด้านบน (Top View) ให้ดูเฉพาะ "เงาของฐานบนพื้น" และไม่ต้องสนใจว่าช่องนั้นซ้อนสูงกี่ชั้น'],
    tags: ['spatial', 'orthographic', 'top-view'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-008',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'ภาพฉาย 2 มิติ (มุมมองด้านหน้า)',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'หากมองรูปทรงลูกบาศก์ 3 มิติดังภาพตรงเข้าทางทิศลูกศร **"ด้านหน้า" (Front View)** จะเห็นภาพฉายตรงกับตัวเลือกใด?',
    figureSvg: renderIsoBlocksSvg(pBlocks008, { showArrows: true }),
    figureAltTh:
      'กองลูกบาศก์ 3 คอลัมน์เรียงจากซ้ายไปขวา: คอลัมน์ซ้ายสูง 3 ชั้น คอลัมน์กลางสูง 1 ชั้น คอลัมน์ขวาสูง 2 ชั้น พร้อมลูกศรชี้ด้านหน้า',
    choices: [
      {
        id: 'A',
        svg: renderOrthoGridSvg([
          [false, false, true],
          [true, false, true],
          [true, true, true],
        ]),
        svgAltTh: 'ความสูงคอลัมน์จากซ้ายไปขวาคือ 2, 1, 3',
      },
      {
        id: 'B',
        svg: renderOrthoGridSvg([
          [true, false, false],
          [true, true, false],
          [true, true, true],
        ]),
        svgAltTh: 'ความสูงคอลัมน์จากซ้ายไปขวาคือ 3, 2, 1',
      },
      {
        id: 'C',
        svg: renderOrthoGridSvg([
          [true, false, false],
          [true, false, false],
          [true, true, true],
        ]),
        svgAltTh: 'ความสูงคอลัมน์จากซ้ายไปขวาคือ 3, 1, 1',
      },
      {
        id: 'D',
        svg: renderOrthoGridSvg(projectBlocksOrthographic(pBlocks008, 'front')),
        svgAltTh: 'ความสูงคอลัมน์จากซ้ายไปขวาคือ 3, 1, 2',
      },
      {
        id: 'E',
        svg: renderOrthoGridSvg([
          [true, false, true],
          [true, true, true],
          [true, true, true],
        ]),
        svgAltTh: 'ความสูงคอลัมน์จากซ้ายไปขวาคือ 3, 2, 3',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'มองตรงตามลูกศรด้านหน้า ภาพฉายจะแสดง "ความสูงสูงสุด" ของแต่ละคอลัมน์จากซ้ายไปขวา:\n- คอลัมน์ซ้าย: สูงสุด $3$ ชั้น\n- คอลัมน์กลาง: สูงสุด $1$ ชั้น\n- คอลัมน์ขวา: สูงสุด $2$ ชั้น\nจึงได้ผังความสูง $3 - 1 - 2$ ตรงกับตัวเลือก D',
      distractors: {
        A: 'สลับด้านซ้าย-ขวาเป็น $2 - 1 - 3$',
        B: 'คอลัมน์กลางสูงเพียง $1$ ชั้น ไม่ใช่ $2$ ชั้น และคอลัมน์ขวาสูง $2$ ชั้น ไม่ใช่ $1$ ชั้น',
        C: 'ลืมลูกบาศก์ชั้นที่ $2$ ของคอลัมน์ขวา',
        D: 'ถูกต้อง — ความสูงแต่ละคอลัมน์จากซ้ายไปขวาคือ $3, 1, 2$',
        E: 'เพิ่มความสูงเกินจริงในคอลัมน์กลางและขวา',
      },
    },
    tips: ['ภาพด้านหน้าให้จดความสูงสูงสุดของแต่ละคอลัมน์เป็นตัวเลขสั้น ๆ (3, 1, 2) แล้วนำไปเทียบตัวเลือกทันที'],
    tags: ['spatial', 'orthographic', 'front-view'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-009',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การวิเคราะห์ลูกบาศก์จากหลายมุมมอง',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'ภาพทั้งสองแสดงลูกบาศก์ลูกเดียวกันซึ่งมีหมายเลข $1$ ถึง $6$ กำกับไม่ซ้ำกันทั้ง $6$ ด้าน หากพิจารณาจากมุมมองทั้งสอง ด้านที่มีหมายเลข $4$ อยู่ตรงข้ามกับหมายเลขใด?',
    figureSvg: renderMultiIsoCubesSvg([
      { spec: buildValidIsoCubeFromNet(pNet009, 0, 5), caption: 'มุมมองที่ 1' },
      { spec: buildValidIsoCubeFromNet(pNet009, 0, 1), caption: 'มุมมองที่ 2' },
    ]),
    figureAltTh:
      'ลูกบาศก์ 2 มุมมอง: มุมมองที่ 1 ด้านบนคือ 1 หน้าซ้ายคือ 4 หน้าขวาคือ 2; มุมมองที่ 2 ด้านบนคือ 1 หน้าซ้ายคือ 2 หน้าขวาคือ 3',
    choices: [
      { id: 'A', text: 'หมายเลข $1$' },
      { id: 'B', text: 'หมายเลข $3$' },
      { id: 'C', text: 'หมายเลข $2$' },
      { id: 'D', text: 'หมายเลข $5$' },
      { id: 'E', text: 'หมายเลข $6$' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ทั้งสองมุมมองมีด้าน $1$ อยู่ด้านบนเหมือนกัน:\n- มุมมองที่ 1: ด้าน $4$ อยู่ทางซ้ายของด้าน $2$\n- มุมมองที่ 2: ด้าน $3$ อยู่ทางขวาของด้าน $2$\nแสดงว่าเมื่อวนรอบด้านข้างของลูกบาศก์ ด้าน $4$ และด้าน $3$ อยู่คนละฝั่งของด้าน $2$ (เรียงเป็น $4 - 2 - 3$) ดังนั้นด้าน $4$ จึงอยู่ตรงข้ามกับด้าน $3$ พอดี',
      distractors: {
        A: 'ด้าน $1$ อยู่ติดกับด้าน $4$ (เป็นด้านบนของทั้งสองมุมมอง)',
        B: 'ถูกต้อง — ด้าน $4$ และด้าน $3$ ขนาบคนละฝั่งของด้าน $2$ จึงอยู่ตรงข้ามกัน',
        C: 'ด้าน $2$ อยู่ติดกับด้าน $4$ ในมุมมองที่ 1',
        D: 'ด้าน $5$ อยู่ตรงข้ามกับด้าน $2$ ไม่ใช่ด้าน $4$',
        E: 'ด้าน $6$ อยู่ด้านล่างตรงข้ามกับด้าน $1$',
      },
    },
    tips: [
      'หากทั้งสองภาพมี "ด้านบนเหมือนกัน" ให้เรียงแถบด้านข้างรอบลูกบาศก์ต่อกันได้เลย (4 - 2 - 3) ตัวที่เว้นกัน 1 ช่องคือคู่ตรงข้าม',
    ],
    tags: ['spatial', 'cube-views', 'deduction'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-010',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'อนุกรมภาพสององค์ประกอบ',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พิจารณาแบบรูปการเปลี่ยนแปลงของลูกศรสีน้ำเงินและจุดสีแดงในรูปที่ 1 ถึง 3 ภาพในรูปที่ 4 ควรตรงกับข้อใด?',
    figureSvg: renderSequence4Svg([
      cornerDotFrame(0, 14, 14),
      cornerDotFrame(45, 14, 50),
      cornerDotFrame(90, 50, 50),
    ]),
    figureAltTh:
      'ลำดับ 4 กรอบ: รูปที่ 1 ลูกศรชี้ขึ้น จุดแดงมุมซ้ายบน; รูปที่ 2 ลูกศรเฉียงขวาบน จุดแดงมุมซ้ายล่าง; รูปที่ 3 ลูกศรชี้ขวา จุดแดงมุมขวาล่าง; รูปที่ 4 เป็นเครื่องหมายคำถาม',
    choices: [
      {
        id: 'A',
        svg: renderSingleFrameChoiceSvg(cornerDotFrame(135, 14, 14)),
        svgAltTh: 'ลูกศรชี้เฉียงขวาล่าง จุดแดงอยู่มุมซ้ายบน',
      },
      {
        id: 'B',
        svg: renderSingleFrameChoiceSvg(cornerDotFrame(180, 50, 14)),
        svgAltTh: 'ลูกศรชี้ลง จุดแดงอยู่มุมขวาบน',
      },
      {
        id: 'C',
        svg: renderSingleFrameChoiceSvg(cornerDotFrame(135, 50, 14)),
        svgAltTh: 'ลูกศรชี้เฉียงขวาล่าง จุดแดงอยู่มุมขวาบน',
      },
      {
        id: 'D',
        svg: renderSingleFrameChoiceSvg(cornerDotFrame(45, 50, 14)),
        svgAltTh: 'ลูกศรชี้เฉียงขวาบน จุดแดงอยู่มุมขวาบน',
      },
      {
        id: 'E',
        svg: renderSingleFrameChoiceSvg(cornerDotFrame(135, 50, 50)),
        svgAltTh: 'ลูกศรชี้เฉียงขวาล่าง จุดแดงอยู่มุมขวาล่าง',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'แยกวิเคราะห์ทีละองค์ประกอบ:\n1) ลูกศรสีน้ำเงิน: หมุนตามเข็มนาฬิกาครั้งละ $45^\\circ$ ($0^\\circ \\to 45^\\circ \\to 90^\\circ \\to 135^\\circ$ คือชี้เฉียงขวาล่าง)\n2) จุดสีแดง: เคลื่อนที่ทวนเข็มนาฬิกาครั้งละ $1$ มุม (ซ้ายบน → ซ้ายล่าง → ขวาล่าง → ขวาบน)\nเมื่อรวมทั้งสองกฎจะได้ภาพตัวเลือก C',
      distractors: {
        A: 'ทิศลูกศรถูกต้อง แต่ตำแหน่งจุดแดงกระโดดไปมุมซ้ายบนผิดลำดับ',
        B: 'หมุนลูกศรเกินเป็น $90^\\circ$ (ชี้ลง) แทนที่จะเป็น $45^\\circ$',
        C: 'ถูกต้อง — ลูกศรชี้เฉียงขวาล่าง ($135^\\circ$) และจุดแดงอยู่ที่มุมขวาบน',
        D: 'ลูกศรหมุนย้อนทวนเข็มนาฬิกาแทนที่จะหมุนตามเข็ม',
        E: 'จุดแดงค้างอยู่ที่มุมขวาล่างเหมือนรูปที่ 3',
      },
    },
    tips: ['อนุกรมภาพที่มีหลายชิ้นส่วนให้ติดตามทีละชิ้นแล้วตัดตัวเลือกออก (รู้แค่จุดแดงอยู่มุมขวาบนก็ตัด A และ E ทิ้งได้ทันที)'],
    tags: ['spatial', 'pattern', 'rotation'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-011',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกระดาษแนวทแยง',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พับกระดาษสี่เหลี่ยมจัตุรัสตามเส้นทแยงมุมจากมุมขวาบนลงมาทับมุมซ้ายล่าง แล้วเจาะรูวงกลม $1$ รู และรูปสี่เหลี่ยม $1$ รูดังภาพ เมื่อคลี่กระดาษออกเต็มแผ่นจะได้ภาพใด?',
    figureSvg: renderPaperFoldSequenceSvg([...pFolds011], pPunch011),
    figureAltTh:
      'พับกระดาษตามเส้นทแยงมุมซ้ายบนถึงขวาล่าง แล้วเจาะรูวงกลมใกล้มุมซ้ายล่าง และรูสี่เหลี่ยมใกล้กึ่งกลางขอบซ้าย',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.25, y: 0.75, shape: 'circle' },
          { x: 0.75, y: 0.75, shape: 'circle' },
          { x: 0.25, y: 0.5, shape: 'square' },
          { x: 0.75, y: 0.5, shape: 'square' },
        ]),
        svgAltTh: 'รูเจาะสะท้อนแบบซ้าย-ขวาแทนแนวทแยง',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.25, y: 0.75, shape: 'circle' },
          { x: 0.25, y: 0.25, shape: 'circle' },
          { x: 0.25, y: 0.5, shape: 'square' },
          { x: 0.5, y: 0.5, shape: 'square' },
        ]),
        svgAltTh: 'รูเจาะสะท้อนแบบบน-ล่าง',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.25, y: 0.75, shape: 'circle' },
          { x: 0.75, y: 0.25, shape: 'square' },
          { x: 0.25, y: 0.5, shape: 'square' },
          { x: 0.5, y: 0.25, shape: 'circle' },
        ]),
        svgAltTh: 'ตำแหน่งรูเจาะถูกแต่สลับรูปทรงวงกลมกับสี่เหลี่ยมในฝั่งที่คลี่ออก',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.25, y: 0.75, shape: 'circle' },
          { x: 0.5, y: 0.75, shape: 'circle' },
          { x: 0.25, y: 0.5, shape: 'square' },
          { x: 0.75, y: 0.5, shape: 'square' },
        ]),
        svgAltTh: 'ตำแหน่งรูเจาะไม่สมมาตรกับเส้นทแยงมุม',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg(pUnfolded011),
        svgAltTh:
          'รูเจาะวงกลมที่มุมซ้ายล่างคู่กับมุมขวาบน และรูสี่เหลี่ยมใกล้ขอบซ้ายคู่กับใกล้ขอบบนอย่างสมมาตรข้ามเส้นทแยงมุม',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'รอยพับคือเส้นทแยงมุมจากซ้ายบนลงขวาล่าง (แนวแกน $y = x$) เมื่อคลี่ออก จุดที่พิกัด $(x, y)$ จะสะท้อนไปยัง $(y, x)$:\n- วงกลมใกล้มุมซ้ายล่าง สะท้อนข้ามเส้นทแยงไปอยู่ที่มุมขวาบน\n- สี่เหลี่ยมใกล้กลางขอบซ้าย สะท้อนข้ามเส้นทแยงไปอยู่ที่กลางขอบบน\nตรงกับตัวเลือก E',
      distractors: {
        A: 'สะท้อนข้ามแกนตั้ง (ซ้าย-ขวา) ผิดแนวรอยพับ',
        B: 'สะท้อนข้ามแกนนอน (บน-ล่าง) ผิดแนวรอยพับ',
        C: 'สลับชนิดรูเจาะระหว่างวงกลมกับสี่เหลี่ยมในครึ่งที่คลี่ออก',
        D: 'ระยะห่างจากเส้นทแยงมุมไม่เท่ากัน',
        E: 'ถูกต้อง — วงกลมและสี่เหลี่ยมสะท้อนตั้งฉากกับเส้นทแยงมุมด้วยระยะเท่ากัน',
      },
    },
    tips: [
      'การสะท้อนข้ามเส้นทแยงมุมซ้ายบน-ขวาล่าง จะเปลี่ยน "ขอบซ้าย" เป็น "ขอบบน" และเปลี่ยน "มุมซ้ายล่าง" เป็น "มุมขวาบน"',
    ],
    tags: ['spatial', 'paper-folding', 'reflection'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-012',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การจำแนกภาพหมุนกับภาพสะท้อน',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'ภาพในตัวเลือกใดสามารถเกิดจาก **การหมุนภาพต้นแบบบนระนาบ 2 มิติ** ได้จริงโดยไม่มีการพลิกกลับด้าน (สะท้อนกระจก)?',
    figureSvg: renderAsymmetricShapeSvg('arrow-hook', {
      rotDeg: 0,
      size: 116,
      caption: 'ภาพต้นแบบ',
    }),
    figureAltTh: 'ลูกศรงอฉากสีน้ำเงิน ก้านด้านล่างติดแถบสีเหลือง ชี้ขึ้นแล้วหักมุมไปทางขวา',
    choices: [
      {
        id: 'A',
        svg: renderAsymmetricShapeSvg('arrow-hook', { rotDeg: 180, size: 92 }),
        svgAltTh: 'ลูกศรงอฉากหมุน 180 องศา ก้านแถบเหลืองอยู่ด้านบน หักมุมชี้ไปทางซ้าย',
      },
      {
        id: 'B',
        svg: renderAsymmetricShapeSvg('arrow-hook', { rotDeg: 0, mirrorX: true, size: 92 }),
        svgAltTh: 'ลูกศรงอฉากที่ถูกสะท้อนซ้าย-ขวา ก้านชี้ขึ้นแล้วหักไปทางซ้าย',
      },
      {
        id: 'C',
        svg: renderAsymmetricShapeSvg('arrow-hook', { rotDeg: 90, mirrorX: true, size: 92 }),
        svgAltTh: 'ลูกศรงอฉากที่ถูกสะท้อนแล้วหมุน 90 องศา',
      },
      {
        id: 'D',
        svg: renderAsymmetricShapeSvg('arrow-hook', { rotDeg: 180, mirrorX: true, size: 92 }),
        svgAltTh: 'ลูกศรงอฉากที่ถูกสะท้อนบน-ล่าง ก้านชี้ลงแล้วหักไปทางขวา',
      },
      {
        id: 'E',
        svg: renderAsymmetricShapeSvg('arrow-hook', { rotDeg: 270, mirrorX: true, size: 92 }),
        svgAltTh: 'ลูกศรงอฉากที่ถูกสะท้อนแล้วหมุน 270 องศา',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'สังเกตทิศการเลี้ยวจากปลายแถบเหลืองเดินตามก้านไปยังหัวลูกศร: ในภาพต้นแบบต้องเดินขึ้นแล้ว **เลี้ยวขวา** เมื่อหมุนภาพบนระนาบ 2 มิติไม่ว่าจะกี่องศา ทิศการเลี้ยวจากฐานไปหัวลูกศรจะต้องยังคงเป็น **"เลี้ยวขวา"** เสมอ ซึ่งมีเพียงตัวเลือก A (หมุน $180^\\circ$: เดินลงจากแถบเหลืองด้านบนแล้วเลี้ยวขวาของทิศเดินไปยังหัวลูกศรฝั่งซ้าย) เท่านั้นที่ตรงตามเงื่อนไข',
      distractors: {
        A: 'ถูกต้อง — เป็นภาพต้นแบบที่หมุน $180^\\circ$ (ยังคงลักษณะ "เลี้ยวขวา" จากฐานไปหัวลูกศร)',
        B: 'เดินจากแถบเหลืองขึ้นไปแล้วเลี้ยวซ้าย เป็นภาพสะท้อน',
        C: 'เดินจากแถบเหลืองไปแล้วเลี้ยวซ้าย เป็นภาพสะท้อน',
        D: 'เดินลงจากแถบเหลืองแล้วเลี้ยวซ้ายของทิศเดิน (ไปขวาจอ) เป็นภาพสะท้อน',
        E: 'เดินจากแถบเหลืองไปแล้วเลี้ยวซ้าย เป็นภาพสะท้อน',
      },
    },
    tips: [
      'เทคนิค "ขับรถตามเส้น": สมมติขับรถจากจุดเริ่มต้นไปปลายทาง ดูว่าหักเลี้ยวซ้ายหรือเลี้ยวขวา ภาพหมุนแท้จะรักษาทิศเลี้ยวเดิมเสมอ ส่วนภาพสะท้อนจะเลี้ยวตรงข้าม',
    ],
    tags: ['spatial', 'rotation', 'reflection'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-013',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'โครงสร้างแผ่นคลี่ลูกบาศก์',
    subtopic: 'folding-rotation',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'แผ่นคลี่ลูกบาศก์ดังภาพมีด้านที่สมบูรณ์แล้ว $5$ ช่อง (สีม่วง) หากต้องการเติมช่องสี่เหลี่ยมชิ้นที่ $6$ ลงในตำแหน่งใดตำแหน่งหนึ่งระหว่าง A ถึง E เพื่อพับเป็นลูกบาศก์ปิดสนิทได้พอดี ต้องเติมที่ตำแหน่งใด?',
    figureSvg: pMissingFaceNet013,
    figureAltTh:
      'ช่องสีม่วง 5 ช่องเรียงแนวนอน 4 ช่องกับด้านบนช่องที่สองอีก 1 ช่อง พร้อมกรอบประ A, B, C ด้านบน, D ด้านล่างช่องที่สาม และ E ต่อท้ายแถวกลาง',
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
        'แถวกลางที่มี $4$ ช่องเรียงต่อกันจะพับโอบรอบเป็นด้านข้าง $4$ ด้านของลูกบาศก์ ส่วนช่องสีม่วงด้านบนจะพับลงมาปิดฝาด้านบน ดังนั้นช่องที่ $6$ ต้องอยู่ฝั่งตรงข้าม (แถวล่าง) เพื่อปิดฝาด้านล่าง ตำแหน่งเดียวที่อยู่แถวล่างคือตำแหน่ง D',
      distractors: {
        A: 'อยู่แถวบนฝั่งเดียวกับฝาเดิม เมื่อพับแล้วจะซ้อนทับกับฝาบนและเปิดโหว่ด้านล่าง',
        B: 'อยู่แถวบนฝั่งเดียวกับฝาเดิม จึงซ้อนทับกับฝาบน',
        C: 'อยู่แถวบนฝั่งเดียวกับฝาเดิม จึงซ้อนทับกับฝาบน',
        D: 'ถูกต้อง — พับปิดฝาด้านล่างได้สมบูรณ์ (แผ่นคลี่แบบ 1-4-1)',
        E: 'ทำให้แถวกลางยาว $5$ ช่องเรียงติดกัน ซึ่งพับวนทับช่องแรกและขาดฝาล่าง',
      },
    },
    tips: [
      'จำหลักแผ่นคลี่แบบ 1-4-1: แถวกลาง $4$ ช่องเป็นผนังรอบข้าง $4$ ด้าน จึงต้องมีฝาปิดอยู่ "ด้านบน $1$ ช่อง" และ "ด้านล่าง $1$ ช่อง" เสมอ',
    ],
    tags: ['spatial', 'cube-folding', 'nets'],
    estimatedSeconds: 40,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-014',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกล่อง 3 มิติพร้อมทิศทางลาย',
    subtopic: 'folding-rotation',
    difficulty: 4,
    type: 'figure-mcq',
    stem: 'เมื่อพับแผ่นคลี่ลูกบาศก์ดังภาพให้ลายอยู่ด้านนอก ทรงลูกบาศก์ 3 มิติในข้อใดที่ทั้งตำแหน่งด้านและ **ทิศทางของลูกศรและสามเหลี่ยม** ถูกต้องทั้งหมด?',
    figureSvg: renderCubeNetSvg(pNet014, {
      cellSize: 44,
      caption: 'สังเกตทิศปลายลูกศรและยอดสามเหลี่ยม',
    }),
    figureAltTh:
      'แผ่นคลี่รูปกากบาท: กลางเป็นลูกศรชี้ขึ้นหาจุดแดง ด้านล่างลูกศรเป็นสามเหลี่ยมยอดชี้ขึ้นหาลูกศร ด้านขวาเป็นวงกลมและกากบาท ด้านซ้ายเป็นสี่เหลี่ยม',
    choices: [
      {
        id: 'A',
        svg: renderIsoCubeSvg({
          ...pValidCube014,
          top: { ...pValidCube014.top, rotDeg: ((pValidCube014.top.rotDeg ?? 0) + 180) % 360 },
        }),
        svgAltTh: 'ลูกบาศก์ด้านบนเป็นลูกศรแต่หัวลูกศรชี้เข้าหาสามเหลี่ยมแทนที่จะชี้ออก',
      },
      {
        id: 'B',
        svg: renderIsoCubeSvg(pValidCube014),
        svgAltTh:
          'ลูกบาศก์ด้านบนเป็นลูกศรชี้ออกจากสามเหลี่ยม ด้านหน้าซ้ายเป็นสามเหลี่ยมยอดชี้ขึ้นหาลูกศร ด้านหน้าขวาเป็นวงกลม',
      },
      {
        id: 'C',
        svg: renderIsoCubeSvg({
          ...pValidCube014,
          top: { ...pValidCube014.top, rotDeg: ((pValidCube014.top.rotDeg ?? 0) + 90) % 360 },
        }),
        svgAltTh: 'ลูกบาศก์ด้านบนเป็นลูกศรที่หัวลูกศรชี้ไปทางด้านวงกลมแทน',
      },
      {
        id: 'D',
        svg: renderIsoCubeSvg({
          ...pValidCube014,
          left: { ...pValidCube014.left, rotDeg: ((pValidCube014.left.rotDeg ?? 0) + 180) % 360 },
        }),
        svgAltTh: 'ลูกบาศก์ด้านบนเป็นลูกศรชี้ถูกทิศ แต่สามเหลี่ยมด้านหน้าซ้ายหัวทิ่มลงล่าง',
      },
      {
        id: 'E',
        svg: renderIsoCubeSvg({
          top: { motif: pNet014[0]!.motif, rotDeg: 0 },
          left: { motif: pNet014[5]!.motif, rotDeg: 0 },
          right: { motif: pNet014[4]!.motif, rotDeg: 0 },
        }),
        svgAltTh: 'ลูกบาศก์ที่แสดงทั้งสามเหลี่ยมและจุดแดงติดกัน (ซึ่งเป็นด้านตรงข้าม)',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'ตรวจความสัมพันธ์ของขอบร่วมจากแผ่นคลี่:\n1) ด้านจุดแดงอยู่ตรงข้ามด้านสามเหลี่ยม → ตัดตัวเลือก E ทิ้ง\n2) ยอดสามเหลี่ยมชี้ขึ้นตรงเข้าหาขอบที่ติดกับด้านลูกศร → ตัดตัวเลือก D ที่สามเหลี่ยมหัวทิ่มลง\n3) หางลูกศรติดกับขอบด้านสามเหลี่ยม และหัวลูกศรชี้ตรงข้ามออกไปยังด้านจุดแดง (หันออกจากด้านสามเหลี่ยม ไม่ได้ชี้ไปหาวงกลม) → ตัดตัวเลือก A และ C เหลือตัวเลือก B ที่ถูกต้องทุกประการ',
      distractors: {
        A: 'หัวลูกศรกลับทิศชี้เข้าหาด้านสามเหลี่ยม ซึ่งขัดกับแผ่นคลี่ที่หางลูกศรติดด้านสามเหลี่ยม',
        B: 'ถูกต้อง — ทั้งลำดับด้าน ยอดสามเหลี่ยมชี้ขึ้น และหัวลูกศรชี้ออกจากขอบสามเหลี่ยมตรงตามแผ่นคลี่ทุกประการ',
        C: 'หัวลูกศรหมุนผิด $90^\\circ$ ไปชี้หาวงกลม',
        D: 'สามเหลี่ยมกลับหัวชี้ลงแทนที่จะชี้ขึ้นหาขอบด้านลูกศร',
        E: 'จุดแดงและสามเหลี่ยมเป็นด้านตรงข้ามกัน ไม่มีทางอยู่ติดกัน',
      },
    },
    tips: [
      'โจทย์พับกล่องที่มีลูกศร ให้เช็ก "หัวลูกศรชี้ไปที่ขอบของหน้าไหน" และ "ยอดสามเหลี่ยมแตะขอบของหน้าไหน" จากแผ่นคลี่ตรง ๆ',
    ],
    tags: ['spatial', 'cube-folding', 'orientation'],
    estimatedSeconds: 55,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-015',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การพับกระดาษ 3 ขั้นตอน',
    subtopic: 'folding-rotation',
    difficulty: 4,
    type: 'figure-mcq',
    stem: 'พับกระดาษสี่เหลี่ยมจัตุรัส $3$ ครั้งตามลำดับ (ซ้ายไปขวา → บนลงล่าง → พับทแยงมุม) แล้วเจาะรูวงกลม $1$ รูบริเวณใกล้ขอบล่างดังภาพ เมื่อคลี่กระดาษออกเต็มแผ่นจะได้รูปแบบรูเจาะตรงกับข้อใด?',
    figureSvg: renderPaperFoldSequenceSvg([...pFolds015], pPunch015),
    figureAltTh:
      'พับกระดาษ 3 ขั้น: ซ้ายไปขวา, บนลงล่าง, และพับทแยงมุมลงด้านล่างซ้ายของจตุภาคขวาล่าง แล้วเจาะรูวงกลมใกล้ขอบล่าง',
    choices: [
      {
        id: 'A',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.2, y: 0.2 },
          { x: 0.8, y: 0.2 },
          { x: 0.2, y: 0.8 },
          { x: 0.8, y: 0.8 },
        ]),
        svgAltTh: 'รูเจาะเพียง 4 รูที่มุมทั้งสี่',
      },
      {
        id: 'B',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.42, y: 0.35 },
          { x: 0.58, y: 0.35 },
          { x: 0.42, y: 0.65 },
          { x: 0.58, y: 0.65 },
          { x: 0.35, y: 0.42 },
          { x: 0.65, y: 0.42 },
          { x: 0.35, y: 0.58 },
          { x: 0.65, y: 0.58 },
        ]),
        svgAltTh: 'รูเจาะ 8 รูเรียงเป็นวงเล็กใกล้จุดศูนย์กลางแผ่น',
      },
      {
        id: 'C',
        svg: renderUnfoldedPaperChoiceSvg(pUnfolded015),
        svgAltTh: 'รูเจาะ 8 รูเรียงเป็นรูปแปดเหลี่ยมสมมาตรใกล้ขอบนอกทั้งสี่ด้านของแผ่นกระดาษ',
      },
      {
        id: 'D',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.62, y: 0.88 },
          { x: 0.38, y: 0.88 },
          { x: 0.62, y: 0.12 },
          { x: 0.38, y: 0.12 },
        ]),
        svgAltTh: 'รูเจาะ 4 รูเฉพาะขอบบนและขอบล่าง ไม่มีรูใกล้ขอบซ้ายขวา',
      },
      {
        id: 'E',
        svg: renderUnfoldedPaperChoiceSvg([
          { x: 0.62, y: 0.88 },
          { x: 0.88, y: 0.62 },
          { x: 0.38, y: 0.88 },
          { x: 0.12, y: 0.62 },
        ]),
        svgAltTh: 'รูเจาะ 4 รูเฉพาะครึ่งล่างของแผ่นกระดาษ',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'พับครึ่ง $3$ ครั้งทำให้กระดาษซ้อนกัน $2^3 = 8$ ชั้น และรูเจาะไม่ได้อยู่บนรอยพับ จึงต้องเกิดรูเจาะทั้งหมด $8$ รู:\n1) คลี่รอยพับทแยง (ครั้งที่ 3): รูใกล้ขอบล่างสะท้อนข้ามเส้นทแยงไปเกิดอีก $1$ รูใกล้ขอบขวา (ได้ $2$ รูในจตุภาคขวาล่าง)\n2) คลี่ขึ้นด้านบน (ครั้งที่ 2): สะท้อนเกิดอีก $2$ รูในจตุภาคขวาบน (รวม $4$ รู)\n3) คลี่ไปด้านซ้าย (ครั้งที่ 1): สะท้อนซ้าย-ขวาเกิดครบ $8$ รูใกล้ขอบนอกทั้งสี่ด้าน ตรงกับตัวเลือก C',
      distractors: {
        A: 'มีเพียง $4$ รู (ขาดการคลี่รอยพับทแยง)',
        B: 'รูเจาะอยู่ใกล้ขอบนอกของแผ่น ไม่ใช่กระจุกตรงกลางแผ่น',
        C: 'ถูกต้อง — มีครบ $8$ รูสมมาตรใกล้ขอบทั้งสี่ด้าน',
        D: 'มีเพียง $4$ รูเฉพาะขอบบน-ล่าง ลืมรูที่สะท้อนจากรอยพับทแยงไปยังขอบซ้าย-ขวา',
        E: 'ลืมคลี่รอยพับแนวนอน (ครั้งที่ 2) ทำให้ครึ่งบนไม่มีรู',
      },
    },
    tips: [
      'กฎจำนวนรูเร็ว: พับทบ $k$ ครั้งแล้วเจาะ $1$ รูห่างจากรอยพับ จะได้ $2^k$ รูเสมอ ($2^3 = 8$ รู) ตัดตัวเลือก 4 รูออกได้ทันที',
    ],
    tags: ['spatial', 'paper-folding', 'symmetry'],
    estimatedSeconds: 55,
    source: 'original',
    version: 1,
  },
  {
    id: 'tgat2-p-spa-016',
    exam: 'tgat2',
    pool: 'practice',
    part: 'critical-thinking',
    section: 'spatial',
    topic: 'การวิเคราะห์พื้นผิวลูกบาศก์ 3 มิติ',
    subtopic: 'folding-rotation',
    difficulty: 5,
    type: 'figure-mcq',
    stem: 'รูปทรงดังภาพสร้างจากทรงสี่เหลี่ยมมุมฉากขนาด $3 \\times 2 \\times 2$ ที่ถูกดึงลูกบาศก์มุมหน้าขวาด้านบนออกไป $1$ ลูก (เหลือ $11$ ลูก) หากนำรูปทรงนี้ไปจุ่มสีให้เคลือบทุกด้านภายนอกรวมทั้งพื้นด้านล่าง จะมีลูกบาศก์กี่ลูกที่ติดสี **พอดี $4$ ด้าน**?',
    figureSvg: renderIsoBlocksSvg(pBlocks016, {
      caption: 'ทรงสี่เหลี่ยม 3×2×2 ที่เว้ามุมบนขวาออก 1 ลูก',
    }),
    figureAltTh: 'แท่งลูกบาศก์ขนาดกว้าง 3 ลึก 2 สูง 2 ที่ลูกบาศก์มุมหน้าขวาชั้นบนหายไป 1 ลูก เหลือทั้งหมด 11 ลูก',
    choices: [
      { id: 'A', text: '$0$ ลูก' },
      { id: 'B', text: '$1$ ลูก' },
      { id: 'C', text: '$3$ ลูก' },
      { id: 'D', text: '$4$ ลูก' },
      { id: 'E', text: '$2$ ลูก' },
    ],
    answer: 'E',
    explanation: {
      summary:
        'เดิมในทรงสี่เหลี่ยม $3 \\times 2 \\times 2$ ลูกบาศก์มุมทั้ง $8$ มุมจะติดสี $3$ ด้าน และลูกตรงกลาง $4$ ลูกจะติดสี $2$ ด้าน\nเมื่อดึงลูกมุมหน้าขวาชั้นบนออกไป $1$ ลูก จะมีลูกบาศก์ข้างเคียงเพียง $3$ ลูกที่เปิดหน้าสัมผัสสีเพิ่มขึ้นอีก $1$ ด้าน:\n1) ลูกด้านล่างของช่องเว้า (มุมหน้าขวาชั้นล่าง): เดิม $3$ ด้าน เพิ่มเป็น **$4$ ด้าน**\n2) ลูกด้านหลังของช่องเว้า (มุมหลังขวาชั้นบน): เดิม $3$ ด้าน เพิ่มเป็น **$4$ ด้าน**\n3) ลูกด้านซ้ายของช่องเว้า (กลางหน้าชั้นบน): เดิม $2$ ด้าน เพิ่มเป็น $3$ ด้าน\nดังนั้นมีลูกบาศก์ที่ติดสีพอดี $4$ ด้านทั้งหมด **$2$ ลูก**',
      distractors: {
        A: 'มองข้ามว่ามุมสองลูกที่ติดกับช่องเว้ามีด้านเปิดเพิ่มขึ้นจาก $3$ เป็น $4$ ด้าน',
        B: 'นับเฉพาะลูกที่อยู่ใต้ช่องเว้าแต่ลืมลูกที่อยู่ด้านหลังช่องเว้า',
        C: 'เผลอนับลูกกลางหน้าชั้นบนรวมไปด้วย ทั้งที่ลูกนั้นเดิมมีเพียง $2$ ด้าน จึงเพิ่มเป็น $3$ ด้านไม่ใช่ $4$ ด้าน',
        D: 'นับลูกมุมอื่นที่ไม่ได้อยู่ติดช่องเว้ารวมไปด้วย',
        E: 'ถูกต้อง — คือลูกมุมหน้าขวาชั้นล่าง และลูกมุมหลังขวาชั้นบน รวม $2$ ลูก',
      },
    },
    tips: [
      'ไม่ต้องนับใหม่ทั้ง $11$ ลูก ให้คิดจากรูปทรงเต็มก่อนแล้วดูเฉพาะ "เพื่อนบ้าน $3$ ลูกที่แตะช่องที่ถูกดึงออก" ว่าแต่ละลูกเพิ่มจากกี่ด้านเป็นกี่ด้าน',
    ],
    tags: ['spatial', '3d-blocks', 'painted-cubes'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },
];
