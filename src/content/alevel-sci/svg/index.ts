/**
 * Reusable, accessible, sanitized inline SVG diagram builders for A-Level 63 Applied Science.
 * All outputs start with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">`
 * and contain no `<script>`, `<foreignObject>`, or inline event handlers.
 */

const FONT_TH = 'IBM Plex Sans Thai, Inter, sans-serif';
const FONT_EN = 'Inter, sans-serif';

/**
 * 4-level ecological energy pyramid (e.g. Thai estuary / rice-field food chain).
 */
export function renderEnergyPyramidSvg(params: {
  levels: Array<{ label: string; valueText: string; fill: string }>; // bottom (producer) to top
  title?: string;
}): string {
  const { levels, title = 'พีระมิดพลังงานในระบบนิเวศ' } = params;
  const w = 360;
  const h = 225;
  const baseY = 196;
  const levelH = 36;
  const widths = [280, 214, 152, 96];

  const blocks = levels
    .map((lv, idx) => {
      const bw = widths[idx] ?? 96;
      const x = (w - bw) / 2;
      const y = baseY - (idx + 1) * (levelH + 3);
      return (
        `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${levelH}" rx="6" fill="${lv.fill}" stroke="#FFFFFF" stroke-width="1.5"/>` +
        `<text x="${w / 2}" y="${(y + 15).toFixed(1)}" text-anchor="middle" font-family="${FONT_TH}" font-size="11" font-weight="700" fill="#FFFFFF">${lv.label}</text>` +
        `<text x="${w / 2}" y="${(y + 29).toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="600" fill="#F8FAFC">${lv.valueText}</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">${title}</text>` +
    blocks +
    `<text x="${w / 2}" y="213" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569">พลังงานถ่ายทอดจากผู้ผลิตสู่ผู้บริโภคลำดับถัดไปตามกฎ 10%</text>` +
    `</svg>`
  );
}

/**
 * Blood glucose concentration (mg/dL) vs time after a meal (hours) for homeostasis items.
 */
export function renderBloodGlucoseCurveSvg(params: {
  series: Array<{
    label: string;
    color: string;
    dashed?: boolean;
    points: Array<[number, number]>;
  }>;
  yMax?: number;
  title?: string;
}): string {
  const { series, yMax = 240, title = 'ระดับน้ำตาลกลูโคสในเลือดหลังรับประทานอาหาร' } = params;
  const w = 360;
  const h = 230;
  const padL = 52;
  const padR = 24;
  const padT = 34;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const mapX = (hr: number): number => padL + (hr / 4) * plotW;
  const mapY = (mg: number): number => padT + plotH * (1 - mg / yMax);

  const yTicks = [0, 60, 100, 140, 180, 220].filter((v) => v <= yMax);
  const gridY = yTicks
    .map((v) => {
      const y = mapY(v);
      const isNormal = v === 100;
      return (
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="${isNormal ? '#0D9488' : '#E2E8F0'}" stroke-width="${isNormal ? 1.2 : 1}" ${isNormal ? 'stroke-dasharray="4 3"' : ''}/>` +
        `<text x="${padL - 7}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#475569">${v}</text>`
      );
    })
    .join('');

  const gridX = [0, 1, 2, 3, 4]
    .map((hr) => {
      const x = mapX(hr);
      return (
        `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${h - padB}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${x.toFixed(1)}" y="${h - padB + 14}" text-anchor="middle" font-family="${FONT_EN}" font-size="10" fill="#475569">${hr}</text>`
      );
    })
    .join('');

  const paths = series
    .map((s) => {
      const pts = s.points.map(([t, g]) => `${mapX(t).toFixed(1)},${mapY(g).toFixed(1)}`).join(' ');
      const last = s.points[s.points.length - 1]!;
      return (
        `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.5" ${s.dashed ? 'stroke-dasharray="6 4"' : ''} stroke-linejoin="round" stroke-linecap="round"/>` +
        `<text x="${(mapX(last[0]) - 6).toFixed(1)}" y="${(mapY(last[1]) - 8).toFixed(1)}" text-anchor="end" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="${s.color}">${s.label}</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    gridY +
    gridX +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    paths +
    `<text x="15" y="${padT + plotH / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569" transform="rotate(-90 15 ${padT + plotH / 2})">กลูโคส (mg/dL)</text>` +
    `<text x="${padL + plotW / 2}" y="${h - 9}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">เวลาหลังรับประทานอาหาร (ชั่วโมง)</text>` +
    `</svg>`
  );
}

/**
 * Transverse sine wave diagram showing displacement vs distance with clear wavelength & amplitude ticks.
 */
export function renderWaveDiagramSvg(params: {
  wavelengthM: number;
  amplitudeCm: number;
  cycles?: number;
  title?: string;
}): string {
  const {
    wavelengthM,
    amplitudeCm,
    cycles = 2.5,
    title = 'กราฟการกระจัดของคลื่นตามขวางกับระยะทาง',
  } = params;
  const w = 360;
  const h = 215;
  const padL = 48;
  const padR = 22;
  const padT = 36;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const midY = padT + plotH / 2;
  const ampPx = plotH * 0.38;
  const totalDist = wavelengthM * cycles;

  const mapX = (d: number): number => padL + (d / totalDist) * plotW;

  const samples: string[] = [];
  const steps = 120;
  for (let i = 0; i <= steps; i++) {
    const d = (i / steps) * totalDist;
    const x = mapX(d);
    const y = midY - ampPx * Math.sin((2 * Math.PI * d) / wavelengthM);
    samples.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const xTicks: string[] = [];
  const halfStep = wavelengthM / 2;
  const tickCount = Math.floor(totalDist / halfStep);
  for (let i = 0; i <= tickCount; i++) {
    const val = i * halfStep;
    const x = mapX(val);
    xTicks.push(
      `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${h - padB}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${x.toFixed(1)}" y="${h - padB + 14}" text-anchor="middle" font-family="${FONT_EN}" font-size="10" fill="#475569">${Number.isInteger(val) ? val : val.toFixed(1)}</text>`,
    );
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    xTicks.join('') +
    `<line x1="${padL}" y1="${(midY - ampPx).toFixed(1)}" x2="${w - padR}" y2="${(midY - ampPx).toFixed(1)}" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 3"/>` +
    `<line x1="${padL}" y1="${(midY + ampPx).toFixed(1)}" x2="${w - padR}" y2="${(midY + ampPx).toFixed(1)}" stroke="#CBD5E1" stroke-width="1" stroke-dasharray="4 3"/>` +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${midY.toFixed(1)}" x2="${w - padR}" y2="${midY.toFixed(1)}" stroke="#334155" stroke-width="1.8"/>` +
    `<polyline points="${samples.join(' ')}" fill="none" stroke="#0284C7" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<text x="${padL - 7}" y="${(midY - ampPx + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" font-weight="600" fill="#334155">+${amplitudeCm}</text>` +
    `<text x="${padL - 7}" y="${(midY + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#334155">0</text>` +
    `<text x="${padL - 7}" y="${(midY + ampPx + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" font-weight="600" fill="#334155">-${amplitudeCm}</text>` +
    `<text x="14" y="${midY.toFixed(1)}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569" transform="rotate(-90 14 ${midY.toFixed(1)})">การกระจัด (cm)</text>` +
    `<text x="${padL + plotW / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">ระยะทาง (m)</text>` +
    `</svg>`
  );
}

/**
 * Piecewise-linear velocity-time graph (m/s vs s) for EV / train kinematics items.
 */
export function renderVelocityTimeSvg(params: {
  points: Array<[number, number]>; // [t_s, v_ms]
  tMax: number;
  vMax: number;
  tTicks: number[];
  vTicks: number[];
  title?: string;
}): string {
  const { points, tMax, vMax, tTicks, vTicks, title = 'กราฟความเร็วกับเวลาของรถยนต์ไฟฟ้า' } = params;
  const w = 360;
  const h = 225;
  const padL = 50;
  const padR = 22;
  const padT = 34;
  const padB = 40;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const mapX = (t: number): number => padL + (t / tMax) * plotW;
  const mapY = (v: number): number => padT + plotH * (1 - v / vMax);

  const gridX = tTicks
    .map((t) => {
      const x = mapX(t);
      return (
        `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${h - padB}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${x.toFixed(1)}" y="${h - padB + 15}" text-anchor="middle" font-family="${FONT_EN}" font-size="10" fill="#475569">${t}</text>`
      );
    })
    .join('');

  const gridY = vTicks
    .map((v) => {
      const y = mapY(v);
      return (
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${padL - 7}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#475569">${v}</text>`
      );
    })
    .join('');

  const polyPts = points.map(([t, v]) => `${mapX(t).toFixed(1)},${mapY(v).toFixed(1)}`).join(' ');
  const areaPts = `${mapX(points[0]![0]).toFixed(1)},${mapY(0).toFixed(1)} ${polyPts} ${mapX(points[points.length - 1]![0]).toFixed(1)},${mapY(0).toFixed(1)}`;
  const dots = points
    .map(
      ([t, v]) =>
        `<circle cx="${mapX(t).toFixed(1)}" cy="${mapY(v).toFixed(1)}" r="3.6" fill="#0369A1" stroke="#FFFFFF" stroke-width="1.3"/>`,
    )
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    gridX +
    gridY +
    `<polygon points="${areaPts}" fill="#BAE6FD" opacity="0.35"/>` +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<polyline points="${polyPts}" fill="none" stroke="#0369A1" stroke-width="2.6" stroke-linejoin="round"/>` +
    dots +
    `<text x="15" y="${padT + plotH / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569" transform="rotate(-90 15 ${padT + plotH / 2})">ความเร็ว (m/s)</text>` +
    `<text x="${padL + plotW / 2}" y="${h - 9}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">เวลา (s)</text>` +
    `</svg>`
  );
}

/**
 * Parallel household electrical circuit diagram with voltage source, breaker, and 3 appliances.
 */
export function renderHouseholdCircuitSvg(params: {
  voltageV: number;
  breakerA: number;
  appliances: Array<{ nameTh: string; powerW: number }>;
  title?: string;
}): string {
  const { voltageV, breakerA, appliances, title = 'วงจรไฟฟ้าภายในบ้านแบบต่อขนาน' } = params;
  const w = 360;
  const h = 215;

  const branchXs = [164, 234, 304];
  const branches = appliances
    .slice(0, 3)
    .map((app, i) => {
      const bx = branchXs[i]!;
      const nameFontSize = app.nameTh.length > 10 ? 8.5 : 9.5;
      return (
        `<line x1="${bx}" y1="62" x2="${bx}" y2="96" stroke="#334155" stroke-width="2"/>` +
        `<line x1="${bx}" y1="142" x2="${bx}" y2="174" stroke="#334155" stroke-width="2"/>` +
        `<rect x="${bx - 33}" y="96" width="66" height="46" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>` +
        `<text x="${bx}" y="115" text-anchor="middle" font-family="${FONT_TH}" font-size="${nameFontSize}" font-weight="700" fill="#0F172A">${app.nameTh}</text>` +
        `<text x="${bx}" y="132" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#0369A1">${app.powerW} W</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    // Top & bottom rails
    `<line x1="44" y1="62" x2="340" y2="62" stroke="#DC2626" stroke-width="2.4"/>` +
    `<line x1="44" y1="174" x2="340" y2="174" stroke="#2563EB" stroke-width="2.4"/>` +
    `<line x1="44" y1="62" x2="44" y2="174" stroke="#334155" stroke-width="2"/>` +
    // Source box
    `<rect x="16" y="96" width="56" height="46" rx="8" fill="#FEF2F2" stroke="#DC2626" stroke-width="2"/>` +
    `<text x="44" y="116" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#991B1B">${voltageV} V</text>` +
    `<text x="44" y="132" text-anchor="middle" font-family="${FONT_EN}" font-size="9.5" fill="#7F1D1D">AC 50 Hz</text>` +
    // Main breaker
    `<rect x="78" y="47" width="54" height="30" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>` +
    `<text x="105" y="60" text-anchor="middle" font-family="${FONT_TH}" font-size="9" font-weight="700" fill="#92400E">เบรกเกอร์</text>` +
    `<text x="105" y="72" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#B45309">${breakerA} A</text>` +
    branches +
    `<text x="342" y="55" text-anchor="end" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#DC2626">สาย L</text>` +
    `<text x="342" y="187" text-anchor="end" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#2563EB">สาย N</text>` +
    `<text x="${w / 2}" y="203" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#475569">เครื่องใช้ไฟฟ้าทุกชิ้นต่อขนานกันจึงได้รับความต่างศักย์ ${voltageV} V เท่ากัน</text>` +
    `</svg>`
  );
}

/**
 * Daily-life pH scale bar showing 4–5 everyday Thai substances.
 */
export function renderPhScaleSvg(params: {
  items: Array<{ label: string; pH: number }>;
  title?: string;
}): string {
  const { items, title = 'ค่า pH ของสารในชีวิตประจำวัน' } = params;
  const w = 360;
  const h = 212;
  const barX = 28;
  const barW = 304;
  const barY = 104;
  const barH = 22;
  const colors = [
    '#DC2626',
    '#EA580C',
    '#F59E0B',
    '#EAB308',
    '#84CC16',
    '#22C55E',
    '#10B981',
    '#14B8A6',
    '#06B6D4',
    '#0EA5E9',
    '#3B82F6',
    '#6366F1',
    '#7C3AED',
    '#9333EA',
  ];

  const segW = barW / 14;
  const segments = colors
    .map(
      (c, i) =>
        `<rect x="${(barX + i * segW).toFixed(1)}" y="${barY}" width="${(segW + 0.4).toFixed(1)}" height="${barH}" fill="${c}"/>` +
        `<text x="${(barX + (i + 0.5) * segW).toFixed(1)}" y="${barY + barH + 13}" text-anchor="middle" font-family="${FONT_EN}" font-size="8.5" fill="#334155">${i + 1}</text>`,
    )
    .join('');

  const mapX = (ph: number): number => barX + ((ph - 0.5) / 14) * barW;

  const markers = items
    .map((it, idx) => {
      const x = mapX(it.pH);
      const isTop = idx % 2 === 0;
      const tipY = isTop ? barY - 2 : barY + barH + 18;
      const lineY2 = isTop ? barY - 26 : barY + barH + 38;
      const textY = isTop ? barY - 46 : barY + barH + 52;
      return (
        `<line x1="${x.toFixed(1)}" y1="${tipY}" x2="${x.toFixed(1)}" y2="${lineY2}" stroke="#0F172A" stroke-width="1.5"/>` +
        `<circle cx="${x.toFixed(1)}" cy="${(barY + barH / 2).toFixed(1)}" r="3.5" fill="#FFFFFF" stroke="#0F172A" stroke-width="1.5"/>` +
        `<text x="${x.toFixed(1)}" y="${textY}" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#0F172A">${it.label}</text>` +
        `<text x="${x.toFixed(1)}" y="${textY + 12}" text-anchor="middle" font-family="${FONT_EN}" font-size="8.5" fill="#475569">pH ${it.pH}</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    `<text x="${barX}" y="37" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#DC2626">กรดแก่</text>` +
    `<text x="${mapX(7).toFixed(1)}" y="37" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#0D9488">กลาง (7)</text>` +
    `<text x="${barX + barW}" y="37" text-anchor="end" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#7C3AED">เบสแก่</text>` +
    segments +
    markers +
    `</svg>`
  );
}

/**
 * Radioactive half-life decay curve (% remaining vs time).
 */
export function renderDecayCurveSvg(params: {
  halfLifeVal: number;
  timeUnitTh: string;
  isotopeLabel: string;
  title?: string;
}): string {
  const {
    halfLifeVal,
    timeUnitTh,
    isotopeLabel,
    title = `กราฟการสลายตัวของไอโซโทปกัมมันตรังสี ${isotopeLabel}`,
  } = params;
  const w = 360;
  const h = 225;
  const padL = 52;
  const padR = 24;
  const padT = 34;
  const padB = 40;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const tMax = halfLifeVal * 4;

  const mapX = (t: number): number => padL + (t / tMax) * plotW;
  const mapY = (pct: number): number => padT + plotH * (1 - pct / 100);

  const curvePts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const t = (i / 80) * tMax;
    const pct = 100 * Math.pow(0.5, t / halfLifeVal);
    curvePts.push(`${mapX(t).toFixed(1)},${mapY(pct).toFixed(1)}`);
  }

  const gridY = [0, 25, 50, 75, 100]
    .map((p) => {
      const y = mapY(p);
      return (
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${padL - 7}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#475569">${p}%</text>`
      );
    })
    .join('');

  const keyPoints = [0, 1, 2, 3, 4]
    .map((k) => {
      const t = k * halfLifeVal;
      const p = 100 * Math.pow(0.5, k);
      const x = mapX(t);
      const y = mapY(p);
      return (
        `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${h - padB}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${x.toFixed(1)}" y="${h - padB + 15}" text-anchor="middle" font-family="${FONT_EN}" font-size="10" fill="#475569">${t}</text>` +
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.8" fill="#7C3AED" stroke="#FFFFFF" stroke-width="1.4"/>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    gridY +
    keyPoints +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<polyline points="${curvePts.join(' ')}" fill="none" stroke="#7C3AED" stroke-width="2.6"/>` +
    `<text x="15" y="${padT + plotH / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569" transform="rotate(-90 15 ${padT + plotH / 2})">ปริมาณสารที่เหลือ (%)</text>` +
    `<text x="${padL + plotW / 2}" y="${h - 9}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">เวลา (${timeUnitTh})</text>` +
    `</svg>`
  );
}

/**
 * Cross-section diagram of oceanic-continental plate subduction zone with labeled points A, B, C.
 */
export function renderSubductionZoneSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'หน้าตัดเขตมุดตัวของแผ่นธรณีมหาสมุทรใต้แผ่นธรณีทวีป';
  const w = 360;
  const h = 220;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    // Mantle background
    `<rect x="18" y="102" width="324" height="104" rx="4" fill="#FDBA74" opacity="0.55"/>` +
    // Ocean water
    `<path d="M 18 76 L 175 76 L 154 114 L 18 102 Z" fill="#7DD3FC" opacity="0.8"/>` +
    // Oceanic crust subducting
    `<path d="M 18 100 L 146 100 Q 170 104 190 128 L 254 206 L 222 206 L 166 138 Q 152 122 134 122 L 18 122 Z" fill="#475569" stroke="#1E293B" stroke-width="1.5"/>` +
    // Continental crust with volcanic mountain
    `<path d="M 156 106 L 188 78 L 224 78 L 246 46 L 268 78 L 342 78 L 342 132 L 200 132 Z" fill="#D6D3D1" stroke="#57534E" stroke-width="1.5"/>` +
    // Magma conduit
    `<path d="M 218 164 Q 238 142 246 48 Q 252 142 232 168 Z" fill="#EF4444" opacity="0.85"/>` +
    // Ash plume
    `<ellipse cx="246" cy="36" rx="18" ry="8" fill="#94A3B8" opacity="0.8"/>` +
    // Motion arrows
    `<line x1="56" y1="111" x2="108" y2="111" stroke="#F8FAFC" stroke-width="2"/>` +
    `<polygon points="108,107 116,111 108,115" fill="#F8FAFC"/>` +
    // Labels A, B, C
    `<circle cx="155" cy="96" r="10" fill="#0369A1"/>` +
    `<text x="155" y="100" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#FFFFFF">A</text>` +
    `<circle cx="282" cy="56" r="10" fill="#DC2626"/>` +
    `<text x="282" y="60" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#FFFFFF">B</text>` +
    `<circle cx="204" cy="164" r="10" fill="#7C3AED"/>` +
    `<text x="204" y="168" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#FFFFFF">C</text>` +
    // Legend captions
    `<text x="68" y="92" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#0C4A6E">มหาสมุทร</text>` +
    `<text x="306" y="108" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#44403C">แผ่นทวีป</text>` +
    `<text x="78" y="196" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#9A3412">ฐานธรณีภาค</text>` +
    `</svg>`
  );
}

/**
 * Temperature inversion diagram explaining winter PM2.5 trapping in Thailand.
 */
export function renderPm25InversionSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'การกระจายตัวของฝุ่น PM2.5: สภาวะปกติ vs อุณหภูมิผกผัน';
  const w = 360;
  const h = 215;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="11.5" font-weight="700" fill="#0F172A">${title}</text>` +
    // Left box: Normal
    `<rect x="16" y="34" width="156" height="162" rx="8" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="1.5"/>` +
    `<text x="94" y="50" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#0369A1">สภาวะปกติ (ลอยกระจาย)</text>` +
    `<text x="94" y="70" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#0C4A6E">อากาศเย็นกว่า (บน)</text>` +
    `<text x="94" y="122" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#0369A1">อากาศอุ่นลอยตัวสูงขึ้น</text>` +
    `<line x1="32" y1="158" x2="32" y2="84" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 2"/>` +
    `<polygon points="28,86 32,78 36,86" fill="#0284C7"/>` +
    `<line x1="156" y1="158" x2="156" y2="84" stroke="#0284C7" stroke-width="2" stroke-dasharray="4 2"/>` +
    `<polygon points="152,86 156,78 160,86" fill="#0284C7"/>` +
    `<rect x="16" y="172" width="156" height="24" rx="4" fill="#CBD5E1"/>` +
    `<text x="94" y="188" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#334155">พื้นดิน / เมือง (อุ่นกว่า)</text>` +
    // Right box: Inversion
    `<rect x="188" y="34" width="156" height="162" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>` +
    `<text x="266" y="50" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#B45309">อุณหภูมิผกผัน (ฝาชีครอบ)</text>` +
    `<rect x="192" y="78" width="148" height="34" rx="4" fill="#FCA5A5" opacity="0.8"/>` +
    `<text x="266" y="99" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#991B1B">ชั้นอากาศอุ่นกดทับด้านบน</text>` +
    `<rect x="192" y="114" width="148" height="58" fill="#CBD5E1" opacity="0.65"/>` +
    `<text x="266" y="138" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#475569">อากาศเย็น + PM2.5 สะสม</text>` +
    `<text x="266" y="156" text-anchor="middle" font-family="${FONT_TH}" font-size="9" fill="#64748B">(ไม่สามารถลอยทะลุชั้นอุ่นได้)</text>` +
    `<rect x="188" y="172" width="156" height="24" rx="4" fill="#94A3B8"/>` +
    `<text x="266" y="188" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#0F172A">พื้นดินเย็นตัวช่วงฤดูหนาว</text>` +
    `</svg>`
  );
}

/**
 * Earth greenhouse energy budget diagram showing shortwave sunlight vs trapped longwave IR.
 */
export function renderGreenhouseBudgetSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'สมดุลพลังงานโลกและปรากฏการณ์เรือนกระจก';
  const w = 360;
  const h = 210;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    // Atmosphere GHG band
    `<rect x="20" y="64" width="320" height="38" rx="6" fill="#DBEAFE" stroke="#60A5FA" stroke-width="1.5" stroke-dasharray="5 3"/>` +
    `<text x="180" y="87" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#1D4ED8">ชั้นบรรยากาศและก๊าซเรือนกระจก (CO₂, CH₄, H₂O)</text>` +
    // Earth surface
    `<rect x="20" y="168" width="320" height="28" rx="6" fill="#16A34A" opacity="0.85"/>` +
    `<text x="180" y="186" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#FFFFFF">พื้นผิวโลก</text>` +
    // Incoming shortwave solar (left of GHG label)
    `<line x1="52" y1="34" x2="52" y2="160" stroke="#EAB308" stroke-width="3.2"/>` +
    `<polygon points="47,158 52,167 57,158" fill="#EAB308"/>` +
    `<text x="62" y="50" text-anchor="start" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#A16207">คลื่นสั้นจากดวงอาทิตย์</text>` +
    // Re-radiated IR back to surface (below GHG band, clear of all arrows)
    `<path d="M 184 166 L 184 112 Q 184 106 192 106 L 210 106 Q 218 106 218 112 L 218 158" fill="none" stroke="#DC2626" stroke-width="2.6"/>` +
    `<polygon points="213,156 218,165 223,156" fill="#DC2626"/>` +
    `<text x="174" y="139" text-anchor="end" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#991B1B">แผ่ IR กลับสู่ผิวโลก</text>` +
    // Outgoing IR escaping (right of GHG label)
    `<line x1="316" y1="166" x2="316" y2="42" stroke="#EF4444" stroke-width="2.4" stroke-dasharray="4 2"/>` +
    `<polygon points="311,44 316,35 321,44" fill="#EF4444"/>` +
    `<text x="306" y="50" text-anchor="end" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#B91C1C">IR ออกสู่อวกาศ</text>` +
    `</svg>`
  );
}

/**
 * Sun–Earth–Moon orbital diagram with Moon positions 1, 2, 3, 4 for eclipses and tides.
 */
export function renderEarthMoonSunSvg(params?: { title?: string }): string {
  const title = params?.title ?? 'ตำแหน่งดวงอาทิตย์ โลก และดวงจันทร์ (1–4)';
  const w = 360;
  const h = 215;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#0F172A"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#F8FAFC">${title}</text>` +
    // Sun on left
    `<circle cx="48" cy="118" r="28" fill="#FACC15" stroke="#F59E0B" stroke-width="3"/>` +
    `<text x="48" y="122" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#713F12">ดวงอาทิตย์</text>` +
    // Sunlight rays
    `<line x1="82" y1="98" x2="128" y2="98" stroke="#FDE047" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    `<line x1="82" y1="118" x2="128" y2="118" stroke="#FDE047" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    `<line x1="82" y1="138" x2="128" y2="138" stroke="#FDE047" stroke-width="1.5" stroke-dasharray="4 3"/>` +
    // Moon orbit (counter-clockwise as viewed from above North Pole)
    `<circle cx="228" cy="118" r="64" fill="none" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5 4"/>` +
    `<polygon points="277,159 268,162 274,168" fill="#94A3B8"/>` +
    // Earth
    `<circle cx="228" cy="118" r="16" fill="#0284C7" stroke="#38BDF8" stroke-width="2"/>` +
    `<text x="228" y="122" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#FFFFFF">โลก</text>` +
    // Position 1: New Moon / แรม 15 ค่ำ (between Sun and Earth)
    `<circle cx="164" cy="118" r="10" fill="#94A3B8" stroke="#E2E8F0" stroke-width="1.5"/>` +
    `<text x="164" y="122" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#0F172A">1</text>` +
    // Position 2: Third Quarter / แรม 8 ค่ำ (top)
    `<circle cx="228" cy="54" r="10" fill="#94A3B8" stroke="#E2E8F0" stroke-width="1.5"/>` +
    `<text x="228" y="58" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#0F172A">2</text>` +
    // Position 3: Full Moon / ขึ้น 15 ค่ำ (right)
    `<circle cx="292" cy="118" r="10" fill="#E2E8F0" stroke="#FFFFFF" stroke-width="1.5"/>` +
    `<text x="292" y="122" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#0F172A">3</text>` +
    // Position 4: First Quarter / ขึ้น 8 ค่ำ (bottom)
    `<circle cx="228" cy="182" r="10" fill="#94A3B8" stroke="#E2E8F0" stroke-width="1.5"/>` +
    `<text x="228" y="186" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#0F172A">4</text>` +
    `<text x="328" y="198" text-anchor="end" font-family="${FONT_TH}" font-size="9" fill="#CBD5E1">(ภาพไม่ตามมาตราส่วนจริง)</text>` +
    `</svg>`
  );
}

/**
 * Simple star color vs surface temperature bar chart for stellar astronomy items.
 */
export function renderStarColorTempSvg(params: {
  stars: Array<{ name: string; tempK: number; colorHex: string; colorLabelTh: string }>;
  title?: string;
}): string {
  const { stars, title = 'อุณหภูมิผิวและสีของดาวฤกษ์ 4 ดวง' } = params;
  const w = 360;
  const h = 215;
  const padL = 62;
  const padR = 24;
  const padT = 36;
  const padB = 46;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const maxT = 24000;

  const mapY = (t: number): number => padT + plotH * (1 - t / maxT);

  const gridY = [0, 6000, 12000, 18000, 24000]
    .map((t) => {
      const y = mapY(t);
      return (
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${padL - 7}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="9.5" fill="#475569">${t.toLocaleString('en-US')}</text>`
      );
    })
    .join('');

  const slotW = plotW / stars.length;
  const bars = stars
    .map((st, idx) => {
      const bw = 42;
      const cx = padL + (idx + 0.5) * slotW;
      const y = mapY(st.tempK);
      const bh = h - padB - y;
      return (
        `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="5" fill="${st.colorHex}" stroke="#334155" stroke-width="1.2"/>` +
        `<text x="${cx.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#0F172A">${st.tempK.toLocaleString('en-US')} K</text>` +
        `<text x="${cx.toFixed(1)}" y="${h - padB + 15}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#0F172A">${st.name}</text>` +
        `<text x="${cx.toFixed(1)}" y="${h - padB + 28}" text-anchor="middle" font-family="${FONT_TH}" font-size="9" fill="#475569">${st.colorLabelTh}</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#0F172A">${title}</text>` +
    gridY +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    bars +
    `<text x="15" y="${padT + plotH / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10" fill="#475569" transform="rotate(-90 15 ${padT + plotH / 2})">อุณหภูมิผิว (K)</text>` +
    `</svg>`
  );
}
