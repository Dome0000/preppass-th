/**
 * 2D Rotation, Reflection, Visual Pattern Sequence, and 3×3 Matrix SVG builders
 * for TGAT2 Spatial & Visual Reasoning sections.
 */

/**
 * Renders an asymmetric L-shaped or F-shaped figure with orientation markers,
 * rotated by `rotDeg` clockwise and optionally mirrored horizontally.
 * Great for crisp 2D rotation vs reflection discrimination questions.
 */
export function renderAsymmetricShapeSvg(
  variant: 'flag-L' | 'arrow-hook' | 'tetris-J' | 'compass-key',
  options?: { rotDeg?: number; mirrorX?: boolean; size?: number; caption?: string },
): string {
  const size = options?.size ?? 100;
  const h = options?.caption ? size + 18 : size;
  const rot = options?.rotDeg ?? 0;
  const sx = options?.mirrorX ? -1 : 1;
  const cx = size / 2;
  const cy = size / 2;
  const scale = size / 100;

  let shape = '';
  if (variant === 'flag-L') {
    shape = `<path d="M-22,-32 L-8,-32 L-8,18 L24,18 L24,32 L-22,32 Z" fill="#EEF2FF" stroke="#1E293B" stroke-width="2.2" stroke-linejoin="round"/><polygon points="-8,-32 22,-20 -8,-8" fill="#4338CA" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><circle cx="14" cy="25" r="4.5" fill="#BE123C"/>`;
  } else if (variant === 'arrow-hook') {
    shape = `<path d="M-24,24 L-24,-18 L6,-18 L6,-30 L28,-10 L6,10 L6,-2 L-8,-2 L-8,24 Z" fill="#4338CA" stroke="#1E293B" stroke-width="2" stroke-linejoin="round"/><rect x="-24" y="14" width="16" height="10" fill="#F59E0B" stroke="#1E293B" stroke-width="1.5"/>`;
  } else if (variant === 'tetris-J') {
    shape = `<g stroke="#1E293B" stroke-width="2"><rect x="-28" y="-30" width="22" height="22" fill="#4338CA"/><rect x="-28" y="-8" width="22" height="22" fill="#FFFFFF"/><rect x="-28" y="14" width="22" height="22" fill="#EEF2FF"/><rect x="-6" y="14" width="22" height="22" fill="#0F766E"/></g><circle cx="-17" cy="-19" r="5" fill="#FFFFFF"/><polygon points="5,19 11,31 -1,31" fill="#FFFFFF"/>`;
  } else {
    // compass-key
    shape = `<circle cx="-16" cy="0" r="16" fill="#EEF2FF" stroke="#1E293B" stroke-width="2.2"/><circle cx="-16" cy="0" r="5" fill="#4338CA"/><rect x="0" y="-5" width="32" height="10" fill="#1E293B"/><rect x="18" y="5" width="7" height="15" fill="#4338CA"/><rect x="27" y="5" width="5" height="9" fill="#0F766E"/>`;
  }

  const cap = options?.caption
    ? `<text x="${cx}" y="${h - 4}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" fill="#475569">${options.caption}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${h}" width="${size}" height="${h}"><rect width="${size}" height="${h}" rx="10" fill="#F8FAFC"/><g transform="translate(${cx},${cy}) scale(${scale.toFixed(3)}) rotate(${rot}) scale(${sx},1)">${shape}</g>${cap}</svg>`;
}

/**
 * Renders a 4-panel visual sequence (3 given frames + 1 "?" frame) where each frame
 * is provided as raw SVG inner elements centered in a 64×64 local frame (0..64).
 */
export function renderSequence4Svg(frames: [string, string, string], labels?: string[]): string {
  const w = 304;
  const h = 112;
  const box = 62;
  const gap = 10;
  const startX = (w - (4 * box + 3 * gap)) / 2;
  const topY = 16;
  const caps = labels ?? ['รูปที่ 1', 'รูปที่ 2', 'รูปที่ 3', 'รูปที่ 4'];

  const panels = [0, 1, 2, 3]
    .map((i) => {
      const x = startX + i * (box + gap);
      const isQ = i === 3;
      const rect = isQ
        ? `<rect x="${x}" y="${topY}" width="${box}" height="${box}" rx="6" fill="#EEF2FF" stroke="#4338CA" stroke-width="2" stroke-dasharray="5 3"/>`
        : `<rect x="${x}" y="${topY}" width="${box}" height="${box}" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.8"/>`;
      const inner = isQ
        ? `<text x="${x + box / 2}" y="${topY + box / 2 + 9}" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" font-weight="700" fill="#4338CA">?</text>`
        : `<g transform="translate(${x},${topY}) scale(${(box / 64).toFixed(4)})">${frames[i]!}</g>`;
      const cap = `<text x="${x + box / 2}" y="${topY + box + 18}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="11" font-weight="${isQ ? '700' : '500'}" fill="${isQ ? '#4338CA' : '#475569'}">${caps[i]}</text>`;
      return rect + inner + cap;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>${panels}</svg>`;
}

/**
 * Renders a single 64×64 local frame inside a choice SVG (matching renderSequence4Svg).
 */
export function renderSingleFrameChoiceSvg(inner64: string, size = 84): string {
  const pad = 10;
  const box = size - pad * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="8" fill="#F8FAFC"/><rect x="${pad}" y="${pad}" width="${box}" height="${box}" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.8"/><g transform="translate(${pad},${pad}) scale(${(box / 64).toFixed(4)})">${inner64}</g></svg>`;
}

/**
 * Renders a 3×3 visual reasoning matrix (8 given cells + 1 bottom-right "?" cell),
 * where each cell is drawn in a 64×64 local coordinate space.
 */
export function renderMatrix3x3Svg(cells: string[]): string {
  const cell = 64;
  const gap = 8;
  const pad = 14;
  const size = pad * 2 + 3 * cell + 2 * gap;
  const items: string[] = [];

  for (let i = 0; i < 9; i++) {
    const r = Math.floor(i / 3);
    const c = i % 3;
    const x = pad + c * (cell + gap);
    const y = pad + r * (cell + gap);
    const isQ = i === 8;
    items.push(
      isQ
        ? `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="6" fill="#EEF2FF" stroke="#4338CA" stroke-width="2" stroke-dasharray="5 3"/><text x="${x + cell / 2}" y="${y + cell / 2 + 9}" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" font-weight="700" fill="#4338CA">?</text>`
        : `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.6"/><g transform="translate(${x},${y})">${cells[i] ?? ''}</g>`,
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="12" fill="#F8FAFC"/>${items.join('')}</svg>`;
}

/**
 * Helper to draw a 3×3 mini-grid (e.g. for XOR / dot-movement / symmetry rules) inside a 64×64 cell.
 * `active` is an array of cell indices 0..8 (row-major).
 */
export function miniGrid3x3Inner(active: number[], color = '#4338CA'): string {
  const pad = 8;
  const step = 16;
  const rects: string[] = [];
  const activeSet = new Set(active);
  for (let i = 0; i < 9; i++) {
    const r = Math.floor(i / 3);
    const c = i % 3;
    const x = pad + c * step;
    const y = pad + r * step;
    rects.push(
      `<rect x="${x}" y="${y}" width="${step}" height="${step}" fill="${activeSet.has(i) ? color : '#FFFFFF'}" stroke="#94A3B8" stroke-width="1"/>`,
    );
  }
  return rects.join('');
}

/**
 * Helper to draw a segmented circle (pie with `n` sectors, some shaded) inside a 64×64 cell.
 */
export function pieSectorsInner(
  totalSectors: number,
  shadedIndices: number[],
  color = '#4338CA',
): string {
  const cx = 32;
  const cy = 32;
  const r = 23;
  const shaded = new Set(shadedIndices);
  const paths: string[] = [];
  for (let i = 0; i < totalSectors; i++) {
    const a1 = (i * 2 * Math.PI) / totalSectors - Math.PI / 2;
    const a2 = ((i + 1) * 2 * Math.PI) / totalSectors - Math.PI / 2;
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2);
    const y2 = cy + r * Math.sin(a2);
    const largeArc = a2 - a1 > Math.PI ? 1 : 0;
    const d = `M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${largeArc},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z`;
    paths.push(
      `<path d="${d}" fill="${shaded.has(i) ? color : '#FFFFFF'}" stroke="#1E293B" stroke-width="1.5"/>`,
    );
  }
  return paths.join('');
}

/**
 * Helper to draw an arrow inside a 64×64 cell rotated by `deg` clockwise (0 = up / North).
 */
export function arrowInner(deg: number, color = '#4338CA', doubleHead = false): string {
  const body = doubleHead
    ? `<polygon points="32,10 42,22 36,22 36,42 42,42 32,54 22,42 28,42 28,22 22,22" fill="${color}"/>`
    : `<path d="M32,11 L45,26 L36,26 L36,52 L28,52 L28,26 L19,26 Z" fill="${color}"/>`;
  return `<g transform="rotate(${deg} 32 32)">${body}</g>`;
}

/**
 * Helper to draw a regular polygon (3=triangle, 4=square, 5=pentagon, 6=hexagon)
 * centered at (32,32) inside a 64×64 cell.
 */
export function polygonInner(
  sides: number,
  options?: { fill?: string; stroke?: string; r?: number; rotDeg?: number; innerDots?: number },
): string {
  const cx = 32;
  const cy = 32;
  const r = options?.r ?? 21;
  const rot = ((options?.rotDeg ?? 0) * Math.PI) / 180;
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2 + rot;
    pts.push(`${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`);
  }
  const poly = `<polygon points="${pts.join(' ')}" fill="${options?.fill ?? '#EEF2FF'}" stroke="${options?.stroke ?? '#1E293B'}" stroke-width="2" stroke-linejoin="round"/>`;
  let dots = '';
  const n = options?.innerDots ?? 0;
  if (n === 1) {
    dots = `<circle cx="32" cy="32" r="4" fill="#4338CA"/>`;
  } else if (n === 2) {
    dots = `<circle cx="25" cy="32" r="3.5" fill="#4338CA"/><circle cx="39" cy="32" r="3.5" fill="#4338CA"/>`;
  } else if (n === 3) {
    dots = `<circle cx="32" cy="25" r="3.2" fill="#4338CA"/><circle cx="25" cy="37" r="3.2" fill="#4338CA"/><circle cx="39" cy="37" r="3.2" fill="#4338CA"/>`;
  } else if (n === 4) {
    dots = `<circle cx="25" cy="25" r="3" fill="#4338CA"/><circle cx="39" cy="25" r="3" fill="#4338CA"/><circle cx="25" cy="39" r="3" fill="#4338CA"/><circle cx="39" cy="39" r="3" fill="#4338CA"/>`;
  }
  return poly + dots;
}

/**
 * Helper to draw a clock face with hour and minute hands inside a 64×64 cell.
 */
export function clockInner(hour: number, minute: number): string {
  const cx = 32;
  const cy = 32;
  const r = 24;
  const minAngle = (minute / 60) * 2 * Math.PI - Math.PI / 2;
  const hrAngle = (((hour % 12) + minute / 60) / 12) * 2 * Math.PI - Math.PI / 2;
  const mx = cx + 18 * Math.cos(minAngle);
  const my = cy + 18 * Math.sin(minAngle);
  const hx = cx + 12 * Math.cos(hrAngle);
  const hy = cy + 12 * Math.sin(hrAngle);
  const ticks = [0, 3, 6, 9]
    .map((h) => {
      const a = (h / 12) * 2 * Math.PI - Math.PI / 2;
      return `<line x1="${(cx + 19 * Math.cos(a)).toFixed(1)}" y1="${(cy + 19 * Math.sin(a)).toFixed(1)}" x2="${(cx + 23 * Math.cos(a)).toFixed(1)}" y2="${(cy + 23 * Math.sin(a)).toFixed(1)}" stroke="#64748B" stroke-width="1.5"/>`;
    })
    .join('');
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" stroke="#1E293B" stroke-width="2"/>${ticks}<line x1="${cx}" y1="${cy}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#1E293B" stroke-width="2.6" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#4338CA" stroke-width="1.8" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="2.2" fill="#1E293B"/>`;
}
