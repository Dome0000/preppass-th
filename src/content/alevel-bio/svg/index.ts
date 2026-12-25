/**
 * Reusable, accessible, sanitized inline SVG diagram builders for A-Level 66 Biology.
 * All outputs start with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">`
 * and contain no `<script>`, `<foreignObject>`, or inline event handlers.
 */

const FONT_TH = 'IBM Plex Sans Thai, Inter, sans-serif';
const FONT_EN = 'Inter, sans-serif';

/**
 * Ecological pyramid (energy, biomass, or numbers; normal or inverted).
 */
export function renderEcologicalPyramidSvg(params: {
  title: string;
  levels: Array<{ label: string; value: string; widthPct: number; fill: string }>;
  unitNote?: string;
}): string {
  const { title, levels, unitNote } = params;
  const w = 390;
  const h = 235;
  const topY = 38;
  const bottomY = unitNote ? 198 : 214;
  const n = levels.length;
  const rowH = (bottomY - topY) / n;
  const maxBarW = 190;
  const cx = 114;

  // levels[0] is top trophic level, levels[n-1] is producer (bottom)
  const bars = levels
    .map((lv, idx) => {
      const bw = Math.max(66, (lv.widthPct / 100) * maxBarW);
      const x = cx - bw / 2;
      const y = topY + idx * rowH + 3;
      const bh = rowH - 6;
      const midY = y + bh / 2;
      return (
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="6" fill="${lv.fill}" stroke="#1E293B" stroke-width="1.2"/>` +
        `<text x="${cx}" y="${(midY + 4).toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#0F172A">${lv.value}</text>` +
        `<line x1="${(x + bw + 4).toFixed(1)}" y1="${midY.toFixed(1)}" x2="220" y2="${midY.toFixed(1)}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="3 2"/>` +
        `<text x="226" y="${(midY + 4).toFixed(1)}" text-anchor="start" font-family="${FONT_TH}" font-size="10.5" font-weight="600" fill="#1E293B">${lv.label}</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    bars +
    (unitNote
      ? `<text x="${w / 2}" y="220" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569">${unitNote}</text>`
      : '') +
    `</svg>`
  );
}

/**
 * Phylogenetic tree (cladogram) with 5 taxa and derived character tick marks.
 */
export function renderPhylogeneticTreeSvg(params: {
  title?: string;
  taxa: [string, string, string, string, string];
  traits: [string, string, string, string];
}): string {
  const { title = 'แผนภาพวิวัฒนาการ (Cladogram)', taxa, traits } = params;
  const w = 460;
  const h = 228;
  const xs = [68, 140, 212, 284, 356];
  const tipY = 48;
  // Backbone nodes along line from (28, 200) to (326, 60)
  const nodeCoords: Array<[number, number]> = [
    [50, 189],
    [119, 157],
    [188, 125],
    [257, 92],
    [326, 60],
  ];

  const branches = nodeCoords
    .map(([nx, ny], i) => {
      const tx = xs[i]!;
      return (
        `<line x1="${nx}" y1="${ny}" x2="${tx}" y2="${tipY}" stroke="#0F766E" stroke-width="2.4" stroke-linecap="round"/>` +
        `<text x="${tx}" y="${tipY - 8}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#0F172A">${taxa[i]}</text>`
      );
    })
    .join('');

  // Trait bars placed on backbone segments between branch nodes (ample right margin inside w=460)
  const traitPos: Array<[number, number]> = [
    [84, 173],
    [153, 141],
    [222, 109],
    [291, 76],
  ];
  const traitMarks = traitPos
    .map(([mx, my], i) => {
      return (
        `<line x1="${mx - 5}" y1="${my - 7}" x2="${mx + 5}" y2="${my + 7}" stroke="#DC2626" stroke-width="2.5"/>` +
        `<text x="${mx + 10}" y="${my + 16}" text-anchor="start" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#B91C1C">${traits[i]}</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="28" y1="200" x2="326" y2="60" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>` +
    branches +
    traitMarks +
    `<text x="28" y="216" text-anchor="start" font-family="${FONT_TH}" font-size="10" fill="#64748B">บรรพบุรุษร่วม</text>` +
    `</svg>`
  );
}

/**
 * Survivorship curves (Type I, II, III) or population growth curve (J vs S curve).
 */
export function renderPopulationCurveSvg(params: {
  mode: 'survivorship' | 'growth';
  title?: string;
}): string {
  const w = 360;
  const h = 225;
  const padL = 52;
  const padR = 24;
  const padT = 34;
  const padB = 38;
  const x0 = padL;
  const y0 = h - padB;
  const x1 = w - padR;
  const y1 = padT;

  if (params.mode === 'survivorship') {
    const title = params.title ?? 'กราฟการรอดชีวิต (Survivorship Curves)';
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
      `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
      `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
      `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
      `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
      `<text x="16" y="${(y0 + y1) / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569" transform="rotate(-90 16 ${(y0 + y1) / 2})">จำนวนผู้รอดชีวิต (log)</text>` +
      `<text x="${(x0 + x1) / 2}" y="${h - 10}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">ร้อยละของอายุขัยสูงสุด (%)</text>` +
      // Curve A (Type I)
      `<path d="M ${x0} ${y1 + 14} C ${x0 + 170} ${y1 + 16}, ${x1 - 55} ${y1 + 32}, ${x1 - 15} ${y0}" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>` +
      `<text x="${x0 + 188}" y="${y1 + 12}" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#1D4ED8">A</text>` +
      // Curve B (Type II)
      `<line x1="${x0}" y1="${y1 + 14}" x2="${x1 - 15}" y2="${y0}" stroke="#0F766E" stroke-width="2.4" stroke-dasharray="6 4"/>` +
      `<text x="${x0 + 146}" y="${y1 + 74}" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#0F766E">B</text>` +
      // Curve C (Type III)
      `<path d="M ${x0} ${y1 + 14} C ${x0 + 16} ${y0 - 24}, ${x0 + 75} ${y0 - 6}, ${x1 - 15} ${y0}" fill="none" stroke="#DC2626" stroke-width="2.6"/>` +
      `<text x="${x0 + 42}" y="${y0 - 22}" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#DC2626">C</text>` +
      `</svg>`
    );
  }

  const title = params.title ?? 'รูปแบบการเติบโตของประชากร';
  const yK = y1 + 42;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<text x="16" y="${(y0 + y1) / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569" transform="rotate(-90 16 ${(y0 + y1) / 2})">ขนาดประชากร (N)</text>` +
    `<text x="${(x0 + x1) / 2}" y="${h - 10}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">เวลา (t)</text>` +
    // Carrying capacity K line
    `<line x1="${x0}" y1="${yK}" x2="${x1}" y2="${yK}" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5 4"/>` +
    `<text x="${x0 - 8}" y="${yK + 4}" text-anchor="end" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#334155">K</text>` +
    // J-curve (Curve 1)
    `<path d="M ${x0 + 6} ${y0 - 8} C ${x0 + 80} ${y0 - 10}, ${x0 + 125} ${y0 - 38}, ${x0 + 150} ${y1 + 6}" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="6 3"/>` +
    `<text x="${x0 + 156}" y="${y1 + 18}" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#DC2626">กราฟ X</text>` +
    // S-curve (Curve 2)
    `<path d="M ${x0 + 6} ${y0 - 8} C ${x0 + 85} ${y0 - 10}, ${x0 + 125} ${yK + 4}, ${x0 + 205} ${yK + 2} L ${x1 - 10} ${yK + 2}" fill="none" stroke="#0F766E" stroke-width="2.8"/>` +
    `<text x="${x1 - 54}" y="${yK + 18}" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#0F766E">กราฟ Y</text>` +
    // Marked inflection point P (K/2) directly on cubic Bezier S-curve at t=0.5 (x0+105.1, 128.5)
    `<circle cx="${x0 + 105}" cy="128.5" r="4.5" fill="#1D4ED8"/>` +
    `<text x="${x0 + 114}" y="132.5" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#1D4ED8">P (K/2)</text>` +
    `</svg>`
  );
}

/**
 * Action potential graph (membrane potential in mV vs time in ms) with labeled phases 1–5.
 */
export function renderActionPotentialSvg(params?: {
  title?: string;
  labels?: [string, string, string, string, string];
}): string {
  const title = params?.title ?? 'กราฟศักย์ไฟฟ้าเยื่อหุ้มเซลล์ประสาท (Action Potential)';
  const labels = params?.labels ?? ['A', 'B', 'C', 'D', 'E'];
  const w = 380;
  const h = 235;
  const padL = 56;
  const padR = 24;
  const padT = 34;
  const padB = 36;
  const x0 = padL;
  const y0 = h - padB;
  const x1 = w - padR;

  // Map mV (-105 to +50) to y so hyperpolarization label sits cleanly above X-axis
  const mapY = (mv: number): number => {
    const ratio = (mv - -105) / (50 - -105);
    return y0 - ratio * (y0 - padT);
  };

  const yRest = mapY(-70);
  const yThresh = mapY(-55);
  const yZero = mapY(0);
  const yPeak = mapY(35);
  const yHyper = mapY(-82);

  const curve = [
    `M ${x0} ${yRest.toFixed(1)}`,
    `L ${x0 + 52} ${yRest.toFixed(1)}`,
    `Q ${x0 + 78} ${yRest.toFixed(1)}, ${x0 + 96} ${yThresh.toFixed(1)}`,
    `L ${x0 + 126} ${yPeak.toFixed(1)}`,
    `L ${x0 + 170} ${yHyper.toFixed(1)}`,
    `Q ${x0 + 210} ${yHyper.toFixed(1)}, ${x0 + 245} ${yRest.toFixed(1)}`,
    `L ${x1 - 8} ${yRest.toFixed(1)}`,
  ].join(' ');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="${x0}" y1="${padT}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    // Reference lines
    `<line x1="${x0}" y1="${yZero.toFixed(1)}" x2="${x1}" y2="${yZero.toFixed(1)}" stroke="#CBD5E1" stroke-width="1"/>` +
    `<line x1="${x0}" y1="${yThresh.toFixed(1)}" x2="${x1}" y2="${yThresh.toFixed(1)}" stroke="#F59E0B" stroke-width="1.3" stroke-dasharray="5 4"/>` +
    `<text x="${x0 - 6}" y="${(yPeak + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#334155">+35</text>` +
    `<text x="${x0 - 6}" y="${(yZero + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#64748B">0</text>` +
    `<text x="${x0 - 6}" y="${(yThresh + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#D97706">-55</text>` +
    `<text x="${x0 - 6}" y="${(yRest + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#334155">-70</text>` +
    `<text x="${x1 - 4}" y="${(yThresh - 4).toFixed(1)}" text-anchor="end" font-family="${FONT_TH}" font-size="9.5" fill="#B45309">Threshold</text>` +
    `<text x="15" y="${(padT + y0) / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569" transform="rotate(-90 15 ${(padT + y0) / 2})">ศักย์ไฟฟ้า (mV)</text>` +
    `<text x="${(x0 + x1) / 2}" y="${h - 10}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">เวลา (มิลลิวินาที)</text>` +
    // Main trace
    `<path d="${curve}" fill="none" stroke="#1D4ED8" stroke-width="2.8" stroke-linejoin="round"/>` +
    // Phase markers
    `<circle cx="${x0 + 28}" cy="${yRest.toFixed(1)}" r="4" fill="#475569"/>` +
    `<text x="${x0 + 28}" y="${(yRest - 10).toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#0F172A">${labels[0]}</text>` +
    `<circle cx="${x0 + 111}" cy="${((yThresh + yPeak) / 2).toFixed(1)}" r="4" fill="#DC2626"/>` +
    `<text x="${x0 + 96}" y="${((yThresh + yPeak) / 2).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#DC2626">${labels[1]}</text>` +
    `<circle cx="${x0 + 148}" cy="${((yPeak + yRest) / 2).toFixed(1)}" r="4" fill="#0F766E"/>` +
    `<text x="${x0 + 160}" y="${((yPeak + yRest) / 2).toFixed(1)}" text-anchor="start" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#0F766E">${labels[2]}</text>` +
    `<circle cx="${x0 + 178}" cy="${yHyper.toFixed(1)}" r="4" fill="#7C3AED"/>` +
    `<text x="${x0 + 178}" y="${(yHyper + 15).toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#7C3AED">${labels[3]}</text>` +
    `<circle cx="${x0 + 272}" cy="${yRest.toFixed(1)}" r="4" fill="#475569"/>` +
    `<text x="${x0 + 272}" y="${(yRest - 10).toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#0F172A">${labels[4]}</text>` +
    `</svg>`
  );
}

/**
 * Menstrual cycle hormone graph (Days 1–28): curves W (LH), X (FSH), Y (Estrogen), Z (Progesterone).
 */
export function renderMenstrualHormoneSvg(params?: {
  title?: string;
  curveLabels?: [string, string, string, string]; // [LH, FSH, Estrogen, Progesterone]
}): string {
  const title = params?.title ?? 'ระดับฮอร์โมนในรอบเดือนของผู้หญิง (วัน 1–28)';
  const [lLh, lFsh, lEst, lProg] = params?.curveLabels ?? ['W', 'X', 'Y', 'Z'];
  const w = 380;
  const h = 235;
  const x0 = 44;
  const x1 = 356;
  const y0 = 196;
  const y1 = 36;
  const mapX = (day: number): number => x0 + ((day - 1) / 27) * (x1 - x0);
  const mapY = (lvl: number): number => y0 - (lvl / 100) * (y0 - y1);

  const ptsToPath = (pts: Array<[number, number]>): string =>
    pts
      .map(([d, v], i) => `${i === 0 ? 'M' : 'L'} ${mapX(d).toFixed(1)} ${mapY(v).toFixed(1)}`)
      .join(' ');

  // LH (sharp surge at day 14)
  const lhPath = ptsToPath([
    [1, 14],
    [10, 16],
    [12, 26],
    [13.5, 92],
    [15, 22],
    [18, 14],
    [28, 12],
  ]);
  // FSH (mild peak day 14)
  const fshPath = ptsToPath([
    [1, 24],
    [5, 28],
    [10, 20],
    [13.5, 48],
    [16, 18],
    [24, 15],
    [28, 22],
  ]);
  // Estrogen (peak day 12-13, second lower peak day 21)
  const estPath = ptsToPath([
    [1, 12],
    [6, 16],
    [11, 56],
    [12.5, 72],
    [15, 30],
    [21, 46],
    [26, 20],
    [28, 12],
  ]);
  // Progesterone (low until day 14, high luteal peak day 21)
  const progPath = ptsToPath([
    [1, 6],
    [13, 6],
    [15, 20],
    [19, 64],
    [21.5, 78],
    [25, 42],
    [28, 8],
  ]);

  const dayTicks = [1, 7, 14, 21, 28]
    .map(
      (d) =>
        `<line x1="${mapX(d).toFixed(1)}" y1="${y0}" x2="${mapX(d).toFixed(1)}" y2="${y0 + 5}" stroke="#334155" stroke-width="1.5"/>` +
        `<text x="${mapX(d).toFixed(1)}" y="${y0 + 18}" text-anchor="middle" font-family="${FONT_EN}" font-size="10" fill="#334155">${d}</text>`,
    )
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${mapX(14).toFixed(1)}" y1="${y1}" x2="${mapX(14).toFixed(1)}" y2="${y0}" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 4"/>` +
    `<text x="15" y="${(y0 + y1) / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569" transform="rotate(-90 15 ${(y0 + y1) / 2})">ระดับฮอร์โมนในเลือด</text>` +
    `<text x="${(x0 + x1) / 2}" y="${h - 4}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569">วันของรอบเดือน</text>` +
    dayTicks +
    `<path d="${lhPath}" fill="none" stroke="#DC2626" stroke-width="2.4"/>` +
    `<path d="${fshPath}" fill="none" stroke="#7C3AED" stroke-width="2" stroke-dasharray="5 3"/>` +
    `<path d="${estPath}" fill="none" stroke="#2563EB" stroke-width="2.4"/>` +
    `<path d="${progPath}" fill="none" stroke="#059669" stroke-width="2.6"/>` +
    `<text x="${mapX(14.3).toFixed(1)}" y="${mapY(92).toFixed(1)}" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#DC2626">${lLh}</text>` +
    `<text x="${mapX(4).toFixed(1)}" y="${mapY(33).toFixed(1)}" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#7C3AED">${lFsh}</text>` +
    `<text x="${mapX(10.5).toFixed(1)}" y="${mapY(72).toFixed(1)}" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#2563EB">${lEst}</text>` +
    `<text x="${mapX(22.5).toFixed(1)}" y="${mapY(80).toFixed(1)}" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#059669">${lProg}</text>` +
    `</svg>`
  );
}

/**
 * Pedigree chart builder (3 generations) for genetics questions.
 * Nodes: sex ('M' | 'F'), affected (boolean), label (e.g. 'I-1'), x, y.
 */
export function renderPedigreeSvg(params: {
  title?: string;
  nodes: Array<{ id: string; sex: 'M' | 'F'; affected: boolean; x: number; y: number }>;
  marriages: Array<[string, string]>;
  descents: Array<{ parents: [string, string]; children: string[] }>;
}): string {
  const { title = 'แผนผังพงศาวลี (Pedigree)', nodes, marriages, descents } = params;
  const w = 360;
  const h = 242;
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));
  const r = 11;

  const marriageLines = marriages
    .map(([aId, bId]) => {
      const a = nodeMap.get(aId)!;
      const b = nodeMap.get(bId)!;
      const left = a.x < b.x ? a : b;
      const right = a.x < b.x ? b : a;
      return `<line x1="${left.x + r}" y1="${left.y}" x2="${right.x - r}" y2="${right.y}" stroke="#1E293B" stroke-width="1.8"/>`;
    })
    .join('');

  const descentLines = descents
    .map(({ parents: [p1Id, p2Id], children }) => {
      const p1 = nodeMap.get(p1Id)!;
      const p2 = nodeMap.get(p2Id)!;
      const midX = (p1.x + p2.x) / 2;
      const childNodes = children.map((c) => nodeMap.get(c)!);
      const childY = childNodes[0]!.y;
      const barY = (p1.y + childY) / 2;
      const xs = childNodes.map((c) => c.x);
      const minX = Math.min(...xs);
      const maxX = Math.max(...xs);
      const verticalToChildren = childNodes
        .map(
          (c) =>
            `<line x1="${c.x}" y1="${barY}" x2="${c.x}" y2="${c.y - r}" stroke="#1E293B" stroke-width="1.8"/>`,
        )
        .join('');
      return (
        `<line x1="${midX}" y1="${p1.y}" x2="${midX}" y2="${barY}" stroke="#1E293B" stroke-width="1.8"/>` +
        (children.length > 1
          ? `<line x1="${minX}" y1="${barY}" x2="${maxX}" y2="${barY}" stroke="#1E293B" stroke-width="1.8"/>`
          : `<line x1="${midX}" y1="${barY}" x2="${minX}" y2="${barY}" stroke="#1E293B" stroke-width="1.8"/>`) +
        verticalToChildren
      );
    })
    .join('');

  const shapes = nodes
    .map((n) => {
      const fill = n.affected ? '#1E293B' : '#FFFFFF';
      const shape =
        n.sex === 'M'
          ? `<rect x="${n.x - r}" y="${n.y - r}" width="${r * 2}" height="${r * 2}" fill="${fill}" stroke="#1E293B" stroke-width="2"/>`
          : `<circle cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" stroke="#1E293B" stroke-width="2"/>`;
      return (
        shape +
        `<text x="${n.x}" y="${n.y + r + 11}" text-anchor="middle" font-family="${FONT_EN}" font-size="9" font-weight="600" fill="#334155">${n.id}</text>`
      );
    })
    .join('');

  const legend =
    `<rect x="16" y="218" width="11" height="11" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>` +
    `<text x="32" y="227" font-family="${FONT_TH}" font-size="9.5" fill="#475569">ชายปกติ</text>` +
    `<circle cx="88" cy="223.5" r="5.5" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.5"/>` +
    `<text x="98" y="227" font-family="${FONT_TH}" font-size="9.5" fill="#475569">หญิงปกติ</text>` +
    `<rect x="154" y="218" width="11" height="11" fill="#1E293B" stroke="#1E293B" stroke-width="1.5"/>` +
    `<circle cx="176" cy="223.5" r="5.5" fill="#1E293B" stroke="#1E293B" stroke-width="1.5"/>` +
    `<text x="187" y="227" font-family="${FONT_TH}" font-size="9.5" fill="#475569">แสดงลักษณะโรค/ลักษณะที่ศึกษา</text>`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    marriageLines +
    descentLines +
    shapes +
    legend +
    `</svg>`
  );
}

/**
 * Plant stem/root cross-section schematic (dicot stem, monocot stem, or dicot root).
 */
export function renderPlantCrossSectionSvg(params: {
  variant: 'dicot-stem' | 'monocot-stem' | 'dicot-root';
  title?: string;
}): string {
  const { variant } = params;
  const w = 340;
  const h = 225;
  const cx = 140;
  const cy = 122;
  const R = 76;

  if (variant === 'dicot-stem') {
    const title = params.title ?? 'ภาพตัดขวางโครงสร้างลำต้นพืช (ระยะเติบโตขั้นที่ 1)';
    const angles = [0, 45, 90, 135, 180, 225, 270, 315];
    const bundles = angles
      .map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const bx = cx + 48 * Math.cos(rad);
        const by = cy + 48 * Math.sin(rad);
        const ix = cx + 38 * Math.cos(rad);
        const iy = cy + 38 * Math.sin(rad);
        const ox = cx + 56 * Math.cos(rad);
        const oy = cy + 56 * Math.sin(rad);
        return (
          `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="11" fill="#DCFCE7" stroke="#166534" stroke-width="1.4"/>` +
          `<circle cx="${ix.toFixed(1)}" cy="${iy.toFixed(1)}" r="5" fill="#FCA5A5" stroke="#991B1B" stroke-width="1"/>` +
          `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="4.5" fill="#93C5FD" stroke="#1E40AF" stroke-width="1"/>`
        );
      })
      .join('');
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
      `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
      `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ECFDF5" stroke="#15803D" stroke-width="3"/>` +
      `<circle cx="${cx}" cy="${cy}" r="30" fill="#FEF9C3" stroke="#CA8A04" stroke-width="1" stroke-dasharray="3 3"/>` +
      bundles +
      // Callouts A (Epidermis), B (Phloem - outer), C (Xylem - inner), D (Pith)
      `<line x1="${cx + 75}" y1="${cy - 18}" x2="255" y2="62" stroke="#334155" stroke-width="1.3"/>` +
      `<text x="260" y="66" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#0F172A">A</text>` +
      `<line x1="${cx + 56}" y1="${cy}" x2="255" y2="104" stroke="#1E40AF" stroke-width="1.3"/>` +
      `<text x="260" y="108" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#1E40AF">B (ด้านนอก)</text>` +
      `<line x1="${cx + 38}" y1="${cy + 6}" x2="255" y2="144" stroke="#991B1B" stroke-width="1.3"/>` +
      `<text x="260" y="148" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#991B1B">C (ด้านใน)</text>` +
      `<line x1="${cx + 8}" y1="${cy + 14}" x2="255" y2="184" stroke="#A16207" stroke-width="1.3"/>` +
      `<text x="260" y="188" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#A16207">D (ใจกลาง)</text>` +
      `</svg>`
    );
  }

  if (variant === 'monocot-stem') {
    const title = params.title ?? 'ภาพตัดขวางลำต้นพืชตัวอย่าง';
    const pts: Array<[number, number]> = [
      [110, 74],
      [150, 68],
      [186, 86],
      [88, 108],
      [134, 102],
      [170, 118],
      [200, 128],
      [104, 146],
      [146, 142],
      [182, 160],
      [132, 178],
      [164, 180],
    ];
    const bundles = pts
      .map(
        ([bx, by]) =>
          `<ellipse cx="${bx}" cy="${by}" rx="7.5" ry="6" fill="#DCFCE7" stroke="#166534" stroke-width="1.3"/>` +
          `<circle cx="${bx - 2}" cy="${by}" r="2.2" fill="#DC2626"/>` +
          `<circle cx="${bx + 2.5}" cy="${by}" r="2" fill="#2563EB"/>`,
      )
      .join('');
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
      `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
      `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#F0FDF4" stroke="#15803D" stroke-width="3"/>` +
      bundles +
      `<text x="234" y="116" font-family="${FONT_TH}" font-size="10.5" fill="#334155">มัดท่อลำเลียง</text>` +
      `<text x="234" y="132" font-family="${FONT_TH}" font-size="10.5" fill="#334155">กระจายทั่ว</text>` +
      `<text x="234" y="148" font-family="${FONT_TH}" font-size="10.5" fill="#334155">เนื้อเยื่อพื้น</text>` +
      `</svg>`
    );
  }

  // dicot-root
  const title = params.title ?? 'ภาพตัดขวางรากพืชใบเลี้ยงคู่ (ระยะเติบโตขั้นที่ 1)';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<circle cx="${cx}" cy="${cy}" r="${R}" fill="#ECFDF5" stroke="#15803D" stroke-width="2.5"/>` +
    // Endodermis ring with Casparian strip
    `<circle cx="${cx}" cy="${cy}" r="34" fill="#FEF3C7" stroke="#D97706" stroke-width="3" stroke-dasharray="6 2"/>` +
    // Pericycle inner ring
    `<circle cx="${cx}" cy="${cy}" r="28" fill="#FFFBEB" stroke="#92400E" stroke-width="1.2"/>` +
    // Star-shaped Xylem (4 arms)
    `<path d="M ${cx} ${cy - 22} L ${cx + 6} ${cy - 6} L ${cx + 22} ${cy} L ${cx + 6} ${cy + 6} L ${cx} ${cy + 22} L ${cx - 6} ${cy + 6} L ${cx - 22} ${cy} L ${cx - 6} ${cy - 6} Z" fill="#FCA5A5" stroke="#991B1B" stroke-width="1.5"/>` +
    // Phloem patches between arms
    `<circle cx="${cx + 12}" cy="${cy - 12}" r="4.5" fill="#93C5FD" stroke="#1E40AF" stroke-width="1"/>` +
    `<circle cx="${cx + 12}" cy="${cy + 12}" r="4.5" fill="#93C5FD" stroke="#1E40AF" stroke-width="1"/>` +
    `<circle cx="${cx - 12}" cy="${cy + 12}" r="4.5" fill="#93C5FD" stroke="#1E40AF" stroke-width="1"/>` +
    `<circle cx="${cx - 12}" cy="${cy - 12}" r="4.5" fill="#93C5FD" stroke="#1E40AF" stroke-width="1"/>` +
    // Callouts
    `<line x1="${cx + 56}" y1="${cy - 26}" x2="246" y2="68" stroke="#334155" stroke-width="1.3"/>` +
    `<text x="252" y="72" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#0F172A">A (คอร์เทกซ์)</text>` +
    `<line x1="${cx + 33}" y1="${cy - 8}" x2="246" y2="108" stroke="#B45309" stroke-width="1.3"/>` +
    `<text x="252" y="112" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#B45309">B</text>` +
    `<line x1="${cx + 14}" y1="${cy + 12}" x2="246" y2="146" stroke="#1E40AF" stroke-width="1.3"/>` +
    `<text x="252" y="150" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#1E40AF">C</text>` +
    `<line x1="${cx + 3}" y1="${cy + 16}" x2="246" y2="184" stroke="#991B1B" stroke-width="1.3"/>` +
    `<text x="252" y="188" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#991B1B">D</text>` +
    `</svg>`
  );
}

/**
 * Cell organelle schematic (chloroplast or mitochondrion) with labeled regions A–D.
 */
export function renderOrganelleSvg(params: {
  organelle: 'chloroplast' | 'mitochondrion';
  title?: string;
}): string {
  const w = 360;
  const h = 215;

  if (params.organelle === 'chloroplast') {
    const title = params.title ?? 'โครงสร้างของคลอโรพลาสต์ (Chloroplast)';
    const stack = (x: number, y: number): string =>
      [0, 9, 18, 27]
        .map(
          (dy) =>
            `<rect x="${x}" y="${y + dy}" width="36" height="7" rx="3" fill="#15803D" stroke="#14532D" stroke-width="1"/>`,
        )
        .join('');
    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
      `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
      `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
      `<ellipse cx="155" cy="118" rx="115" ry="64" fill="#DCFCE7" stroke="#166534" stroke-width="3"/>` +
      `<ellipse cx="155" cy="118" rx="106" ry="56" fill="#BBF7D0" stroke="#15803D" stroke-width="1.6"/>` +
      // Stroma lamellae
      `<line x1="108" y1="112" x2="202" y2="112" stroke="#166534" stroke-width="3"/>` +
      `<line x1="108" y1="130" x2="202" y2="130" stroke="#166534" stroke-width="3"/>` +
      stack(82, 95) +
      stack(138, 88) +
      stack(192, 98) +
      // Callouts: A=outer membrane, B=thylakoid/granum, C=stroma
      `<line x1="255" y1="84" x2="294" y2="64" stroke="#334155" stroke-width="1.3"/>` +
      `<text x="299" y="68" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#0F172A">A</text>` +
      `<line x1="226" y1="112" x2="294" y2="112" stroke="#14532D" stroke-width="1.3"/>` +
      `<text x="299" y="116" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#14532D">B</text>` +
      `<line x1="230" y1="152" x2="294" y2="160" stroke="#0F766E" stroke-width="1.3"/>` +
      `<text x="299" y="164" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#0F766E">C</text>` +
      `</svg>`
    );
  }

  const title = params.title ?? 'โครงสร้างของไมโทคอนเดรีย (Mitochondrion)';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<rect x="44" y="62" width="220" height="110" rx="54" fill="#FEF3C7" stroke="#B45309" stroke-width="3"/>` +
    // Cristae inner membrane
    `<path d="M 66 116 C 66 80, 92 80, 96 106 C 98 118, 108 118, 110 92 C 112 76, 134 76, 136 106 C 138 122, 152 122, 154 90 C 156 76, 178 76, 180 106 C 182 120, 194 120, 198 92 C 202 78, 240 80, 240 116 C 240 152, 204 154, 198 136 C 194 124, 182 124, 180 144 C 178 156, 156 156, 154 134 C 152 122, 138 122, 136 144 C 134 156, 112 156, 110 134 C 108 122, 96 122, 94 142 C 88 156, 66 152, 66 116 Z" fill="#FDE68A" stroke="#92400E" stroke-width="2"/>` +
    // Callouts: A=intermembrane space, B=inner membrane (cristae), C=matrix
    `<line x1="248" y1="84" x2="294" y2="66" stroke="#B45309" stroke-width="1.3"/>` +
    `<text x="299" y="70" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#B45309">A</text>` +
    `<line x1="218" y1="112" x2="294" y2="114" stroke="#92400E" stroke-width="1.3"/>` +
    `<text x="299" y="118" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#92400E">B</text>` +
    `<line x1="168" y1="138" x2="294" y2="164" stroke="#0F172A" stroke-width="1.3"/>` +
    `<text x="299" y="168" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#0F172A">C</text>` +
    `</svg>`
  );
}

/**
 * Enzyme kinetics graph: rate vs substrate concentration (no inhibitor, competitive, non-competitive).
 */
export function renderEnzymeInhibitionSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'อัตราการเกิดปฏิกิริยาของเอนไซม์เมื่อเติมตัวยับยั้ง';
  const w = 360;
  const h = 225;
  const x0 = 54;
  const x1 = 336;
  const y0 = 186;
  const y1 = 36;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<text x="16" y="${(y0 + y1) / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569" transform="rotate(-90 16 ${(y0 + y1) / 2})">อัตราการเกิดปฏิกิริยา (V)</text>` +
    `<text x="${(x0 + x1) / 2}" y="${h - 10}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">ความเข้มข้นของสารตั้งต้น [S]</text>` +
    // Vmax line
    `<line x1="${x0}" y1="54" x2="${x1}" y2="54" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 4"/>` +
    `<text x="${x0 - 6}" y="58" text-anchor="end" font-family="${FONT_EN}" font-size="9.5" fill="#475569">Vmax</text>` +
    // Curve 1: No inhibitor
    `<path d="M ${x0} ${y0} C ${x0 + 26} 76, ${x0 + 95} 58, ${x1 - 10} 56" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>` +
    `<text x="${x0 + 150}" y="48" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1D4ED8">กราฟ 1 (ปกติ)</text>` +
    // Curve 2: Competitive inhibitor (reaches same Vmax at high [S])
    `<path d="M ${x0} ${y0} C ${x0 + 68} 126, ${x0 + 160} 66, ${x1 - 10} 59" fill="none" stroke="#059669" stroke-width="2.4" stroke-dasharray="6 3"/>` +
    `<text x="${x0 + 168}" y="94" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#059669">กราฟ 2</text>` +
    // Curve 3: Non-competitive inhibitor (lower Vmax)
    `<path d="M ${x0} ${y0} C ${x0 + 36} 128, ${x0 + 115} 118, ${x1 - 10} 116" fill="none" stroke="#DC2626" stroke-width="2.4"/>` +
    `<text x="${x0 + 185}" y="134" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#DC2626">กราฟ 3</text>` +
    `</svg>`
  );
}

/**
 * Photosynthesis net CO2 uptake vs light intensity comparing C3 and C4 plants.
 */
export function renderPhotosynthesisLightCurveSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'อัตราการตรึง CO2 สุทธิเทียบกับความเข้มแสงของพืช X และ Y';
  const w = 365;
  const h = 230;
  const x0 = 54;
  const x1 = 342;
  const y0 = 192;
  const y1 = 34;
  const yZero = 152;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="11.5" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${x0}" y1="${yZero}" x2="${x1}" y2="${yZero}" stroke="#334155" stroke-width="1.6"/>` +
    `<text x="${x0 - 8}" y="${yZero + 4}" text-anchor="end" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#334155">0</text>` +
    `<text x="16" y="${(y0 + y1) / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569" transform="rotate(-90 16 ${(y0 + y1) / 2})">อัตราการตรึง CO2 สุทธิ</text>` +
    `<text x="${(x0 + x1) / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">ความเข้มแสง</text>` +
    // Plant X (C4 - higher saturation point and max rate)
    `<path d="M ${x0} 176 L ${x0 + 36} ${yZero} C ${x0 + 95} 102, ${x0 + 185} 62, ${x1 - 12} 54" fill="none" stroke="#059669" stroke-width="2.6"/>` +
    `<text x="${x1 - 48}" y="48" font-family="${FONT_TH}" font-size="11" font-weight="700" fill="#059669">พืช X</text>` +
    // Plant Y (C3 - lower saturation point)
    `<path d="M ${x0} 170 L ${x0 + 22} ${yZero} C ${x0 + 62} 112, ${x0 + 120} 102, ${x1 - 12} 102" fill="none" stroke="#2563EB" stroke-width="2.4" stroke-dasharray="6 3"/>` +
    `<text x="${x1 - 48}" y="96" font-family="${FONT_TH}" font-size="11" font-weight="700" fill="#2563EB">พืช Y</text>` +
    // Mark Light compensation point P on Y
    `<circle cx="${x0 + 22}" cy="${yZero}" r="4" fill="#DC2626"/>` +
    `<text x="${x0 + 26}" y="${yZero + 16}" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#DC2626">P</text>` +
    // Mark saturation point Q on Y
    `<circle cx="${x0 + 115}" cy="103" r="4" fill="#7C3AED"/>` +
    `<text x="${x0 + 115}" y="93" text-anchor="middle" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#7C3AED">Q</text>` +
    `</svg>`
  );
}

/**
 * Simplified nephron diagram with labeled regions A (Glomerulus/Bowman's), B (PCT), C (Loop of Henle), D (DCT), E (Collecting duct).
 */
export function renderNephronSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'แผนภาพโครงสร้างของหน่วยไต (Nephron)';
  const w = 360;
  const h = 225;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    // Cortex / Medulla boundary
    `<line x1="20" y1="120" x2="340" y2="120" stroke="#CBD5E1" stroke-width="1.3" stroke-dasharray="5 4"/>` +
    `<text x="26" y="114" font-family="${FONT_TH}" font-size="9.5" fill="#64748B">Cortex</text>` +
    `<text x="26" y="134" font-family="${FONT_TH}" font-size="9.5" fill="#64748B">Medulla</text>` +
    // Glomerulus + Bowman's capsule (A)
    `<path d="M 80 56 A 22 22 0 1 0 80 100" fill="#FEF3C7" stroke="#D97706" stroke-width="2.6"/>` +
    `<circle cx="76" cy="78" r="11" fill="#FCA5A5" stroke="#DC2626" stroke-width="1.6"/>` +
    // PCT (B) -> Loop of Henle (C) -> DCT (D) -> Collecting duct (E)
    `<path d="M 80 96 C 102 96, 102 68, 122 68 C 142 68, 138 98, 154 98 L 154 188 C 154 202, 182 202, 182 188 L 182 96 C 198 96, 198 68, 220 68 C 242 68, 240 94, 266 94" fill="none" stroke="#D97706" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
    // Collecting duct (E)
    `<line x1="270" y1="54" x2="270" y2="202" stroke="#B45309" stroke-width="8" stroke-linecap="round"/>` +
    // Labels
    `<text x="50" y="54" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#DC2626">A</text>` +
    `<text x="122" y="58" text-anchor="middle" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#0F172A">B</text>` +
    `<text x="168" y="214" text-anchor="middle" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#0F172A">C</text>` +
    `<text x="220" y="58" text-anchor="middle" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#0F172A">D</text>` +
    `<text x="292" y="138" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#92400E">E</text>` +
    `</svg>`
  );
}

/**
 * Oxygen-hemoglobin dissociation curve (pH 7.4 vs pH 7.2 Bohr shift).
 */
export function renderOxygenDissociationSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'กราฟการจับตัวของออกซิเจนกับฮีโมโกลบิน (Bohr Effect)';
  const w = 365;
  const h = 225;
  const x0 = 54;
  const x1 = 340;
  const y0 = 186;
  const y1 = 36;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="11.5" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}" stroke="#334155" stroke-width="2"/>` +
    `<text x="${x0 - 8}" y="${y1 + 6}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#334155">100</text>` +
    `<text x="${x0 - 8}" y="${(y0 + y1) / 2 + 4}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#334155">50</text>` +
    `<text x="${x0 - 8}" y="${y0 + 4}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#334155">0</text>` +
    `<text x="15" y="${(y0 + y1) / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569" transform="rotate(-90 15 ${(y0 + y1) / 2})">% ความอิ่มตัวของ HbO2</text>` +
    `<text x="${(x0 + x1) / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">ความดันย่อยของออกซิเจน (pO2, mmHg)</text>` +
    // Curve A (pH 7.4 - left)
    `<path d="M ${x0} ${y0} C ${x0 + 38} ${y0 - 12}, ${x0 + 70} 58, ${x0 + 150} 48 L ${x1 - 12} 42" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>` +
    `<text x="${x0 + 64}" y="46" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1D4ED8">เส้น A (pH 7.4)</text>` +
    // Curve B (pH 7.2 - shifted right)
    `<path d="M ${x0} ${y0} C ${x0 + 68} ${y0 - 8}, ${x0 + 115} 82, ${x0 + 210} 54 L ${x1 - 12} 46" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="6 3"/>` +
    `<text x="${x0 + 156}" y="114" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#DC2626">เส้น B (pH 7.2)</text>` +
    `</svg>`
  );
}
