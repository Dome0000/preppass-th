/**
 * Geometrically verified 2D cube-net and isometric 3D cube SVG builders for TPAT1.
 * Folding uses exact right-handed 3D basis propagation (printed side faces outward
 * when flaps fold downward away from the viewer).
 */

export type Vec3 = readonly [number, number, number];

export type FaceMotif =
  | { kind: 'label'; text: string; color?: string; fill?: string }
  | { kind: 'dot'; color?: string; fill?: string }
  | { kind: 'two-dots'; color?: string; fill?: string }
  | { kind: 'three-dots'; color?: string; fill?: string }
  | { kind: 'ring'; color?: string; fill?: string }
  | { kind: 'square'; color?: string; fill?: string }
  | { kind: 'diamond'; color?: string; fill?: string }
  | { kind: 'triangle'; color?: string; fill?: string } // points UP (+v)
  | { kind: 'arrow'; color?: string; fill?: string } // points UP (+v)
  | { kind: 'stripe-h'; color?: string; fill?: string }
  | { kind: 'stripe-v'; color?: string; fill?: string }
  | { kind: 'diag-tl-br'; color?: string; fill?: string }
  | { kind: 'diag-bl-tr'; color?: string; fill?: string }
  | { kind: 'half-top'; color?: string; fill?: string }
  | { kind: 'corner-tl'; color?: string; fill?: string }
  | { kind: 'plus'; color?: string; fill?: string }
  | { kind: 'x-mark'; color?: string; fill?: string }
  | { kind: 'blank'; fill?: string };

export interface NetCell {
  r: number;
  c: number;
  motif: FaceMotif;
}

export interface FoldedFace {
  cell: NetCell;
  n: Vec3; // outward normal
  u: Vec3; // local +right
  v: Vec3; // local +up
}

export interface IsoCubeSpec {
  top: { motif: FaceMotif; rotDeg?: number; fill?: string };
  left: { motif: FaceMotif; rotDeg?: number; fill?: string };
  right: { motif: FaceMotif; rotDeg?: number; fill?: string };
}

function neg(a: Vec3): Vec3 {
  return [-a[0], -a[1], -a[2]];
}

function dot(a: Vec3, b: Vec3): number {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
}

function vecKey(a: Vec3): string {
  return `${a[0]},${a[1]},${a[2]}`;
}

export function foldCubeNet(cells: NetCell[]): FoldedFace[] {
  if (cells.length !== 6) {
    throw new Error(`Cube net must contain 6 cells, got ${cells.length}`);
  }
  const byCoord = new Map<string, NetCell>();
  for (const cell of cells) {
    byCoord.set(`${cell.r},${cell.c}`, cell);
  }
  const visited = new Map<string, FoldedFace>();
  const start = cells[0]!;
  const queue: FoldedFace[] = [
    {
      cell: start,
      n: [0, 0, 1],
      u: [1, 0, 0],
      v: [0, 1, 0],
    },
  ];
  visited.set(`${start.r},${start.c}`, queue[0]!);

  while (queue.length > 0) {
    const cur = queue.shift()!;
    const { r, c } = cur.cell;
    const neighbors: Array<{ dr: number; dc: number; n: Vec3; u: Vec3; v: Vec3 }> = [
      { dr: 0, dc: 1, n: cur.u, u: neg(cur.n), v: cur.v },
      { dr: 0, dc: -1, n: neg(cur.u), u: cur.n, v: cur.v },
      { dr: -1, dc: 0, n: cur.v, u: cur.u, v: neg(cur.n) },
      { dr: 1, dc: 0, n: neg(cur.v), u: cur.u, v: cur.n },
    ];
    for (const step of neighbors) {
      const k = `${r + step.dr},${c + step.dc}`;
      const nb = byCoord.get(k);
      if (nb && !visited.has(k)) {
        const next: FoldedFace = { cell: nb, n: step.n, u: step.u, v: step.v };
        visited.set(k, next);
        queue.push(next);
      }
    }
  }

  if (visited.size !== 6) {
    throw new Error('Cube net cells must be 4-connected');
  }
  const faces = Array.from(visited.values());
  const normals = new Set(faces.map((f) => vecKey(f.n)));
  if (normals.size !== 6) {
    throw new Error('Invalid cube net: overlapping face normals');
  }
  return faces;
}

export function isValidCubeNet(cells: NetCell[]): boolean {
  try {
    foldCubeNet(cells);
    return true;
  } catch {
    return false;
  }
}

function motifRotationDeg(faceU: Vec3, faceV: Vec3, screenRight: Vec3, screenUp: Vec3): number {
  const duR = dot(faceU, screenRight);
  const duU = dot(faceU, screenUp);
  const dvU = dot(faceV, screenUp);
  if (duR === 1 && dvU === 1) return 0;
  if (duU === -1 && dot(faceV, screenRight) === 1) return 90;
  if (duR === -1 && dvU === -1) return 180;
  if (duU === 1 && dot(faceV, screenRight) === -1) return 270;
  throw new Error('Non-orthogonal basis while projecting cube motif');
}

function renderMotifLocal(motif: FaceMotif, rotDeg = 0): string {
  const color = ('color' in motif && motif.color) || '#BE123C';
  const normRot = ((rotDeg % 360) + 360) % 360;
  const wrap = (inner: string) =>
    normRot === 0 ? inner : `<g transform="rotate(${normRot})">${inner}</g>`;

  switch (motif.kind) {
    case 'blank':
      return '';
    case 'label':
      return wrap(
        `<text x="0" y="13" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="38" font-weight="700" fill="${color}">${motif.text}</text>`,
      );
    case 'dot':
      return `<circle cx="0" cy="0" r="14" fill="${color}"/>`;
    case 'two-dots':
      return wrap(
        `<circle cx="-20" cy="-20" r="10" fill="${color}"/><circle cx="20" cy="20" r="10" fill="${color}"/>`,
      );
    case 'three-dots':
      return wrap(
        `<circle cx="-22" cy="-22" r="8.5" fill="${color}"/><circle cx="0" cy="0" r="8.5" fill="${color}"/><circle cx="22" cy="22" r="8.5" fill="${color}"/>`,
      );
    case 'ring':
      return `<circle cx="0" cy="0" r="22" fill="none" stroke="${color}" stroke-width="7"/>`;
    case 'square':
      return `<rect x="-20" y="-20" width="40" height="40" rx="4" fill="${color}"/>`;
    case 'diamond':
      return `<polygon points="0,-26 24,0 0,26 -24,0" fill="${color}"/>`;
    case 'triangle':
      return wrap(`<polygon points="0,-28 26,22 -26,22" fill="${color}"/>`);
    case 'arrow':
      return wrap(`<path d="M0,-30 L22,-4 L8,-4 L8,28 L-8,28 L-8,-4 L-22,-4 Z" fill="${color}"/>`);
    case 'stripe-h':
      return wrap(`<rect x="-46" y="-11" width="92" height="22" fill="${color}"/>`);
    case 'stripe-v':
      return wrap(`<rect x="-11" y="-46" width="22" height="92" fill="${color}"/>`);
    case 'diag-tl-br':
      return wrap(
        `<line x1="-46" y1="-46" x2="46" y2="46" stroke="${color}" stroke-width="10" stroke-linecap="round"/>`,
      );
    case 'diag-bl-tr':
      return wrap(
        `<line x1="-46" y1="46" x2="46" y2="-46" stroke="${color}" stroke-width="10" stroke-linecap="round"/>`,
      );
    case 'half-top':
      return wrap(`<rect x="-48" y="-48" width="96" height="48" fill="${color}"/>`);
    case 'corner-tl':
      return wrap(`<polygon points="-48,-48 18,-48 -48,18" fill="${color}"/>`);
    case 'plus':
      return `<rect x="-26" y="-7" width="52" height="14" rx="2" fill="${color}"/><rect x="-7" y="-26" width="14" height="52" rx="2" fill="${color}"/>`;
    case 'x-mark':
      return `<line x1="-22" y1="-22" x2="22" y2="22" stroke="${color}" stroke-width="8" stroke-linecap="round"/><line x1="22" y1="-22" x2="-22" y2="22" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`;
  }
}

export function renderCubeNetSvg(
  cells: NetCell[],
  options?: { cellSize?: number; width?: number; height?: number; caption?: string },
): string {
  const minR = Math.min(...cells.map((c) => c.r));
  const maxR = Math.max(...cells.map((c) => c.r));
  const minC = Math.min(...cells.map((c) => c.c));
  const maxC = Math.max(...cells.map((c) => c.c));
  const rows = maxR - minR + 1;
  const cols = maxC - minC + 1;
  const cellSize = options?.cellSize ?? 44;
  const padX = 24;
  const padTop = 18;
  const padBot = options?.caption ? 34 : 18;
  const w = options?.width ?? Math.max(240, cols * cellSize + padX * 2);
  const h = options?.height ?? rows * cellSize + padTop + padBot;
  const startX = (w - cols * cellSize) / 2;
  const startY = padTop;
  const scale = cellSize / 100;

  const rects = cells
    .map((cell) => {
      const x = startX + (cell.c - minC) * cellSize;
      const y = startY + (cell.r - minR) * cellSize;
      const fill = ('fill' in cell.motif && cell.motif.fill) || '#FFFFFF';
      const cx = x + cellSize / 2;
      const cy = y + cellSize / 2;
      const motifSvg = renderMotifLocal(cell.motif, 0);
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cellSize}" height="${cellSize}" fill="${fill}" stroke="#1E293B" stroke-width="2"/><g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) scale(${scale.toFixed(3)})">${motifSvg}</g>`;
    })
    .join('');

  const captionSvg = options?.caption
    ? `<text x="${(w / 2).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" fill="#475569">${options.caption}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#FFF1F2"/>${rects}${captionSvg}</svg>`;
}

function buildFaceMatrix(
  ox: number,
  oy: number,
  rx: number,
  ry: number,
  ux: number,
  uy: number,
): string {
  return `matrix(${(rx / 50).toFixed(4)} ${(ry / 50).toFixed(4)} ${(-ux / 50).toFixed(4)} ${(-uy / 50).toFixed(4)} ${ox.toFixed(1)} ${oy.toFixed(1)})`;
}

export function renderIsoCubeSvg(
  spec: IsoCubeSpec,
  options?: { size?: number; width?: number; height?: number; label?: string },
): string {
  const s = options?.size ?? 38;
  const dx = s * 0.866;
  const dy = s * 0.5;
  const w = options?.width ?? 116;
  const h = options?.height ?? (options?.label ? 124 : 106);
  const cx = w / 2;
  const cy = options?.label ? h / 2 - 6 : h / 2;

  const C: [number, number] = [cx, cy];
  const T: [number, number] = [cx, cy - 2 * dy];
  const TL: [number, number] = [cx - dx, cy - dy];
  const TR: [number, number] = [cx + dx, cy - dy];
  const BL: [number, number] = [cx - dx, cy + dy];
  const BR: [number, number] = [cx + dx, cy + dy];
  const B: [number, number] = [cx, cy + 2 * dy];
  const pt = (p: [number, number]) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;

  const mTop = buildFaceMatrix(cx, cy - dy, dx / 2, dy / 2, dx / 2, -dy / 2);
  const mLeft = buildFaceMatrix(cx - dx / 2, cy + dy / 2, dx / 2, dy / 2, 0, -dy);
  const mRight = buildFaceMatrix(cx + dx / 2, cy + dy / 2, dx / 2, -dy / 2, 0, -dy);

  const topFill =
    spec.top.fill ?? ('fill' in spec.top.motif ? spec.top.motif.fill : undefined) ?? '#FFFFFF';
  const leftFill =
    spec.left.fill ?? ('fill' in spec.left.motif ? spec.left.motif.fill : undefined) ?? '#F8FAFC';
  const rightFill =
    spec.right.fill ??
    ('fill' in spec.right.motif ? spec.right.motif.fill : undefined) ??
    '#E2E8F0';

  const labelSvg = options?.label
    ? `<text x="${(w / 2).toFixed(1)}" y="${(h - 6).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" font-weight="600" fill="#334155">${options.label}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="10" fill="#FFF1F2"/><polygon points="${pt(T)} ${pt(TR)} ${pt(C)} ${pt(TL)}" fill="${topFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(TL)} ${pt(C)} ${pt(B)} ${pt(BL)}" fill="${leftFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(C)} ${pt(TR)} ${pt(BR)} ${pt(B)}" fill="${rightFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><g transform="${mTop}">${renderMotifLocal(spec.top.motif, spec.top.rotDeg ?? 0)}</g><g transform="${mLeft}">${renderMotifLocal(spec.left.motif, spec.left.rotDeg ?? 0)}</g><g transform="${mRight}">${renderMotifLocal(spec.right.motif, spec.right.rotDeg ?? 0)}</g>${labelSvg}</svg>`;
}

export function buildValidIsoCubeFromNet(
  cells: NetCell[],
  topCellIndex: number,
  frontLeftCellIndex: number,
): IsoCubeSpec {
  const folded = foldCubeNet(cells);
  const byCell = new Map<NetCell, FoldedFace>();
  for (const f of folded) byCell.set(f.cell, f);

  const topFace = byCell.get(cells[topCellIndex]!)!;
  const leftFace = byCell.get(cells[frontLeftCellIndex]!)!;
  if (dot(topFace.n, leftFace.n) !== 0) {
    throw new Error('Top and Front-Left faces must be orthogonal');
  }

  const rightNormal = cross(topFace.n, leftFace.n);
  const rightFace = folded.find((f) => vecKey(f.n) === vecKey(rightNormal));
  if (!rightFace) {
    throw new Error('Could not resolve right face on folded cube');
  }

  const topRot = motifRotationDeg(topFace.u, topFace.v, rightNormal, neg(leftFace.n));
  const leftRot = motifRotationDeg(leftFace.u, leftFace.v, rightNormal, topFace.n);
  const rightRot = motifRotationDeg(rightFace.u, rightFace.v, neg(leftFace.n), topFace.n);

  return {
    top: { motif: topFace.cell.motif, rotDeg: topRot },
    left: { motif: leftFace.cell.motif, rotDeg: leftRot },
    right: { motif: rightFace.cell.motif, rotDeg: rightRot },
  };
}

export function renderMultiIsoCubesSvg(
  cubes: Array<{ spec: IsoCubeSpec; caption?: string }>,
): string {
  const count = cubes.length;
  const itemW = count === 2 ? 132 : 98;
  const gap = 8;
  const pad = 12;
  const w = pad * 2 + count * itemW + (count - 1) * gap;
  const h = 128;
  const s = count === 2 ? 36 : 30;
  const dx = s * 0.866;
  const dy = s * 0.5;

  const parts = cubes
    .map(({ spec, caption }, i) => {
      const cx = pad + i * (itemW + gap) + itemW / 2;
      const cy = 54;
      const C: [number, number] = [cx, cy];
      const T: [number, number] = [cx, cy - 2 * dy];
      const TL: [number, number] = [cx - dx, cy - dy];
      const TR: [number, number] = [cx + dx, cy - dy];
      const BL: [number, number] = [cx - dx, cy + dy];
      const BR: [number, number] = [cx + dx, cy + dy];
      const B: [number, number] = [cx, cy + 2 * dy];
      const pt = (p: [number, number]) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
      const mTop = buildFaceMatrix(cx, cy - dy, dx / 2, dy / 2, dx / 2, -dy / 2);
      const mLeft = buildFaceMatrix(cx - dx / 2, cy + dy / 2, dx / 2, dy / 2, 0, -dy);
      const mRight = buildFaceMatrix(cx + dx / 2, cy + dy / 2, dx / 2, -dy / 2, 0, -dy);

      const topFill = spec.top.fill ?? '#FFFFFF';
      const leftFill = spec.left.fill ?? '#F8FAFC';
      const rightFill = spec.right.fill ?? '#E2E8F0';
      const cap = caption
        ? `<text x="${cx.toFixed(1)}" y="114" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" fill="#475569">${caption}</text>`
        : '';

      return `<polygon points="${pt(T)} ${pt(TR)} ${pt(C)} ${pt(TL)}" fill="${topFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(TL)} ${pt(C)} ${pt(B)} ${pt(BL)}" fill="${leftFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(C)} ${pt(TR)} ${pt(BR)} ${pt(B)}" fill="${rightFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><g transform="${mTop}">${renderMotifLocal(spec.top.motif, spec.top.rotDeg ?? 0)}</g><g transform="${mLeft}">${renderMotifLocal(spec.left.motif, spec.left.rotDeg ?? 0)}</g><g transform="${mRight}">${renderMotifLocal(spec.right.motif, spec.right.rotDeg ?? 0)}</g>${cap}`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#FFF1F2"/>${parts}</svg>`;
}
