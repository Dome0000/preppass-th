/**
 * Geometrically verified 3D isometric unit-cube block stack and orthographic
 * projection (Top / Front / Right-Side views) SVG builders for TPAT1.
 *
 * Coordinate convention:
 * - x >= 0: front-right direction (+x goes down-right)
 * - y >= 0: front-left direction (+y goes down-left)
 * - z >= 0: vertical height (+z goes straight up)
 */

export type BlockCoord = readonly [number, number, number];

export function renderIsoBlocksSvg(
  blocks: BlockCoord[],
  options?: {
    unit?: number;
    width?: number;
    height?: number;
    showFrontArrow?: boolean;
    showRightArrow?: boolean;
    caption?: string;
    highlightCoords?: BlockCoord[];
  },
): string {
  const s = options?.unit ?? 24;
  const dx = s * 0.866;
  const dy = s * 0.5;

  const sorted = [...blocks].sort((a, b) => {
    const depthDiff = a[0] + a[1] - (b[0] + b[1]);
    if (depthDiff !== 0) return depthDiff;
    return a[2] - b[2];
  });

  const project = (x: number, y: number, z: number): [number, number] => [
    (x - y) * dx,
    (x + y) * dy - z * s,
  ];

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [bx, by, bz] of sorted) {
    for (let ox = 0; ox <= 1; ox++) {
      for (let oy = 0; oy <= 1; oy++) {
        for (let oz = 0; oz <= 1; oz++) {
          const [px, py] = project(bx + ox, by + oy, bz + oz);
          if (px < minX) minX = px;
          if (px > maxX) maxX = px;
          if (py < minY) minY = py;
          if (py > maxY) maxY = py;
        }
      }
    }
  }

  const contentW = maxX - minX;
  const contentH = maxY - minY;
  const hasArrows = Boolean(options?.showFrontArrow || options?.showRightArrow);
  const padX = hasArrows ? 52 : 28;
  const padTop = 20;
  const padBot = hasArrows && options?.caption ? 52 : options?.caption || hasArrows ? 36 : 20;
  const w = options?.width ?? Math.max(248, Math.ceil(contentW + padX * 2));
  const h = options?.height ?? Math.max(152, Math.ceil(contentH + padTop + padBot));

  const shiftX = (w - contentW) / 2 - minX;
  const shiftY = padTop + (h - padTop - padBot - contentH) / 2 - minY;

  const P = (x: number, y: number, z: number): string => {
    const [px, py] = project(x, y, z);
    return `${(px + shiftX).toFixed(1)},${(py + shiftY).toFixed(1)}`;
  };

  const highlightSet = new Set((options?.highlightCoords ?? []).map((c) => c.join(',')));

  const cubesSvg = sorted
    .map(([x, y, z]) => {
      const isHi = highlightSet.has(`${x},${y},${z}`);
      const topFill = isHi ? '#FDA4AF' : '#FFE4E6';
      const leftFill = isHi ? '#FB7185' : '#CBD5E1';
      const rightFill = isHi ? '#BE123C' : '#94A3B8';

      const top = `<polygon points="${P(x, y, z + 1)} ${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}" fill="${topFill}" stroke="#1E293B" stroke-width="1.4" stroke-linejoin="round"/>`;
      const left = `<polygon points="${P(x, y + 1, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y + 1, z)} ${P(x, y + 1, z)}" fill="${leftFill}" stroke="#1E293B" stroke-width="1.4" stroke-linejoin="round"/>`;
      const right = `<polygon points="${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y + 1, z)} ${P(x + 1, y, z)}" fill="${rightFill}" stroke="#1E293B" stroke-width="1.4" stroke-linejoin="round"/>`;
      return top + left + right;
    })
    .join('');

  let arrowSvg = '';
  const arrowY = options?.caption ? h - 38 : h - 22;
  if (options?.showFrontArrow) {
    const fx = 28;
    arrowSvg += `<path d="M${fx},${arrowY} L${fx + 22},${arrowY - 12}" stroke="#BE123C" stroke-width="2"/><polygon points="${fx + 25},${arrowY - 14} ${fx + 17},${arrowY - 14} ${fx + 21},${arrowY - 8}" fill="#BE123C"/><text x="${fx - 4}" y="${arrowY + 13}" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="11" font-weight="600" fill="#BE123C">ด้านหน้า</text>`;
  }
  if (options?.showRightArrow) {
    const rx = w - 28;
    arrowSvg += `<path d="M${rx},${arrowY} L${rx - 22},${arrowY - 12}" stroke="#0F766E" stroke-width="2"/><polygon points="${rx - 25},${arrowY - 14} ${rx - 17},${arrowY - 14} ${rx - 21},${arrowY - 8}" fill="#0F766E"/><text x="${rx - 40}" y="${arrowY + 13}" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="11" font-weight="600" fill="#0F766E">ด้านขวา</text>`;
  }

  const captionSvg = options?.caption
    ? `<text x="${(w / 2).toFixed(1)}" y="${(h - 8).toFixed(1)}" text-anchor="middle" font-family="IBM Plex Sans Thai, Inter, sans-serif" font-size="12" fill="#475569">${options.caption}</text>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="12" fill="#FFF1F2"/>${cubesSvg}${arrowSvg}${captionSvg}</svg>`;
}

export function projectBlocksOrthographic(
  blocks: BlockCoord[],
  view: 'top' | 'front' | 'right',
): boolean[][] {
  const maxX = Math.max(...blocks.map((b) => b[0]));
  const maxY = Math.max(...blocks.map((b) => b[1]));
  const maxZ = Math.max(...blocks.map((b) => b[2]));

  if (view === 'top') {
    const grid = Array.from({ length: maxY + 1 }, () => Array<boolean>(maxX + 1).fill(false));
    for (const [x, y] of blocks) grid[y]![x] = true;
    return grid;
  }
  if (view === 'front') {
    const grid = Array.from({ length: maxZ + 1 }, () => Array<boolean>(maxX + 1).fill(false));
    for (const [x, , z] of blocks) grid[maxZ - z]![x] = true;
    return grid;
  }
  const grid = Array.from({ length: maxZ + 1 }, () => Array<boolean>(maxY + 1).fill(false));
  for (const [, y, z] of blocks) grid[maxZ - z]![maxY - y] = true;
  return grid;
}

export function renderOrthoGridSvg(
  grid: boolean[][],
  options?: { cell?: number; width?: number; height?: number },
): string {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 1;
  const cell = options?.cell ?? 22;
  const pad = 12;
  const w = options?.width ?? Math.max(88, cols * cell + pad * 2);
  const h = options?.height ?? Math.max(76, rows * cell + pad * 2);
  const startX = (w - cols * cell) / 2;
  const startY = (h - rows * cell) / 2;

  const rects: string[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r]![c]) {
        rects.push(
          `<rect x="${(startX + c * cell).toFixed(1)}" y="${(startY + r * cell).toFixed(1)}" width="${cell}" height="${cell}" fill="#FECDD3" stroke="#881337" stroke-width="1.8"/>`,
        );
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="8" fill="#FFF1F2"/>${rects.join('')}</svg>`;
}
