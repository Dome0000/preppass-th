const FONT = 'IBM Plex Sans Thai, Inter, sans-serif';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderMultilineLabel(
  text: string,
  x: number,
  y: number,
  fontSize = 11,
  fill = '#334155',
): string {
  const lines = text.split('\n');
  return lines
    .map(
      (line, idx) =>
        `<text x="${x}" y="${y + idx * (fontSize + 3)}" text-anchor="middle" font-family="${FONT}" font-size="${fontSize}" fill="${fill}">${escapeXml(line)}</text>`,
    )
    .join('');
}

export interface BarDatum {
  label: string;
  value: number;
  color?: string;
}

export function renderBarChartSvg(opts: {
  title: string;
  yAxisLabel: string;
  maxVal: number;
  step: number;
  bars: BarDatum[];
}): string {
  const W = 460;
  const H = 272;
  const left = 58;
  const right = 438;
  const top = 50;
  const bottom = 216;
  const plotW = right - left;
  const plotH = bottom - top;

  const gridLines: string[] = [];
  for (let v = 0; v <= opts.maxVal; v += opts.step) {
    const y = bottom - (v / opts.maxVal) * plotH;
    gridLines.push(
      `<line x1="${left}" y1="${y.toFixed(1)}" x2="${right}" y2="${y.toFixed(1)}" stroke="${v === 0 ? '#64748B' : '#E2E8F0'}" stroke-width="${v === 0 ? '1.5' : '1'}"/>`,
      `<text x="${left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="${FONT}" font-size="11" fill="#475569">${v}</text>`,
    );
  }

  const slotW = plotW / opts.bars.length;
  const barW = Math.min(50, slotW * 0.54);
  const barsSvg = opts.bars
    .map((b, i) => {
      const cx = left + slotW * (i + 0.5);
      const barH = (b.value / opts.maxVal) * plotH;
      const barY = bottom - barH;
      const fill = b.color ?? '#D97706';
      return (
        `<rect x="${(cx - barW / 2).toFixed(1)}" y="${barY.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" fill="${fill}"/>` +
        `<text x="${cx.toFixed(1)}" y="${(barY - 6).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="700" fill="#1E293B">${b.value}</text>` +
        renderMultilineLabel(b.label, Number(cx.toFixed(1)), bottom + 18, 11.5)
      );
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" rx="12" fill="#F8FAFC"/>
  <text x="${W / 2}" y="24" text-anchor="middle" font-family="${FONT}" font-size="13.5" font-weight="700" fill="#0F172A">${escapeXml(opts.title)}</text>
  <text x="${left}" y="42" text-anchor="start" font-family="${FONT}" font-size="11" fill="#64748B">${escapeXml(opts.yAxisLabel)}</text>
  ${gridLines.join('')}
  <line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#64748B" stroke-width="1.5"/>
  ${barsSvg}
</svg>`;
}

export interface GroupedBarDatum {
  label: string;
  v1: number;
  v2: number;
}

export function renderGroupedBarChartSvg(opts: {
  title: string;
  yAxisLabel: string;
  maxVal: number;
  step: number;
  legend: [string, string];
  colors?: [string, string];
  groups: GroupedBarDatum[];
}): string {
  const W = 480;
  const H = 290;
  const left = 56;
  const right = 456;
  const top = 70;
  const bottom = 232;
  const plotW = right - left;
  const plotH = bottom - top;
  const [c1, c2] = opts.colors ?? ['#94A3B8', '#D97706'];

  const gridLines: string[] = [];
  for (let v = 0; v <= opts.maxVal; v += opts.step) {
    const y = bottom - (v / opts.maxVal) * plotH;
    gridLines.push(
      `<line x1="${left}" y1="${y.toFixed(1)}" x2="${right}" y2="${y.toFixed(1)}" stroke="${v === 0 ? '#64748B' : '#E2E8F0'}" stroke-width="${v === 0 ? '1.5' : '1'}"/>`,
      `<text x="${left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="${FONT}" font-size="11" fill="#475569">${v}</text>`,
    );
  }

  const slotW = plotW / opts.groups.length;
  const barW = Math.min(28, slotW * 0.32);
  const gap = 5;

  const groupsSvg = opts.groups
    .map((g, i) => {
      const cx = left + slotW * (i + 0.5);
      const x1 = cx - gap / 2 - barW;
      const x2 = cx + gap / 2;
      const h1 = (g.v1 / opts.maxVal) * plotH;
      const h2 = (g.v2 / opts.maxVal) * plotH;
      const y1 = bottom - h1;
      const y2 = bottom - h2;
      return (
        `<rect x="${x1.toFixed(1)}" y="${y1.toFixed(1)}" width="${barW.toFixed(1)}" height="${h1.toFixed(1)}" rx="3" fill="${c1}"/>` +
        `<text x="${(x1 + barW / 2).toFixed(1)}" y="${(y1 - 5).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="600" fill="#334155">${g.v1}</text>` +
        `<rect x="${x2.toFixed(1)}" y="${y2.toFixed(1)}" width="${barW.toFixed(1)}" height="${h2.toFixed(1)}" rx="3" fill="${c2}"/>` +
        `<text x="${(x2 + barW / 2).toFixed(1)}" y="${(y2 - 5).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="#0F172A">${g.v2}</text>` +
        renderMultilineLabel(g.label, Number(cx.toFixed(1)), bottom + 18, 11.5)
      );
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" rx="12" fill="#F8FAFC"/>
  <text x="${W / 2}" y="24" text-anchor="middle" font-family="${FONT}" font-size="13.5" font-weight="700" fill="#0F172A">${escapeXml(opts.title)}</text>
  <rect x="116" y="36" width="12" height="12" rx="2" fill="${c1}"/>
  <text x="133" y="46" font-family="${FONT}" font-size="11.5" fill="#334155">${escapeXml(opts.legend[0])}</text>
  <rect x="278" y="36" width="12" height="12" rx="2" fill="${c2}"/>
  <text x="295" y="46" font-family="${FONT}" font-size="11.5" fill="#334155">${escapeXml(opts.legend[1])}</text>
  <text x="${left}" y="62" text-anchor="start" font-family="${FONT}" font-size="11" fill="#64748B">${escapeXml(opts.yAxisLabel)}</text>
  ${gridLines.join('')}
  <line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#64748B" stroke-width="1.5"/>
  ${groupsSvg}
</svg>`;
}

export interface LineSeries {
  name: string;
  color: string;
  values: number[];
}

export function renderLineChartSvg(opts: {
  title: string;
  yAxisLabel: string;
  minVal: number;
  maxVal: number;
  step: number;
  xLabels: string[];
  series: [LineSeries, LineSeries];
}): string {
  const W = 480;
  const H = 290;
  const left = 60;
  const right = 448;
  const top = 72;
  const bottom = 232;
  const plotW = right - left;
  const plotH = bottom - top;
  const range = opts.maxVal - opts.minVal;

  const gridLines: string[] = [];
  for (let v = opts.minVal; v <= opts.maxVal; v += opts.step) {
    const y = bottom - ((v - opts.minVal) / range) * plotH;
    gridLines.push(
      `<line x1="${left}" y1="${y.toFixed(1)}" x2="${right}" y2="${y.toFixed(1)}" stroke="${v === opts.minVal ? '#64748B' : '#E2E8F0'}" stroke-width="${v === opts.minVal ? '1.5' : '1'}"/>`,
      `<text x="${left - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-family="${FONT}" font-size="11" fill="#475569">${v}</text>`,
    );
  }

  const n = opts.xLabels.length;
  const xAt = (i: number) => left + (plotW / (n - 1)) * i;
  const yAt = (v: number) => bottom - ((v - opts.minVal) / range) * plotH;

  const xTicksSvg = opts.xLabels
    .map((lbl, i) => renderMultilineLabel(lbl, Number(xAt(i).toFixed(1)), bottom + 18, 11.5))
    .join('');

  const [s1, s2] = opts.series;
  const poly1 = s1.values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
  const poly2 = s2.values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');

  const pointsSvg = opts.xLabels
    .map((_, i) => {
      const x = xAt(i);
      const y1 = yAt(s1.values[i]);
      const y2 = yAt(s2.values[i]);
      const s1Above = s1.values[i] >= s2.values[i];
      const lblY1 = s1Above ? y1 - 9 : y1 + 16;
      const lblY2 = s1Above ? y2 + 16 : y2 - 9;
      return (
        `<circle cx="${x.toFixed(1)}" cy="${y1.toFixed(1)}" r="4.5" fill="${s1.color}"/>` +
        `<text x="${x.toFixed(1)}" y="${lblY1.toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="${s1.color}">${s1.values[i]}</text>` +
        `<circle cx="${x.toFixed(1)}" cy="${y2.toFixed(1)}" r="4.5" fill="${s2.color}"/>` +
        `<text x="${x.toFixed(1)}" y="${lblY2.toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="${s2.color}">${s2.values[i]}</text>`
      );
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" rx="12" fill="#F8FAFC"/>
  <text x="${W / 2}" y="24" text-anchor="middle" font-family="${FONT}" font-size="13.5" font-weight="700" fill="#0F172A">${escapeXml(opts.title)}</text>
  <line x1="48" y1="44" x2="70" y2="44" stroke="${s1.color}" stroke-width="3"/>
  <circle cx="59" cy="44" r="3.5" fill="${s1.color}"/>
  <text x="76" y="48" font-family="${FONT}" font-size="11.5" fill="#334155">${escapeXml(s1.name)}</text>
  <line x1="292" y1="44" x2="314" y2="44" stroke="${s2.color}" stroke-width="3" stroke-dasharray="5 3"/>
  <circle cx="303" cy="44" r="3.5" fill="${s2.color}"/>
  <text x="320" y="48" font-family="${FONT}" font-size="11.5" fill="#334155">${escapeXml(s2.name)}</text>
  <text x="${left}" y="64" text-anchor="start" font-family="${FONT}" font-size="11" fill="#64748B">${escapeXml(opts.yAxisLabel)}</text>
  ${gridLines.join('')}
  <line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#64748B" stroke-width="1.5"/>
  <polyline fill="none" stroke="${s1.color}" stroke-width="2.5" points="${poly1}"/>
  <polyline fill="none" stroke="${s2.color}" stroke-width="2.5" stroke-dasharray="6 4" points="${poly2}"/>
  ${pointsSvg}
  ${xTicksSvg}
</svg>`;
}

export function renderHorizontalBarChartSvg(opts: {
  title: string;
  unit: string;
  maxVal: number;
  step: number;
  items: BarDatum[];
}): string {
  const W = 480;
  const H = 266;
  const left = 152;
  const right = 428;
  const top = 48;
  const bottom = 224;
  const plotW = right - left;
  const plotH = bottom - top;

  const gridLines: string[] = [];
  for (let v = 0; v <= opts.maxVal; v += opts.step) {
    const x = left + (v / opts.maxVal) * plotW;
    gridLines.push(
      `<line x1="${x.toFixed(1)}" y1="${top}" x2="${x.toFixed(1)}" y2="${bottom}" stroke="${v === 0 ? '#64748B' : '#E2E8F0'}" stroke-width="${v === 0 ? '1.5' : '1'}"/>`,
      `<text x="${x.toFixed(1)}" y="${bottom + 16}" text-anchor="middle" font-family="${FONT}" font-size="11" fill="#475569">${v}${escapeXml(opts.unit)}</text>`,
    );
  }

  const slotH = plotH / opts.items.length;
  const barH = Math.min(24, slotH * 0.62);
  const barsSvg = opts.items
    .map((item, i) => {
      const cy = top + slotH * (i + 0.5);
      const barW = (item.value / opts.maxVal) * plotW;
      const fill = item.color ?? '#0F766E';
      return (
        `<text x="${left - 10}" y="${(cy + 4).toFixed(1)}" text-anchor="end" font-family="${FONT}" font-size="12" fill="#1E293B">${escapeXml(item.label)}</text>` +
        `<rect x="${left}" y="${(cy - barH / 2).toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="4" fill="${fill}"/>` +
        `<text x="${(left + barW + 7).toFixed(1)}" y="${(cy + 4).toFixed(1)}" text-anchor="start" font-family="${FONT}" font-size="12" font-weight="700" fill="#0F172A">${item.value}${escapeXml(opts.unit)}</text>`
      );
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" rx="12" fill="#F8FAFC"/>
  <text x="${W / 2}" y="26" text-anchor="middle" font-family="${FONT}" font-size="13.5" font-weight="700" fill="#0F172A">${escapeXml(opts.title)}</text>
  ${gridLines.join('')}
  <line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="#64748B" stroke-width="1.5"/>
  ${barsSvg}
</svg>`;
}
