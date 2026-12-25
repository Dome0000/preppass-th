import type { Question } from '../../../lib/schema';
import { renderActionPotentialSvg, renderPedigreeSvg, renderPhylogeneticTreeSvg } from '../svg';

/**
 * Practice pool: การวิเคราะห์เชิงซ้อนทางชีววิทยา (15 complex-mcq items; 3 per strand)
 * Difficulty mix: 4 easy (1–2), 8 medium (3), 3 hard (4–5)
 */
export const practiceComplex: Question[] = [
  // Strand 1: Biodiversity & Environment (3 items: 001–003)
  {
    id: 'alevel-bio-p-cmp-001',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'วัฏจักรสารและพลังงานในระบบนิเวศ',
    subtopic: 'bio-complex-analysis',
    difficulty: 2,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับการหมุนเวียนสารและการถ่ายทอดพลังงานในระบบนิเวศ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'พลังงานในระบบนิเวศถ่ายทอดแบบทิศทางเดียวจากผู้ผลิตสู่ผู้บริโภคและสูญเสียไปในรูปความร้อน ไม่หมุนเวียนกลับมาเป็นพลังงานแสงให้ผู้ผลิตใช้ใหม่',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'วัฏจักรฟอสฟอรัสมีการหมุนเวียนผ่านชั้นบรรยากาศในรูปแก๊สฟอสฟอรัสเป็นแหล่งกักเก็บหลักเช่นเดียวกับวัฏจักรคาร์บอนและไนโตรเจน',
        answer: 'no',
      },
      {
        id: '3',
        text: 'ผู้ย่อยสลายอินทรียสาร เช่น แบคทีเรียและเห็ดรา มีบทบาทสำคัญในการคืนธาตุอาหารอนินทรีย์กลับสู่ดินและแหล่งน้ำให้ผู้ผลิตนำไปใช้ใหม่',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (พลังงานไหลทิศทางเดียว), ข้อย่อย 2 ไม่ใช่ (วัฏจักรฟอสฟอรัสไม่มีสถานะแก๊สในบรรยากาศ แหล่งเก็บหลักคือหินและตะกอน), ข้อย่อย 3 ใช่ (ผู้ย่อยสลายคืนแร่ธาตุให้ระบบนิเวศ)',
      distractors: {
        '1': 'ใช่ — พลังงานไม่หมุนเวียนเป็นวัฏจักร ต่างจากสสาร',
        '2': 'ไม่ใช่ — ฟอสฟอรัสไม่มีขั้นตอนแก๊สในบรรยากาศ แหล่งสะสมหลักอยู่ในหินฟอสเฟตและตะกอนดิน',
        '3': 'ใช่ — แบคทีเรียและราหลั่งเอนไซม์ย่อยซากคืนแร่ธาตุสู่สิ่งแวดล้อม',
      },
    },
    tips: ['จำข้อยกเว้นของวัฏจักรฟอสฟอรัส: "ไม่มีแก๊สในบรรยากาศ" (เป็น Sedimentary cycle)'],
    tags: ['ecology', 'biogeochemical-cycles', 'complex-mcq'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-002',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'อนุกรมวิธานและความหลากหลายของสิ่งมีชีวิต',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    figureSvg: renderPhylogeneticTreeSvg({
      title: 'แผนภาพวิวัฒนาการของพืชบก 5 กลุ่ม',
      taxa: ['สาหร่ายสีเขียว', 'มอสส์', 'เฟิร์น', 'สนสองใบ', 'มะม่วง'],
      traits: ['เอ็มบริโอในเนื้อเยื่อแม่', 'ท่อลำเลียงน้ำ-อาหาร', 'เมล็ด (Seeds)', 'ดอกและผล'],
    }),
    figureAltTh:
      'แผนภาพคลาโดแกรมแสดงกิ่งจากซ้ายไปขวา: สาหร่ายสีเขียว, มอสส์, เฟิร์น, สนสองใบ, มะม่วง โดยมีลักษณะวิวัฒนาการตามลำดับคือ เอ็มบริโอในเนื้อเยื่อแม่, ท่อลำเลียง, เมล็ด, ดอกและผล',
    stem: 'จากแผนภาพวิวัฒนาการของพืชดังภาพ พิจารณาข้อความต่อไปนี้แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'เฟิร์นและสนสองใบต่างมีเนื้อเยื่อท่อลำเลียงน้ำและอาหาร แต่เฉพาะสนสองใบและมะม่วงเท่านั้นที่มีเมล็ด',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'มอสส์มีระยะสปอโรไฟต์เป็นระยะเด่นที่มีขนาดใหญ่และดำรงชีวิตอิสระจากแกมีโทไฟต์เช่นเดียวกับเฟิร์น',
        answer: 'no',
      },
      {
        id: '3',
        text: 'สนสองใบมีสายวิวัฒนาการใกล้ชิดกับมะม่วงมากกว่าเฟิร์น เนื่องจากมีบรรพบุรุษร่วมของพืชมีเมล็ดร่วมกัน',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (ขีดท่อลำเลียงอยู่ก่อนเฟิร์น ส่วนขีดเมล็ดอยู่ก่อนสนสองใบ), ข้อย่อย 2 ไม่ใช่ (มอสส์มีระยะแกมีโทไฟต์เป็นระยะเด่น ส่วนสปอโรไฟต์งอกอาศัยบนแกมีโทไฟต์), ข้อย่อย 3 ใช่ (สนและมะม่วงอยู่ในเคลดพืชมีเมล็ดเดียวกัน)',
      distractors: {
        '1': 'ใช่ — อ่านได้ตรงตามขีดลักษณะบนคลาโดแกรม',
        '2': 'ไม่ใช่ — ไบรโอไฟต์ (มอสส์) เป็นพืชกลุ่มเดียวที่มีแกมีโทไฟต์เป็นระยะเด่น',
        '3': 'ใช่ — สนสองใบและมะม่วงมีจุดแตกแขนงร่วมกันล่าสุดหลังเฟิร์น',
      },
    },
    tips: ['เช็กทั้งข้อมูลในภาพ (Cladogram) และความรู้พื้นฐานเรื่องวงชีวิตพืชควบคู่กัน'],
    tags: ['taxonomy', 'plant-diversity', 'cladogram', 'complex-mcq'],
    estimatedSeconds: 110,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-003',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'นิเวศวิทยาประชากรและปัจจัยจำกัด',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับพลวัตประชากรและปัจจัยจำกัด แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'การแพร่ระบาดของโรคติดต่อและการแก่งแย่งอาหารจัดเป็นปัจจัยจำกัดที่ขึ้นกับความหนาแน่นของประชากร (Density-dependent factors)',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'พายุไต้ฝุ่นและอุณหภูมิหนาวจัดเฉียบพลันจัดเป็นปัจจัยจำกัดที่ขึ้นกับความหนาแน่นของประชากร',
        answer: 'no',
      },
      {
        id: '3',
        text: 'การกระจายตัวของประชากรแบบเป็นกลุ่ม (Clumped dispersion) เป็นรูปแบบที่พบได้บ่อยที่สุดในธรรมชาติ เนื่องจากทรัพยากรมักกระจุกตัวเป็นหย่อมๆ',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (โรคและอาหารรุนแรงขึ้นเมื่อประชากรหนาแน่น), ข้อย่อย 2 ไม่ใช่ (ภัยพิบัติและสภาพอากาศเป็น Density-independent factors), ข้อย่อย 3 ใช่ (การกระจายแบบกลุ่มพบบ่อยที่สุดในธรรมชาติ)',
      distractors: {
        '1': 'ใช่ — เป็นปัจจัยชีวภาพที่ความรุนแรงแปรผันตามความหนาแน่น',
        '2': 'ไม่ใช่ — ภัยธรรมชาติและภูมิอากาศเป็นปัจจัยที่ไม่ขึ้นกับความหนาแน่น (Density-independent)',
        '3': 'ใช่ — สัตว์รวมฝูงและพืชขึ้นบริเวณที่ดิน/น้ำอุดมสมบูรณ์ทำให้เกิดแบบกลุ่มมากที่สุด',
      },
    },
    tips: [
      'Density-dependent มักเป็นปัจจัยชีวภาพ (อาหาร โรค ผู้ล่า พื้นที่); Density-independent มักเป็นปัจจัยกายภาพ/ภัยธรรมชาติ',
    ],
    tags: ['ecology', 'population', 'complex-mcq'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },

  // Strand 2: Cell Basic Unit (3 items: 004–006)
  {
    id: 'alevel-bio-p-cmp-004',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'ออร์แกเนลล์และทฤษฎีเอนโดซิมไบโอซิส',
    subtopic: 'bio-complex-analysis',
    difficulty: 2,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับโครงสร้างเซลล์ยูคาริโอตและออร์แกเนลล์ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ไมโทคอนเดรียและคลอโรพลาสต์ต่างมีเยื่อหุ้ม 2 ชั้น มีดีเอ็นเอวงแหวน และมีไรโบโซมขนาด $70\\text{S}$ ภายในออร์แกเนลล์ของตนเอง',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'ไลโซโซมเป็นออร์แกเนลล์ที่มีเยื่อหุ้ม 2 ชั้นและทำหน้าที่สังเคราะห์โปรตีนเพื่อส่งออกนอกเซลล์',
        answer: 'no',
      },
      {
        id: '3',
        text: 'พลาสโมเดสมาตา (Plasmodesmata) เป็นช่องเชื่อมไซโทพลาสซึมระหว่างเซลล์พืชข้างเคียงที่ทะลุผ่านผนังเซลล์',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (หลักฐานสำคัญของ Endosymbiotic theory), ข้อย่อย 2 ไม่ใช่ (ไลโซโซมมีเยื่อหุ้มเพียง 1 ชั้นและทำหน้าที่ย่อยสลายด้วยเอนไซม์ไฮโดรเลสในภาวะกรด), ข้อย่อย 3 ใช่ (พลาสโมเดสมาตาเชื่อมไซโทพลาสซึมระหว่างเซลล์พืช)',
      distractors: {
        '1': 'ใช่ — ดีเอ็นเอวงแหวน + ไรโบโซม $70\\text{S}$ สนับสนุนว่ามีต้นกำเนิดจากโพรคาริโอต',
        '2': 'ไม่ใช่ — ไลโซโซมมีเยื่อหุ้ม 1 ชั้นและทำหน้าที่ย่อยสลาย ไม่ใช่สังเคราะห์โปรตีนส่งออก',
        '3': 'ใช่ — ทำให้เกิดการลำเลียงสารแบบซิมพลาสต์ระหว่างเซลล์พืชได้',
      },
    },
    tips: [
      'จำกลุ่มเยื่อหุ้ม: 0 ชั้น (ไรโบโซม, เซนทริโอล, ไซโทสเกเลตัน); 2 ชั้น (นิวเคลียส, ไมโทคอนเดรีย, คลอโรพลาสต์); ที่เหลือ 1 ชั้น!',
    ],
    tags: ['cell', 'organelles', 'complex-mcq'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-005',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การแบ่งเซลล์ไมโทซิสและไมโอซิส',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับการแบ่งเซลล์ของสิ่งมีชีวิตดิพลอยด์ ($2n = 16$) แล้วระบุว่าแต่ละข้อถูกต้อง ("ใช่") หรือไม่ถูกต้อง ("ไม่ใช่")',
    statements: [
      {
        id: '1',
        text: 'การแลกเปลี่ยนชิ้นส่วนโครมาทิด (Crossing over) ระหว่างฮอมอโลกัสโครโมโซมเกิดขึ้นในระยะโพรเฟส I ของไมโอซิส',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'เมื่อสิ้นสุดการแบ่งเซลล์แบบไมโทซิส เซลล์ลูกแต่ละเซลล์จะมีจำนวนโครโมโซมลดลงเหลือ $n = 8$ แท่ง',
        answer: 'no',
      },
      {
        id: '3',
        text: 'เมื่อสิ้นสุดการแบ่งเซลล์แบบไมโอซิสอย่างสมบูรณ์จากเซลล์ตั้งต้น 1 เซลล์ จะได้เซลล์ลูก 4 เซลล์ที่มีโครโมโซมชุดเดียว ($n = 8$)',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (Crossing over เกิดใน Prophase I), ข้อย่อย 2 ไม่ใช่ (ไมโทซิสรักษาจำนวนโครโมโซมเท่าเดิมคือ $2n = 16$), ข้อย่อย 3 ใช่ (ไมโอซิสได้ 4 เซลล์แฮพลอยด์ $n = 8$)',
      distractors: {
        '1': 'ใช่ — เป็นแหล่งความแปรผันทางพันธุกรรมสำคัญใน Prophase I',
        '2': 'ไม่ใช่ — ไมโทซิสยังคงได้เซลล์ลูก $2n = 16$ เท่าเซลล์แม่',
        '3': 'ใช่ — ไมโอซิส I และ II ลดจำนวนโครโมโซมลงครึ่งหนึ่งได้ 4 เซลล์',
      },
    },
    tips: [
      'เทียบเร็ว: ไมโทซิส $2n \\rightarrow 2$ เซลล์ ($2n$); ไมโอซิส $2n \\rightarrow 4$ เซลล์ ($n$)',
    ],
    tags: ['cell-division', 'meiosis', 'complex-mcq'],
    estimatedSeconds: 100,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-006',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การหายใจระดับเซลล์และเมแทบอลิซึม',
    subtopic: 'bio-complex-analysis',
    difficulty: 4,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับกระบวนการหายใจระดับเซลล์แบบใช้ออกซิเจนของกลูโคส แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'แก๊ส $\\text{O}_2$ ทำหน้าที่เป็นตัวรับอิเล็กตรอนตัวสุดท้ายในระบบถ่ายทอดอิเล็กตรอนแล้วรวมกับ $\\text{H}^+$ เกิดเป็นโมเลกุลน้ำ ($\\text{H}_2\\text{O}$)',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'ในขั้นตอนไกลโคไลซิสมีการปลดปล่อยแก๊ส $\\text{CO}_2$ ออกมา $2$ โมเลกุลต่อกลูโคส $1$ โมเลกุล',
        answer: 'no',
      },
      {
        id: '3',
        text: 'สารพิษไซยาไนด์ที่ยับยั้งคอมเพล็กซ์ IV ในระบบถ่ายทอดอิเล็กตรอน จะส่งผลให้การสร้าง $\\text{ATP}$ แบบ Oxidative phosphorylation ลดลงอย่างรุนแรง',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ ($\\frac{1}{2}\\text{O}_2 + 2\\text{H}^+ + 2e^- \\rightarrow \\text{H}_2\\text{O}$), ข้อย่อย 2 ไม่ใช่ (ไกลโคไลซิสเปลี่ยนกลูโคส $C_6$ เป็นไพรูเวต $2\\ C_3$ จึงไม่มีการปลดปล่อย $\\text{CO}_2$), ข้อย่อย 3 ใช่ (การยับยั้ง ETC หยุดการปั๊ม $\\text{H}^+$ และการสร้าง $\\text{ATP}$ แบบ Oxidative phosphorylation)',
      distractors: {
        '1': 'ใช่ — $\\text{O}_2$ เป็นตัวรับอิเล็กตรอนตัวสุดท้ายเกิดน้ำ',
        '2': 'ไม่ใช่ — ไกลโคไลซิสไม่ปล่อย $\\text{CO}_2$; $\\text{CO}_2$ ถูกปล่อยที่ขั้น Acetyl-CoA ($2$) และ Krebs cycle ($4$)',
        '3': 'ใช่ — เมื่อ ETC หยุดชะงักจะไม่สามารถสร้าง Proton gradient สำหรับ ATP synthase ได้',
      },
    },
    tips: [
      'เช็กจำนวนคาร์บอนในไกลโคไลซิส: $1 \\times C_6 \\rightarrow 2 \\times C_3$ คาร์บอนครบ 6 อะตอมจึงไม่มี $\\text{CO}_2$ หลุดออก!',
    ],
    tags: ['cell', 'cellular-respiration', 'complex-mcq'],
    estimatedSeconds: 110,
    source: 'original',
    version: 1,
  },

  // Strand 3: Animal & Human Systems (3 items: 007–009)
  {
    id: 'alevel-bio-p-cmp-007',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'ระบบประสาทและการส่งกระแสประสาท',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    figureSvg: renderActionPotentialSvg({
      title: 'การเปลี่ยนแปลงศักย์ไฟฟ้าเยื่อหุ้มแอกซอน',
      labels: ['1', '2', '3', '4', '5'],
    }),
    figureAltTh:
      'กราฟศักย์ไฟฟ้าเยื่อหุ้มแอกซอนแสดงช่วง 1 ระยะพัก (-70 mV), ช่วง 2 Depolarization พุ่งขึ้นสู่ +35 mV, ช่วง 3 Repolarization ลดลง, ช่วง 4 Hyperpolarization ต่ำกว่า -70 mV, ช่วง 5 กลับสู่ระยะพัก',
    stem: 'จากกราฟศักย์ไฟฟ้าเยื่อหุ้มแอกซอนดังภาพ พิจารณาข้อความต่อไปนี้แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'หากสิ่งเร้ากระตุ้นให้ศักย์ไฟฟ้าเพิ่มขึ้นจาก $-70\\ \\text{mV}$ เป็น $-62\\ \\text{mV}$ (ต่ำกว่า Threshold) แอกซอนจะเกิด Action potential ที่มีขนาดความสูงลดลงครึ่งหนึ่ง',
        answer: 'no',
      },
      {
        id: '2',
        text: 'ในช่วงที่ 4 (Hyperpolarization) เยื่อหุ้มเซลล์มีศักย์ไฟฟ้าเป็นลบมากกว่าระยะพัก เนื่องจากช่อง $\\text{K}^+$ แบบควบคุมด้วยความต่างศักย์ปิดช้ากว่าปกติ',
        answer: 'yes',
      },
      {
        id: '3',
        text: 'แอกซอนที่มีเยื่อไมอีลินหุ้มจะนำกระแสประสาทได้เร็วกว่าแอกซอนขนาดเดียวกันที่ไม่มีเยื่อไมอีลิน เนื่องจากการนำกระแสประสาทแบบก้าวกระโดด (Saltatory conduction) ระหว่างโนดออฟแรนเวียร์',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ไม่ใช่ (Action potential เป็นไปตามกฎ All-or-none หากไม่ถึง Threshold จะไม่เกิดเลย), ข้อย่อย 2 ใช่ (ช่อง $\\text{K}^+$ ปิดช้าทำให้ $\\text{K}^+$ ไหลออกเกินจนเกิด Undershoot), ข้อย่อย 3 ใช่ (Saltatory conduction เร่งความเร็วได้มาก)',
      distractors: {
        '1': 'ไม่ใช่ — Action potential เป็นแบบ All-or-none ไม่มีการเกิดครึ่งขนาด',
        '2': 'ใช่ — การไหลออกของ $\\text{K}^+$ ต่อเนื่องทำให้ศักย์ไฟฟ้าต่ำกว่า $-70\\ \\text{mV}$ ชั่วคราว',
        '3': 'ใช่ — กระแสประสาทกระโดดข้ามปลอกไมอีลินจาก Node of Ranvier หนึ่งไปยังอีกโนดหนึ่ง',
      },
    },
    tips: [
      'กฎ All-or-none: ถึง Threshold = เกิดเต็มขนาดเท่าเดิมเสมอ; ไม่ถึง = ไม่เกิด Action potential เลย',
    ],
    tags: ['human-systems', 'nervous', 'action-potential', 'complex-mcq'],
    estimatedSeconds: 110,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-008',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'ระบบภูมิคุ้มกันและหมู่เลือด',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับระบบภูมิคุ้มกันจำเพาะและหมู่เลือดของมนุษย์ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'เซลล์ทีผู้ช่วย (Helper T cell, $\\text{CD4}^+$) ทำหน้าที่หลั่งไซโทไคน์กระตุ้นทั้งเซลล์บี (B cell) และเซลล์ทีทำลายสิ่งแปลกปลอม (Cytotoxic T cell)',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'เซลล์ทีทำลายสิ่งแปลกปลอม (Cytotoxic T cell) ทำหน้าที่หลักในการสังเคราะห์และหลั่งแอนติบอดีเข้าสู่กระแสเลือด',
        answer: 'no',
      },
      {
        id: '3',
        text: 'ผู้ที่มีหมู่เลือด AB ในระบบ ABO มีทั้งแอนติเจน A และแอนติเจน B บนผิวเม็ดเลือดแดง และไม่มีแอนติบอดีทั้งแอนติ-A และแอนติ-B ในพลาสมา',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (Helper T cell เป็นศูนย์กลางกระตุ้นทั้ง Humoral และ Cell-mediated immunity), ข้อย่อย 2 ไม่ใช่ (ผู้สร้างและหลั่งแอนติบอดีคือ Plasma cell ที่พัฒนามาจาก B cell ส่วน Cytotoxic T cell หลั่ง Perforin/Granzyme ทำลายเซลล์ติดเชื้อโดยตรง), ข้อย่อย 3 ใช่ (หมู่ AB ไม่มีแอนติ-A และแอนติ-B ในพลาสมา)',
      distractors: {
        '1': 'ใช่ — เป็นเหตุผลที่เชื้อ HIV ซึ่งทำลาย Helper T cell ทำให้ภูมิคุ้มกันบกพร่องทั้งระบบ',
        '2': 'ไม่ใช่ — ผู้หลั่งแอนติบอดีคือ Plasma cell (จาก B cell) ไม่ใช่ Cytotoxic T cell',
        '3': 'ใช่ — จึงสามารถรับเม็ดเลือดแดงหมู่ A, B, AB, O ได้ในกรณีฉุกเฉินเมื่อ Rh เข้ากันได้',
      },
    },
    tips: [
      'จำบทบาทเซลล์ภูมิคุ้มกัน: B cell → Plasma cell (สร้าง Antibody); Helper T (สั่งการทั้งระบบ); Cytotoxic T (ฆ่าเซลล์ติดไวรัส/มะเร็ง)',
    ],
    tags: ['human-systems', 'immunity', 'blood-group', 'complex-mcq'],
    estimatedSeconds: 100,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-009',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'ระบบต่อมไร้ท่อและการรักษาดุลยภาพ',
    subtopic: 'bio-complex-analysis',
    difficulty: 4,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับฮอร์โมนและต่อมไร้ท่อของมนุษย์ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ฮอร์โมน ADH และออกซิโทซิน (Oxytocin) ถูกสังเคราะห์ขึ้นโดยเซลล์ประสาทหลั่งสารในไฮโพทาลามัส แล้วส่งลงมาเก็บและหลั่งที่ต่อมใต้สมองส่วนหลัง',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'พาราไทรอยด์ฮอร์โมน (PTH) และแคลซิโทนิน (Calcitonin) ทำงานร่วมกันในทิศทางเดียวกันเพื่อเพิ่มระดับ $\\text{Ca}^{2+}$ ในกระแสเลือด',
        answer: 'no',
      },
      {
        id: '3',
        text: 'ฮอร์โมนอัลโดสเทอโรน (Aldosterone) จากต่อมหมวกไตชั้นนอกกระตุ้นให้ท่อหน่วยไตดูดกลับ $\\text{Na}^+$ และขับ $\\text{K}^+$ เพิ่มขึ้น ช่วยรักษาระดับความดันเลือด',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (ต่อมใต้สมองส่วนหลังไม่ได้สร้างฮอร์โมนเอง แต่เก็บและหลั่ง ADH/Oxytocin ที่สร้างจากไฮโพทาลามัส), ข้อย่อย 2 ไม่ใช่ (PTH เพิ่ม $\\text{Ca}^{2+}$ ในเลือด ส่วน Calcitonin จากต่อมไทรอยด์ลด $\\text{Ca}^{2+}$ ในเลือด — ทำงานตรงข้ามกัน), ข้อย่อย 3 ใช่ (Aldosterone ดูดกลับ $\\text{Na}^+$ และน้ำตามมา)',
      distractors: {
        '1': 'ใช่ — จุดออกข้อสอบประจำเรื่องแหล่งสร้าง vs แหล่งหลั่งของต่อมใต้สมองส่วนหลัง',
        '2': 'ไม่ใช่ — PTH และ Calcitonin ทำงานตรงข้ามกัน (Antagonistic hormones)',
        '3': 'ใช่ — อัลโดสเทอโรนเป็น Mineralocorticoid จาก Adrenal cortex',
      },
    },
    tips: [
      'ระวัง 2 จุดฮิต: Posterior pituitary "ไม่สร้าง" แค่เก็บ-หลั่ง ADH/Oxytocin; Calcitonin = "Tone down" $\\text{Ca}^{2+}$ ในเลือด',
    ],
    tags: ['human-systems', 'endocrine', 'complex-mcq'],
    estimatedSeconds: 105,
    source: 'original',
    version: 1,
  },

  // Strand 4: Plant Structure & Function (3 items: 010–012)
  {
    id: 'alevel-bio-p-cmp-010',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การสังเคราะห์ด้วยแสงของพืช C3',
    subtopic: 'bio-complex-analysis',
    difficulty: 2,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับวัฏจักรคัลวินและการสังเคราะห์ด้วยแสงของพืช $C_3$ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'เอนไซม์รูบิสโก (Rubisco) เร่งปฏิกิริยาการรวมตัวของ $\\text{CO}_2$ กับ $\\text{RuBP}$ ($C_5$) ได้สารประกอบเสถียรตัวแรกคือ $\\text{PGA}$ ($C_3$) จำนวน $2$ โมเลกุล',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'ในขั้นตอนรีดักชัน (Reduction) ของวัฏจักรคัลวิน ใช้เฉพาะ $\\text{ATP}$ โดยไม่จำเป็นต้องใช้ $\\text{NADPH}$',
        answer: 'no',
      },
      {
        id: '3',
        text: 'ในการสังเคราะห์น้ำตาลไตรโอสฟอสเฟต ($\\text{G3P}$, $C_3$) สุทธิ $1$ โมเลกุลออกจากวัฏจักรคัลวิน ต้องตรึง $\\text{CO}_2$ จำนวน $3$ โมเลกุล',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ ($\\text{CO}_2 + \\text{RuBP} \\rightarrow 2\\ \\text{PGA}$), ข้อย่อย 2 ไม่ใช่ (ขั้น Reduction เปลี่ยน PGA เป็น G3P ต้องใช้ทั้ง $\\text{ATP}$ และ $\\text{NADPH}$), ข้อย่อย 3 ใช่ (ตรึง $3\\ \\text{CO}_2$ ได้ $6\\ \\text{G3P}$ ส่งออก $1\\ \\text{G3P}$ สุทธิ และนำ $5\\ \\text{G3P}$ กลับไปสร้าง $3\\ \\text{RuBP}$)',
      distractors: {
        '1': 'ใช่ — จึงเป็นที่มาของชื่อพืช $C_3$',
        '2': 'ไม่ใช่ — ขั้น Reduction ใช้ทั้ง $\\text{ATP}$ และ $\\text{NADPH}$ ส่วนขั้น Regeneration ใช้เฉพาะ $\\text{ATP}$',
        '3': 'ใช่ — คาร์บอน $3$ อะตอมใน $1\\ \\text{G3P}$ มาจาก $3\\ \\text{CO}_2$',
      },
    },
    tips: [
      'สรุปวัฏจักรคัลวินต่อ $3\\ \\text{CO}_2 \\rightarrow 1\\ \\text{G3P}$ สุทธิ: ใช้ $9\\ \\text{ATP}$ ($6$ ที่ Reduction + $3$ ที่ Regeneration) และ $6\\ \\text{NADPH}$',
    ],
    tags: ['plant', 'photosynthesis', 'calvin-cycle', 'complex-mcq'],
    estimatedSeconds: 100,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-011',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'โครงสร้างพืชใบเลี้ยงเดี่ยวกับใบเลี้ยงคู่และการลำเลียงน้ำ',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับโครงสร้างและการลำเลียงน้ำในพืชดอก แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ลำต้นพืชใบเลี้ยงเดี่ยวทั่วไป เช่น ข้าวโพด มีมัดท่อลำเลียงกระจายทั่วเนื้อเยื่อพื้นและไม่มีวาสคิวลาร์แคมเบียม จึงไม่เกิดการเติบโตขั้นที่ 2 แบบสร้างวงปี',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'ปรากฏการณ์กัตเตชัน (Guttation) คือการที่หยดน้ำซึมออกทางรูหยาดน้ำ (Hydathode) บริเวณขอบใบในเวลาเช้ามืดที่มีความชื้นสูง อันเนื่องมาจากแรงดันราก (Root pressure)',
        answer: 'yes',
      },
      {
        id: '3',
        text: 'การลำเลียงน้ำขึ้นสู่ยอดไม้ยืนต้นสูงกว่า $50$ เมตร มีแรงดันรากเป็นแรงขับเคลื่อนหลักเพียงอย่างเดียว',
        answer: 'no',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (มัดท่อลำเลียงกระจาย ไม่มี Vascular cambium), ข้อย่อย 2 ใช่ (Guttation เกิดจาก Root pressure เมื่อการคายน้ำต่ำมาก), ข้อย่อย 3 ไม่ใช่ (แรงขับเคลื่อนหลักของต้นไม้สูงคือแรงดึงจากการคายน้ำร่วมกับแรงโคฮีชัน-แอดฮีชันในไซเล็ม)',
      distractors: {
        '1': 'ใช่ — เป็นจุดแยกสำคัญระหว่างลำต้น Monocot กับ Dicot',
        '2': 'ใช่ — กัตเตชันขับน้ำเป็นหยดของเหลวทาง Hydathode ต่างจากการคายน้ำที่เป็นไอน้ำทางปากใบ',
        '3': 'ไม่ใช่ — แรงดันรากดันน้ำได้เพียงไม่กี่เมตร ต้นไม้สูงอาศัย Transpiration-Cohesion-Tension',
      },
    },
    tips: ['Root pressure → กัตเตชัน (ต้นเตี้ย/กลางคืนชื้น); Transpiration pull → ดึงน้ำขึ้นยอดไม้สูง'],
    tags: ['plant', 'anatomy', 'water-transport', 'complex-mcq'],
    estimatedSeconds: 100,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-012',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การสืบพันธุ์ของพืชดอกและฮอร์โมนพืช',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับการสืบพันธุ์และการงอกของเมล็ดพืชดอก แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ในการงอกของเมล็ดธัญพืช (เช่น ข้าวบาร์เลย์) เอ็มบริโอหลั่งฮอร์โมนจิบเบอเรลลินไปกระตุ้นชั้นอะลิวโรนให้สร้างเอนไซม์ $\\alpha$-อะไมเลสออกมาย่อยแป้งในเอนโดสเปิร์ม',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'สตรอว์เบอร์รีและน้อยหน่าจัดเป็นผลรวม (Multiple fruit) ที่เจริญมาจากรังไข่ของดอกย่อยหลายดอกบนช่อดอกเดียวกันเชื่อมรวมกัน',
        answer: 'no',
      },
      {
        id: '3',
        text: 'การตัดยอดอ่อนของต้นไม้ช่วยลดอิทธิพลการข่มของตายอด (Apical dominance) เนื่องจากระดับออกซินที่ส่งลงมาจากยอดลดลง ทำให้ตาข้างแตกเป็นกิ่งใหม่ได้มากขึ้น',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (กลไกคลาสสิกของ GA ในการงอกเมล็ดธัญพืช), ข้อย่อย 2 ไม่ใช่ (น้อยหน่าและสตรอว์เบอร์รีเจริญจากหลายรังไข่ใน "ดอกเดียว" จึงเป็นผลกลุ่ม Aggregate fruit; ผลรวม Multiple fruit เช่น สับปะรด ขนุน ยอ), ข้อย่อย 3 ใช่ (ตัดยอดลดออกซิน → ไซโทไคนินจากรากกระตุ้นตาข้างแตก)',
      distractors: {
        '1': 'ใช่ — น้ำเข้าเมล็ด → เอ็มบริโอหลั่ง GA → ชั้น Aleurone สร้าง $\\alpha$-amylase → ย่อยแป้งเป็นน้ำตาล',
        '2': 'ไม่ใช่ — น้อยหน่า/สตรอว์เบอร์รี/ลูกหว้าเป็น "ผลกลุ่ม" (1 ดอก หลายรังไข่) ไม่ใช่ผลรวม',
        '3': 'ใช่ — นี่คือหลักการตัดแต่งกิ่งไม้พุ่มให้แตกทรงพุ่มหนาแน่น',
      },
    },
    tips: [
      'ผลเดี่ยว (1 ดอก 1 รังไข่: มะม่วง ส้ม), ผลกลุ่ม (1 ดอก หลายรังไข่: น้อยหน่า สตรอว์เบอร์รี บัวหลวง), ผลรวม (หลายดอกในช่อ: สับปะรด ขนุน หม่อน)',
    ],
    tags: ['plant', 'reproduction', 'hormones', 'complex-mcq'],
    estimatedSeconds: 105,
    source: 'original',
    version: 1,
  },

  // Strand 5: Genetics & Evolution (3 items: 013–015)
  {
    id: 'alevel-bio-p-cmp-013',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การวิเคราะห์พงศาวลีและยีนบนโครโมโซมเพศ',
    subtopic: 'bio-complex-analysis',
    difficulty: 4,
    type: 'complex-mcq',
    figureSvg: renderPedigreeSvg({
      title: 'แผนผังพงศาวลีโรคฮีโมฟีเลีย (X-linked Recessive)',
      nodes: [
        { id: 'I-1', sex: 'M', affected: false, x: 110, y: 52 },
        { id: 'I-2', sex: 'F', affected: false, x: 210, y: 52 },
        { id: 'II-1', sex: 'M', affected: true, x: 70, y: 118 },
        { id: 'II-2', sex: 'F', affected: false, x: 160, y: 118 },
        { id: 'II-3', sex: 'M', affected: false, x: 250, y: 118 },
        { id: 'III-1', sex: 'M', affected: true, x: 170, y: 174 },
        { id: 'III-2', sex: 'F', affected: false, x: 240, y: 174 },
      ],
      marriages: [
        ['I-1', 'I-2'],
        ['II-2', 'II-3'],
      ],
      descents: [
        { parents: ['I-1', 'I-2'], children: ['II-1', 'II-2'] },
        { parents: ['II-2', 'II-3'], children: ['III-1', 'III-2'] },
      ],
    }),
    figureAltTh:
      'พงศาวลีโรคฮีโมฟีเลีย 3 รุ่น: I-1 (ชายปกติ) แต่งกับ I-2 (หญิงปกติ) มีลูกชาย II-1 เป็นโรค และลูกสาว II-2 ปกติ; II-2 แต่งกับ II-3 (ชายปกติ) มีลูกชาย III-1 เป็นโรค และลูกสาว III-2 ปกติ',
    stem: 'จากแผนผังพงศาวลีของโรคฮีโมฟีเลีย (ควบคุมด้วยยีนด้อยบนโครโมโซม X: $X^h$) ดังภาพ พิจารณาข้อความต่อไปนี้แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ทั้งบุคคล I-2 และบุคคล II-2 ต่างมีจีโนไทป์เป็นพาหะ ($X^H X^h$) อย่างแน่นอน $100\\%$',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'บุคคล III-1 ได้รับแอลลีลก่อโรค $X^h$ มาจากบิดา (บุคคล II-3)',
        answer: 'no',
      },
      {
        id: '3',
        text: 'บุคคล III-2 มีโอกาสเป็นพาหะของโรคฮีโมฟีเลียเท่ากับ $50\\%$',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (I-2 มีลูกชายป่วย II-1 และ II-2 มีลูกชายป่วย III-1 ทั้งคู่จึงต้องเป็น $X^H X^h$), ข้อย่อย 2 ไม่ใช่ (ลูกชาย III-1 ได้โครโมโซม $Y$ จากพ่อ II-3 และได้ $X^h$ จากแม่ II-2), ข้อย่อย 3 ใช่ (คู่ II-2 $X^H X^h \\times$ II-3 $X^H Y$ ให้ลูกสาว $X^H X^H$ หรือ $X^H X^h$ อย่างละ $50\\%$)',
      distractors: {
        '1': 'ใช่ — หญิงปกติที่มีลูกชายเป็นโรค X-linked recessive ต้องเป็นพาหะแน่นอน',
        '2': 'ไม่ใช่ — พ่อถ่ายทอดโครโมโซม $Y$ ให้ลูกชาย ไม่ได้ถ่ายทอดโครโมโซม $X$',
        '3': 'ใช่ — ลูกสาว III-2 ได้ $X^H$ จากพ่อ และมีโอกาส $1/2$ ที่จะได้ $X^h$ จากแม่',
      },
    },
    tips: ['โรค X-linked recessive ไม่มีทางถ่ายทอดจากพ่อสู่ลูกชาย (Father-to-son transmission = 0%)'],
    tags: ['genetics', 'pedigree', 'x-linked', 'complex-mcq'],
    estimatedSeconds: 115,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-014',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'การแสดงออกของยีนและเทคโนโลยีชีวภาพ',
    subtopic: 'bio-complex-analysis',
    difficulty: 3,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับพันธุศาสตร์ระดับโมเลกุลและพันธุวิศวกรรม แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ในเซลล์ยูคาริโอต การถอดรหัส (Transcription) และการตัดแต่งพรี-mRNA เกิดขึ้นในนิวเคลียส ก่อนที่ mRNA สมบูรณ์จะส่งออกไปยังไซโทซอลเพื่อแปลรหัส',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'ปฏิกิริยาลูกโซ่พอลิเมอเรส (PCR) ใช้เอนไซม์ดีเอ็นเอพอลิเมอเรสที่ทนความร้อน (เช่น *Taq* polymerase) เพราะในขั้นแยกสายดีเอ็นเอต้องใช้อุณหภูมิสูงประมาณ $94\\text{–}95^\\circ\\text{C}$',
        answer: 'yes',
      },
      {
        id: '3',
        text: 'เอนไซม์ตัดจำเพาะ (Restriction enzyme) ทำหน้าที่เชื่อมปลายเหนียว (Sticky ends) ของชิ้นส่วนดีเอ็นเอเข้ากับพลาสมิดด้วยพันธะฟอสโฟไดเอสเทอร์',
        answer: 'no',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (ยูคาริโอตแยกตำแหน่ง Transcription/Splicing ในนิวเคลียส และ Translation ในไซโทซอล), ข้อย่อย 2 ใช่ (*Taq* polymerase จากแบคทีเรียทนร้อนไม่เสียสภาพที่ $95^\\circ\\text{C}$), ข้อย่อย 3 ไม่ใช่ (เอนไซม์ตัดจำเพาะทำหน้าที่ "ตัด" ดีเอ็นเอที่ลำดับเบสจำเพาะ ส่วนตัว "เชื่อม" คือ DNA ligase)',
      distractors: {
        '1': 'ใช่ — ต่างจากโพรคาริโอตที่ถอดรหัสและแปลรหัสเกิดพร้อมกันได้ในไซโทซอล',
        '2': 'ใช่ — ขั้น Denaturation ของ PCR ใช้อุณหภูมิสูง $94\\text{–}95^\\circ\\text{C}$',
        '3': 'ไม่ใช่ — เอนไซม์ที่เชื่อมพันธะฟอสโฟไดเอสเทอร์คือ DNA ligase',
      },
    },
    tips: [
      'PCR 3 ขั้นวนซ้ำ: Denaturation ($\\sim 95^\\circ\\text{C}$) → Annealing ($\\sim 55\\text{–}65^\\circ\\text{C}$) → Extension ($\\sim 72^\\circ\\text{C}$ ด้วย *Taq*)',
    ],
    tags: ['genetics', 'molecular', 'pcr', 'complex-mcq'],
    estimatedSeconds: 100,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-bio-p-cmp-015',
    exam: 'alevel-bio',
    pool: 'practice',
    part: 'part1-bio',
    section: 'bio-complex',
    topic: 'วิวัฒนาการและสมดุลฮาร์ดี-ไวน์เบิร์ก',
    subtopic: 'bio-complex-analysis',
    difficulty: 2,
    type: 'complex-mcq',
    stem: 'พิจารณาข้อความต่อไปนี้เกี่ยวกับกลไกวิวัฒนาการและการคัดเลือกโดยธรรมชาติ แล้วเลือก "ใช่" หรือ "ไม่ใช่"',
    statements: [
      {
        id: '1',
        text: 'ประชากรจะคงอยู่ในสมดุลฮาร์ดี-ไวน์เบิร์กได้ก็ต่อเมื่อมีขนาดใหญ่มาก ผสมพันธุ์แบบสุ่ม ไม่มีมิวเทชัน ไม่มีการอพยพยีน และไม่มีการคัดเลือกโดยธรรมชาติ',
        answer: 'yes',
      },
      {
        id: '2',
        text: 'การดื้อยาปฏิชีวนะของแบคทีเรียเกิดจากแบคทีเรียจงใจสร้างการกลายพันธุ์ขึ้นใหม่หลังสัมผัสยาเพื่อเอาชีวิตรอดตามแนวคิดการใช้และไม่ใช้ของลามาร์ก',
        answer: 'no',
      },
      {
        id: '3',
        text: 'การเกิดสปีชีส์ใหม่แบบแอลโลพาทริก (Allopatric speciation) เริ่มต้นจากการมีสิ่งกีดขวางทางภูมิศาสตร์แบ่งแยกประชากรออกจากกันจนไม่มีการถ่ายเทยีน',
        answer: 'yes',
      },
    ],
    explanation: {
      summary:
        'ข้อย่อย 1 ใช่ (เงื่อนไข 5 ประการของ Hardy-Weinberg equilibrium), ข้อย่อย 2 ไม่ใช่ (การกลายพันธุ์ดื้อยาเกิดขึ้นแบบสุ่มอยู่ก่อนแล้ว ยาปฏิชีวนะเป็นเพียงปัจจัยคัดเลือกโดยธรรมชาติให้สายพันธุ์ดื้อยาอยู่รอดและขยายพันธุ์), ข้อย่อย 3 ใช่ (Allopatric = มีสิ่งกีดขวางทางภูมิศาสตร์)',
      distractors: {
        '1': 'ใช่ — ครบทั้ง 5 เงื่อนไขที่ทำให้ความถี่แอลลีลและจีโนไทป์คงที่',
        '2': 'ไม่ใช่ — อธิบายด้วย Natural selection ของดาร์วิน ไม่ใช่การจงใจกลายพันธุ์แบบลามาร์ก',
        '3': 'ใช่ — แตกต่างจาก Sympatric speciation ที่เกิดในพื้นที่เดียวกันโดยไม่มีสิ่งกีดขวางทางภูมิศาสตร์',
      },
    },
    tips: [
      'ระวังแนวคิดผิดเรื่องวิวัฒนาการ: สิ่งมีชีวิตไม่ได้ "ตั้งใจกลายพันธุ์" เพื่อรับมือสิ่งแวดล้อม แต่มิวเทชันเกิดสุ่มก่อน แล้วธรรมชาติคัดเลือกผู้เหมาะสมให้รอด!',
    ],
    tags: ['evolution', 'natural-selection', 'hardy-weinberg', 'complex-mcq'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
];
