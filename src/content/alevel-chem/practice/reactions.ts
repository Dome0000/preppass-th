import type { Question } from '../../../lib/schema';
import {
  renderGalvanicCellSvg,
  renderReactionCoordinateSvg,
  renderTitrationCurveSvg,
} from '../svg';

export const practiceReactions: Question[] = [
  {
    id: 'alevel-chem-p-rxn-001',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'การดุลสมการเคมีและอัตราส่วนโมล',
    subtopic: 'chemical-reactions-change',
    difficulty: 2,
    type: 'mcq',
    stem: 'พิจารณาสมการการถลุงเหล็กที่ยังไม่ดุล: $a\\text{Fe}_2\\text{O}_3(s) + b\\text{CO}(g) \\rightarrow c\\text{Fe}(l) + d\\text{CO}_2(g)$ เมื่อดุลสมการด้วยเลขจำนวนเต็มอย่างต่ำที่สุด หากใช้ $\\text{Fe}_2\\text{O}_3$ จำนวน $0.50\\ \\text{mol}$ ทำปฏิกิริยากับ $\\text{CO}$ มากเกินพอ จะเกิดแก๊ส $\\text{CO}_2$ กี่โมล',
    choices: [
      {
        id: 'A',
        text: '$0.50\\ \\text{mol}$',
      },
      {
        id: 'B',
        text: '$1.00\\ \\text{mol}$',
      },
      {
        id: 'C',
        text: '$1.50\\ \\text{mol}$',
      },
      {
        id: 'D',
        text: '$2.00\\ \\text{mol}$',
      },
      {
        id: 'E',
        text: '$3.00\\ \\text{mol}$',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'สมการที่ดุลแล้วคือ $\\text{Fe}_2\\text{O}_3(s) + 3\\text{CO}(g) \\rightarrow 2\\text{Fe}(l) + 3\\text{CO}_2(g)$ (อัตราส่วน $a:b:c:d = 1:3:2:3$) ดังนั้นเมื่อใช้ $\\text{Fe}_2\\text{O}_3$ จำนวน $0.50\\ \\text{mol}$ จะเกิด $\\text{CO}_2 = 3 \\times 0.50 = 1.50\\ \\text{mol}$',
      distractors: {
        A: 'ใช้อัตราส่วน $1:1$ โดยไม่ได้ดุลสมการก่อน',
        B: 'เป็นจำนวนโมลของเหล็ก $\\text{Fe}$ ที่เกิดขึ้น ($2 \\times 0.50 = 1.00\\ \\text{mol}$) ไม่ใช่ $\\text{CO}_2$',
        C: 'ถูกต้อง — $3 \\times 0.50 = 1.50\\ \\text{mol}$',
        D: 'ดุลสัมประสิทธิ์ของ $\\text{CO}_2$ ผิดพลาด',
        E: 'ลืมคูณด้วย $0.50\\ \\text{mol}$ (ตอบเลขสัมประสิทธิ์โดยตรง)',
      },
    },
    tips: [
      'ในปฏิกิริยา $\\text{CO} \\rightarrow \\text{CO}_2$ โมเลกุล $\\text{CO}$ แต่ละตัวรับ $\\text{O}$ เพิ่ม $1$ อะตอม ดังนั้น $\\text{Fe}_2\\text{O}_3$ ที่มี $3\\ \\text{O}$ จึงต้องใช้ $3\\text{CO}$ และได้ $3\\text{CO}_2$ ทันที',
    ],
    tags: ['stoichiometry', 'balancing'],
    estimatedSeconds: 65,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-002',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'สมดุลเคมีและหลักเลอชาเตอลิเอ',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'mcq',
    stem: 'พิจารณาปฏิกิริยาสมดุลในภาชนะปิด: $\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)$ โดย $\\Delta H = -92\\ \\text{kJ}$ หากลดปริมาตรภาชนะลงที่อุณหภูมิคงที่ (เพิ่มความดันรวม) ระบบจะปรับตัวอย่างไร',
    choices: [
      {
        id: 'A',
        text: 'สมดุลเลื่อนไปข้างหน้า ทำให้ปริมาณ $\\text{NH}_3(g)$ เพิ่มขึ้น',
      },
      {
        id: 'B',
        text: 'สมดุลเลื่อนย้อนกลับ ทำให้ปริมาณ $\\text{N}_2(g)$ และ $\\text{H}_2(g)$ เพิ่มขึ้น',
      },
      {
        id: 'C',
        text: 'สมดุลไม่เปลี่ยนแปลงเพราะค่าคงที่สมดุล $K_c$ ไม่เปลี่ยน',
      },
      {
        id: 'D',
        text: 'ค่าคงที่สมดุล $K_c$ เพิ่มขึ้นเป็นสองเท่าทันที',
      },
      {
        id: 'E',
        text: 'ปฏิกิริยาหยุดลงอย่างสมบูรณ์',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'ฝั่งสารตั้งต้นมีแก๊ส $1 + 3 = 4\\ \\text{mol}$ ฝั่งผลิตภัณฑ์มีแก๊ส $2\\ \\text{mol}$ เมื่อลดปริมาตร (เพิ่มความดัน) สมดุลจะเลื่อนไปฝั่งจำนวนโมลแก๊สน้อยกว่า คือไปข้างหน้า จึงได้ $\\text{NH}_3$ เพิ่มขึ้น (โดย $K_c$ คงที่เพราะอุณหภูมิคงที่)',
      distractors: {
        A: 'ถูกต้อง — เลื่อนไปฝั่ง $2$ โมล เพื่อลดความดันในระบบ',
        B: 'ฝั่งย้อนกลับมีแก๊ส $4$ โมล ซึ่งจะยิ่งเพิ่มความดัน',
        C: 'แม้ $K_c$ ไม่เปลี่ยน แต่ตำแหน่งสมดุลเลื่อนเมื่อความเข้มข้น/ความดันเปลี่ยน',
        D: 'ค่า $K_c$ ขึ้นกับอุณหภูมิเท่านั้น ไม่เปลี่ยนตามความดัน',
        E: 'สมดุลพลวัตไม่เคยหยุดปฏิกิริยา แต่อัตราไปข้างหน้ากับย้อนกลับจะกลับมาเท่ากันใหม่',
      },
    },
    tips: ['เพิ่มความดัน (ลดปริมาตร) → ไปฝั่งโมลแก๊สน้อยกว่า; ค่า $K$ เปลี่ยนเมื่อ "อุณหภูมิ" เปลี่ยนเท่านั้น'],
    tags: ['equilibrium', 'le-chatelier'],
    estimatedSeconds: 70,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-003',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'แผนภาพพลังงานและตัวเร่งปฏิกิริยา',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'จากแผนภาพพลังงานของปฏิกิริยาดังภาพ (เส้นทาง A คือไม่มีตัวเร่ง และเส้นทาง B คือเติมตัวเร่งปฏิกิริยา) ข้อใดกล่าว **ถูกต้อง** เกี่ยวกับปฏิกิริยานี้',
    figureSvg: renderReactionCoordinateSvg({
      reactantEnergy: 40,
      peakEnergy: 120,
      catalyzedPeakEnergy: 90,
      productEnergy: 15,
      yMin: 0,
      yMax: 140,
    }),
    figureAltTh:
      'แผนภาพพลังงานปฏิกิริยา สารตั้งต้นอยู่ที่ 40 kJ/mol ยอดเส้นทาง A อยู่ที่ 120 kJ/mol ยอดเส้นทาง B (มีตัวเร่ง) อยู่ที่ 90 kJ/mol และผลิตภัณฑ์อยู่ที่ 15 kJ/mol',
    choices: [
      {
        id: 'A',
        text: 'เป็นปฏิกิริยาดูดความร้อน มี $\\Delta H = +25\\ \\text{kJ/mol}$',
      },
      {
        id: 'B',
        text: 'ตัวเร่งปฏิกิริยาลดค่าพลังงานก่อกัมมันต์ไปข้างหน้าลง $30\\ \\text{kJ/mol}$ โดย $\\Delta H = -25\\ \\text{kJ/mol}$ คงเดิม',
      },
      {
        id: 'C',
        text: 'ตัวเร่งปฏิกิริยาทำให้ค่า $\\Delta H$ เปลี่ยนจาก $-25\\ \\text{kJ/mol}$ เป็น $-55\\ \\text{kJ/mol}$',
      },
      {
        id: 'D',
        text: 'พลังงานก่อกัมมันต์ของปฏิกิริยาย้อนกลับในเส้นทาง A เท่ากับ $80\\ \\text{kJ/mol}$',
      },
      {
        id: 'E',
        text: 'พลังงานก่อกัมมันต์ของปฏิกิริยาไปข้างหน้าในเส้นทาง B เท่ากับ $90\\ \\text{kJ/mol}$',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'พลังงานผลิตภัณฑ์ ($15$) ต่ำกว่าสารตั้งต้น ($40$) จึงเป็นปฏิกิริยาคายความร้อน $\\Delta H = 15 - 40 = -25\\ \\text{kJ/mol}$; พลังงานก่อกัมมันต์ไปข้างหน้าแบบไม่มีตัวเร่ง $E_{a,\\text{A}} = 120 - 40 = 80\\ \\text{kJ/mol}$ และแบบมีตัวเร่ง $E_{a,\\text{B}} = 90 - 40 = 50\\ \\text{kJ/mol}$ ลดลง $80 - 50 = 30\\ \\text{kJ/mol}$ โดยตัวเร่งไม่เปลี่ยน $\\Delta H$',
      distractors: {
        A: 'ผลิตภัณฑ์พลังงานต่ำกว่าสารตั้งต้น จึงเป็นปฏิกิริยาคายความร้อน ($\\Delta H < 0$)',
        B: 'ถูกต้อง — ลด $E_a$ จาก $80$ เหลือ $50\\ \\text{kJ/mol}$ (ลดลง $30$) และ $\\Delta H = -25\\ \\text{kJ/mol}$ คงเดิม',
        C: 'ตัวเร่งปฏิกิริยาเปลี่ยนเฉพาะ $E_a$ ไม่เคยเปลี่ยน $\\Delta H$',
        D: '$E_a$ ย้อนกลับของเส้นทาง A คือ $120 - 15 = 105\\ \\text{kJ/mol}$ ไม่ใช่ $80$',
        E: '$90\\ \\text{kJ/mol}$ คือระดับพลังงานยอดกราฟ ไม่ใช่ผลต่าง $E_a = 90 - 40 = 50\\ \\text{kJ/mol}$',
      },
    },
    tips: [
      '$E_{a,\\text{ไปข้างหน้า}} = E_{\\text{ยอด}} - E_{\\text{สารตั้งต้น}}$, $E_{a,\\text{ย้อนกลับ}} = E_{\\text{ยอด}} - E_{\\text{ผลิตภัณฑ์}}$ และ $\\Delta H = E_{\\text{ผลิตภัณฑ์}} - E_{\\text{สารตั้งต้น}}$',
    ],
    tags: ['kinetics', 'activation-energy', 'catalyst'],
    estimatedSeconds: 85,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-004',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'กรด-เบสและค่า pH',
    subtopic: 'chemical-reactions-change',
    difficulty: 2,
    type: 'mcq',
    stem: 'สารละลายกรดแก่ $\\text{HCl}$ เข้มข้น $0.01\\ \\text{M}$ ที่อุณหภูมิ $25^\\circ\\text{C}$ มีค่า $\\text{pH}$ เท่ากับข้อใด',
    choices: [
      {
        id: 'A',
        text: '$1.0$',
      },
      {
        id: 'B',
        text: '$2.0$',
      },
      {
        id: 'C',
        text: '$3.0$',
      },
      {
        id: 'D',
        text: '$7.0$',
      },
      {
        id: 'E',
        text: '$12.0$',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        '$\\text{HCl}$ เป็นกรดแก่แตกตัว $100\\%$ จึงได้ $[\\text{H}_3\\text{O}^+] = 0.01 = 10^{-2}\\ \\text{M}$ ดังนั้น $\\text{pH} = -\\log(10^{-2}) = 2.0$',
      distractors: {
        A: 'เป็นค่า $\\text{pH}$ ของ $0.1\\ \\text{M}\\ \\text{HCl}$',
        B: 'ถูกต้อง — $-\\log(10^{-2}) = 2.0$',
        C: 'เป็นค่า $\\text{pH}$ ของ $0.001\\ \\text{M}\\ \\text{HCl}$',
        D: 'เป็นค่า $\\text{pH}$ ของน้ำบริสุทธิ์',
        E: 'เป็นค่า $\\text{pOH}$ ไม่ใช่ $\\text{pH}$',
      },
    },
    tips: [
      'เช็กเสมอว่าโจทย์ถาม $\\text{pH}$ หรือ $\\text{pOH}$ โดย $\\text{pH} + \\text{pOH} = 14$ ที่ $25^\\circ\\text{C}$',
    ],
    tags: ['acid-base', 'ph'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-005',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'ทฤษฎีกรด-เบสเบรินสเตด-ลาวรีและคู่กรด-เบส',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'mcq',
    stem: 'พิจารณาสมดุลกรด-เบสต่อไปนี้: $\\text{NH}_4^+(aq) + \\text{CO}_3^{2-}(aq) \\rightleftharpoons \\text{NH}_3(aq) + \\text{HCO}_3^-(aq)$ ตามทฤษฎีของเบรินสเตด-ลาวรี ข้อใดระบุคู่กรด-เบส (กรด / คู่เบส) ได้ถูกต้อง',
    choices: [
      {
        id: 'A',
        text: '$\\text{NH}_4^+$ เป็นกรด และ $\\text{CO}_3^{2-}$ เป็นคู่เบสของ $\\text{NH}_4^+$',
      },
      {
        id: 'B',
        text: '$\\text{NH}_4^+$ และ $\\text{HCO}_3^-$ เป็นคู่กรด-เบสซึ่งกันและกัน',
      },
      {
        id: 'C',
        text: '$\\text{CO}_3^{2-}$ เป็นกรด มีคู่เบสคือ $\\text{HCO}_3^-$',
      },
      {
        id: 'D',
        text: '$\\text{NH}_3$ เป็นกรด มีคู่เบสคือ $\\text{NH}_4^+$',
      },
      {
        id: 'E',
        text: '$\\text{NH}_4^+$ เป็นกรด มีคู่เบสคือ $\\text{NH}_3$; และ $\\text{HCO}_3^-$ เป็นกรด มีคู่เบสคือ $\\text{CO}_3^{2-}$',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'ตามทฤษฎีเบรินสเตด-ลาวรี กรดคือผู้ให้โปรตอน ($\\text{H}^+$) และเบสคือผู้รับโปรตอน โดยคู่กรดจะมี $\\text{H}^+$ มากกว่าคู่เบส $1$ ตัวเสมอ: $\\text{NH}_4^+$ ให้ $\\text{H}^+$ กลายเป็น $\\text{NH}_3$ (คู่กรด-เบสคู่ที่ 1) และ $\\text{CO}_3^{2-}$ รับ $\\text{H}^+$ กลายเป็น $\\text{HCO}_3^-$ (ดังนั้น $\\text{HCO}_3^-$ คือกรดที่มีคู่เบสคือ $\\text{CO}_3^{2-}$)',
      distractors: {
        A: '$\\text{NH}_4^+$ กับ $\\text{CO}_3^{2-}$ ไม่ใช่คู่กรด-เบสกันเพราะสูตรต่างกันมากกว่า $1\\ \\text{H}^+$',
        B: 'ทั้งคู่เป็นผู้ให้โปรตอนในทิศทางตรงข้ามกัน ไม่ใช่คู่กรด-เบสกัน',
        C: '$\\text{CO}_3^{2-}$ ไม่มี $\\text{H}$ ให้ปล่อย จึงทำหน้าที่เป็นเบส ไม่ใช่กรด',
        D: 'สลับบทบาทกรดกับคู่เบส ($\\text{NH}_4^+$ มี $\\text{H}^+$ มากกว่า $\\text{NH}_3$)',
        E: 'ถูกต้อง — คู่กรด-เบสทั้งสองคู่คือ $\\text{NH}_4^+/\\text{NH}_3$ และ $\\text{HCO}_3^-/\\text{CO}_3^{2-}$',
      },
    },
    tips: [
      'คู่กรด-เบสต้องมีโครงสร้างหลักเหมือนกันและต่างกันแค่ $\\text{H}^+$ เพียง $1$ อะตอม (ตัวที่มี $\\text{H}$ มากกว่าคือกรด)',
    ],
    tags: ['acid-base', 'bronsted-lowry'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-006',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'ปฏิกิริยาไฮโดรลิซิสของเกลือ',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'mcq',
    stem: 'สารละลายเกลือเข้มข้น $0.10\\ \\text{M}$ ที่ $25^\\circ\\text{C}$ ในข้อใดมีค่า $\\text{pH}$ เรียงจาก **ต่ำไปสูง** (เป็นกรด $\\rightarrow$ เป็นกลาง $\\rightarrow$ เป็นเบส) ได้ถูกต้อง',
    choices: [
      {
        id: 'A',
        text: '$\\text{CH}_3\\text{COONa} < \\text{NaCl} < \\text{NH}_4\\text{Cl}$',
      },
      {
        id: 'B',
        text: '$\\text{NaCl} < \\text{NH}_4\\text{Cl} < \\text{CH}_3\\text{COONa}$',
      },
      {
        id: 'C',
        text: '$\\text{NH}_4\\text{Cl} < \\text{NaCl} < \\text{CH}_3\\text{COONa}$',
      },
      {
        id: 'D',
        text: '$\\text{NH}_4\\text{Cl} < \\text{CH}_3\\text{COONa} < \\text{NaCl}$',
      },
      {
        id: 'E',
        text: '$\\text{CH}_3\\text{COONa} < \\text{NH}_4\\text{Cl} < \\text{NaCl}$',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        '$\\text{NH}_4\\text{Cl}$ เป็นเกลือจากกรดแก่ ($\\text{HCl}$) + เบสอ่อน ($\\text{NH}_3$) โดย $\\text{NH}_4^+$ เกิดไฮโดรลิซิสให้ $\\text{H}_3\\text{O}^+$ จึงมี $\\text{pH} < 7$; $\\text{NaCl}$ มาจากกรดแก่ + เบสแก่ ไม่เกิดไฮโดรลิซิสจึงมี $\\text{pH} = 7$; ส่วน $\\text{CH}_3\\text{COONa}$ มาจากกรดอ่อน ($\\text{CH}_3\\text{COOH}$) + เบสแก่ ($\\text{NaOH}$) โดย $\\text{CH}_3\\text{COO}^-$ เกิดไฮโดรลิซิสให้ $\\text{OH}^-$ จึงมี $\\text{pH} > 7$',
      distractors: {
        A: 'เรียงลำดับสลับจากสูงไปต่ำ',
        B: 'สลับตำแหน่งเกลือกรดกับเกลือกลาง',
        C: 'ถูกต้อง — $\\text{NH}_4\\text{Cl}$ (กรด) $< \\text{NaCl}$ (กลาง) $< \\text{CH}_3\\text{COONa}$ (เบส)',
        D: 'จัด $\\text{CH}_3\\text{COONa}$ ต่ำกว่า $\\text{NaCl}$ ทั้งที่เป็นเกลือเบส',
        E: 'เรียงลำดับความเป็นกรด-เบสคลาดเคลื่อนทั้งหมด',
      },
    },
    tips: [
      'กฎลัดไฮโดรลิซิสเกลือ: "ตัวแก่ชนะ" — กรดแก่+เบสอ่อน = เกลือกรด ($\\text{pH}<7$), กรดอ่อน+เบสแก่ = เกลือเบส ($\\text{pH}>7$)',
    ],
    tags: ['acid-base', 'salt-hydrolysis'],
    estimatedSeconds: 65,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-007',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'สารละลายบัฟเฟอร์',
    subtopic: 'chemical-reactions-change',
    difficulty: 4,
    type: 'mcq',
    stem: 'สารละลายผสมในข้อใด **เป็นสารละลายบัฟเฟอร์** ที่มีค่า $\\text{pH}$ เท่ากับ $\\text{p}K_a$ ของกรดอ่อน $\\text{CH}_3\\text{COOH}$ พอดี (กำหนดปริมาตรผสมเท่ากันทุกคู่)',
    choices: [
      {
        id: 'A',
        text: '$0.20\\ \\text{M}\\ \\text{HCl}$ $50\\ \\text{mL}$ ผสมกับ $0.20\\ \\text{M}\\ \\text{NaCl}$ $50\\ \\text{mL}$',
      },
      {
        id: 'B',
        text: '$0.20\\ \\text{M}\\ \\text{CH}_3\\text{COOH}$ $50\\ \\text{mL}$ ผสมกับ $0.20\\ \\text{M}\\ \\text{NaOH}$ $50\\ \\text{mL}$',
      },
      {
        id: 'C',
        text: '$0.20\\ \\text{M}\\ \\text{CH}_3\\text{COOH}$ $50\\ \\text{mL}$ ผสมกับ $0.10\\ \\text{M}\\ \\text{NaOH}$ $50\\ \\text{mL}$',
      },
      {
        id: 'D',
        text: '$0.10\\ \\text{M}\\ \\text{CH}_3\\text{COOH}$ $50\\ \\text{mL}$ ผสมกับ $0.20\\ \\text{M}\\ \\text{NaOH}$ $50\\ \\text{mL}$',
      },
      {
        id: 'E',
        text: '$0.20\\ \\text{M}\\ \\text{CH}_3\\text{COOH}$ $50\\ \\text{mL}$ ผสมกับ $0.20\\ \\text{M}\\ \\text{HCl}$ $50\\ \\text{mL}$',
      },
    ],
    answer: 'C',
    explanation: {
      summary:
        'ตามสมการเฮนเดอร์สัน-ฮัสเซลบัลช์ $\\text{pH} = \\text{p}K_a + \\log\\frac{[\\text{A}^-]}{[\\text{HA}]}$ จะได้ $\\text{pH} = \\text{p}K_a$ เมื่อจำนวนโมลของ $\\text{CH}_3\\text{COOH}$ ที่เหลือเท่ากับโมลของ $\\text{CH}_3\\text{COO}^-$ ที่เกิดขึ้น ในตัวเลือก C: เริ่มต้นมี $\\text{CH}_3\\text{COOH} = 0.20 \\times 0.050 = 0.010\\ \\text{mol}$ และ $\\text{NaOH} = 0.10 \\times 0.050 = 0.005\\ \\text{mol}$ หลังสะเทินเหลือ $\\text{CH}_3\\text{COOH} = 0.005\\ \\text{mol}$ และเกิด $\\text{CH}_3\\text{COONa} = 0.005\\ \\text{mol}$ เท่ากันพอดีจึงเป็นบัฟเฟอร์ที่ $\\text{pH} = \\text{p}K_a$',
      distractors: {
        A: '$\\text{HCl}$ เป็นกรดแก่ ไม่สามารถเกิดระบบบัฟเฟอร์ได้',
        B: 'สะเทินกันหมดพอดี เหลือแต่เกลือ $\\text{CH}_3\\text{COONa}$ ไม่มีกรดอ่อนเหลือจึงไม่ใช่บัฟเฟอร์',
        C: 'ถูกต้อง — กรดอ่อนถูกสะเทินครึ่งหนึ่งพอดีได้ $n(\\text{HA}) = n(\\text{A}^-) = 0.005\\ \\text{mol}$',
        D: 'เบสแก่ $\\text{NaOH}$ มากเกินพอ เหลือเบสแก่ปนเกลือ ไม่ใช่บัฟเฟอร์',
        E: 'ผสมกรดอ่อนกับกรดแก่ ไม่มีคู่เบส $\\text{CH}_3\\text{COO}^-$ ในปริมาณที่เพียงพอ',
      },
    },
    tips: [
      'ผสม "กรดอ่อนมากเกินพอ + เบสแก่" จะได้บัฟเฟอร์ และเมื่อเบสแก่มีโมลเป็น "ครึ่งหนึ่ง" ของกรดอ่อนจะได้ $\\text{pH} = \\text{p}K_a$ ทันที',
    ],
    tags: ['acid-base', 'buffer', 'henderson-hasselbalch'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-008',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'กราฟการไทเทรตและการเลือกอินดิเคเตอร์',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'จากกราฟการไทเทรตสารละลายกรดอ่อนโมโนโปรติก $\\text{HA}$ ปริมาตร $25.0\\ \\text{mL}$ ด้วยสารละลาย $\\text{NaOH}$ มาตรฐานดังภาพ ข้อใดกล่าว **ถูกต้อง** เกี่ยวกับกราฟนี้และการเลือกอินดิเคเตอร์',
    figureSvg: renderTitrationCurveSvg({
      points: [
        [0, 2.9],
        [5, 4.1],
        [10, 4.6],
        [12.5, 4.8],
        [15, 5.0],
        [20, 5.4],
        [23, 6.0],
        [24.5, 6.9],
        [25, 8.7],
        [25.5, 10.6],
        [27, 11.6],
        [30, 12.1],
        [35, 12.4],
        [40, 12.6],
      ],
      vMax: 40,
      vTicks: [0, 10, 20, 25, 30, 40],
      eqPoint: { v: 25, pH: 8.7, label: 'จุดสมมูล (25 mL, pH 8.7)' },
      highlightPoint: { v: 12.5, pH: 4.8, label: 'ครึ่งสมมูล (12.5 mL, pH 4.8)' },
      xLabel: 'ปริมาตร NaOH ที่เติม (mL)',
      title: 'กราฟไทเทรตกรดอ่อน HA ด้วย NaOH',
    }),
    figureAltTh:
      'กราฟไทเทรตกรดอ่อน HA ด้วย NaOH เริ่มต้นที่ pH 2.9 จุดครึ่งสมมูลที่ 12.5 mL มี pH 4.8 และจุดสมมูลที่ 25 mL มี pH 8.7',
    choices: [
      {
        id: 'A',
        text: 'ค่า $\\text{p}K_a$ ของกรด $\\text{HA}$ ประมาณ $8.7$ และควรใช้เมทิลออเรนจ์ (ช่วง $\\text{pH}\\ 3.1\\text{–}4.4$)',
      },
      {
        id: 'B',
        text: 'ที่จุดสมมูลมี $\\text{pH} = 7.0$ เพราะเกิดเกลือที่เป็นกลาง',
      },
      {
        id: 'C',
        text: 'ค่า $\\text{p}K_a$ ของกรด $\\text{HA}$ ประมาณ $2.9$ และควรใช้โบรโมฟีนอลบลู (ช่วง $\\text{pH}\\ 3.0\\text{–}4.6$)',
      },
      {
        id: 'D',
        text: 'ค่า $\\text{p}K_a$ ของกรด $\\text{HA}$ ประมาณ $4.8$ และควรใช้ฟีนอล์ฟทาลีน (ช่วง $\\text{pH}\\ 8.3\\text{–}10.0$)',
      },
      {
        id: 'E',
        text: 'จุดครึ่งสมมูลอยู่ที่ปริมาตร $\\text{NaOH} = 25.0\\ \\text{mL}$',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ที่จุดครึ่งสมมูล ($V = \\frac{25.0}{2} = 12.5\\ \\text{mL}$) ความเข้มข้น $[\\text{HA}] = [\\text{A}^-]$ จึงได้ $\\text{pH} = \\text{p}K_a \\approx 4.8$ ส่วนที่จุดสมมูล ($V = 25.0\\ \\text{mL}$) เกลือ $\\text{NaA}$ เกิดไฮโดรลิซิสให้สารละลายเป็นเบส ($\\text{pH} = 8.7$) ดังนั้นควรเลือกอินดิเคเตอร์ที่เปลี่ยนสีในช่วง $\\text{pH}$ สูงกว่า $7$ เช่น ฟีนอล์ฟทาลีน ($8.3\\text{–}10.0$)',
      distractors: {
        A: '$8.7$ คือ $\\text{pH}$ ที่จุดสมมูลไม่ใช่ $\\text{p}K_a$ และเมทิลออเรนจ์เปลี่ยนสีเร็วเกินไปตั้งแต่ช่วงบัฟเฟอร์',
        B: 'กราฟแสดงชัดว่าจุดสมมูลมี $\\text{pH} = 8.7 > 7$ เพราะเป็นเกลือเบส',
        C: '$2.9$ คือ $\\text{pH}$ เริ่มต้นก่อนเติม $\\text{NaOH}$ ไม่ใช่ $\\text{p}K_a$',
        D: 'ถูกต้อง — $\\text{p}K_a \\approx 4.8$ (ที่จุดครึ่งสมมูล) และฟีนอล์ฟทาลีนเหมาะกับจุดสมมูล $\\text{pH}\\ 8.7$',
        E: '$25.0\\ \\text{mL}$ คือจุดสมมูล ไม่ใช่จุดครึ่งสมมูล',
      },
    },
    tips: [
      'อ่านกราฟไทเทรตกรดอ่อน+เบสแก่: จุดครึ่งสมมูลอ่าน $\\text{p}K_a$, จุดสมมูล ($\\text{pH} > 7$) เลือกฟีนอล์ฟทาลีน',
    ],
    tags: ['acid-base', 'titration-curve', 'indicator'],
    estimatedSeconds: 85,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-009',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'เลขออกซิเดชัน',
    subtopic: 'chemical-reactions-change',
    difficulty: 1,
    type: 'mcq',
    stem: 'เลขออกซิเดชันของอะตอมโครเมียม ($\\text{Cr}$) ในไอออนไดโครเมต ($\\text{Cr}_2\\text{O}_7^{2-}$) มีค่าเท่าใด',
    choices: [
      {
        id: 'A',
        text: '$+2$',
      },
      {
        id: 'B',
        text: '$+3$',
      },
      {
        id: 'C',
        text: '$+5$',
      },
      {
        id: 'D',
        text: '$+6$',
      },
      {
        id: 'E',
        text: '$+7$',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ผลรวมเลขออกซิเดชันในไอออนเท่ากับประจุสุทธิ ($-2$): $2x + 7(-2) = -2 \\Rightarrow 2x - 14 = -2 \\Rightarrow 2x = +12 \\Rightarrow x = +6$',
      distractors: {
        A: 'คิดประจุรวมและจำนวนอะตอมผิดพลาด',
        B: 'เป็นเลขออกซิเดชันของ $\\text{Cr}^{3+}$ หลังถูกรีดิวซ์ ไม่ใช่ใน $\\text{Cr}_2\\text{O}_7^{2-}$',
        C: 'หารคลาดเคลื่อน',
        D: 'ถูกต้อง — $2(+6) + 7(-2) = -2$',
        E: 'ตั้งสมการให้ผลรวมเท่ากับ $0$ แทนที่จะเป็น $-2$',
      },
    },
    tips: [
      'ระวังไอออนที่มีอะตอม $2$ ตัวอย่าง $\\text{Cr}_2\\text{O}_7^{2-}$ ต้องตั้งเป็น $2x$ แล้วอย่าลืมหาร $2$ ในขั้นสุดท้าย',
    ],
    tags: ['electrochemistry', 'oxidation-number'],
    estimatedSeconds: 45,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-010',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'การดุลสมการรีดอกซ์ในภาวะกรด',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'mcq',
    stem: 'พิจารณาสมการรีดอกซ์ในสารละลายกรด: $\\text{MnO}_4^-(aq) + a\\text{Fe}^{2+}(aq) + b\\text{H}^+(aq) \\rightarrow \\text{Mn}^{2+}(aq) + a\\text{Fe}^{3+}(aq) + c\\text{H}_2\\text{O}(l)$ เมื่อดุลสมการเรียบร้อยแล้ว ค่าของ $a,\\ b,\\ c$ และสารที่เป็นตัวออกซิไดส์ตรงกับข้อใด',
    choices: [
      {
        id: 'A',
        text: '$a = 5,\\ b = 8,\\ c = 4$ และตัวออกซิไดส์คือ $\\text{MnO}_4^-$',
      },
      {
        id: 'B',
        text: '$a = 5,\\ b = 8,\\ c = 4$ และตัวออกซิไดส์คือ $\\text{Fe}^{2+}$',
      },
      {
        id: 'C',
        text: '$a = 3,\\ b = 4,\\ c = 2$ และตัวออกซิไดส์คือ $\\text{MnO}_4^-$',
      },
      {
        id: 'D',
        text: '$a = 5,\\ b = 4,\\ c = 4$ และตัวออกซิไดส์คือ $\\text{H}^+$',
      },
      {
        id: 'E',
        text: '$a = 2,\\ b = 8,\\ c = 4$ และตัวออกซิไดส์คือ $\\text{Mn}^{2+}$',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        '$\\text{Mn}$ ใน $\\text{MnO}_4^-$ เปลี่ยนเลขออกซิเดชันจาก $+7 \\rightarrow +2$ (ลดลง $5$ จึงรับ $5e^-$ และทำหน้าที่เป็น **ตัวออกซิไดส์**) ส่วน $\\text{Fe}^{2+} \\rightarrow \\text{Fe}^{3+}$ เพิ่มขึ้น $1$ จึงต้องใช้ $5\\text{Fe}^{2+}$ ($a = 5$) จากนั้นดุลออกซิเจนด้วย $4\\text{H}_2\\text{O}$ ($c = 4$) และดุลไฮโดรเจนด้วย $8\\text{H}^+$ ($b = 8$) เช็กประจุทั้งสองฝั่ง: $(-1) + 5(+2) + 8(+1) = +17$ เท่ากับ $(+2) + 5(+3) = +17$',
      distractors: {
        A: 'ถูกต้อง — $a=5, b=8, c=4$ และ $\\text{MnO}_4^-$ รับอิเล็กตรอนจึงเป็นตัวออกซิไดส์',
        B: 'สับสนระหว่างตัวออกซิไดส์กับตัวรีดิวซ์ ($\\text{Fe}^{2+}$ จ่ายอิเล็กตรอนจึงเป็นตัวรีดิวซ์)',
        C: 'คำนวณเลขออกซิเดชันของ $\\text{Mn}$ ใน $\\text{MnO}_4^-$ ผิด',
        D: 'ดุลจำนวนอะตอม $\\text{H}$ ไม่ครบ ($4\\text{H}_2\\text{O}$ ต้องใช้ $8\\text{H}^+$)',
        E: 'สัมประสิทธิ์ของ $\\text{Fe}^{2+}$ ไม่สอดคล้องกับจำนวนอิเล็กตรอนที่ถ่ายโอน',
      },
    },
    tips: ['ดุลรีดอกซ์เสร็จให้ "เช็กผลรวมประจุฝั่งซ้าย = ฝั่งขวา" เสมอ จะจับความผิดพลาดได้ทันที'],
    tags: ['electrochemistry', 'redox-balancing'],
    estimatedSeconds: 85,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-011',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'เซลล์กัลวานิกและแผนภาพเซลล์',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'figure-mcq',
    stem: 'พิจารณาเซลล์กัลวานิกที่ $25^\\circ\\text{C}$ ดังภาพ (กำหนด $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0.76\\ \\text{V}$ และ $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0.34\\ \\text{V}$) ข้อใดกล่าว **ถูกต้อง**',
    figureSvg: renderGalvanicCellSvg({
      leftElectrode: 'Zn',
      leftSolution: 'Zn²⁺ 1.0 M',
      rightElectrode: 'Cu',
      rightSolution: 'Cu²⁺ 1.0 M',
      electronDirection: 'left-to-right',
      voltmeterText: '+1.10 V',
    }),
    figureAltTh:
      'เซลล์กัลวานิก ครึ่งเซลล์ซ้ายเป็นขั้ว Zn ในสารละลาย Zn2+ 1.0 M ครึ่งเซลล์ขวาเป็นขั้ว Cu ในสารละลาย Cu2+ 1.0 M อิเล็กตรอนไหลจากซ้ายไปขวา เชื่อมด้วยสะพานเกลือ KNO3',
    choices: [
      {
        id: 'A',
        text: 'ขั้ว $\\text{Zn}$ เป็นแคโทด มีมวลเพิ่มขึ้น และไอออน $\\text{K}^+$ จากสะพานเกลือเคลื่อนที่เข้าครึ่งเซลล์ซ้าย',
      },
      {
        id: 'B',
        text: 'แผนภาพเซลล์ที่ถูกต้องคือ $\\text{Cu}(s) | \\text{Cu}^{2+}(aq) \\| \\text{Zn}^{2+}(aq) | \\text{Zn}(s)$',
      },
      {
        id: 'C',
        text: 'ขั้ว $\\text{Cu}$ เป็นแอโนด และค่าศักย์ไฟฟ้ามาตรฐานของเซลล์เท่ากับ $-0.42\\ \\text{V}$',
      },
      {
        id: 'D',
        text: 'อิเล็กตรอนเคลื่อนที่ผ่านสะพานเกลือจากครึ่งเซลล์ขวาไปยังครึ่งเซลล์ซ้าย',
      },
      {
        id: 'E',
        text: 'ขั้ว $\\text{Zn}$ เป็นแอโนดเกิดออกซิเดชัน ขั้ว $\\text{Cu}$ เป็นแคโทด และไอออน $\\text{NO}_3^-$ จากสะพานเกลือเคลื่อนเข้าครึ่งเซลล์ซ้าย',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'อิเล็กตรอนไหลจาก $\\text{Zn}$ ไปยัง $\\text{Cu}$ แสดงว่าขั้ว $\\text{Zn}$ เป็น **แอโนด** (เกิดออกซิเดชัน $\\text{Zn} \\rightarrow \\text{Zn}^{2+} + 2e^-$ มวลลดลงและเกิดไอออนบวกเพิ่ม) ดังนั้นไอออนลบ $\\text{NO}_3^-$ จากสะพานเกลือต้องเคลื่อนเข้าครึ่งเซลล์ซ้ายเพื่อรักษาสมดุลประจุ ส่วนขั้ว $\\text{Cu}$ เป็น **แคโทด** (เกิดรีดักชัน $\\text{Cu}^{2+} + 2e^- \\rightarrow \\text{Cu}$) โดย $E^\\circ_{\\text{cell}} = (+0.34) - (-0.76) = +1.10\\ \\text{V}$',
      distractors: {
        A: 'สลับบทบาทขั้วและทิศทางไอออนในสะพานเกลือ',
        B: 'แผนภาพเซลล์ต้องเขียนแอโนดไว้ฝั่งซ้ายเสมอ ($\\text{Zn}|\\text{Zn}^{2+}\\|\\text{Cu}^{2+}|\\text{Cu}$)',
        C: 'นำ $E^\\circ$ มาบวกกันผิดเครื่องหมายและสลับขั้ว',
        D: 'สะพานเกลือนำไฟฟ้าด้วย "ไอออน" เท่านั้น อิเล็กตรอนไหลผ่านลวดตัวนำภายนอก',
        E: 'ถูกต้อง — $\\text{Zn}$ เป็นแอโนด, $\\text{Cu}$ เป็นแคโทด, $\\text{NO}_3^-$ เข้าแอโนด',
      },
    },
    tips: [
      'จำหลักเซลล์กัลวานิก: "แอโนดเกิดออกซิเดชัน (An Ox) จ่าย $e^-$ และดูดแอนไอออน (Anion) จากสะพานเกลือ"',
    ],
    tags: ['electrochemistry', 'galvanic-cell'],
    estimatedSeconds: 80,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-012',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'เซลล์อิเล็กโทรลิติก (การแยกสารละลายด้วยไฟฟ้า)',
    subtopic: 'chemical-reactions-change',
    difficulty: 4,
    type: 'mcq',
    stem: 'เมื่อผ่านกระแสไฟฟ้าตรงลงในสารละลาย $\\text{CuSO}_4(aq)$ เข้มข้น $1.0\\ \\text{M}$ โดยใช้ขั้วไฟฟ้าเฉื่อยแพลทินัม ($\\text{Pt}$) ทั้งสองขั้ว (กำหนด $E^\\circ$: $\\text{Cu}^{2+}/\\text{Cu} = +0.34\\ \\text{V}$, $\\text{H}_2\\text{O}/\\text{H}_2 = -0.83\\ \\text{V}$, $\\text{O}_2/\\text{H}_2\\text{O} = +1.23\\ \\text{V}$, $\\text{S}_2\\text{O}_8^{2-}/\\text{SO}_4^{2-} = +2.01\\ \\text{V}$) จะเกิดผลิตภัณฑ์ใดที่แคโทดและแอโนด และค่า $\\text{pH}$ ของสารละลายจะเปลี่ยนอย่างไร',
    choices: [
      {
        id: 'A',
        text: 'แคโทดเกิดแก๊ส $\\text{H}_2$, แอโนดเกิดแก๊ส $\\text{O}_2$ และ $\\text{pH}$ คงที่',
      },
      {
        id: 'B',
        text: 'แคโทดเกิดโลหะ $\\text{Cu}$, แอโนดเกิด $\\text{S}_2\\text{O}_8^{2-}$ และ $\\text{pH}$ คงที่',
      },
      {
        id: 'C',
        text: 'แคโทดเกิดโลหะ $\\text{Cu}$, แอโนดเกิดแก๊ส $\\text{O}_2$ และ $\\text{pH}$ เพิ่มขึ้น',
      },
      {
        id: 'D',
        text: 'แคโทดเกิดโลหะ $\\text{Cu}$, แอโนดเกิดแก๊ส $\\text{O}_2$ และ $\\text{pH}$ ลดลง',
      },
      {
        id: 'E',
        text: 'แคโทดเกิดแก๊ส $\\text{O}_2$, แอโนดเกิดโลหะ $\\text{Cu}$ และ $\\text{pH}$ ลดลง',
      },
    ],
    answer: 'D',
    explanation: {
      summary:
        'ที่แคโทด (รีดักชัน): เทียบ $\\text{Cu}^{2+}$ ($E^\\circ = +0.34\\ \\text{V}$) กับ $\\text{H}_2\\text{O}$ ($-0.83\\ \\text{V}$) ค่าของ $\\text{Cu}^{2+}$ สูงกว่า จึงเกิดโลหะ $\\text{Cu}$ เกาะที่แคโทด; ที่แอโนด (ออกซิเดชัน): เทียบ $\\text{H}_2\\text{O}$ ($+1.23\\ \\text{V}$) กับ $\\text{SO}_4^{2-}$ ($+2.01\\ \\text{V}$) น้ำมี $E^\\circ$ ต่ำกว่าจึงถูกออกซิไดส์ง่ายกว่าได้ $2\\text{H}_2\\text{O} \\rightarrow \\text{O}_2(g) + 4\\text{H}^+(aq) + 4e^-$ การเกิด $\\text{H}^+$ ทำให้สารละลายเป็นกรดมากขึ้น ค่า $\\text{pH}$ จึงลดลง',
      distractors: {
        A: '$\\text{Cu}^{2+}$ ถูกรีดิวซ์ง่ายกว่าน้ำมาก จึงเกิด $\\text{Cu}$ ไม่ใช่ $\\text{H}_2$',
        B: '$\\text{SO}_4^{2-}$ มี $E^\\circ$ สูงมากจึงไม่ถูกออกซิไดส์ น้ำจะถูกออกซิไดส์แทน',
        C: 'การเกิด $\\text{H}^+$ ทำให้ $\\text{pH}$ ลดลง ไม่ใช่เพิ่มขึ้น',
        D: 'ถูกต้อง — แคโทดได้ $\\text{Cu}$, แอโนดได้ $\\text{O}_2 + \\text{H}^+$ ทำให้ $\\text{pH}$ ลดลง',
        E: 'สลับผลิตภัณฑ์ระหว่างขั้วแคโทดกับแอโนด',
      },
    },
    tips: [
      'ในเซลล์อิเล็กโทรลิติก: แคโทดเลือกตัวที่ $E^\\circ$ "มากสุด" (รับ $e^-$ เก่งสุด) ส่วนแอโนดเลือกตัวที่ $E^\\circ$ "น้อยสุด" (จ่าย $e^-$ เก่งสุด)',
    ],
    tags: ['electrochemistry', 'electrolysis'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-013',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'ปัจจัยที่มีผลต่ออัตราการเกิดปฏิกิริยา',
    subtopic: 'chemical-reactions-change',
    difficulty: 2,
    type: 'mcq',
    stem: 'ในการทดลองทำปฏิกิริยาระหว่างหินปูน ($\\text{CaCO}_3$) กับสารละลายกรด $\\text{HCl}$ การเปลี่ยนแปลงในข้อใดทำให้ **อัตราการเกิดปฏิกิริยาเริ่มต้นเพิ่มขึ้น** โดย **ไม่เปลี่ยน** พลังงานก่อกัมมันต์ ($E_a$) ของปฏิกิริยา',
    choices: [
      {
        id: 'A',
        text: 'บดหินปูนจากก้อนใหญ่ให้เป็นผงละเอียด และเพิ่มอุณหภูมิของสารละลายกรด',
      },
      {
        id: 'B',
        text: 'เติมน้ำกลั่นลงในสารละลายกรด $\\text{HCl}$ เพื่อเพิ่มปริมาตรเป็น $2$ เท่า',
      },
      {
        id: 'C',
        text: 'ลดอุณหภูมิของระบบลง $15^\\circ\\text{C}$',
      },
      {
        id: 'D',
        text: 'เติมตัวเร่งปฏิกิริยาที่ช่วยเปลี่ยนกลไกของปฏิกิริยา',
      },
      {
        id: 'E',
        text: 'เติมสารยับยั้งปฏิกิริยา (inhibitor)',
      },
    ],
    answer: 'A',
    explanation: {
      summary:
        'การบดของแข็งเป็นผงละเอียดช่วยเพิ่มพื้นที่ผิวสัมผัส ทำให้ความถี่การชนเพิ่มขึ้น และการเพิ่มอุณหภูมิช่วยเพิ่มพลังงานจลน์เฉลี่ย ทำให้สัดส่วนอนุภาคที่มีพลังงานสูงกว่า $E_a$ เพิ่มขึ้น โดยทั้งสองปัจจัยไม่ได้เปลี่ยนเส้นทางหรือค่า $E_a$ ของปฏิกิริยา (ต่างจากตัวเร่งปฏิกิริยาที่ลดค่า $E_a$)',
      distractors: {
        A: 'ถูกต้อง — เพิ่มพื้นที่ผิวและเพิ่มอุณหภูมิช่วยเร่งอัตราโดยไม่เปลี่ยน $E_a$',
        B: 'การเติมน้ำกลั่นทำให้ความเข้มข้น $\\text{HCl}$ ลดลง อัตราปฏิกิริยาจะช้าลง',
        C: 'การลดอุณหภูมิทำให้อนุภาคเคลื่อนที่ช้าลง อัตราปฏิกิริยาลดลง',
        D: 'ตัวเร่งปฏิกิริยาเร่งอัตราด้วยการ "ลดค่า $E_a$" ซึ่งขัดเงื่อนไขโจทย์',
        E: 'สารยับยั้งทำให้อัตราปฏิกิริยาลดลง',
      },
    },
    tips: [
      'ปัจจัยเดียวที่เปลี่ยนค่า $E_a$ คือ "ตัวเร่ง/ตัวยับยั้งปฏิกิริยา" ส่วนอุณหภูมิ ความเข้มข้น และพื้นที่ผิวไม่เปลี่ยน $E_a$',
    ],
    tags: ['kinetics', 'collision-theory'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-014',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'การคำนวณค่าคงที่สมดุลจากการปรับสมการเคมี',
    subtopic: 'chemical-reactions-change',
    difficulty: 3,
    type: 'mcq',
    stem: 'ที่อุณหภูมิ $500\\ \\text{K}$ กำหนดปฏิกิริยาสมดุล: $2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)$ มีค่าคงที่สมดุล $K_1 = 16$ ค่าคงที่สมดุล $K_2$ ของปฏิกิริยา $\\text{SO}_3(g) \\rightleftharpoons \\text{SO}_2(g) + \\frac{1}{2}\\text{O}_2(g)$ ที่อุณหภูมิเดียวกันมีค่าเท่าใด',
    choices: [
      {
        id: 'A',
        text: '$0.0625$',
      },
      {
        id: 'B',
        text: '$0.25$',
      },
      {
        id: 'C',
        text: '$0.50$',
      },
      {
        id: 'D',
        text: '$4.0$',
      },
      {
        id: 'E',
        text: '$8.0$',
      },
    ],
    answer: 'B',
    explanation: {
      summary:
        'สมการที่สองเกิดจากการ **กลับสมการ** แรก (ทำให้ค่า $K$ กลับเศษเป็นส่วน: $\\frac{1}{K_1} = \\frac{1}{16}$) และ **คูณด้วย $\\frac{1}{2}$** ตลอดสมการ (ทำให้ค่า $K$ ยกกำลัง $\\frac{1}{2}$) ดังนั้น $K_2 = \\left(\\frac{1}{K_1}\\right)^{1/2} = \\sqrt{\\frac{1}{16}} = \\frac{1}{4} = 0.25$',
      distractors: {
        A: 'กลับสมการเป็น $\\frac{1}{16} = 0.0625$ แต่ลืมยกกำลัง $\\frac{1}{2}$',
        B: 'ถูกต้อง — $K_2 = (16)^{-1/2} = 0.25$',
        C: 'นำ $K_1$ ไปหาร $2$ และคำนวณผิดหลักเลขชี้กำลัง',
        D: 'ยกกำลัง $\\frac{1}{2}$ ได้ $\\sqrt{16} = 4.0$ แต่ลืมกลับสมการ',
        E: 'นำ $16$ ไปหาร $2$ ตรง ๆ ซึ่งผิดกฎค่าคงที่สมดุล',
      },
    },
    tips: [
      'กฎปรับสมการหา $K$: กลับสมการ $\\rightarrow 1/K$, คูณสมการด้วย $n \\rightarrow K^n$, บวกสมการ $\\rightarrow K_1 \\times K_2$',
    ],
    tags: ['equilibrium', 'kc-manipulation'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-chem-p-rxn-015',
    exam: 'alevel-chem',
    pool: 'practice',
    part: 'part1-chem',
    section: 'chem-mcq',
    topic: 'การทดสอบหมู่ฟังก์ชันและปฏิกิริยาเคมีอินทรีย์',
    subtopic: 'chemical-reactions-change',
    difficulty: 5,
    type: 'mcq',
    stem: 'สารอินทรีย์ของเหลวไม่มีสี $3$ ชนิด ได้แก่ A, B และ C (แต่ละชนิดเป็น cyclohexene, butan-1-ol หรือ butanoic acid อย่างใดอย่างหนึ่ง) ให้ผลการทดสอบดังนี้:\n- สาร A ฟอกจางสีสารละลาย $\\text{Br}_2$ ใน $\\text{CCl}_4$ ได้ทันทีในที่มืดโดยไม่เกิดแก๊ส $\\text{HBr}$\n- สาร B ทำปฏิกิริยากับสารละลาย $\\text{NaHCO}_3$ เกิดฟองแก๊สไม่มีสี\n- สาร C ไม่ทำปฏิกิริยากับ $\\text{Br}_2/\\text{CCl}_4$ และไม่ทำปฏิกิริยากับ $\\text{NaHCO}_3$ แต่ทำปฏิกิริยากับโลหะ $\\text{Na}$ เกิดฟองแก๊สติดไฟได้\nข้อใดระบุชนิดของสาร A, B และ C ตามลำดับได้ถูกต้อง',
    choices: [
      {
        id: 'A',
        text: 'A = cyclohexene, B = butan-1-ol, C = butanoic acid',
      },
      {
        id: 'B',
        text: 'A = butan-1-ol, B = cyclohexene, C = butanoic acid',
      },
      {
        id: 'C',
        text: 'A = butanoic acid, B = cyclohexene, C = butan-1-ol',
      },
      {
        id: 'D',
        text: 'A = butan-1-ol, B = butanoic acid, C = cyclohexene',
      },
      {
        id: 'E',
        text: 'A = cyclohexene, B = butanoic acid, C = butan-1-ol',
      },
    ],
    answer: 'E',
    explanation: {
      summary:
        'สาร A เกิดปฏิกิริยาการเติมโบรมีนในที่มืดได้ทันทีโดยไม่มี $\\text{HBr}$ แสดงว่ามีพันธะคู่ $\\text{C}=\\text{C}$ จึงคือ **cyclohexene**; สาร B ทำปฏิกิริยากับ $\\text{NaHCO}_3$ เกิดฟองแก๊ส $\\text{CO}_2$ ซึ่งเป็นสมบัติเฉพาะของกรดคาร์บอกซิลิก จึงคือ **butanoic acid**; ส่วนสาร C ไม่ทำปฏิกิริยากับ $\\text{NaHCO}_3$ แต่ทำปฏิกิริยากับโลหะ $\\text{Na}$ ได้แก๊ส $\\text{H}_2$ แสดงว่ามีหมู่ $-\\text{OH}$ ของแอลกอฮอล์ จึงคือ **butan-1-ol**',
      distractors: {
        A: 'สลับ B กับ C (แอลกอฮอล์ไม่แรงพอที่จะทำปฏิกิริยากับ $\\text{NaHCO}_3$)',
        B: 'จับคู่ผลการทดสอบคลาดเคลื่อนทุกสาร',
        C: 'กรดคาร์บอกซิลิกอิ่มตัวไม่ฟอกจางสี $\\text{Br}_2/\\text{CCl}_4$',
        D: 'แอลกอฮอล์ไม่ฟอกจางสี $\\text{Br}_2/\\text{CCl}_4$ ในที่มืด และแอลคีนไม่ทำปฏิกิริยากับ $\\text{Na}$',
        E: 'ถูกต้อง — A = cyclohexene, B = butanoic acid, C = butan-1-ol',
      },
    },
    tips: [
      'สรุปการแยก 3 หมู่ฟังก์ชันยอดฮิต: ฟอก $\\text{Br}_2$ ในที่มืด = แอลคีน; ฟองแก๊สกับ $\\text{NaHCO}_3$ = กรดคาร์บอกซิลิก; ฟองแก๊สกับ $\\text{Na}$ แต่ไม่เกิดกับ $\\text{NaHCO}_3$ = แอลกอฮอล์',
    ],
    tags: ['organic-chemistry', 'functional-group-tests'],
    estimatedSeconds: 90,
    source: 'original',
    version: 1,
  },
];
