/**
 * Reusable, accessible, sanitized inline SVG diagrams for A-Level 70 Social Studies.
 * All outputs start with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">`
 * and contain no `<script>`, `<foreignObject>`, or inline event handlers.
 */

const FONT_TH = 'IBM Plex Sans Thai, Inter, sans-serif';
const FONT_EN = 'Inter, sans-serif';

/**
 * Supply and Demand shift diagram (either supply shift or demand shift).
 */
export function renderSupplyDemandShiftSvg(params: {
  title: string;
  mode: 'supply-left' | 'demand-right' | 'demand-left' | 'supply-right';
  p1Label?: string;
  p2Label?: string;
  q1Label?: string;
  q2Label?: string;
}): string {
  const { title, mode, p1Label = 'P1', p2Label = 'P2', q1Label = 'Q1', q2Label = 'Q2' } = params;
  const w = 420;
  const h = 260;

  // Plot area: x in [72, 360], y in [48, 212]
  // Baseline D1: (100, 72) -> (320, 198)
  // Baseline S1: (100, 198) -> (320, 72)
  // Baseline E1: (210, 135)
  let extraCurve = '';
  let arrow = '';
  let e2x = 210;
  let e2y = 135;

  if (mode === 'supply-left') {
    // S2 shifted left: (78, 174) -> (268, 65)
    // Intersection with D1 (slope 126/220 = 0.5727): around (178, 117)
    e2x = 178;
    e2y = 117;
    extraCurve =
      `<line x1="86" y1="170" x2="270" y2="64" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="6 3"/>` +
      `<text x="275" y="64" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#DC2626">S2</text>`;
    arrow =
      `<line x1="256" y1="98" x2="218" y2="98" stroke="#DC2626" stroke-width="2"/>` +
      `<polygon points="212,98 220,94 220,102" fill="#DC2626"/>`;
  } else if (mode === 'supply-right') {
    // S2 shifted right: (146, 208) -> (348, 92)
    e2x = 242;
    e2y = 153;
    extraCurve =
      `<line x1="146" y1="208" x2="348" y2="92" stroke="#059669" stroke-width="2.5" stroke-dasharray="6 3"/>` +
      `<text x="352" y="92" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#059669">S2</text>`;
    arrow =
      `<line x1="274" y1="112" x2="310" y2="112" stroke="#059669" stroke-width="2"/>` +
      `<polygon points="316,112 308,108 308,116" fill="#059669"/>`;
  } else if (mode === 'demand-right') {
    // D2 shifted right: (152, 65) -> (352, 180)
    e2x = 242;
    e2y = 117;
    extraCurve =
      `<line x1="152" y1="65" x2="352" y2="180" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="6 3"/>` +
      `<text x="356" y="182" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#2563EB">D2</text>`;
    arrow =
      `<line x1="270" y1="154" x2="306" y2="154" stroke="#2563EB" stroke-width="2"/>` +
      `<polygon points="312,154 304,150 304,158" fill="#2563EB"/>`;
  } else {
    // demand-left: D2 shifted left: (86, 100) -> (268, 204)
    e2x = 178;
    e2y = 153;
    extraCurve =
      `<line x1="86" y1="100" x2="268" y2="204" stroke="#7C3AED" stroke-width="2.5" stroke-dasharray="6 3"/>` +
      `<text x="272" y="206" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#7C3AED">D2</text>`;
    arrow =
      `<line x1="150" y1="100" x2="116" y2="100" stroke="#7C3AED" stroke-width="2"/>` +
      `<polygon points="110,100 118,96 118,104" fill="#7C3AED"/>`;
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="24" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">${title}</text>` +
    // Axes
    `<line x1="72" y1="212" x2="386" y2="212" stroke="#1E293B" stroke-width="2"/>` +
    `<line x1="72" y1="212" x2="72" y2="44" stroke="#1E293B" stroke-width="2"/>` +
    `<polygon points="390,212 382,208 382,216" fill="#1E293B"/>` +
    `<polygon points="72,40 68,48 76,48" fill="#1E293B"/>` +
    `<text x="64" y="46" text-anchor="end" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1E293B">ราคา (P)</text>` +
    `<text x="384" y="232" text-anchor="end" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1E293B">ปริมาณ (Q)</text>` +
    // Baseline D1 and S1
    `<line x1="100" y1="72" x2="320" y2="198" stroke="#1D4ED8" stroke-width="2.4"/>` +
    `<text x="325" y="201" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#1D4ED8">D1</text>` +
    `<line x1="100" y1="198" x2="320" y2="72" stroke="#EA580C" stroke-width="2.4"/>` +
    `<text x="325" y="75" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#EA580C">S1</text>` +
    // Shifted curve + arrow
    extraCurve +
    arrow +
    // Dashed projections E1
    `<line x1="72" y1="135" x2="210" y2="135" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<line x1="210" y1="135" x2="210" y2="212" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<circle cx="210" cy="135" r="4.5" fill="#0F172A"/>` +
    `<text x="218" y="131" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#0F172A">E1</text>` +
    `<text x="64" y="139" text-anchor="end" font-family="${FONT_EN}" font-size="10.5" font-weight="600" fill="#334155">${p1Label}</text>` +
    `<text x="210" y="227" text-anchor="middle" font-family="${FONT_EN}" font-size="10.5" font-weight="600" fill="#334155">${q1Label}</text>` +
    // Dashed projections E2
    `<line x1="72" y1="${e2y}" x2="${e2x}" y2="${e2y}" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<line x1="${e2x}" y1="${e2y}" x2="${e2x}" y2="212" stroke="#64748B" stroke-width="1.3" stroke-dasharray="4 3"/>` +
    `<circle cx="${e2x}" cy="${e2y}" r="4.8" fill="#DC2626"/>` +
    `<text x="${e2x - 18}" y="${e2y - 7}" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#DC2626">E2</text>` +
    `<text x="64" y="${e2y + 4}" text-anchor="end" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#DC2626">${p2Label}</text>` +
    `<text x="${e2x}" y="227" text-anchor="middle" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#DC2626">${q2Label}</text>` +
    `<text x="72" y="248" font-family="${FONT_TH}" font-size="9.5" fill="#64748B">หมายเหตุ: จุด E1 คือดุลยภาพเดิม และ E2 คือดุลยภาพใหม่หลังเส้นเคลื่อนย้าย</text>` +
    `</svg>`
  );
}

/**
 * Price Ceiling or Price Floor diagram showing shortage or surplus.
 */
export function renderPriceControlSvg(params: {
  title: string;
  kind: 'ceiling' | 'floor';
  peText: string;
  pcText: string;
  qLowText: string;
  qHighText: string;
}): string {
  const { title, kind, peText, pcText, qLowText, qHighText } = params;
  const w = 430;
  const h = 265;
  // Axes: x [82..370], y [48..208]
  // D: (110, 68) -> (330, 194)
  // S: (110, 194) -> (330, 68)
  // E: (220, 131)
  const isCeiling = kind === 'ceiling';
  const lineY = isCeiling ? 162 : 100;
  const xLeft = 166;
  const xRight = 274;
  const lineColor = isCeiling ? '#DC2626' : '#059669';
  const policyLabel = isCeiling ? 'เพดานราคา (Price Ceiling)' : 'ราคาขั้นต่ำ (Price Floor)';
  const gapLabel = isCeiling ? 'ช่วง AB (อุปสงค์ส่วนเกิน)' : 'ช่วง AB (อุปทานส่วนเกิน)';
  const leftQTag = isCeiling ? `Qs=${qLowText}` : `Qd=${qLowText}`;
  const rightQTag = isCeiling ? `Qd=${qHighText}` : `Qs=${qHighText}`;

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="24" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">${title}</text>` +
    // Axes
    `<line x1="82" y1="208" x2="386" y2="208" stroke="#1E293B" stroke-width="2"/>` +
    `<line x1="82" y1="208" x2="82" y2="44" stroke="#1E293B" stroke-width="2"/>` +
    `<polygon points="390,208 382,204 382,212" fill="#1E293B"/>` +
    `<polygon points="82,40 78,48 86,48" fill="#1E293B"/>` +
    `<text x="74" y="46" text-anchor="end" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1E293B">ราคา (P)</text>` +
    `<text x="386" y="226" text-anchor="end" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1E293B">ปริมาณ (Q)</text>` +
    // Curves
    `<line x1="110" y1="68" x2="330" y2="194" stroke="#1D4ED8" stroke-width="2.4"/>` +
    `<text x="335" y="197" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#1D4ED8">D</text>` +
    `<line x1="110" y1="194" x2="330" y2="68" stroke="#EA580C" stroke-width="2.4"/>` +
    `<text x="335" y="72" font-family="${FONT_EN}" font-size="11.5" font-weight="700" fill="#EA580C">S</text>` +
    // Equilibrium
    `<line x1="82" y1="131" x2="220" y2="131" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4 3"/>` +
    `<circle cx="220" cy="131" r="4" fill="#0F172A"/>` +
    `<text x="228" y="128" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="#0F172A">E</text>` +
    `<text x="74" y="135" text-anchor="end" font-family="${FONT_EN}" font-size="10" font-weight="600" fill="#334155">${peText}</text>` +
    // Policy line
    `<line x1="82" y1="${lineY}" x2="344" y2="${lineY}" stroke="${lineColor}" stroke-width="2.2" stroke-dasharray="6 3"/>` +
    `<text x="74" y="${lineY + 4}" text-anchor="end" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="${lineColor}">${pcText}</text>` +
    `<text x="348" y="${lineY + 4}" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="${lineColor}">${isCeiling ? 'Pc' : 'Pf'}</text>` +
    // A and B points
    `<line x1="${xLeft}" y1="${lineY}" x2="${xLeft}" y2="208" stroke="${lineColor}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
    `<line x1="${xRight}" y1="${lineY}" x2="${xRight}" y2="208" stroke="${lineColor}" stroke-width="1.2" stroke-dasharray="3 3"/>` +
    `<circle cx="${xLeft}" cy="${lineY}" r="4" fill="${lineColor}"/>` +
    `<circle cx="${xRight}" cy="${lineY}" r="4" fill="${lineColor}"/>` +
    `<text x="${xLeft - 12}" y="${lineY - 6}" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="${lineColor}">A</text>` +
    `<text x="${xRight + 6}" y="${lineY - 6}" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="${lineColor}">B</text>` +
    `<text x="${xLeft}" y="224" text-anchor="middle" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#334155">${leftQTag}</text>` +
    `<text x="${xRight}" y="224" text-anchor="middle" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#334155">${rightQTag}</text>` +
    // Gap highlight bar
    `<line x1="${xLeft + 5}" y1="${lineY + (isCeiling ? 14 : -14)}" x2="${xRight - 5}" y2="${lineY + (isCeiling ? 14 : -14)}" stroke="${lineColor}" stroke-width="2"/>` +
    `<text x="220" y="${lineY + (isCeiling ? 28 : -20)}" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="${lineColor}">${gapLabel}</text>` +
    `<text x="82" y="250" font-family="${FONT_TH}" font-size="10" fill="#475569">มาตรการรัฐ: ${policyLabel}</text>` +
    `</svg>`
  );
}

/**
 * Production Possibility Frontier (PPF) diagram showing efficiency points A, B, C, D.
 */
export function renderPpfCurveSvg(): string {
  const w = 420;
  const h = 255;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="24" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">เส้นความเป็นไปได้ในการผลิต (PPF)</text>` +
    // Axes
    `<line x1="78" y1="208" x2="365" y2="208" stroke="#1E293B" stroke-width="2"/>` +
    `<line x1="78" y1="208" x2="78" y2="48" stroke="#1E293B" stroke-width="2"/>` +
    `<polygon points="369,208 361,204 361,212" fill="#1E293B"/>` +
    `<polygon points="78,44 74,52 82,52" fill="#1E293B"/>` +
    `<text x="72" y="48" text-anchor="end" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#1E293B">สินค้าเกษตร</text>` +
    `<text x="364" y="226" text-anchor="end" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#1E293B">สินค้าอุตสาหกรรม</text>` +
    // Concave PPF arc
    `<path d="M 78 72 Q 260 76 312 208" fill="none" stroke="#2563EB" stroke-width="3"/>` +
    `<text x="322" y="198" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#2563EB">PPF</text>` +
    // Points A, B (on curve), C (inside), D (outside)
    `<circle cx="152" cy="86" r="5" fill="#0F766E"/>` +
    `<text x="152" y="74" text-anchor="middle" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#0F766E">A</text>` +
    `<circle cx="250" cy="130" r="5" fill="#0F766E"/>` +
    `<text x="262" y="128" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#0F766E">B</text>` +
    `<circle cx="158" cy="158" r="5" fill="#D97706"/>` +
    `<text x="170" y="162" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#D97706">C</text>` +
    `<circle cx="298" cy="82" r="5" fill="#DC2626"/>` +
    `<text x="310" y="86" font-family="${FONT_EN}" font-size="11" font-weight="700" fill="#DC2626">D</text>` +
    // Legend
    `<text x="78" y="244" font-family="${FONT_TH}" font-size="9.5" fill="#475569">จุด A, B อยู่บนเส้น PPF • จุด C อยู่ด้านในเส้น • จุด D อยู่ด้านนอกเส้น</text>` +
    `</svg>`
  );
}

/**
 * Business Cycle diagram (Expansion, Peak, Contraction, Trough).
 */
export function renderBusinessCycleSvg(): string {
  const w = 440;
  const h = 250;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="24" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">วัฏจักรเศรษฐกิจ (Business Cycle)</text>` +
    // Axes
    `<line x1="58" y1="205" x2="404" y2="205" stroke="#1E293B" stroke-width="2"/>` +
    `<line x1="58" y1="205" x2="58" y2="48" stroke="#1E293B" stroke-width="2"/>` +
    `<text x="52" y="54" text-anchor="end" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#1E293B">GDP</text>` +
    `<text x="404" y="223" text-anchor="end" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#1E293B">เวลา</text>` +
    // Trend line
    `<line x1="68" y1="162" x2="392" y2="96" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="5 4"/>` +
    `<text x="394" y="92" text-anchor="end" font-family="${FONT_TH}" font-size="9" fill="#64748B">แนวโน้มระยะยาว</text>` +
    // Wave
    `<path d="M 72 178 C 106 168, 128 76, 168 76 C 208 76, 232 178, 274 178 C 316 178, 342 68, 382 68" fill="none" stroke="#EA580C" stroke-width="3"/>` +
    // Markers A (Expansion), B (Peak), C (Contraction), D (Trough)
    `<circle cx="118" cy="126" r="4.5" fill="#2563EB"/>` +
    `<text x="106" y="122" text-anchor="end" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#2563EB">ระยะ A</text>` +
    `<circle cx="168" cy="76" r="4.5" fill="#DC2626"/>` +
    `<text x="168" y="62" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#DC2626">จุด B</text>` +
    `<circle cx="222" cy="128" r="4.5" fill="#7C3AED"/>` +
    `<text x="234" y="124" text-anchor="start" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#7C3AED">ระยะ C</text>` +
    `<circle cx="274" cy="178" r="4.5" fill="#0F766E"/>` +
    `<text x="274" y="196" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#0F766E">จุด D</text>` +
    `<text x="58" y="238" font-family="${FONT_TH}" font-size="9.5" fill="#475569">สังเกตทิศทาง GDP ที่แท้จริงเทียบกับเส้นแนวโน้มการเติบโตระยะยาว</text>` +
    `</svg>`
  );
}

/**
 * Orographic rainfall and Rain Shadow cross-section diagram.
 */
export function renderRainShadowSvg(): string {
  const w = 450;
  const h = 250;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">แผนภาพกลไกฝนภูเขา (Orographic Rain) และเขตเงาฝน</text>` +
    // Sea on left
    `<rect x="20" y="182" width="96" height="36" fill="#BAE6FD" stroke="#0284C7" stroke-width="1.2"/>` +
    `<text x="68" y="204" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#0369A1">มหาสมุทร</text>` +
    // Land & mountain profile
    `<polygon points="116,218 116,182 162,174 236,88 308,176 430,182 430,218" fill="#D6D3D1" stroke="#57534E" stroke-width="1.8"/>` +
    // Rain cloud on windward side
    `<ellipse cx="164" cy="76" rx="34" ry="15" fill="#94A3B8"/>` +
    `<ellipse cx="192" cy="72" rx="28" ry="14" fill="#94A3B8"/>` +
    // Rain streaks
    `<line x1="152" y1="94" x2="146" y2="118" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="4 3"/>` +
    `<line x1="168" y1="94" x2="162" y2="122" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="4 3"/>` +
    `<line x1="184" y1="92" x2="178" y2="116" stroke="#0284C7" stroke-width="1.8" stroke-dasharray="4 3"/>` +
    // Rising moist air arrow
    `<path d="M 60 162 Q 112 152, 152 126" fill="none" stroke="#0369A1" stroke-width="2.4"/>` +
    `<polygon points="156,123 146,124 152,131" fill="#0369A1"/>` +
    `<text x="72" y="142" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#0369A1">ลมชื้นพัดเข้า</text>` +
    // Descending dry warm air arrow
    `<path d="M 262 96 Q 318 118, 356 154" fill="none" stroke="#DC2626" stroke-width="2.4" stroke-dasharray="5 3"/>` +
    `<polygon points="360,158 356,149 350,154" fill="#DC2626"/>` +
    `<text x="358" y="114" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#B91C1C">ลมแห้งและอุ่นลง</text>` +
    // Zone markers
    `<circle cx="152" cy="176" r="5" fill="#0284C7"/>` +
    `<text x="152" y="198" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#0F172A">พื้นที่ X</text>` +
    `<circle cx="352" cy="180" r="5" fill="#DC2626"/>` +
    `<text x="352" y="200" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#0F172A">พื้นที่ Y</text>` +
    `<text x="236" y="78" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#44403C">สันเขาสูง</text>` +
    `<text x="225" y="238" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#475569">เทียบลักษณะความชื้นและปริมาณฝนระหว่างพื้นที่ X (ด้านรับลม) กับพื้นที่ Y (ด้านหลังเขา)</text>` +
    `</svg>`
  );
}

/**
 * Topographic Contour Map showing steep slope vs gentle slope and a river valley.
 */
export function renderContourMapSvg(): string {
  const w = 430;
  const h = 260;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">แผนที่เส้นชั้นความสูง (Contour Interval = 100 เมตร)</text>` +
    `<rect x="28" y="36" width="374" height="190" rx="8" fill="#FEFCE8" stroke="#CA8A04" stroke-width="1.4"/>` +
    // Concentric contour loops: steep on left (close lines), gentle on right (wide lines)
    `<path d="M 92 132 C 92 64, 340 58, 368 128 C 382 178, 310 210, 198 210 C 122 210, 92 184, 92 132 Z" fill="none" stroke="#92400E" stroke-width="1.6"/>` +
    `<path d="M 106 132 C 106 78, 304 76, 326 128 C 338 168, 280 194, 194 194 C 132 194, 106 174, 106 132 Z" fill="none" stroke="#92400E" stroke-width="1.6"/>` +
    `<path d="M 120 132 C 120 92, 266 92, 282 130 C 292 158, 248 178, 190 178 C 142 178, 120 162, 120 132 Z" fill="none" stroke="#92400E" stroke-width="1.6"/>` +
    `<path d="M 136 132 C 136 106, 224 108, 236 132 C 244 150, 214 162, 184 162 C 152 162, 136 150, 136 132 Z" fill="none" stroke="#92400E" stroke-width="1.8"/>` +
    // Elevation labels
    `<text x="358" y="100" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#78350F">100</text>` +
    `<text x="314" y="104" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#78350F">200</text>` +
    `<text x="272" y="110" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#78350F">300</text>` +
    `<text x="226" y="118" font-family="${FONT_EN}" font-size="9.5" font-weight="700" fill="#78350F">400</text>` +
    // Peak X
    `<polygon points="184,126 190,137 178,137" fill="#DC2626"/>` +
    `<text x="184" y="150" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#DC2626">ยอดเขา (440 m)</text>` +
    // Point A (steep west side) and Point B (gentle east side)
    `<circle cx="112" cy="132" r="4.5" fill="#2563EB"/>` +
    `<text x="64" y="136" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1D4ED8">จุด A</text>` +
    `<line x1="88" y1="132" x2="105" y2="132" stroke="#2563EB" stroke-width="1.4"/>` +
    `<circle cx="318" cy="154" r="4.5" fill="#059669"/>` +
    `<text x="334" y="158" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#047857">จุด B</text>` +
    // North arrow
    `<line x1="382" y1="74" x2="382" y2="48" stroke="#0F172A" stroke-width="1.8"/>` +
    `<polygon points="382,44 378,52 386,52" fill="#0F172A"/>` +
    `<text x="382" y="86" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="#0F172A">N</text>` +
    `<text x="${w / 2}" y="246" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#475569">ตัวเลขบนเส้นแสดงความสูงเป็นเมตรเหนือระดับน้ำทะเลปานกลาง (รทก.)</text>` +
    `</svg>`
  );
}

/**
 * World Longitude & Time Zone ruler diagram.
 */
export function renderTimeZoneSvg(): string {
  const w = 450;
  const h = 230;
  const markers: Array<{ x: number; lon: string; utc: string; place: string; highlight?: string }> =
    [
      { x: 56, lon: '75°W', utc: 'UTC-5', place: 'นิวยอร์ก' },
      { x: 152, lon: '0°', utc: 'UTC+0', place: 'ลอนดอน', highlight: '#2563EB' },
      { x: 288, lon: '105°E', utc: 'UTC+7', place: 'กรุงเทพฯ', highlight: '#EA580C' },
      { x: 356, lon: '135°E', utc: 'UTC+9', place: 'โตเกียว', highlight: '#059669' },
    ];

  const ticks = markers
    .map((m) => {
      const col = m.highlight ?? '#334155';
      return (
        `<line x1="${m.x}" y1="74" x2="${m.x}" y2="146" stroke="${col}" stroke-width="${m.highlight ? 2.4 : 1.6}" stroke-dasharray="${m.lon === '0°' ? 'none' : '4 3'}"/>` +
        `<circle cx="${m.x}" cy="110" r="4.5" fill="${col}"/>` +
        `<text x="${m.x}" y="66" text-anchor="middle" font-family="${FONT_EN}" font-size="10.5" font-weight="700" fill="${col}">${m.lon}</text>` +
        `<text x="${m.x}" y="164" text-anchor="middle" font-family="${FONT_EN}" font-size="10" font-weight="700" fill="${col}">${m.utc}</text>` +
        `<text x="${m.x}" y="182" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="600" fill="#0F172A">${m.place}</text>`
      );
    })
    .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="24" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">แผนภาพเส้นเมริเดียนและเขตเวลามาตรฐานโลก (15° = 1 ชั่วโมง)</text>` +
    `<text x="72" y="46" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#475569">← ซีกโลกตะวันตก (เวลาช้ากว่า)</text>` +
    `<text x="348" y="46" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#475569">ซีกโลกตะวันออก (เวลาเร็วกว่า) →</text>` +
    `<line x1="28" y1="110" x2="422" y2="110" stroke="#1E293B" stroke-width="2.2"/>` +
    ticks +
    `<text x="${w / 2}" y="212" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#64748B">โลกหมุนรอบตัวเองจากตะวันตกไปตะวันออก (360° ใน 24 ชั่วโมง)</text>` +
    `</svg>`
  );
}

/**
 * Plate tectonics subduction zone cross-section.
 */
export function renderPlateBoundarySvg(): string {
  const w = 450;
  const h = 250;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">ภาคตัดขวางแนวแผ่นเปลือกโลกเคลื่อนที่เข้าหากัน</text>` +
    // Asthenosphere / mantle background
    `<rect x="20" y="138" width="410" height="84" rx="6" fill="#FED7AA"/>` +
    `<text x="78" y="206" font-family="${FONT_TH}" font-size="10" font-weight="700" fill="#9A3412">ชั้นฐานธรณีภาค (แมกมา)</text>` +
    // Ocean water
    `<rect x="20" y="92" width="182" height="32" fill="#BAE6FD"/>` +
    `<text x="86" y="112" text-anchor="middle" font-family="${FONT_TH}" font-size="10" font-weight="600" fill="#0369A1">มหาสมุทร</text>` +
    // Oceanic plate subducting
    `<polygon points="20,124 196,124 302,212 276,222 184,146 20,146" fill="#475569" stroke="#1E293B" stroke-width="1.5"/>` +
    `<text x="96" y="139" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#F8FAFC">แผ่นมหาสมุทร</text>` +
    // Continental plate
    `<polygon points="196,124 222,102 308,102 328,68 352,102 430,102 430,152 214,152" fill="#D6D3D1" stroke="#57534E" stroke-width="1.6"/>` +
    `<text x="358" y="134" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="700" fill="#1E293B">แผ่นทวีป</text>` +
    // Magma plume rising to volcano
    `<path d="M 278 188 Q 314 156, 328 74" fill="none" stroke="#DC2626" stroke-width="3" stroke-dasharray="5 3"/>` +
    `<polygon points="328,68 323,78 333,78" fill="#DC2626"/>` +
    // Trench marker X and Volcanic arc marker Y
    `<line x1="196" y1="84" x2="196" y2="118" stroke="#1D4ED8" stroke-width="1.5"/>` +
    `<text x="196" y="76" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#1D4ED8">บริเวณ X</text>` +
    `<text x="328" y="56" text-anchor="middle" font-family="${FONT_TH}" font-size="10.5" font-weight="700" fill="#DC2626">แนวภูเขาไฟ (Y)</text>` +
    // Motion arrows
    `<line x1="48" y1="158" x2="96" y2="158" stroke="#0F172A" stroke-width="2"/>` +
    `<polygon points="102,158 94,154 94,162" fill="#0F172A"/>` +
    `<line x1="406" y1="90" x2="364" y2="90" stroke="#0F172A" stroke-width="2"/>` +
    `<polygon points="358,90 366,86 366,94" fill="#0F172A"/>` +
    `<text x="${w / 2}" y="239" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#475569">แผ่นมหาสมุทรมีความหนาแน่นสูงกว่าจึงมุดตัวลงใต้แผ่นทวีป</text>` +
    `</svg>`
  );
}

/**
 * Population Pyramid comparison diagram (Expansive vs Constrictive / Aging).
 */
export function renderPopulationPyramidSvg(): string {
  const w = 440;
  const h = 250;
  // Left pyramid (Country A: expansive / wide base), Right pyramid (Country B: constrictive / narrow base, wide middle-top)
  const drawHalfBars = (cx: number, widths: number[], colorL: string, colorR: string) =>
    widths
      .map((bw, idx) => {
        const y = 64 + idx * 24;
        return (
          `<rect x="${cx - bw}" y="${y}" width="${bw}" height="18" rx="2" fill="${colorL}" stroke="#1E293B" stroke-width="0.8"/>` +
          `<rect x="${cx}" y="${y}" width="${bw}" height="18" rx="2" fill="${colorR}" stroke="#1E293B" stroke-width="0.8"/>`
        );
      })
      .join('');

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">` +
    `<rect width="${w}" height="${h}" rx="12" fill="#F8FAFC"/>` +
    `<text x="${w / 2}" y="22" text-anchor="middle" font-family="${FONT_TH}" font-size="12.5" font-weight="700" fill="#0F172A">เปรียบเทียบพีระมิดประชากรของประเทศ ก และประเทศ ข</text>` +
    `<text x="116" y="48" text-anchor="middle" font-family="${FONT_TH}" font-size="11" font-weight="700" fill="#1D4ED8">ประเทศ ก</text>` +
    `<text x="328" y="48" text-anchor="middle" font-family="${FONT_TH}" font-size="11" font-weight="700" fill="#0F766E">ประเทศ ข</text>` +
    // Center labels for age bands
    `<text x="222" y="77" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#475569">65+ ปี</text>` +
    `<text x="222" y="101" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#475569">45–64 ปี</text>` +
    `<text x="222" y="125" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#475569">25–44 ปี</text>` +
    `<text x="222" y="149" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#475569">15–24 ปี</text>` +
    `<text x="222" y="173" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" font-weight="600" fill="#475569">0–14 ปี</text>` +
    drawHalfBars(116, [12, 24, 40, 56, 72], '#60A5FA', '#F472B6') +
    drawHalfBars(328, [44, 62, 56, 38, 28], '#2DD4BF', '#FB923C') +
    // Male / Female labels
    `<text x="80" y="205" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#334155">ชาย</text>` +
    `<text x="152" y="205" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#334155">หญิง</text>` +
    `<text x="292" y="205" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#334155">ชาย</text>` +
    `<text x="364" y="205" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#334155">หญิง</text>` +
    `<text x="${w / 2}" y="234" text-anchor="middle" font-family="${FONT_TH}" font-size="9.5" fill="#64748B">ความกว้างของแท่งแสดงสัดส่วนประชากรในแต่ละกลุ่มอายุ (%)</text>` +
    `</svg>`
  );
}
