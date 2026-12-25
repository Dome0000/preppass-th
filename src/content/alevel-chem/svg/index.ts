/**
 * Reusable, accessible, sanitized inline SVG diagram builders for A-Level 65 Chemistry.
 * All outputs start with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">`
 * and contain no `<script>`, `<foreignObject>`, or inline event handlers.
 */

const FONT_TH = 'IBM Plex Sans Thai, Inter, sans-serif';
const FONT_EN = 'Inter, sans-serif';

/**
 * Reaction coordinate (potential energy vs reaction progress) diagram.
 * Supports uncatalyzed and optional catalyzed pathway.
 */
export function renderReactionCoordinateSvg(params: {
  reactantEnergy: number;
  peakEnergy: number;
  productEnergy: number;
  catalyzedPeakEnergy?: number;
  reactantLabel?: string;
  productLabel?: string;
  yMin?: number;
  yMax?: number;
  title?: string;
}): string {
  const {
    reactantEnergy,
    peakEnergy,
    productEnergy,
    catalyzedPeakEnergy,
    reactantLabel = 'สารตั้งต้น',
    productLabel = 'ผลิตภัณฑ์',
    yMin = 0,
    yMax = Math.max(peakEnergy, reactantEnergy, productEnergy) + 30,
    title = 'แผนภาพพลังงานของปฏิกิริยา (kJ/mol)',
  } = params;

  const w = 360;
  const h = 230;
  const padL = 56;
  const padR = 24;
  const padT = 34;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const mapY = (val: number): number => {
    const ratio = (val - yMin) / (yMax - yMin);
    return padT + plotH * (1 - ratio);
  };

  const yR = mapY(reactantEnergy);
  const yP = mapY(productEnergy);
  const yPeak = mapY(peakEnergy);
  const xStart = padL + 16;
  const xR2 = padL + 72;
  const xPeak = padL + plotW * 0.5;
  const xP1 = padL + plotW - 76;
  const xEnd = padL + plotW - 14;

  // Smooth cubic bezier curve passing through peak at xPeak
  const mainPath = [
    `M ${xStart} ${yR.toFixed(1)}`,
    `L ${xR2} ${yR.toFixed(1)}`,
    `C ${(xR2 + 34).toFixed(1)} ${yR.toFixed(1)}, ${(xPeak - 34).toFixed(1)} ${yPeak.toFixed(1)}, ${xPeak.toFixed(1)} ${yPeak.toFixed(1)}`,
    `C ${(xPeak + 34).toFixed(1)} ${yPeak.toFixed(1)}, ${(xP1 - 34).toFixed(1)} ${yP.toFixed(1)}, ${xP1.toFixed(1)} ${yP.toFixed(1)}`,
    `L ${xEnd} ${yP.toFixed(1)}`,
  ].join(' ');

  let catCurve = '';
  if (typeof catalyzedPeakEnergy === 'number') {
    const yCat = mapY(catalyzedPeakEnergy);
    const catPath = [
      `M ${xR2} ${yR.toFixed(1)}`,
      `C ${(xR2 + 34).toFixed(1)} ${yR.toFixed(1)}, ${(xPeak - 34).toFixed(1)} ${yCat.toFixed(1)}, ${xPeak.toFixed(1)} ${yCat.toFixed(1)}`,
      `C ${(xPeak + 34).toFixed(1)} ${yCat.toFixed(1)}, ${(xP1 - 34).toFixed(1)} ${yP.toFixed(1)}, ${xP1.toFixed(1)} ${yP.toFixed(1)}`,
    ].join(' ');
    catCurve = [
      `<path d="${catPath}" fill="none" stroke="#0F766E" stroke-width="2.4" stroke-dasharray="6 4"/>`,
      `<line x1="${padL}" y1="${yCat.toFixed(1)}" x2="${xPeak.toFixed(1)}" y2="${yCat.toFixed(1)}" stroke="#0F766E" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>`,
      `<text x="${padL - 8}" y="${(yCat + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#0F766E">${catalyzedPeakEnergy}</text>`,
      `<text x="${(xPeak + 4).toFixed(1)}" y="${(yCat - 6).toFixed(1)}" text-anchor="start" font-family="${FONT_TH}" font-size="10" font-weight="600" fill="#0F766E">เส้นทาง B</text>`,
    ].join('');
  }

  const guides = [
    { val: reactantEnergy, y: yR, xTo: xR2, color: '#334155' },
    { val: peakEnergy, y: yPeak, xTo: xPeak, color: '#4338CA' },
    { val: productEnergy, y: yP, xTo: xP1, color: '#334155' },
  ]
    .map(
      (g) =>
        `<line x1="${padL}" y1="${g.y.toFixed(1)}" x2="${g.xTo.toFixed(1)}" y2="${g.y.toFixed(1)}" stroke="${g.color}" stroke-width="1" stroke-dasharray="3 3" opacity="0.6"/>` +
        `<text x="${padL - 8}" y="${(g.y + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="${g.color}">${g.val}</text>`,
    )
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<text x="16" y="${padT + plotH / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="11" fill="#475569" transform="rotate(-90 16 ${padT + plotH / 2})">พลังงาน (kJ/mol)</text>` +
    `<text x="${padL + plotW / 2}" y="${h - 10}" text-anchor="middle" font-family="${FONT_TH}" font-size="11" fill="#475569">การดำเนินไปของปฏิกิริยา</text>` +
    guides +
    `<path d="${mainPath}" fill="none" stroke="#4338CA" stroke-width="2.8" stroke-linecap="round"/>` +
    catCurve +
    `<text x="${((xStart + xR2) / 2).toFixed(1)}" y="${(yR - 8).toFixed(1)}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="600" fill="#1E293B">${reactantLabel}</text>` +
    `<text x="${((xP1 + xEnd) / 2).toFixed(1)}" y="${(yP - 8).toFixed(1)}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="600" fill="#1E293B">${productLabel}</text>` +
    (typeof catalyzedPeakEnergy === 'number'
      ? `<text x="${(xPeak + 4).toFixed(1)}" y="${(yPeak - 6).toFixed(1)}" text-anchor="start" font-family="${FONT_TH}" font-size="10" font-weight="600" fill="#4338CA">เส้นทาง A</text>`
      : '') +
    `</svg>`
  );
}

/**
 * Acid-base titration curve (pH vs mL of titrant added).
 */
export function renderTitrationCurveSvg(params: {
  points: Array<[number, number]>; // [volume_mL, pH]
  vMax: number;
  vTicks: number[];
  eqPoint: { v: number; pH: number; label?: string };
  highlightPoint?: { v: number; pH: number; label: string };
  xLabel?: string;
  title?: string;
}): string {
  const {
    points,
    vMax,
    vTicks,
    eqPoint,
    highlightPoint,
    xLabel = 'ปริมาตรสารละลายมาตรฐานที่เติม (mL)',
    title = 'กราฟการไทเทรตกรด-เบส',
  } = params;

  const w = 360;
  const h = 235;
  const padL = 48;
  const padR = 22;
  const padT = 32;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const mapX = (v: number): number => padL + (v / vMax) * plotW;
  const mapY = (pH: number): number => padT + plotH * (1 - pH / 14);

  const yTicks = [0, 2, 4, 6, 7, 8, 10, 12, 14];
  const gridY = yTicks
    .map((pH) => {
      const y = mapY(pH);
      const isSeven = pH === 7;
      return (
        `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="${isSeven ? '#94A3B8' : '#E2E8F0'}" stroke-width="${isSeven ? 1.2 : 1}" ${isSeven ? 'stroke-dasharray="4 3"' : ''}/>` +
        (pH % 2 === 0 || pH === 7
          ? `<text x="${padL - 7}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#475569">${pH}</text>`
          : '')
      );
    })
    .join('');

  const gridX = vTicks
    .map((v) => {
      const x = mapX(v);
      return (
        `<line x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${h - padB}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${x.toFixed(1)}" y="${h - padB + 15}" text-anchor="middle" font-family="${FONT_EN}" font-size="10" fill="#475569">${v}</text>`
      );
    })
    .join('');

  const polyPoints = points
    .map(([v, pH]) => `${mapX(v).toFixed(1)},${mapY(pH).toFixed(1)}`)
    .join(' ');

  const eqX = mapX(eqPoint.v);
  const eqY = mapY(eqPoint.pH);
  const eqMarker =
    `<line x1="${eqX.toFixed(1)}" y1="${eqY.toFixed(1)}" x2="${eqX.toFixed(1)}" y2="${h - padB}" stroke="#BE123C" stroke-width="1.3" stroke-dasharray="3 3"/>` +
    `<line x1="${padL}" y1="${eqY.toFixed(1)}" x2="${eqX.toFixed(1)}" y2="${eqY.toFixed(1)}" stroke="#BE123C" stroke-width="1.3" stroke-dasharray="3 3"/>` +
    `<circle cx="${eqX.toFixed(1)}" cy="${eqY.toFixed(1)}" r="4.5" fill="#BE123C" stroke="#FFFFFF" stroke-width="1.5"/>` +
    `<text x="${(eqX + 8).toFixed(1)}" y="${(eqY + 4).toFixed(1)}" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#BE123C">${eqPoint.label ?? `จุดสมมูล (${eqPoint.v}, pH ${eqPoint.pH})`}</text>`;

  let hlMarker = '';
  if (highlightPoint) {
    const hx = mapX(highlightPoint.v);
    const hy = mapY(highlightPoint.pH);
    hlMarker =
      `<circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="4" fill="#0F766E" stroke="#FFFFFF" stroke-width="1.5"/>` +
      `<text x="${(hx + 6).toFixed(1)}" y="${(hy - 7).toFixed(1)}" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#0F766E">${highlightPoint.label}</text>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="20" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    gridY +
    gridX +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<polyline points="${polyPoints}" fill="none" stroke="#4338CA" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>` +
    eqMarker +
    hlMarker +
    `<text x="15" y="${padT + plotH / 2}" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="600" fill="#334155" transform="rotate(-90 15 ${padT + plotH / 2})">pH</text>` +
    `<text x="${padL + plotW / 2}" y="${h - 9}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">${xLabel}</text>` +
    `</svg>`
  );
}

/**
 * Burette meniscus close-up reading SVG (scale increases downward, 0.1 mL subdivisions).
 */
export function renderBuretteMeniscusSvg(params: {
  topMajor: number;
  bottomMajor: number;
  readingMl: number; // e.g. 24.35 between 24 and 25
  title?: string;
}): string {
  const { topMajor, bottomMajor, readingMl, title = 'สเกลบิวเรตต์ (หน่วย mL)' } = params;
  const w = 220;
  const h = 230;
  const tubeX = 68;
  const tubeW = 84;
  const yTop = 52;
  const yBot = 192;
  const span = bottomMajor - topMajor;
  const mapY = (val: number): number => yTop + ((val - topMajor) / span) * (yBot - yTop);
  const yMen = mapY(readingMl);

  const ticks: string[] = [];
  const totalTenths = Math.round(span * 10);
  for (let i = 0; i <= totalTenths; i++) {
    const val = topMajor + i * 0.1;
    const y = mapY(val);
    const isMajor = i % 10 === 0;
    const isHalf = i % 5 === 0 && !isMajor;
    const tickLen = isMajor ? 28 : isHalf ? 20 : 12;
    ticks.push(
      `<line x1="${tubeX}" y1="${y.toFixed(1)}" x2="${tubeX + tickLen}" y2="${y.toFixed(1)}" stroke="#1E293B" stroke-width="${isMajor ? 2 : 1.1}"/>`,
    );
    if (isMajor) {
      ticks.push(
        `<text x="${tubeX - 10}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#1E293B">${Math.round(val)}</text>`,
      );
    }
  }

  // Liquid fills from meniscus downwards to bottom of viewport
  const liquidPath = [
    `M ${tubeX + 2} ${(yMen - 8).toFixed(1)}`,
    `Q ${tubeX + tubeW / 2} ${(yMen + 8).toFixed(1)} ${tubeX + tubeW - 2} ${(yMen - 8).toFixed(1)}`,
    `L ${tubeX + tubeW - 2} ${h - 14}`,
    `L ${tubeX + 2} ${h - 14} Z`,
  ].join(' ');

  const meniscusCurve = `M ${tubeX + 2} ${(yMen - 8).toFixed(1)} Q ${tubeX + tubeW / 2} ${(yMen + 8).toFixed(1)} ${tubeX + tubeW - 2} ${(yMen - 8).toFixed(1)}`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<rect x="${tubeX}" y="34" width="${tubeW}" height="${h - 48}" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>` +
    `<path d="${liquidPath}" fill="#BAE6FD" opacity="0.75"/>` +
    `<path d="${meniscusCurve}" fill="none" stroke="#0369A1" stroke-width="2.4"/>` +
    `<line x1="${tubeX + tubeW + 6}" y1="${yMen.toFixed(1)}" x2="${tubeX + tubeW + 30}" y2="${yMen.toFixed(1)}" stroke="#BE123C" stroke-width="1.5" stroke-dasharray="3 2"/>` +
    `<text x="${tubeX + tubeW + 34}" y="${(yMen + 4).toFixed(1)}" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#BE123C">ระดับสายตา</text>` +
    ticks.join('') +
    `</svg>`
  );
}

/**
 * Concentration vs Time graph showing chemical equilibrium and a stress perturbation.
 */
export function renderConcentrationTimeSvg(params: {
  series: Array<{ label: string; color: string; points: Array<[number, number]> }>;
  tMax: number;
  cMax: number;
  eventTime?: number;
  eventLabel?: string;
  title?: string;
}): string {
  const {
    series,
    tMax,
    cMax,
    eventTime,
    eventLabel = 'รบกวนสมดุล',
    title = 'กราฟความเข้มข้นกับเวลา',
  } = params;

  const w = 360;
  const h = 225;
  const padL = 50;
  const padR = 54;
  const padT = 32;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const mapX = (t: number): number => padL + (t / tMax) * plotW;
  const mapY = (c: number): number => padT + plotH * (1 - c / cMax);

  const lines = series
    .map((s) => {
      const pts = s.points.map(([t, c]) => `${mapX(t).toFixed(1)},${mapY(c).toFixed(1)}`).join(' ');
      const last = s.points[s.points.length - 1]!;
      return (
        `<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round"/>` +
        `<text x="${(mapX(last[0]) + 5).toFixed(1)}" y="${(mapY(last[1]) + 4).toFixed(1)}" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="${s.color}">${s.label}</text>`
      );
    })
    .join('');

  const eventLine =
    typeof eventTime === 'number'
      ? `<line x1="${mapX(eventTime).toFixed(1)}" y1="${padT}" x2="${mapX(eventTime).toFixed(1)}" y2="${h - padB}" stroke="#BE123C" stroke-width="1.5" stroke-dasharray="4 3"/>` +
        `<text x="${mapX(eventTime).toFixed(1)}" y="${padT - 4}" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#BE123C">${eventLabel}</text>`
      : '';

  const yLabels = [0, cMax / 2, cMax]
    .map(
      (c) =>
        `<line x1="${padL}" y1="${mapY(c).toFixed(1)}" x2="${w - padR}" y2="${mapY(c).toFixed(1)}" stroke="#E2E8F0" stroke-width="1"/>` +
        `<text x="${padL - 7}" y="${(mapY(c) + 3.5).toFixed(1)}" text-anchor="end" font-family="${FONT_EN}" font-size="10" fill="#475569">${c.toFixed(1)}</text>`,
    )
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="18" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    yLabels +
    eventLine +
    `<line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#334155" stroke-width="2"/>` +
    lines +
    `<text x="14" y="${padT + plotH / 2}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569" transform="rotate(-90 14 ${padT + plotH / 2})">ความเข้มข้น (M)</text>` +
    `<text x="${padL + plotW / 2}" y="${h - 10}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">เวลา (t)</text>` +
    `</svg>`
  );
}

/**
 * Galvanic cell schematic diagram with two half-cells, salt bridge, and electron flow indicator.
 */
export function renderGalvanicCellSvg(params: {
  leftElectrode: string;
  leftSolution: string;
  rightElectrode: string;
  rightSolution: string;
  electronDirection: 'left-to-right' | 'right-to-left';
  voltmeterText?: string;
}): string {
  const {
    leftElectrode,
    leftSolution,
    rightElectrode,
    rightSolution,
    electronDirection,
    voltmeterText = 'V',
  } = params;
  const w = 360;
  const h = 215;

  const arrow =
    electronDirection === 'left-to-right'
      ? `<line x1="118" y1="22" x2="156" y2="22" stroke="#BE123C" stroke-width="2"/>` +
        `<polygon points="156,18 164,22 156,26" fill="#BE123C"/>` +
        `<text x="138" y="15" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#BE123C">e⁻</text>`
      : `<line x1="242" y1="22" x2="204" y2="22" stroke="#BE123C" stroke-width="2"/>` +
        `<polygon points="204,18 196,22 204,26" fill="#BE123C"/>` +
        `<text x="222" y="15" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#BE123C">e⁻</text>`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    // Wires & voltmeter
    `<polyline points="82,78 82,34 162,34" fill="none" stroke="#1E293B" stroke-width="2"/>` +
    `<polyline points="198,34 278,34 278,78" fill="none" stroke="#1E293B" stroke-width="2"/>` +
    `<circle cx="180" cy="34" r="18" fill="#FFFFFF" stroke="#4338CA" stroke-width="2.2"/>` +
    `<text x="180" y="38" text-anchor="middle" font-family="${FONT_EN}" font-size="12" font-weight="700" fill="#4338CA">${voltmeterText}</text>` +
    arrow +
    // Left beaker
    `<rect x="34" y="96" width="112" height="92" rx="4" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>` +
    `<rect x="36" y="124" width="108" height="62" fill="#E0F2FE"/>` +
    `<rect x="74" y="76" width="16" height="84" rx="2" fill="#64748B" stroke="#1E293B" stroke-width="1.5"/>` +
    `<text x="64" y="88" text-anchor="end" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#1E293B">${leftElectrode}</text>` +
    `<text x="90" y="176" text-anchor="middle" font-family="${FONT_EN}" font-size="10.5" font-weight="600" fill="#0369A1">${leftSolution}</text>` +
    // Right beaker
    `<rect x="214" y="96" width="112" height="92" rx="4" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>` +
    `<rect x="216" y="124" width="108" height="62" fill="#FEF3C7"/>` +
    `<rect x="270" y="76" width="16" height="84" rx="2" fill="#B45309" stroke="#1E293B" stroke-width="1.5"/>` +
    `<text x="296" y="88" text-anchor="start" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#1E293B">${rightElectrode}</text>` +
    `<text x="270" y="176" text-anchor="middle" font-family="${FONT_EN}" font-size="10.5" font-weight="600" fill="#92400E">${rightSolution}</text>` +
    // Salt bridge
    `<path d="M 122 142 L 122 72 Q 122 62 132 62 L 228 62 Q 238 62 238 72 L 238 142" fill="none" stroke="#94A3B8" stroke-width="12" stroke-linecap="round"/>` +
    `<path d="M 122 142 L 122 72 Q 122 62 132 62 L 228 62 Q 238 62 238 72 L 238 142" fill="none" stroke="#F1F5F9" stroke-width="8" stroke-linecap="round"/>` +
    `<text x="180" y="82" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="600" fill="#475569">สะพานเกลือ (KNO₃)</text>` +
    `<text x="90" y="204" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="600" fill="#334155">ครึ่งเซลล์ซ้าย</text>` +
    `<text x="270" y="204" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="600" fill="#334155">ครึ่งเซลล์ขวา</text>` +
    `</svg>`
  );
}

/**
 * TLC chromatography plate showing origin line, solvent front, and spots with measurements.
 */
export function renderTlcPlateSvg(params: {
  solventFrontCm: number;
  spots: Array<{ label: string; distanceCm: number; color: string }>;
  title?: string;
}): string {
  const { solventFrontCm, spots, title = 'แผ่นโครมาโทกราฟี (TLC)' } = params;
  const w = 280;
  const h = 230;
  const plateX = 54;
  const plateW = 150;
  const yOrigin = 192;
  const yFront = 52;
  const mapY = (cm: number): number => yOrigin - (cm / solventFrontCm) * (yOrigin - yFront);

  const spotEls = spots
    .map((sp, i) => {
      const cx = plateX + ((i + 1) / (spots.length + 1)) * plateW;
      const cy = mapY(sp.distanceCm);
      return (
        `<circle cx="${cx.toFixed(1)}" cy="${yOrigin}" r="2.5" fill="#64748B"/>` +
        `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="${sp.color}" opacity="0.88"/>` +
        `<text x="${cx.toFixed(1)}" y="${yOrigin + 15}" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#1E293B">${sp.label}</text>` +
        `<text x="${cx.toFixed(1)}" y="${(cy - 10).toFixed(1)}" text-anchor="middle" font-family="${FONT_EN}" font-size="9.5" font-weight="600" fill="#334155">${sp.distanceCm.toFixed(1)} cm</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12" font-weight="700" fill="#1E293B">${title}</text>` +
    `<rect x="${plateX}" y="36" width="${plateW}" height="170" rx="4" fill="#FFFFFF" stroke="#334155" stroke-width="2"/>` +
    `<line x1="${plateX + 6}" y1="${yOrigin}" x2="${plateX + plateW - 6}" y2="${yOrigin}" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<line x1="${plateX + 6}" y1="${yFront}" x2="${plateX + plateW - 6}" y2="${yFront}" stroke="#0284C7" stroke-width="1.5" stroke-dasharray="5 3"/>` +
    `<text x="${plateX + plateW + 8}" y="${yFront + 4}" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#0284C7">แนวตัวทำละลาย</text>` +
    `<text x="${plateX + plateW + 8}" y="${yFront + 17}" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#0284C7">(${solventFrontCm.toFixed(1)} cm)</text>` +
    `<text x="${plateX + plateW + 8}" y="${yOrigin + 4}" font-family="${FONT_TH}" font-size="9.5" fill="#475569">เส้นเริ่มต้น (0 cm)</text>` +
    spotEls +
    `</svg>`
  );
}

/**
 * Clean organic structural formula card SVG (for ester, alkene, functional group, and isomer items).
 */
export function renderOrganicStructureSvg(
  variant:
    | 'ethyl-propanoate'
    | 'methyl-butanoate'
    | '2-methylbutan-2-ol'
    | '4-hydroxybenzaldehyde'
    | 'cis-but-2-ene'
    | 'aspirin-like-ester',
): string {
  const w = 320;
  const h = 150;
  let body = '';
  let caption = '';

  if (variant === 'ethyl-propanoate') {
    // CH3-CH2-C(=O)-O-CH2-CH3 skeletal formula (3C acyl + O + 2C alkoxy)
    caption = 'โครงสร้างแบบเส้นและมุมของสารอินทรีย์ X';
    body =
      `<polyline points="56,70 96,96 136,70 166,90" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<line x1="132" y1="70" x2="132" y2="34" stroke="#1E293B" stroke-width="2.4"/>` +
      `<line x1="140" y1="70" x2="140" y2="34" stroke="#1E293B" stroke-width="2.4"/>` +
      `<text x="136" y="28" text-anchor="middle" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#BE123C">O</text>` +
      `<text x="176" y="100" text-anchor="middle" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#BE123C">O</text>` +
      `<polyline points="187,90 220,70 260,96" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  } else if (variant === 'methyl-butanoate') {
    // CH3-CH2-CH2-C(=O)-O-CH3 skeletal formula (4C acyl + O + 1C alkoxy)
    caption = 'โครงสร้างแบบเส้นและมุมของสารอินทรีย์ Y';
    body =
      `<polyline points="36,96 74,70 112,96 150,70 182,90" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<line x1="146" y1="70" x2="146" y2="34" stroke="#1E293B" stroke-width="2.4"/>` +
      `<line x1="154" y1="70" x2="154" y2="34" stroke="#1E293B" stroke-width="2.4"/>` +
      `<text x="150" y="28" text-anchor="middle" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#BE123C">O</text>` +
      `<text x="192" y="100" text-anchor="middle" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#BE123C">O</text>` +
      `<line x1="203" y1="90" x2="240" y2="70" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>`;
  } else if (variant === '2-methylbutan-2-ol') {
    // (CH3)2C(OH)-CH2-CH3
    caption = 'โครงสร้างของแอลกอฮอล์ Z';
    body =
      `<line x1="76" y1="84" x2="128" y2="84" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>` +
      `<line x1="128" y1="84" x2="128" y2="42" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>` +
      `<line x1="128" y1="84" x2="128" y2="116" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/>` +
      `<polyline points="128,84 180,84 218,58" fill="none" stroke="#1E293B" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>` +
      `<text x="128" y="34" text-anchor="middle" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#0F766E">OH</text>` +
      `<text x="58" y="89" text-anchor="middle" font-family="${FONT_EN}" font-size="12" font-weight="600" fill="#334155">CH₃</text>` +
      `<text x="128" y="131" text-anchor="middle" font-family="${FONT_EN}" font-size="12" font-weight="600" fill="#334155">CH₃</text>` +
      `<text x="234" y="58" text-anchor="start" font-family="${FONT_EN}" font-size="12" font-weight="600" fill="#334155">CH₃</text>`;
  } else if (variant === 'cis-but-2-ene') {
    caption = 'โครงสร้างเรขาคณิตของสารประกอบแอลคีน';
    body =
      `<line x1="124" y1="80" x2="196" y2="80" stroke="#1E293B" stroke-width="2.6"/>` +
      `<line x1="124" y1="88" x2="196" y2="88" stroke="#1E293B" stroke-width="2.6"/>` +
      `<line x1="124" y1="84" x2="88" y2="48" stroke="#1E293B" stroke-width="2.4"/>` +
      `<line x1="196" y1="84" x2="232" y2="48" stroke="#1E293B" stroke-width="2.4"/>` +
      `<line x1="124" y1="84" x2="94" y2="114" stroke="#64748B" stroke-width="2"/>` +
      `<line x1="196" y1="84" x2="226" y2="114" stroke="#64748B" stroke-width="2"/>` +
      `<text x="72" y="44" text-anchor="middle" font-family="${FONT_EN}" font-size="13" font-weight="700" fill="#4338CA">CH₃</text>` +
      `<text x="248" y="44" text-anchor="middle" font-family="${FONT_EN}" font-size="13" font-weight="700" fill="#4338CA">CH₃</text>` +
      `<text x="84" y="126" text-anchor="middle" font-family="${FONT_EN}" font-size="13" font-weight="600" fill="#475569">H</text>` +
      `<text x="236" y="126" text-anchor="middle" font-family="${FONT_EN}" font-size="13" font-weight="600" fill="#475569">H</text>`;
  } else if (variant === '4-hydroxybenzaldehyde') {
    // Para-substituted benzene ring: vertices at (116,70) and (188,70)
    caption = 'สารประกอบอะโรมาติกที่มีหมู่ฟังก์ชันมากกว่า 1 ชนิด';
    body =
      `<polygon points="116,70 134,39 170,39 188,70 170,101 134,101" fill="none" stroke="#1E293B" stroke-width="2.4"/>` +
      `<circle cx="152" cy="70" r="19" fill="none" stroke="#1E293B" stroke-width="1.8" stroke-dasharray="4 3"/>` +
      `<line x1="116" y1="70" x2="86" y2="70" stroke="#1E293B" stroke-width="2.2"/>` +
      `<text x="68" y="75" text-anchor="middle" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#0F766E">HO</text>` +
      `<line x1="188" y1="70" x2="222" y2="70" stroke="#1E293B" stroke-width="2.2"/>` +
      `<line x1="220" y1="70" x2="240" y2="42" stroke="#1E293B" stroke-width="2.2"/>` +
      `<line x1="226" y1="73" x2="246" y2="45" stroke="#1E293B" stroke-width="2.2"/>` +
      `<line x1="222" y1="70" x2="246" y2="96" stroke="#1E293B" stroke-width="2.2"/>` +
      `<text x="252" y="42" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#BE123C">O</text>` +
      `<text x="252" y="104" font-family="${FONT_EN}" font-size="14" font-weight="700" fill="#334155">H</text>`;
  } else {
    // aspirin-like-ester: benzene ring with -COOH and -O-C(=O)-CH3
    caption = 'โครงสร้างโมเลกุลของสารประกอบอินทรีย์ Q';
    body =
      `<polygon points="72,56 104,38 136,56 136,92 104,110 72,92" fill="none" stroke="#1E293B" stroke-width="2.4"/>` +
      `<circle cx="104" cy="74" r="18" fill="none" stroke="#1E293B" stroke-width="1.8" stroke-dasharray="4 3"/>` +
      // -COOH on top-right
      `<line x1="136" y1="56" x2="174" y2="42" stroke="#1E293B" stroke-width="2.2"/>` +
      `<text x="180" y="46" font-family="${FONT_EN}" font-size="13" font-weight="700" fill="#4338CA">COOH</text>` +
      // -O-C(=O)-CH3 on bottom-right
      `<line x1="136" y1="92" x2="168" y2="98" stroke="#1E293B" stroke-width="2.2"/>` +
      `<text x="178" y="103" text-anchor="middle" font-family="${FONT_EN}" font-size="13" font-weight="700" fill="#BE123C">O</text>` +
      `<line x1="188" y1="98" x2="218" y2="98" stroke="#1E293B" stroke-width="2.2"/>` +
      `<line x1="215" y1="98" x2="215" y2="70" stroke="#1E293B" stroke-width="2.2"/>` +
      `<line x1="221" y1="98" x2="221" y2="70" stroke="#1E293B" stroke-width="2.2"/>` +
      `<text x="218" y="64" text-anchor="middle" font-family="${FONT_EN}" font-size="13" font-weight="700" fill="#BE123C">O</text>` +
      `<line x1="218" y1="98" x2="254" y2="112" stroke="#1E293B" stroke-width="2.2"/>` +
      `<text x="260" y="118" font-family="${FONT_EN}" font-size="12" font-weight="600" fill="#334155">CH₃</text>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    body +
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" fill="#475569">${caption}</text>` +
    `</svg>`
  );
}

/**
 * Clean GHS hazard diamond pictogram SVG for lab safety items.
 */
export function renderGhsPictogramSvg(kind: 'oxidizer' | 'corrosive' | 'flammable'): string {
  const w = 150;
  const h = 150;
  let icon = '';
  if (kind === 'oxidizer') {
    // Flame over circle (GHS03)
    icon =
      `<circle cx="75" cy="92" r="14" fill="none" stroke="#1E293B" stroke-width="3.5"/>` +
      `<path d="M75,44 C82,56 88,63 85,74 C82,78 78,78 75,78 C71,78 66,76 65,70 C64,62 71,55 75,44 Z" fill="#1E293B"/>` +
      `<path d="M75,56 C78,63 80,67 78,72 C76,74 73,74 72,70 C71,66 73,61 75,56 Z" fill="#F8FAFC"/>`;
  } else if (kind === 'corrosive') {
    // Two test tubes dripping onto surface & hand block (GHS05)
    icon =
      `<rect x="46" y="96" width="26" height="8" rx="2" fill="#1E293B"/>` +
      `<rect x="78" y="96" width="26" height="8" rx="2" fill="#1E293B"/>` +
      `<line x1="56" y1="54" x2="72" y2="70" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>` +
      `<line x1="94" y1="54" x2="78" y2="70" stroke="#1E293B" stroke-width="5" stroke-linecap="round"/>` +
      `<circle cx="59" cy="84" r="3" fill="#1E293B"/>` +
      `<circle cx="91" cy="84" r="3" fill="#1E293B"/>`;
  } else {
    // Flame (GHS02)
    icon =
      `<path d="M75,40 C86,58 96,68 92,86 C89,97 82,104 75,104 C66,104 58,96 58,84 C58,72 67,62 75,40 Z" fill="#1E293B"/>` +
      `<path d="M75,66 C81,76 84,82 81,91 C79,95 75,97 72,94 C69,90 70,80 75,66 Z" fill="#FFFFFF"/>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<polygon points="75,16 134,75 75,134 16,75" fill="#FFFFFF" stroke="#DC2626" stroke-width="8" stroke-linejoin="round"/>` +
    icon +
    `</svg>`
  );
}
