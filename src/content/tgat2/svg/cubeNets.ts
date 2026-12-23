/**
 * Geometrically verified 2D cube-net and isometric 3D cube SVG builders for TGAT2.
 * All 3D orientations follow an exact right-handed folding simulation where the
 * printed side faces outward after folding flaps downward away from the viewer.
 */

export type Vec3 = readonly [number, number, number];

export type FaceMotif =
  | { kind: 'label'; text: string; color?: string; fill?: string }
  | { kind: 'dot'; fill?: string; color?: string }
  | { kind: 'two-dots'; fill?: string; color?: string }
  | { kind: 'three-dots'; fill?: string; color?: string }
  | { kind: 'circle'; fill?: string; color?: string }
  | { kind: 'square'; fill?: string; color?: string }
  | { kind: 'triangle'; fill?: string; color?: string } // points UP (+v)
  | { kind: 'arrow'; fill?: string; color?: string } // points UP (+v)
  | { kind: 'stripe-h'; fill?: string; color?: string } // horizontal bar along u
  | { kind: 'stripe-v'; fill?: string; color?: string } // vertical bar along v
  | { kind: 'diag-tl-br'; fill?: string; color?: string } // top-left (-u,+v) to bottom-right (+u,-v)
  | { kind: 'diag-bl-tr'; fill?: string; color?: string } // bottom-left (-u,-v) to top-right (+u,+v)
  | { kind: 'half-top'; fill?: string; color?: string } // upper half (+v) shaded
  | { kind: 'corner-tl'; fill?: string; color?: string } // top-left corner triangle (-u,+v)
  | { kind: 'plus'; fill?: string; color?: string }
  | { kind: 'cross'; fill?: string; color?: string }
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

/**
 * Folds a 6-cell 2D net in 3D. Throws if disconnected or invalid (overlapping normals).
 */
export function foldCubeNet(cells: NetCell[]): FoldedFace[] {
  if (cells.length !== 6) {
    throw new Error(`Cube net must have 6 cells, got ${cells.length}`);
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
    const steps: Array<{ dr: number; dc: number; n: Vec3; u: Vec3; v: Vec3 }> = [
      // right (+c)
      { dr: 0, dc: 1, n: cur.u, u: neg(cur.n), v: cur.v },
      // left (-c)
      { dr: 0, dc: -1, n: neg(cur.u), u: cur.n, v: cur.v },
      // up (-r)
      { dr: -1, dc: 0, n: cur.v, u: cur.u, v: neg(cur.n) },
      // down (+r)
      { dr: 1, dc: 0, n: neg(cur.v), u: cur.u, v: cur.n },
    ];
    for (const s of steps) {
      const k = `${r + s.dr},${c + s.dc}`;
      const nb = byCoord.get(k);
      if (nb && !visited.has(k)) {
        const next: FoldedFace = { cell: nb, n: s.n, u: s.u, v: s.v };
        visited.set(k, next);
        queue.push(next);
      }
    }
  }

  if (visited.size !== 6) {
    throw new Error('Cube net cells are not 4-connected');
  }

  const faces = Array.from(visited.values());
  const normals = new Set(faces.map((f) => vecKey(f.n)));
  if (normals.size !== 6) {
    throw new Error('Invalid cube net: duplicate face normals after folding');
  }
  return faces;
}

/**
 * Checks whether a 6-cell net folds into a valid cube (6 distinct normals & connected).
 */
export function isValidCubeNet(cells: NetCell[]): boolean {
  try {
    foldCubeNet(cells);
    return true;
  } catch {
    return false;
  }
}

/**
 * Given a folded cube and 3 target face normals (top, frontLeft, frontRight)
 * satisfying cross(frontLeft, frontRight) === top, computes exact clockwise
 * rotation in degrees (0, 90, 180, 270) of each face's motif when projected
 * onto the isometric cube.
 */
function motifRotationDeg(faceU: Vec3, faceV: Vec3, screenRight: Vec3, screenUp: Vec3): number {
  const duRight = dot(faceU, screenRight);
  const duUp = dot(faceU, screenUp);
  const dvUp = dot(faceV, screenUp);
  if (duRight === 1 && dvUp === 1) return 0;
  if (duUp === -1 && dot(faceV, screenRight) === 1) return 90;
  if (duRight === -1 && dvUp === -1) return 180;
  if (duUp === 1 && dot(faceV, screenRight) === -1) return 270;
  throw new Error('Non-orthogonal basis in cube projection');
}

/**
 * Renders a motif centered at (0,0) in a 100×100 local coordinate space
 * where +x is right, -y is up (standard SVG).
 */
function renderMotifLocal(motif: FaceMotif, rotDeg = 0): string {
  const color = ('color' in motif && motif.color) || '#4338CA';
  const wrap = (inner: string) =>
    rotDeg === 0 ? inner : `<g transform="rotate(${rotDeg})">${inner}</g>`;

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
    case 'circle':
      return `<circle cx="0" cy="0" r="22" fill="none" stroke="${color}" stroke-width="7"/>`;
    case 'square':
      return `<rect x="-20" y="-20" width="40" height="40" rx="4" fill="${color}"/>`;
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
      return wrap(`<polygon points="-48,-48 16,-48 -48,16" fill="${color}"/>`);
    case 'plus':
      return `<rect x="-26" y="-7" width="52" height="14" rx="2" fill="${color}"/><rect x="-7" y="-26" width="14" height="52" rx="2" fill="${color}"/>`;
    case 'cross':
      return `<line x1="-22" y1="-22" x2="22" y2="22" stroke="${color}" stroke-width="8" stroke-linecap="round"/><line x1="22" y1="-22" x2="-22" y2="22" stroke="${color}" stroke-width="8" stroke-linecap="round"/>`;
  }
}

/**
 * Renders a 2D cube net SVG cleanly sized to fit mobile (375px) and desktop (1280px).
 */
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

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>${rects}${captionSvg}</svg>`;
}

export interface IsoCubeSpec {
  top: { motif: FaceMotif; rotDeg?: number; fill?: string };
  left: { motif: FaceMotif; rotDeg?: number; fill?: string };
  right: { motif: FaceMotif; rotDeg?: number; fill?: string };
}

/**
 * Renders an isometric 3D cube with accurately affine-transformed motifs on
 * Top, Front-Left, and Front-Right faces.
 * Local face coordinate system [-50, 50] × [-50, 50] maps exactly onto each diamond face.
 */
export function renderIsoCubeSvg(
  spec: IsoCubeSpec,
  options?: { size?: number; width?: number; height?: number; label?: string },
): string {
  const s = options?.size ?? 38; // edge length
  const dx = s * 0.866; // cos(30°)
  const dy = s * 0.5; // sin(30°)
  const w = options?.width ?? 116;
  const h = options?.height ?? (options?.label ? 124 : 106);
  const cx = w / 2;
  const cy = options?.label ? h / 2 - 6 : h / 2;

  // Vertices around center (cx, cy)
  const C: [number, number] = [cx, cy];
  const T: [number, number] = [cx, cy - 2 * dy];
  const TL: [number, number] = [cx - dx, cy - dy];
  const TR: [number, number] = [cx + dx, cy - dy];
  const BL: [number, number] = [cx - dx, cy + dy];
  const BR: [number, number] = [cx + dx, cy + dy];
  const B: [number, number] = [cx, cy + 2 * dy];

  const pt = (p: [number, number]) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;

  // Affine matrix mapping local [-50,50]^2 (where +x = screenRight, -y = screenUp)
  // onto a parallelogram with center (ox, oy), right half-axis (rx, ry), up half-axis (ux, uy):
  // SVG matrix(a b c d e f): x' = a*x + c*y + e, y' = b*x + d*y + f
  // When local x = +50 -> +right; local y = -50 -> +up => local +y -> -up
  const faceMatrix = (
    ox: number,
    oy: number,
    rx: number,
    ry: number,
    ux: number,
    uy: number,
  ): string => {
    const a = (rx / 50).toFixed(4);
    const b = (ry / 50).toFixed(4);
    const c = (-ux / 50).toFixed(4);
    const d = (-uy / 50).toFixed(4);
    return `matrix(${a} ${b} ${c} ${d} ${ox.toFixed(1)} ${oy.toFixed(1)})`;
  };

  // Top face: center (cx, cy - dy)
  // screenRight = (+dx/2, +dy/2) [toward TR-C mid -> wait: toward Right face!],
  // Let's align Top face basis so right-hand rule holds cleanly:
  // Top face normal = +Z. Left face normal = -Y (front-left). Right face normal = +X (front-right).
  // On Top face: going toward Right face (+X) is vector from TL to T? No:
  // Center of top is (cx, cy - dy).
  // Edge separating Top and Right is (C -> TR), midpoint ((cx+dx/2), (cy-dy/2)). Vector from top-center to that edge is (+dx/2, +dy/2) => +X!
  // Edge separating Top and Left is (C -> TL), midpoint ((cx-dx/2), (cy-dy/2)). Vector from top-center to that edge is (-dx/2, +dy/2) => -Y!
  // So +Y (up on Top face, away from Front-Left) is (+dx/2, -dy/2)!
  // Let's verify right-hand: screenRight = +X = (+dx/2, +dy/2), screenUp = +Y = (+dx/2, -dy/2).
  // Check corners with x in {-50,+50}, y in {-50,+50} (remember y=-50 is +up):
  // (+50, +50) = +X - Y -> (0, +dy) from top-center -> (cx, cy) = C!
  // (+50, -50) = +X + Y -> (+dx, 0) from top-center -> (cx+dx, cy-dy) = TR!
  // (-50, -50) = -X + Y -> (0, -dy) from top-center -> (cx, cy-2dy) = T!
  // (-50, +50) = -X - Y -> (-dx, 0) from top-center -> (cx-dx, cy-dy) = TL!
  // Perfect!
  const mTop = faceMatrix(cx, cy - dy, dx / 2, dy / 2, dx / 2, -dy / 2);

  // Front-Left face (-Y normal): center (cx - dx/2, cy + dy/2)
  // screenRight = +X = (+dx/2, +dy/2) [toward C-B spine]
  // screenUp = +Z = (0, -s/2) [straight up]
  // Check: (+50, -50) = +X + Z -> (+dx/2, +dy/2 - s/2) = (+dx/2, 0 - dy/2) -> (cx, cy) = C! Wait: s = 2*dy, so s/2 = dy!
  // (+dx/2, +dy/2 - dy) = (+dx/2, -dy/2) from (cx-dx/2, cy+dy/2) = (cx, cy) = C! Exact!
  const mLeft = faceMatrix(cx - dx / 2, cy + dy / 2, dx / 2, dy / 2, 0, -dy);

  // Front-Right face (+X normal): center (cx + dx/2, cy + dy/2)
  // screenRight = +Y = (+dx/2, -dy/2) [away from spine, up-right]
  // screenUp = +Z = (0, -dy) [straight up]
  // Check: (-50, -50) = -Y + Z -> (-dx/2, +dy/2 - dy) = (-dx/2, -dy/2) from (cx+dx/2, cy+dy/2) = (cx, cy) = C! Exact!
  const mRight = faceMatrix(cx + dx / 2, cy + dy / 2, dx / 2, -dy / 2, 0, -dy);

  const topFill =
    spec.top.fill ?? ('fill' in spec.top.motif ? spec.top.motif.fill : undefined) ?? '#FFFFFF';
  const leftFill =
    spec.left.fill ?? ('fill' in spec.left.motif ? spec.left.motif.fill : undefined) ?? '#F1F5F9';
  const rightFill =
    spec.right.fill ??
    ('fill' in spec.right.motif ? spec.right.motif.fill : undefined) ??
    '#E2E8F0';

  const labelSvg = options?.label
    ? `<text x="${(w / 2).toFixed(1)}" y="${(h - 6).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" font-weight="600" fill="#334155">${options.label}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="10" fill="#F8FAFC"/><polygon points="${pt(T)} ${pt(TR)} ${pt(C)} ${pt(TL)}" fill="${topFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(TL)} ${pt(C)} ${pt(B)} ${pt(BL)}" fill="${leftFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(C)} ${pt(TR)} ${pt(BR)} ${pt(B)}" fill="${rightFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><g transform="${mTop}">${renderMotifLocal(spec.top.motif, spec.top.rotDeg ?? 0)}</g><g transform="${mLeft}">${renderMotifLocal(spec.left.motif, spec.left.rotDeg ?? 0)}</g><g transform="${mRight}">${renderMotifLocal(spec.right.motif, spec.right.rotDeg ?? 0)}</g>${labelSvg}</svg>`;
}

/**
 * Computes an exact IsoCubeSpec from a 2D cube net by specifying which two cell indices
 * appear on the Top face and Front-Left face (the Front-Right face is uniquely forced
 * by 3D right-handed folding!). Throws if top and frontLeft are opposite or identical.
 */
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
    throw new Error('Top and Front-Left faces must be adjacent (orthogonal normals)');
  }

  // Since cross(N_L, N_R) = N_T, we have N_R = cross(N_T, N_L)
  const rightNormal = cross(topFace.n, leftFace.n);
  const rightFace = folded.find((f) => vecKey(f.n) === vecKey(rightNormal));
  if (!rightFace) {
    throw new Error('Could not find right face in folded cube');
  }

  // Screen bases for Top (+X = rightNormal, +Y = -leftNormal),
  // Front-Left (right = rightNormal, up = topNormal),
  // Front-Right (right = -leftNormal, up = topNormal)
  const topRot = motifRotationDeg(topFace.u, topFace.v, rightNormal, neg(leftFace.n));
  const leftRot = motifRotationDeg(leftFace.u, leftFace.v, rightNormal, topFace.n);
  const rightRot = motifRotationDeg(rightFace.u, rightFace.v, neg(leftFace.n), topFace.n);

  return {
    top: { motif: topFace.cell.motif, rotDeg: topRot },
    left: { motif: leftFace.cell.motif, rotDeg: leftRot },
    right: { motif: rightFace.cell.motif, rotDeg: rightRot },
  };
}

/**
 * Renders two or three isometric cubes side-by-side in one figure SVG (e.g., for
 * "given 2 views of a die/cube, what is opposite face X?" questions).
 */
export function renderMultiIsoCubesSvg(
  cubes: Array<{ spec: IsoCubeSpec; caption?: string }>,
): string {
  const count = cubes.length;
  const itemW = count === 2 ? 130 : 96;
  const gap = 8;
  const pad = 12;
  const w = pad * 2 + count * itemW + (count - 1) * gap;
  const h = 128;
  const s = count === 2 ? 36 : 30;
  const dx = s * 0.866;
  const dy = s * 0.5;

  const faceMatrix = (
    ox: number,
    oy: number,
    rx: number,
    ry: number,
    ux: number,
    uy: number,
  ): string => {
    return `matrix(${(rx / 50).toFixed(4)} ${(ry / 50).toFixed(4)} ${(-ux / 50).toFixed(4)} ${(-uy / 50).toFixed(4)} ${ox.toFixed(1)} ${oy.toFixed(1)})`;
  };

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
      const mTop = faceMatrix(cx, cy - dy, dx / 2, dy / 2, dx / 2, -dy / 2);
      const mLeft = faceMatrix(cx - dx / 2, cy + dy / 2, dx / 2, dy / 2, 0, -dy);
      const mRight = faceMatrix(cx + dx / 2, cy + dy / 2, dx / 2, -dy / 2, 0, -dy);

      const topFill = spec.top.fill ?? '#FFFFFF';
      const leftFill = spec.left.fill ?? '#F1F5F9';
      const rightFill = spec.right.fill ?? '#E2E8F0';
      const cap = caption
        ? `<text x="${cx.toFixed(1)}" y="114" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" fill="#475569">${caption}</text>`
        : '';

      return `<polygon points="${pt(T)} ${pt(TR)} ${pt(C)} ${pt(TL)}" fill="${topFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(TL)} ${pt(C)} ${pt(B)} ${pt(BL)}" fill="${leftFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><polygon points="${pt(C)} ${pt(TR)} ${pt(BR)} ${pt(B)}" fill="${rightFill}" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/><g transform="${mTop}">${renderMotifLocal(spec.top.motif, spec.top.rotDeg ?? 0)}</g><g transform="${mLeft}">${renderMotifLocal(spec.left.motif, spec.left.rotDeg ?? 0)}</g><g transform="${mRight}">${renderMotifLocal(spec.right.motif, spec.right.rotDeg ?? 0)}</g>${cap}`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>${parts}</svg>`;
}
