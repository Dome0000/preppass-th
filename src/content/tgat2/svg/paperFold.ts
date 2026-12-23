/**
 * Geometrically verified paper-folding and hole-punching SVG builders for TGAT2.
 * Coordinates use a normalized square [0, 1] × [0, 1] where (0,0) is top-left and
 * (1,1) is bottom-right. Unfolding applies exact mathematical reflections in reverse order.
 */

export type FoldOp =
  | 'left-to-right' // fold left half (x < 0.5) onto right half (x >= 0.5) across x = 0.5
  | 'right-to-left' // fold right half (x > 0.5) onto left half (x <= 0.5) across x = 0.5
  | 'top-to-bottom' // fold top half (y < 0.5) onto bottom half (y >= 0.5) across y = 0.5
  | 'bottom-to-top' // fold bottom half (y > 0.5) onto top half (y <= 0.5) across y = 0.5
  | 'diag-tl-br' // fold across main diagonal y = x (top-right onto bottom-left)
  | 'diag-tr-bl'; // fold across anti-diagonal x + y = 1 (top-left onto bottom-right)

export interface Punch {
  x: number; // in [0, 1]
  y: number; // in [0, 1]
  shape?: 'circle' | 'square' | 'diamond';
}

function reflectPoint(p: Punch, fold: FoldOp): Punch {
  switch (fold) {
    case 'left-to-right':
    case 'right-to-left':
      return { ...p, x: Number((1 - p.x).toFixed(4)) };
    case 'top-to-bottom':
    case 'bottom-to-top':
      return { ...p, y: Number((1 - p.y).toFixed(4)) };
    case 'diag-tl-br':
      return { ...p, x: p.y, y: p.x };
    case 'diag-tr-bl':
      return { ...p, x: Number((1 - p.y).toFixed(4)), y: Number((1 - p.x).toFixed(4)) };
  }
}

/**
 * Exact unfolded punch positions given an ordered sequence of folds and punches
 * made on the final folded paper.
 */
export function computeUnfoldedPunches(folds: FoldOp[], punches: Punch[]): Punch[] {
  let pts: Punch[] = [...punches];
  for (let i = folds.length - 1; i >= 0; i--) {
    const fold = folds[i]!;
    const added: Punch[] = [];
    for (const p of pts) {
      const r = reflectPoint(p, fold);
      const exists = pts.concat(added).some((q) => Math.hypot(q.x - r.x, q.y - r.y) < 0.01);
      if (!exists) added.push(r);
    }
    pts = pts.concat(added);
  }
  return pts;
}

function drawPunch(px: number, py: number, shape: Punch['shape'] = 'circle', r = 4.8): string {
  if (shape === 'square') {
    return `<rect x="${(px - r).toFixed(1)}" y="${(py - r).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${(r * 2).toFixed(1)}" fill="#4338CA"/>`;
  }
  if (shape === 'diamond') {
    const d = r * 1.25;
    return `<polygon points="${px.toFixed(1)},${(py - d).toFixed(1)} ${(px + d).toFixed(1)},${py.toFixed(1)} ${px.toFixed(1)},${(py + d).toFixed(1)} ${(px - d).toFixed(1)},${py.toFixed(1)}" fill="#4338CA"/>`;
  }
  return `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(1)}" fill="#4338CA"/>`;
}

/**
 * Renders the 2-step or 3-step folding & punching sequence diagram.
 */
export function renderPaperFoldSequenceSvg(folds: FoldOp[], punches: Punch[]): string {
  const steps = folds.length + 1;
  const box = steps >= 4 ? 56 : 66;
  const gap = steps >= 4 ? 16 : 22;
  const padX = steps >= 4 ? 12 : 16;
  const w = Math.max(260, padX * 2 + steps * box + (steps - 1) * gap);
  const h = steps >= 4 ? 104 : 112;
  const topY = 18;
  const startX = (w - (steps * box + (steps - 1) * gap)) / 2;

  // Track active clip polygon as axis-aligned rect or triangle for visual clarity
  let x0 = 0;
  let x1 = 1;
  let y0 = 0;
  let y1 = 1;
  let diagClip: 'none' | 'bl' | 'br' = 'none';

  const parts: string[] = [];

  for (let i = 0; i < steps; i++) {
    const bx = startX + i * (box + gap);
    const by = topY;

    // Ghost full paper outline
    parts.push(
      `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${box}" height="${box}" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="3 2"/>`,
    );

    // Active folded paper region
    const rx = bx + x0 * box;
    const ry = by + y0 * box;
    const rw = (x1 - x0) * box;
    const rh = (y1 - y0) * box;

    if (diagClip === 'none') {
      parts.push(
        `<rect x="${rx.toFixed(1)}" y="${ry.toFixed(1)}" width="${rw.toFixed(1)}" height="${rh.toFixed(1)}" fill="#EEF2FF" stroke="#1E293B" stroke-width="1.8"/>`,
      );
    } else if (diagClip === 'bl') {
      parts.push(
        `<polygon points="${rx.toFixed(1)},${ry.toFixed(1)} ${(rx + rw).toFixed(1)},${(ry + rh).toFixed(1)} ${rx.toFixed(1)},${(ry + rh).toFixed(1)}" fill="#EEF2FF" stroke="#1E293B" stroke-width="1.8"/>`,
      );
    } else {
      parts.push(
        `<polygon points="${(rx + rw).toFixed(1)},${ry.toFixed(1)} ${(rx + rw).toFixed(1)},${(ry + rh).toFixed(1)} ${rx.toFixed(1)},${(ry + rh).toFixed(1)}" fill="#EEF2FF" stroke="#1E293B" stroke-width="1.8"/>`,
      );
    }

    if (i < folds.length) {
      const f = folds[i]!;
      // Draw fold crease and directional arrow
      if (f === 'left-to-right' || f === 'right-to-left') {
        const mx = bx + 0.5 * box;
        parts.push(
          `<line x1="${mx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${mx.toFixed(1)}" y2="${(by + box).toFixed(1)}" stroke="#4338CA" stroke-width="1.6" stroke-dasharray="4 3"/>`,
        );
        const dir = f === 'left-to-right' ? 1 : -1;
        const ax1 = mx - dir * 16;
        const ax2 = mx + dir * 16;
        const ay = by + box / 2;
        parts.push(
          `<path d="M${ax1.toFixed(1)},${ay.toFixed(1)} Q${mx.toFixed(1)},${(ay - 12).toFixed(1)} ${ax2.toFixed(1)},${ay.toFixed(1)}" fill="none" stroke="#4338CA" stroke-width="1.8"/><polygon points="${ax2.toFixed(1)},${ay.toFixed(1)} ${(ax2 - dir * 6).toFixed(1)},${(ay - 4).toFixed(1)} ${(ax2 - dir * 5).toFixed(1)},${(ay + 4).toFixed(1)}" fill="#4338CA"/>`,
        );
        if (f === 'left-to-right') x0 = 0.5;
        else x1 = 0.5;
      } else if (f === 'top-to-bottom' || f === 'bottom-to-top') {
        const my = by + 0.5 * box;
        parts.push(
          `<line x1="${bx.toFixed(1)}" y1="${my.toFixed(1)}" x2="${(bx + box).toFixed(1)}" y2="${my.toFixed(1)}" stroke="#4338CA" stroke-width="1.6" stroke-dasharray="4 3"/>`,
        );
        const dir = f === 'top-to-bottom' ? 1 : -1;
        const ay1 = my - dir * 15;
        const ay2 = my + dir * 15;
        const ax = bx + ((x0 + x1) / 2) * box;
        parts.push(
          `<path d="M${ax.toFixed(1)},${ay1.toFixed(1)} Q${(ax + 12).toFixed(1)},${my.toFixed(1)} ${ax.toFixed(1)},${ay2.toFixed(1)}" fill="none" stroke="#4338CA" stroke-width="1.8"/><polygon points="${ax.toFixed(1)},${ay2.toFixed(1)} ${(ax - 4).toFixed(1)},${(ay2 - dir * 6).toFixed(1)} ${(ax + 4).toFixed(1)},${(ay2 - dir * 5).toFixed(1)}" fill="#4338CA"/>`,
        );
        if (f === 'top-to-bottom') y0 = 0.5;
        else y1 = 0.5;
      } else if (f === 'diag-tl-br') {
        parts.push(
          `<line x1="${rx.toFixed(1)}" y1="${ry.toFixed(1)}" x2="${(rx + rw).toFixed(1)}" y2="${(ry + rh).toFixed(1)}" stroke="#4338CA" stroke-width="1.6" stroke-dasharray="4 3"/>`,
        );
        parts.push(
          `<path d="M${(rx + rw * 0.78).toFixed(1)},${(ry + rh * 0.22).toFixed(1)} L${(rx + rw * 0.34).toFixed(1)},${(ry + rh * 0.66).toFixed(1)}" stroke="#4338CA" stroke-width="1.8"/><polygon points="${(rx + rw * 0.34).toFixed(1)},${(ry + rh * 0.66).toFixed(1)} ${(rx + rw * 0.44).toFixed(1)},${(ry + rh * 0.65).toFixed(1)} ${(rx + rw * 0.35).toFixed(1)},${(ry + rh * 0.56).toFixed(1)}" fill="#4338CA"/>`,
        );
        diagClip = 'bl';
      } else if (f === 'diag-tr-bl') {
        parts.push(
          `<line x1="${(rx + rw).toFixed(1)}" y1="${ry.toFixed(1)}" x2="${rx.toFixed(1)}" y2="${(ry + rh).toFixed(1)}" stroke="#4338CA" stroke-width="1.6" stroke-dasharray="4 3"/>`,
        );
        parts.push(
          `<path d="M${(rx + rw * 0.22).toFixed(1)},${(ry + rh * 0.22).toFixed(1)} L${(rx + rw * 0.66).toFixed(1)},${(ry + rh * 0.66).toFixed(1)}" stroke="#4338CA" stroke-width="1.8"/><polygon points="${(rx + rw * 0.66).toFixed(1)},${(ry + rh * 0.66).toFixed(1)} ${(rx + rw * 0.56).toFixed(1)},${(ry + rh * 0.65).toFixed(1)} ${(rx + rw * 0.65).toFixed(1)},${(ry + rh * 0.56).toFixed(1)}" fill="#4338CA"/>`,
        );
        diagClip = 'br';
      }

      // Step separator arrow
      const sx = bx + box + 3;
      const sy = by + box / 2;
      const arrowLen = Math.max(6, gap - 8);
      parts.push(
        `<path d="M${sx.toFixed(1)},${sy.toFixed(1)} L${(sx + arrowLen).toFixed(1)},${sy.toFixed(1)}" stroke="#64748B" stroke-width="1.8"/><polygon points="${(sx + arrowLen + 3).toFixed(1)},${sy.toFixed(1)} ${(sx + arrowLen - 2).toFixed(1)},${(sy - 3.5).toFixed(1)} ${(sx + arrowLen - 2).toFixed(1)},${(sy + 3.5).toFixed(1)}" fill="#64748B"/>`,
      );
      parts.push(
        `<text x="${(bx + box / 2).toFixed(1)}" y="${(by + box + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="${steps >= 4 ? 10 : 11}" fill="#475569">พับที่ ${i + 1}</text>`,
      );
    } else {
      // Final step: draw punches
      for (const p of punches) {
        parts.push(drawPunch(bx + p.x * box, by + p.y * box, p.shape, 4.5));
      }
      parts.push(
        `<text x="${(bx + box / 2).toFixed(1)}" y="${(by + box + 18).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="${steps >= 4 ? 10 : 11}" font-weight="600" fill="#4338CA">เจาะรู</text>`,
      );
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>${parts.join('')}</svg>`;
}

/**
 * Renders an unfolded paper choice SVG showing punched holes and faint crease guides.
 */
export function renderUnfoldedPaperChoiceSvg(punches: Punch[], size = 90): string {
  const pad = 10;
  const box = size - pad * 2;
  const holes = punches
    .map((p) => drawPunch(pad + p.x * box, pad + p.y * box, p.shape, 4.5))
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="8" fill="#F8FAFC"/><rect x="${pad}" y="${pad}" width="${box}" height="${box}" fill="#FFFFFF" stroke="#1E293B" stroke-width="1.8"/><line x1="${size / 2}" y1="${pad}" x2="${size / 2}" y2="${pad + box}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 2"/><line x1="${pad}" y1="${size / 2}" x2="${pad + box}" y2="${size / 2}" stroke="#E2E8F0" stroke-width="1" stroke-dasharray="3 2"/>${holes}</svg>`;
}
