import type { Question } from '../../../lib/schema';
import { renderOrganelleSvg, renderOxygenDissociationSvg } from '../svg';

/**
 * Mock 1 Part 2 (bio-complex): 5 items × 3.2 pts = 16.0 pts
 * Covers 1 item per main strand so total 40-item mock matches MyTCAS ranges:
 *   biodiversity: 5+1=6 (5-7), cell: 6+1=7 (6-8), animal-human: 12+1=13 (12-14),
 *   plant: 6+1=7 (6-8), genetics: 6+1=7 (6-8) -> total 40!
 * Difficulty mix in this file: 1 easy (2), 2 medium (3), 2 hard (4, 5)
 */
export const mock1Complex: Question[] = [
  // Strand 1 (Biodiversity & Environment)
  {
    id: 'alevel-bio-m1-cmp-036',
    exam: 'alevel-bio',
    pool: 'mock',
    mockSetId: 'alevel-bio-mock-1',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'อาณาจักรเห็ดราและการอนุรักษ์ความหลากหลายทางชีวภาพ',
    subtopic: 'bio-complex-analysis',
    difficulty: 2,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับสิ่งมีชีวิตในอาณาจักรเห็ดรา (Fungi) และการอนุรักษ์ความหลากหลายทางชีวภาพ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ผนังเซลล์ของเห็ดราส่วนใหญ่ประกอบด้วยสารไคทิน (Chitin) และดำรงชีวิตแบบผู้ย่อยสลายหรือปรสิตโดยหลั่งเอนไซม์ออกมาย่อยสารอินทรีย์นอกเซลล์แล้วดูดซึมกลับ',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'เห็ดราสามารถสังเคราะห์ด้วยแสงได้ด้วยคลอโรฟิลล์ในเส้นใยรา จึงจัดเป็นผู้ผลิตขั้นต้นในระบบนิเวศป่าไม้',
        answer: 'no',
      },
      {
        id: '3',
        text: 'การจัดตั้งอุทยานแห่งชาติและเขตรักษาพันธุ์สัตว์ป่าเพื่อคุ้มครองชนิดพันธุ์ในถิ่นอาศัยตามธรรมชาติจัดเป็นการอนุรักษ์ในถิ่นอาศัย (In situ conservation)',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (ผนังเซลล์เห็ดราเป็นไคทินและกินอาหารแบบดูดซึมหลังย่อยนอกเซลล์), ข้อย่อย 2 ไม่ใช่ (เห็ดราไม่มีคลอโรฟิลล์ เป็น Heterotroph ไม่ใช่ผู้ผลิต), ข้อย่อย 3 ใช่ (อุทยานแห่งชาติ/เขตรักษาพันธุ์ฯ คือ In situ ส่วนธนาคารเมล็ดพันธุ์/สวนสัตว์คือ Ex situ)',
      distractors: {
        '1': 'ใช่ — ลักษณะเด่นของอาณาจักร Fungi คือผนังไคทินและการย่อยอาหารนอกเซลล์ (Absorptive heterotroph)',
        '2': 'ไม่ใช่ — เห็ดราไม่มีคลอโรพลาสต์และสังเคราะห์ด้วยแสงไม่ได้',
        '3': 'ใช่ — การอนุรักษ์ในถิ่นอาศัยธรรมชาติเรียกว่า In situ conservation',
      },
    },
    tips: [
      'เทียบการอนุรักษ์: In situ = ในถิ่นธรรมชาติ (อุทยาน/เขตรักษาพันธุ์); Ex situ = นอกถิ่น (สวนพฤกษศาสตร์/สวนสัตว์/ธนาคารเมล็ดพันธุ์)',
    ],
    tags: ['biodiversity', 'fungi', 'conservation', 'complex-mcq', 'mock1'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },

  // Strand 2 (Cell Basic Unit)
  {
    id: 'alevel-bio-m1-cmp-037',
    exam: 'alevel-bio',
    pool: 'mock',
    mockSetId: 'alevel-bio-mock-1',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'กล้องจุลทรรศน์อิเล็กตรอนและการลำเลียงสาร',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับกล้องจุลทรรศน์และการลำเลียงสารผ่านเยื่อหุ้มเซลล์ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'กล้องจุลทรรศน์อิเล็กตรอนแบบส่องกราด (SEM) เหมาะสำหรับศึกษาลักษณะพื้นผิวสามมิติของวัตถุ เช่น พื้นผิวเรณูหรือขนราก ส่วนแบบส่องผ่าน (TEM) เหมาะสำหรับศึกษาโครงสร้างภายในเซลล์ที่ตัดบางมาก',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'การแพร่แบบฟาซิลิเทต (Facilitated diffusion) จำเป็นต้องใช้พลังงานจากการสลาย $\\text{ATP}$ เพื่อลำเลียงกลูโคสจากบริเวณความเข้มข้นสูงไปยังบริเวณความเข้มข้นต่ำ',
        answer: 'no',
      },
      {
        id: '3',
        text: 'เมื่อเซลล์พืชอยู่ในสารละลายที่มีความเข้มข้นของตัวละลายสูงกว่าภายในเซลล์ (Hypertonic) น้ำจะออสโมซิสออกจากเซลล์ทำให้เยื่อหุ้มเซลล์หดแยกตัวออกจากผนังเซลล์ เรียกว่าพลาสโมไลซิส (Plasmolysis)',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (SEM = Surface 3D, TEM = Transmission 2D ภายในเซลล์), ข้อย่อย 2 ไม่ใช่ (Facilitated diffusion เป็น Passive transport จากสูงไปต่ำผ่านโปรตีนลำเลียงโดย "ไม่ใช้ ATP"), ข้อย่อย 3 ใช่ (Hypertonic ทำให้น้ำออกจากเซลล์พืชเกิดพลาสโมไลซิส)',
      distractors: {
        '1': 'ใช่ — SEM ดูพื้นผิว 3 มิติ, TEM ดูภาคตัดขวางภายในออร์แกเนลล์',
        '2': 'ไม่ใช่ — Facilitated diffusion ไม่ใช้พลังงาน ATP',
        '3': 'ใช่ — นิยามของ Plasmolysis ในเซลล์พืช',
      },
    },
    tips: [
      'จำย่อกล้องอิเล็กตรอน: **S**EM = **S**urface (ผิว 3 มิติ); **T**EM = **T**hrough (ทะลุเห็นโครงสร้างข้างใน)',
    ],
    tags: ['cell', 'microscopy', 'transport', 'complex-mcq', 'mock1'],
    estimatedSeconds: 100,
    source: 'original',
    version: 1,
  },

  // Strand 3 (Animal & Human Systems)
  {
    id: 'alevel-bio-m1-cmp-038',
    exam: 'alevel-bio',
    pool: 'mock',
    mockSetId: 'alevel-bio-mock-1',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การควบคุมการหายใจ การลำเลียงแก๊ส และการดูดซึมสารอาหาร',
    subtopic: 'bio-complex-analysis',
    difficulty: 4,
    type: 'complex-mcq',
    figureSvg: renderOxygenDissociationSvg({
      title: 'กราฟความอิ่มตัวของฮีโมโกลบินกับออกซิเจนที่ pH ต่างกัน',
    }),
    figureAltTh:
      'กราฟร้อยละความอิ่มตัวของฮีโมโกลบินเทียบกับความดันย่อยออกซิเจน แสดงเส้น A (pH 7.4) อยู่ซ้าย และเส้น B (pH 7.2) เลื่อนไปด้านขวา',
    stem: 'พิจารณาข้อความต่อไปนี้ร่วมกับกราฟความอิ่มตัวของฮีโมโกลบินดังภาพ เกี่ยวกับระบบหายใจและระบบย่อยอาหารของมนุษย์ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ที่ระดับความดันย่อยออกซิเจนเท่ากัน (เช่น $40\\ \\text{mmHg}$) เลือดที่มี $\\text{pH} = 7.2$ (เส้น B) จะปลดปล่อยออกซิเจนออกจากฮีโมโกลบินให้แก่เนื้อเยื่อได้มากกว่าเลือดที่มี $\\text{pH} = 7.4$ (เส้น A)',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'เมื่อระดับ $\\text{CO}_2$ ในเลือดเพิ่มขึ้นระหว่างออกกำลังกาย ค่า pH ของเลือดและน้ำหล่อสมองไขสันหลังจะลดลง ซึ่งเป็นสิ่งเร้าหลักที่กระตุ้นเมดัลลาออบลองกาตาให้เพิ่มอัตราและความลึกของการหายใจ',
        answer: 'yes',
      },
      {
        id: '3',
        text: 'กรดไขมันและกลีเซอรอลที่ถูกดูดซึมเข้าสู่เซลล์เยื่อบุวิลลัสในลำไส้เล็กจะถูกส่งตรงเข้าสู่หลอดเลือดฝอยและลำเลียงผ่านเฮปาติกพอร์ทัลเวนไปยังตับเป็นอันดับแรกเช่นเดียวกับกลูโคสและกรดอะมิโน',
        answer: 'no',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (ที่ $p\\text{O}_2$ เดียวกัน เส้น B มี % อิ่มตัวต่ำกว่าเส้น A แปลว่าปล่อย $\\text{O}_2$ ออกมามากกว่า), ข้อย่อย 2 ใช่ ($p\\text{CO}_2$ สูง → $\\text{H}^+$ สูง/pH ต่ำ → กระตุ้นศูนย์หายใจที่เมดัลลา), ข้อย่อย 3 ไม่ใช่ (กรดไขมันและกลีเซอรอลถูกรวมกลับเป็นไตรกลีเซอไรด์และหุ้มโปรตีนเป็นไคโลไมครอนเข้าสู่ "หลอดน้ำเหลืองฝอย / Lacteal" ในวิลลัสก่อน ไม่ได้เข้าหลอดเลือดฝอยตรงไปตับ)',
      distractors: {
        '1': 'ใช่ — สอดคล้องกับกราฟ Bohr effect ที่เลื่อนไปทางขวาเมื่อเลือดเป็นกรดมากขึ้น',
        '2': 'ใช่ — ตัวรับเคมีที่เมดัลลาไวต่อการเปลี่ยนแปลงของ $\\text{H}^+$ จาก $\\text{CO}_2$ มากที่สุด',
        '3': 'ไม่ใช่ — ไขมัน (ไคโลไมครอน) เข้าสู่หลอดน้ำเหลืองฝอย (Lacteal) ในวิลลัส ส่วนกลูโคสและกรดอะมิโนเข้าหลอดเลือดฝอยไปยังตับผ่าน Hepatic portal vein',
      },
    },
    tips: [
      'จุดออกสอบประจำวิลลัส: กลูโคส/กรดอะมิโน/วิตามิน B, C → หลอดเลือดฝอย → ตับ; กรดไขมัน/กลีเซอรอล/วิตามิน A, D, E, K → หลอดน้ำเหลือง (Lacteal)',
    ],
    tags: ['human-systems', 'respiration', 'digestion', 'complex-mcq', 'mock1'],
    estimatedSeconds: 120,
    source: 'original',
    version: 1,
  },

  // Strand 4 (Plant Structure & Function)
  {
    id: 'alevel-bio-m1-cmp-039',
    exam: 'alevel-bio',
    pool: 'mock',
    mockSetId: 'alevel-bio-mock-1',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การสังเคราะห์ด้วยแสงของพืช C3, C4 และ CAM',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    figureSvg: renderOrganelleSvg({ organelle: 'chloroplast' }),
    figureAltTh: 'แผนภาพคลอโรพลาสต์แสดงตำแหน่ง A เยื่อหุ้มชั้นนอก, B เยื่อหุ้มไทลาคอยด์, C สโตรมา',
    stem: 'จากแผนภาพคลอโรพลาสต์ดังภาพ พิจารณาข้อความต่อไปนี้เกี่ยวกับกระบวนการสังเคราะห์ด้วยแสงของพืช แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ในปฏิกิริยาแสงที่บริเวณ B (เยื่อหุ้มไทลาคอยด์) โปรตอน ($\\text{H}^+$) จะถูกสะสมไว้ภายในช่องไทลาคอยด์ (Thylakoid lumen) จนมีค่า pH ต่ำกว่าบริเวณ C (สโตรมา)',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'ในพืช $C_4$ เช่น อ้อยและข้าวโพด วัฏจักรคัลวินจะเกิดขึ้นเฉพาะในคลอโรพลาสต์ของเซลล์บันเดิลชีท (Bundle sheath cells) เพื่อลดการเกิดโฟโตเรสไพเรชัน',
        answer: 'yes',
      },
      {
        id: '3',
        text: 'พืช CAM เช่น สับปะรด จะเปิดปากใบในเวลากลางคืนเพื่อรับ $\\text{CO}_2$ และดำเนินปฏิกิริยาแสงในเวลากลางคืนไปพร้อมกัน',
        answer: 'no',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (การแตกตัวของน้ำและการปั๊ม $\\text{H}^+$ ทำให้ Thylakoid lumen เป็นกรดกว่าสโตรมา $\\text{H}^+$ จึงไหลกลับออกสู่สโตรมาผ่าน ATP synthase สร้าง $\\text{ATP}$), ข้อย่อย 2 ใช่ (พืช $C_4$ ตรึงครั้งแรกในมีโซฟิลล์แล้วส่งมาเลตมาเข้าวัฏจักรคัลวินในบันเดิลชีท), ข้อย่อย 3 ไม่ใช่ (ปฏิกิริยาแสงต้องใช้พลังงานแสง จึงเกิดเฉพาะเวลากลางวัน ส่วนกลางคืนพืช CAM เพียงตรึง $\\text{CO}_2$ เก็บเป็นกรดมาลิก)',
      distractors: {
        '1': 'ใช่ — Thylakoid lumen มีความเข้มข้น $\\text{H}^+$ สูง (pH ต่ำกว่าสโตรมา)',
        '2': 'ใช่ — ลักษณะ Kranz anatomy ช่วยเพิ่มความเข้มข้น $\\text{CO}_2$ รอบ Rubisco ในบันเดิลชีท',
        '3': 'ไม่ใช่ — ปฏิกิริยาแสงเกิดในเวลากลางวันเท่านั้น แม้จะเป็นพืช CAM',
      },
    },
    tips: [
      'ระวังกับดักพืช CAM: กลางคืน = เปิดปากใบตรึง $\\text{CO}_2$ เป็นกรดมาลิกเก็บในแวคิวโอล; กลางวัน = ปิดปากใบ ทำ Light reactions + วัฏจักรคัลวิน!',
    ],
    tags: ['plant', 'photosynthesis', 'chloroplast', 'complex-mcq', 'mock1'],
    estimatedSeconds: 110,
    source: 'original',
    version: 1,
  },

  // Strand 5 (Genetics & Evolution)
  {
    id: 'alevel-bio-m1-cmp-040',
    exam: 'alevel-bio',
    pool: 'mock',
    mockSetId: 'alevel-bio-mock-1',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การจำลองดีเอ็นเอ รหัสพันธุกรรม และพันธุวิศวกรรม',
    subtopic: 'bio-complex-analysis',
    difficulty: 5,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับการจำลองดีเอ็นเอ รหัสพันธุกรรม และเทคโนโลยีดีเอ็นเอ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: "ระหว่างการจำลองดีเอ็นเอ สายตาม (Lagging strand) ถูกสังเคราะห์เป็นท่อนสั้นๆ เรียกว่าชิ้นส่วนโอคาซากิ (Okazaki fragments) ในทิศทาง $5' \\rightarrow 3'$ โดยมีทิศทางการสังเคราะห์สวนทางกับการเคลื่อนที่ของจุดแยกเกลียว (Replication fork)",
        answer: 'yes',
      },
      {
        id: '2',
        text: 'รหัสพันธุกรรมมีสมบัติเป็นสากลเกือบทั้งหมดและมีความซ้ำซ้อน (Degenerate) กล่าวคือกรดอะมิโน $1$ ชนิดอาจมีโคดอนกำหนดได้มากกว่า $1$ โคดอน แต่ $1$ โคดอนที่กำหนดกรดอะมิโนจะกำหนดได้เพียงชนิดเดียวเท่านั้น',
        answer: 'yes',
      },
      {
        id: '3',
        text: 'หากต้องการผลิตฮอร์โมนอินซูลินมนุษย์ในแบคทีเรีย *E. coli* ควรนำยีนจีโนมิกดีเอ็นเอ (Genomic DNA) ของมนุษย์ที่ยังมีอินทรอนครบถ้วนใส่ลงในพลาสมิดโดยตรง เพราะแบคทีเรียสามารถตัดอินทรอน (RNA splicing) ได้เหมือนเซลล์มนุษย์',
        answer: 'no',
      },
    ],
    explanation: {
      summary:
        "ข้อย่อย 1 ใช่ (Lagging strand สังเคราะห์ทีละท่อน $5' \\rightarrow 3'$ สวนทาง Replication fork แล้วเชื่อมด้วย Ligase), ข้อย่อย 2 ใช่ (รหัสพันธุกรรมซ้ำซ้อนแต่ไม่กำกวม — หลายโคดอนต่อ 1 กรดอะมิโนได้ แต่ 1 โคดอนไม่กำหนด 2 กรดอะมิโน), ข้อย่อย 3 ไม่ใช่ (แบคทีเรียไม่มีกลไก Splicing ตัดอินทรอนของยูคาริโอต จึงต้องใช้ **cDNA** ที่สังเคราะห์จาก mRNA สมบูรณ์ด้วย Reverse transcriptase)",
      distractors: {
        '1': "ใช่ — ทั้ง Leading และ Lagging strand สังเคราะห์ทิศ $5' \\rightarrow 3'$ เสมอ แต่ Lagging สวนทาง Replication fork",
        '2': 'ใช่ — นิยามของความซ้ำซ้อน (Redundant/Degenerate) และไม่กำกวม (Unambiguous)',
        '3': 'ไม่ใช่ — ต้องใช้ cDNA (ไม่มีอินทรอน) เพราะโพรคาริโอตไม่มี Spliceosome ตัดอินทรอน',
      },
    },
    tips: [
      'ผลิตโปรตีนมนุษย์ในแบคทีเรีย → ต้องใช้ **cDNA** (สร้างจาก mature mRNA ด้วย Reverse transcriptase) เพราะแบคทีเรียตัด Intron ไม่เป็น!',
    ],
    tags: ['genetics', 'dna-replication', 'biotechnology', 'complex-mcq', 'mock1'],
    estimatedSeconds: 120,
    source: 'original',
    version: 1,
  },
];
