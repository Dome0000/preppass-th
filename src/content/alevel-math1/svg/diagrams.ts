/**
 * Clean, accessible, self-contained inline SVG builders for A-Level 61
 * (Applied Mathematics 1) coordinate geometry, conics, vectors, statistics,
 * normal curves, trigonometry, and calculus area/graph items.
 */

const FONT = 'IBM Plex Sans Thai, Inter, sans-serif';

function svgWrap(w: number, h: number, inner: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>${inner}</svg>`;
}

/**
 * 1. Coordinate plane showing a line segment / circle / parabola / shaded area.
 */
export function renderParabolaAreaSvg(options: {
  xIntercepts: [number, number];
  vertexY: number;
  labelCurve: string;
  caption?: string;
}): string {
  const w = 320;
  const h = 210;
  const ox = 64;
  const oy = 156;
  const xMin = options.xIntercepts[0];
  const xMax = options.xIntercepts[1];
  const spanX = Math.max(xMax - xMin, 1);
  const scaleX = 180 / spanX;
  const scaleY = 100 / Math.max(options.vertexY, 1);

  const toX = (x: number) => ox + (x - xMin) * scaleX;
  const toY = (y: number) => oy - y * scaleY;

  const pts: string[] = [];
  const steps = 40;
  const mid = (xMin + xMax) / 2;
  const half = spanX / 2;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + (spanX * i) / steps;
    const t = (x - mid) / half;
    const y = options.vertexY * (1 - t * t);
    pts.push(`${toX(x).toFixed(1)},${toY(y).toFixed(1)}`);
  }
  const areaPath = `M ${toX(xMin).toFixed(1)},${oy} L ${pts.join(' L ')} L ${toX(xMax).toFixed(1)},${oy} Z`;
  const curvePath = `M ${pts.join(' L ')}`;

  const inner = [
    // Grid lines
    `<line x1="32" y1="${oy}" x2="${w - 20}" y2="${oy}" stroke="#334155" stroke-width="1.8"/>`,
    `<line x1="${ox}" y1="22" x2="${ox}" y2="${h - 24}" stroke="#334155" stroke-width="1.8"/>`,
    // Axis arrows
    `<polygon points="${w - 20},${oy} ${w - 28},${oy - 4} ${w - 28},${oy + 4}" fill="#334155"/>`,
    `<polygon points="${ox},22 ${ox - 4},30 ${ox + 4},30" fill="#334155"/>`,
    `<text x="${w - 16}" y="${oy + 4}" font-family="${FONT}" font-size="12" font-weight="600" fill="#1E293B">x</text>`,
    `<text x="${ox - 14}" y="26" font-family="${FONT}" font-size="12" font-weight="600" fill="#1E293B">y</text>`,
    // Shaded area
    `<path d="${areaPath}" fill="#4338CA" fill-opacity="0.18"/>`,
    // Parabola curve
    `<path d="${curvePath}" fill="none" stroke="#4338CA" stroke-width="2.6"/>`,
    // Key points
    `<circle cx="${toX(xMin)}" cy="${oy}" r="3.5" fill="#1E293B"/>`,
    `<circle cx="${toX(xMax)}" cy="${oy}" r="3.5" fill="#1E293B"/>`,
    `<circle cx="${toX(mid)}" cy="${toY(options.vertexY)}" r="3.8" fill="#BE123C"/>`,
    // Labels
    `<text x="${toX(xMin) - 8}" y="${oy + 16}" text-anchor="middle" font-family="${FONT}" font-size="12" fill="#334155">${xMin}</text>`,
    `<text x="${toX(xMax)}" y="${oy + 16}" text-anchor="middle" font-family="${FONT}" font-size="12" fill="#334155">${xMax}</text>`,
    `<line x1="${ox}" y1="${toY(options.vertexY)}" x2="${toX(mid)}" y2="${toY(options.vertexY)}" stroke="#94A3B8" stroke-dasharray="4 3" stroke-width="1.2"/>`,
    `<text x="${ox - 10}" y="${toY(options.vertexY) + 4}" text-anchor="end" font-family="${FONT}" font-size="12" fill="#334155">${options.vertexY}</text>`,
    `<text x="${toX(mid)}" y="${toY(options.vertexY) - 10}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="600" fill="#4338CA">${options.labelCurve}</text>`,
    options.caption
      ? `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`
      : '',
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 2. Derivative sign-change graph y = f'(x) crossing the x-axis at up to 3 points.
 */
export function renderDerivativeGraphSvg(options: {
  roots: [number, number];
  opensUp: boolean;
  caption: string;
}): string {
  const w = 320;
  const h = 205;
  const oy = 104;
  const ox = 160;
  const scaleX = 32;
  const [r1, r2] = options.roots;
  const mid = (r1 + r2) / 2;
  const toX = (x: number) => ox + (x - mid) * scaleX;
  const half = Math.max((r2 - r1) / 2, 1);

  const pts: string[] = [];
  const xStart = r1 - half * 1.15;
  const xEnd = r2 + half * 1.15;
  for (let i = 0; i <= 48; i++) {
    const x = xStart + ((xEnd - xStart) * i) / 48;
    const raw = ((x - r1) * (x - r2)) / (half * half);
    const val = options.opensUp ? raw : -raw;
    const py = oy - val * 44;
    if (py >= 24 && py <= h - 30) {
      pts.push(`${toX(x).toFixed(1)},${py.toFixed(1)}`);
    }
  }

  const inner = [
    `<line x1="26" y1="${oy}" x2="${w - 22}" y2="${oy}" stroke="#334155" stroke-width="1.8"/>`,
    `<polygon points="${w - 22},${oy} ${w - 30},${oy - 4} ${w - 30},${oy + 4}" fill="#334155"/>`,
    `<text x="${w - 16}" y="${oy + 4}" font-family="${FONT}" font-size="12" font-weight="600" fill="#1E293B">x</text>`,
    `<line x1="${toX(0)}" y1="22" x2="${toX(0)}" y2="${h - 26}" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="3 3"/>`,
    `<text x="${toX(0) + 6}" y="30" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#475569">y = f'(x)</text>`,
    `<path d="M ${pts.join(' L ')}" fill="none" stroke="#0F766E" stroke-width="2.8"/>`,
    `<circle cx="${toX(r1)}" cy="${oy}" r="4.2" fill="#BE123C"/>`,
    `<circle cx="${toX(r2)}" cy="${oy}" r="4.2" fill="#BE123C"/>`,
    `<text x="${toX(r1)}" y="${oy + 18}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="600" fill="#1E293B">${r1}</text>`,
    `<text x="${toX(r2)}" y="${oy + 18}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="600" fill="#1E293B">${r2}</text>`,
    `<text x="${toX(r1 - half * 0.75)}" y="${options.opensUp ? oy - 24 : oy + 32}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="700" fill="#0F766E">${options.opensUp ? '+' : '−'}</text>`,
    `<text x="${toX(mid)}" y="${options.opensUp ? oy + 32 : oy - 24}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="700" fill="#BE123C">${options.opensUp ? '−' : '+'}</text>`,
    `<text x="${toX(r2 + half * 0.75)}" y="${options.opensUp ? oy - 24 : oy + 32}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="700" fill="#0F766E">${options.opensUp ? '+' : '−'}</text>`,
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 3. Standard normal bell curve with shaded interval [z1, z2] (use -3.2 or +3.2 for tails).
 */
export function renderNormalCurveSvg(options: {
  z1: number;
  z2: number;
  labelLeft?: string;
  labelRight?: string;
  labelMid?: string;
  caption: string;
}): string {
  const w = 330;
  const h = 195;
  const baseY = 148;
  const cx = w / 2;
  const scaleX = 44;
  const amp = 104;

  const pdf = (z: number) => Math.exp(-0.5 * z * z);
  const toX = (z: number) => cx + z * scaleX;
  const toY = (z: number) => baseY - amp * pdf(z);

  const curvePts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const z = -3.2 + (6.4 * i) / 80;
    curvePts.push(`${toX(z).toFixed(1)},${toY(z).toFixed(1)}`);
  }

  const zStart = Math.max(-3.2, options.z1);
  const zEnd = Math.min(3.2, options.z2);
  const shadePts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const z = zStart + ((zEnd - zStart) * i) / 48;
    shadePts.push(`${toX(z).toFixed(1)},${toY(z).toFixed(1)}`);
  }
  const shadePath = `M ${toX(zStart).toFixed(1)},${baseY} L ${shadePts.join(' L ')} L ${toX(zEnd).toFixed(1)},${baseY} Z`;

  const inner = [
    `<path d="${shadePath}" fill="#4338CA" fill-opacity="0.24"/>`,
    `<line x1="20" y1="${baseY}" x2="${w - 20}" y2="${baseY}" stroke="#334155" stroke-width="1.8"/>`,
    `<line x1="${cx}" y1="${baseY}" x2="${cx}" y2="${toY(0)}" stroke="#94A3B8" stroke-dasharray="4 3" stroke-width="1.4"/>`,
    `<path d="M ${curvePts.join(' L ')}" fill="none" stroke="#1E293B" stroke-width="2.4"/>`,
    options.z1 > -3.0
      ? `<line x1="${toX(options.z1).toFixed(1)}" y1="${baseY}" x2="${toX(options.z1).toFixed(1)}" y2="${toY(options.z1).toFixed(1)}" stroke="#4338CA" stroke-width="2"/>`
      : '',
    options.z2 < 3.0
      ? `<line x1="${toX(options.z2).toFixed(1)}" y1="${baseY}" x2="${toX(options.z2).toFixed(1)}" y2="${toY(options.z2).toFixed(1)}" stroke="#4338CA" stroke-width="2"/>`
      : '',
    options.labelLeft
      ? `<text x="${toX(options.z1).toFixed(1)}" y="${baseY + 16}" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#4338CA">${options.labelLeft}</text>`
      : '',
    options.labelRight
      ? `<text x="${toX(options.z2).toFixed(1)}" y="${baseY + 16}" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#4338CA">${options.labelRight}</text>`
      : '',
    options.labelMid
      ? `<text x="${cx}" y="${baseY + 16}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.labelMid}</text>`
      : '',
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 4. Box-and-whisker plot (แผนภาพกล่อง) with 5-number summary.
 */
export function renderBoxPlotSvg(options: {
  min: number;
  q1: number;
  med: number;
  q3: number;
  max: number;
  axisMin: number;
  axisMax: number;
  step: number;
  caption: string;
}): string {
  const w = 330;
  const h = 158;
  const left = 32;
  const right = w - 32;
  const toX = (v: number) =>
    left + ((v - options.axisMin) / (options.axisMax - options.axisMin)) * (right - left);

  const boxY = 44;
  const boxH = 42;
  const midY = boxY + boxH / 2;
  const axisY = 114;

  const ticks: string[] = [];
  for (let v = options.axisMin; v <= options.axisMax; v += options.step) {
    const x = toX(v);
    ticks.push(
      `<line x1="${x.toFixed(1)}" y1="${axisY - 4}" x2="${x.toFixed(1)}" y2="${axisY + 4}" stroke="#475569" stroke-width="1.4"/>` +
        `<text x="${x.toFixed(1)}" y="${axisY + 18}" text-anchor="middle" font-family="${FONT}" font-size="11" fill="#334155">${v}</text>`,
    );
  }

  const pts = [
    { v: options.min, label: `${options.min}` },
    { v: options.q1, label: `${options.q1}` },
    { v: options.med, label: `${options.med}` },
    { v: options.q3, label: `${options.q3}` },
    { v: options.max, label: `${options.max}` },
  ];
  const labels = pts
    .map(
      (p) =>
        `<text x="${toX(p.v).toFixed(1)}" y="${boxY - 9}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="600" fill="#1E293B">${p.label}</text>`,
    )
    .join('');

  const inner = [
    // Whiskers
    `<line x1="${toX(options.min)}" y1="${midY}" x2="${toX(options.q1)}" y2="${midY}" stroke="#1E293B" stroke-width="2"/>`,
    `<line x1="${toX(options.q3)}" y1="${midY}" x2="${toX(options.max)}" y2="${midY}" stroke="#1E293B" stroke-width="2"/>`,
    `<line x1="${toX(options.min)}" y1="${midY - 12}" x2="${toX(options.min)}" y2="${midY + 12}" stroke="#1E293B" stroke-width="2"/>`,
    `<line x1="${toX(options.max)}" y1="${midY - 12}" x2="${toX(options.max)}" y2="${midY + 12}" stroke="#1E293B" stroke-width="2"/>`,
    // Box
    `<rect x="${toX(options.q1)}" y="${boxY}" width="${toX(options.q3) - toX(options.q1)}" height="${boxH}" rx="4" fill="#EEF2FF" stroke="#4338CA" stroke-width="2.2"/>`,
    // Median
    `<line x1="${toX(options.med)}" y1="${boxY}" x2="${toX(options.med)}" y2="${boxY + boxH}" stroke="#BE123C" stroke-width="2.8"/>`,
    labels,
    // Axis
    `<line x1="${left - 8}" y1="${axisY}" x2="${right + 8}" y2="${axisY}" stroke="#334155" stroke-width="1.6"/>`,
    ticks.join(''),
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 5. Ellipse with center, vertices, and foci marked on axes.
 */
export function renderEllipseSvg(options: {
  aLabel: string;
  bLabel: string;
  fociLabel: string;
  horizontal?: boolean;
  caption: string;
}): string {
  const w = 310;
  const h = 205;
  const cx = 155;
  const cy = 96;
  const horiz = options.horizontal ?? true;
  const rx = horiz ? 96 : 56;
  const ry = horiz ? 56 : 74;
  const cDist = horiz ? 72 : 48;

  const foci = horiz
    ? `<circle cx="${cx - cDist}" cy="${cy}" r="4" fill="#BE123C"/><circle cx="${cx + cDist}" cy="${cy}" r="4" fill="#BE123C"/><text x="${cx + cDist}" y="${cy + 16}" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#BE123C">${options.fociLabel}</text>`
    : `<circle cx="${cx}" cy="${cy - cDist}" r="4" fill="#BE123C"/><circle cx="${cx}" cy="${cy + cDist}" r="4" fill="#BE123C"/><text x="${cx + 14}" y="${cy - cDist + 4}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#BE123C">${options.fociLabel}</text>`;

  const inner = [
    `<line x1="24" y1="${cy}" x2="${w - 24}" y2="${cy}" stroke="#64748B" stroke-width="1.4"/>`,
    `<line x1="${cx}" y1="16" x2="${cx}" y2="${h - 26}" stroke="#64748B" stroke-width="1.4"/>`,
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#EEF2FF" fill-opacity="0.65" stroke="#4338CA" stroke-width="2.4"/>`,
    `<circle cx="${cx}" cy="${cy}" r="3.2" fill="#1E293B"/>`,
    foci,
    `<text x="${cx + rx + 8}" y="${cy - 6}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#1E293B">${options.aLabel}</text>`,
    `<text x="${cx + 8}" y="${cy - ry - 4}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#1E293B">${options.bLabel}</text>`,
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 6. Vector parallelogram diagram with two vectors u, v and included angle theta.
 */
export function renderVectorParallelogramSvg(options: {
  uLabel: string;
  vLabel: string;
  angleLabel: string;
  caption: string;
}): string {
  const w = 310;
  const h = 195;
  const ox = 56;
  const oy = 148;
  const ux = ox + 150;
  const uy = oy;
  const vx = ox + 64;
  const vy = oy - 96;
  const sx = ux + 64;
  const sy = vy;

  const inner = [
    // Parallelogram fill
    `<polygon points="${ox},${oy} ${ux},${uy} ${sx},${sy} ${vx},${vy}" fill="#EEF2FF" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 3"/>`,
    // Vector u
    `<line x1="${ox}" y1="${oy}" x2="${ux - 6}" y2="${uy}" stroke="#4338CA" stroke-width="2.8"/>`,
    `<polygon points="${ux},${uy} ${ux - 11},${uy - 5} ${ux - 11},${uy + 5}" fill="#4338CA"/>`,
    // Vector v
    `<line x1="${ox}" y1="${oy}" x2="${vx + 3}" y2="${vy + 5}" stroke="#0F766E" stroke-width="2.8"/>`,
    `<polygon points="${vx},${vy} ${vx - 9},${vy + 8} ${vx + 1},${vy + 12}" fill="#0F766E"/>`,
    // Angle arc
    `<path d="M ${ox + 34},${oy} A 34 34 0 0 0 ${ox + 19},${oy - 28}" fill="none" stroke="#BE123C" stroke-width="2"/>`,
    `<text x="${ox + 44}" y="${oy - 14}" font-family="${FONT}" font-size="12" font-weight="600" fill="#BE123C">${options.angleLabel}</text>`,
    `<text x="${(ox + ux) / 2}" y="${oy + 18}" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#4338CA">${options.uLabel}</text>`,
    `<text x="${(ox + vx) / 2 - 22}" y="${(oy + vy) / 2}" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#0F766E">${options.vLabel}</text>`,
    `<circle cx="${ox}" cy="${oy}" r="3.5" fill="#1E293B"/>`,
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 7. Triangle with labeled vertices A, B, C, side lengths, and an angle.
 */
export function renderTriangleSvg(options: {
  sideAB: string;
  sideBC: string;
  sideAC: string;
  angleB?: string;
  angleA?: string;
  caption: string;
}): string {
  const w = 310;
  const h = 200;
  const ax = 112;
  const ay = 34;
  const bx = 54;
  const by = 152;
  const cx = 256;
  const cy = 152;

  const inner = [
    `<polygon points="${ax},${ay} ${bx},${by} ${cx},${cy}" fill="#EEF2FF" fill-opacity="0.7" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/>`,
    `<text x="${ax}" y="${ay - 8}" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="700" fill="#1E293B">A</text>`,
    `<text x="${bx - 12}" y="${by + 6}" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="700" fill="#1E293B">B</text>`,
    `<text x="${cx + 12}" y="${cy + 6}" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="700" fill="#1E293B">C</text>`,
    // Side labels
    `<text x="${(ax + bx) / 2 - 18}" y="${(ay + by) / 2}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="600" fill="#4338CA">${options.sideAB}</text>`,
    `<text x="${(bx + cx) / 2}" y="${by + 18}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="600" fill="#4338CA">${options.sideBC}</text>`,
    `<text x="${(ax + cx) / 2 + 18}" y="${(ay + cy) / 2 - 4}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="600" fill="#4338CA">${options.sideAC}</text>`,
    options.angleB
      ? `<path d="M ${bx + 28},${by} A 28 28 0 0 0 ${bx + 13},${by - 25}" fill="none" stroke="#BE123C" stroke-width="2"/><text x="${bx + 36}" y="${by - 10}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#BE123C">${options.angleB}</text>`
      : '',
    options.angleA
      ? `<text x="${ax + 2}" y="${ay + 26}" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#BE123C">${options.angleA}</text>`
      : '',
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 8. Circle with center C, radius r, and tangent line at point P.
 */
export function renderCircleTangentSvg(options: {
  centerLabel: string;
  radiusLabel: string;
  pointLabel: string;
  caption: string;
}): string {
  const w = 310;
  const h = 205;
  const cx = 132;
  const cy = 96;
  const r = 56;
  // Tangent point at angle -35 deg
  const px = cx + r * Math.cos(-0.6);
  const py = cy + r * Math.sin(-0.6);
  // Tangent vector perpendicular to radius
  const tx = -Math.sin(-0.6);
  const ty = Math.cos(-0.6);
  const x1 = px - tx * 68;
  const y1 = py - ty * 68;
  const x2 = px + tx * 68;
  const y2 = py + ty * 68;

  const inner = [
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#EEF2FF" fill-opacity="0.6" stroke="#4338CA" stroke-width="2.4"/>`,
    `<line x1="${cx}" y1="${cy}" x2="${px.toFixed(1)}" y2="${py.toFixed(1)}" stroke="#0F766E" stroke-width="2" stroke-dasharray="4 3"/>`,
    `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#BE123C" stroke-width="2.2"/>`,
    `<circle cx="${cx}" cy="${cy}" r="3.6" fill="#1E293B"/>`,
    `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4" fill="#BE123C"/>`,
    `<text x="${cx - 12}" y="${cy + 18}" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#1E293B">${options.centerLabel}</text>`,
    `<text x="${((cx + px) / 2 - 4).toFixed(1)}" y="${((cy + py) / 2 - 8).toFixed(1)}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#0F766E">${options.radiusLabel}</text>`,
    `<text x="${(px + 12).toFixed(1)}" y="${(py - 8).toFixed(1)}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#BE123C">${options.pointLabel}</text>`,
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 9. Sine/Cosine trigonometric wave graph y = A sin(Bx) + C.
 */
export function renderTrigWaveSvg(options: {
  amplitude: number;
  offset: number;
  periodLabel: string;
  yMaxLabel: string;
  yMinLabel: string;
  caption: string;
}): string {
  const w = 320;
  const h = 205;
  const left = 46;
  const right = w - 24;
  const midY = 96;
  const ampPx = 44;
  const span = right - left - 16;

  const pts: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const t = i / 72; // 0 to 1 full period
    const x = left + t * span;
    const y = midY - ampPx * Math.sin(2 * Math.PI * t);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const inner = [
    `<line x1="${left}" y1="22" x2="${left}" y2="${h - 28}" stroke="#334155" stroke-width="1.8"/>`,
    `<line x1="30" y1="${midY}" x2="${right}" y2="${midY}" stroke="#94A3B8" stroke-dasharray="4 3" stroke-width="1.4"/>`,
    `<line x1="30" y1="${midY + ampPx + 18}" x2="${right}" y2="${midY + ampPx + 18}" stroke="#334155" stroke-width="1.5"/>`,
    `<path d="M ${pts.join(' L ')}" fill="none" stroke="#4338CA" stroke-width="2.6"/>`,
    `<circle cx="${left + span * 0.25}" cy="${midY - ampPx}" r="3.6" fill="#BE123C"/>`,
    `<circle cx="${left + span * 0.75}" cy="${midY + ampPx}" r="3.6" fill="#BE123C"/>`,
    `<circle cx="${left + span}" cy="${midY}" r="3.6" fill="#0F766E"/>`,
    `<text x="${left - 8}" y="${midY - ampPx + 4}" text-anchor="end" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#1E293B">${options.yMaxLabel}</text>`,
    `<text x="${left - 8}" y="${midY + 4}" text-anchor="end" font-family="${FONT}" font-size="11.5" fill="#475569">${options.offset}</text>`,
    `<text x="${left - 8}" y="${midY + ampPx + 4}" text-anchor="end" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#1E293B">${options.yMinLabel}</text>`,
    `<text x="${left + span}" y="${midY + ampPx + 32}" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#0F766E">${options.periodLabel}</text>`,
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}

/**
 * 10. Two-set Venn diagram with region counts or expressions.
 */
export function renderVenn2Svg(options: {
  leftOnly: string;
  both: string;
  rightOnly: string;
  outside: string;
  labelA?: string;
  labelB?: string;
  caption: string;
}): string {
  const w = 300;
  const h = 190;
  const inner = [
    `<rect x="18" y="18" width="${w - 36}" height="140" rx="8" fill="#FFFFFF" stroke="#334155" stroke-width="1.8"/>`,
    `<text x="${w - 28}" y="35" text-anchor="end" font-family="${FONT}" font-size="12" font-weight="700" fill="#334155">U</text>`,
    `<circle cx="118" cy="88" r="50" fill="#4338CA" fill-opacity="0.14" stroke="#4338CA" stroke-width="2.2"/>`,
    `<circle cx="182" cy="88" r="50" fill="#0F766E" fill-opacity="0.14" stroke="#0F766E" stroke-width="2.2"/>`,
    `<text x="82" y="36" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#4338CA">${options.labelA ?? 'A'}</text>`,
    `<text x="218" y="36" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#0F766E">${options.labelB ?? 'B'}</text>`,
    `<text x="98" y="92" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="700" fill="#1E293B">${options.leftOnly}</text>`,
    `<text x="150" y="92" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="700" fill="#BE123C">${options.both}</text>`,
    `<text x="202" y="92" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="700" fill="#1E293B">${options.rightOnly}</text>`,
    `<text x="42" y="144" font-family="${FONT}" font-size="12" font-weight="600" fill="#475569">${options.outside}</text>`,
    `<text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="#475569">${options.caption}</text>`,
  ].join('');

  return svgWrap(w, h, inner);
}
