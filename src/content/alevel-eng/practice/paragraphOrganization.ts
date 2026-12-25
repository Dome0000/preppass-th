import type { Question } from '../../../lib/schema';

/**
 * Practice Pool — Writing: Paragraph Organization (eng-paragraph-org)
 * 15 standalone mcq items = 15 blueprint items
 * Difficulty balance: 3 Easy (2), 10 Medium (3), 2 Hard (4, 5)
 */
export const practiceParagraphOrganization: Question[] = [
  // Kept ID alevel-eng-p-po-005 for backwards compatibility
  {
    id: 'alevel-eng-p-po-005',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 4,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) As a result, coastal towns have begun restoring mangrove belts as a natural buffer.
(2) Rising sea temperatures have intensified seasonal storms along tropical coastlines.
(3) In addition to absorbing wave energy, these roots create nurseries for juvenile fish.
(4) Stronger waves erode unprotected beaches and threaten nearby homes.`,
    choices: [
      { id: 'A', text: '1 - 2 - 4 - 3' },
      { id: 'B', text: '2 - 4 - 1 - 3' },
      { id: 'C', text: '2 - 1 - 3 - 4' },
      { id: 'D', text: '4 - 2 - 1 - 3' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'เรียงตามเหตุ→ผล→ทางแก้→ประโยชน์เสริม: (2) อุณหภูมิน้ำทะเลสูงทำให้พายุแรงขึ้น → (4) คลื่นแรงกัดเซาะชายฝั่ง → (1) ด้วยเหตุนี้จึงฟื้นฟูป่าชายเลน (mangrove belts) → (3) นอกจากซับแรงคลื่นแล้ว รากเหล่านี้ (these roots) ยังเป็นแหล่งอนุบาลลูกปลา',
      distractors: {
        A: 'ผิด — ขึ้นต้นด้วย As a result ไม่ได้เพราะยังไม่มีเหตุมาก่อน',
        B: 'ถูกต้อง — 2 → 4 → 1 → 3 เชื่อมโยงเหตุผลและคำอ้างอิง these roots สมบูรณ์',
        C: 'ผิด — เอา (4) ไว้ท้ายสุดทำให้ขัดลำดับเหตุผลและตัดตอนจาก (2)',
        D: 'ผิด — Stronger waves ใน (4) ควรตามหลังพายุแรงขึ้นใน (2)',
      },
    },
    tips: ['สังเกตคู่เชื่อม "mangrove belts" ใน (1) → "these roots" ใน (3) จะตัดตัวเลือกผิดได้ทันที'],
    tags: ['writing', 'paragraph-organization'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-006',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 2,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Within two weeks, the seedlings grow sturdy enough to be transplanted into rooftop planter boxes.
(2) Starting a balcony herb garden is easier than many apartment dwellers imagine.
(3) First, fill small biodegradable pots with light potting mix and press basil or mint seeds gently beneath the surface.
(4) Next, place the pots near a sunny window and mist the soil daily so it stays damp without becoming waterlogged.`,
    choices: [
      { id: 'A', text: '2 - 3 - 4 - 1' },
      { id: 'B', text: '3 - 2 - 4 - 1' },
      { id: 'C', text: '2 - 4 - 3 - 1' },
      { id: 'D', text: '1 - 2 - 3 - 4' },
    ],
    answer: 'A',
    explanation: {
      summary:
        'โครงสร้างลำดับขั้นตอน (Process): (2) ประโยคหัวเรื่องแนะนำการปลูกสมุนไพรบนระเบียง → (3) First ใส่ดินและหยอดเมล็ด → (4) Next วางริมหน้าต่างที่มีแดดและฉีดพรมน้ำ → (1) Within two weeks ต้นกล้าโตพอย้ายลงกระถางใหญ่',
      distractors: {
        A: 'ถูกต้อง — 2 → 3 → 4 → 1 เรียงตาม First → Next → Within two weeks',
        B: 'ผิด — เอาขั้นตอน First (3) มาก่อนประโยคเปิดหัวเรื่อง (2)',
        C: 'ผิด — เอา Next (4) มาก่อน First (3)',
        D: 'ผิด — เอาผลลัพธ์หลัง 2 สัปดาห์ (1) มาขึ้นต้นไม่ได้',
      },
    },
    tips: ['ข้อสอบแบบขั้นตอนให้จับคู่คำเชื่อมลำดับเวลาทันที: Topic Sentence → First → Next → Within two weeks'],
    tags: ['writing', 'paragraph-organization', 'process'],
    estimatedSeconds: 60,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-007',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 2,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Before the 1960s, most books had to be returned in person to the exact branch where they were borrowed.
(2) Today, automated sorting belts and barcode scanners allow readers to drop off volumes at any neighborhood branch.
(3) Public library lending has undergone a quiet revolution in convenience over the past half century.
(4) This simple change encouraged commuters to borrow books near their workplaces and return them near home.`,
    choices: [
      { id: 'A', text: '1 - 3 - 2 - 4' },
      { id: 'B', text: '3 - 1 - 2 - 4' },
      { id: 'C', text: '3 - 2 - 1 - 4' },
      { id: 'D', text: '2 - 4 - 3 - 1' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'เรียงตามลำดับอดีตสู่ปัจจุบัน: (3) ประโยคเปิดภาพรวมการเปลี่ยนแปลงในรอบครึ่งศตวรรษ → (1) ก่อนทศวรรษ 1960 ต้องคืนสาขาเดิม → (2) ปัจจุบัน (Today) คืนต่างสาขาได้ด้วยระบบอัตโนมัติ → (4) การเปลี่ยนแปลงง่าย ๆ นี้ (This simple change) ช่วยให้คนทำงานยืม–คืนสะดวกขึ้น',
      distractors: {
        A: 'ผิด — ประโยค (3) เป็นประโยคหัวเรื่องกว้างที่ควรเปิดย่อหน้า',
        B: 'ถูกต้อง — 3 → 1 → 2 → 4 ชัดเจนทั้งลำดับเวลาและคำอ้างอิง This simple change',
        C: 'ผิด — เอา Today (2) มาก่อน Before the 1960s (1) ทำให้ "This simple change" ใน (4) ขาดความต่อเนื่อง',
        D: 'ผิด — เอาอดีต (1) ไปปิดท้ายไม่สมเหตุสมผล',
      },
    },
    tips: [
      'เทียบคำบอกเวลาอดีต–ปัจจุบัน: Before the 1960s (1) → Today (2) → ผลลัพธ์ This simple change (4)',
    ],
    tags: ['writing', 'paragraph-organization', 'chronology'],
    estimatedSeconds: 65,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-008',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 2,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Consequently, astronauts aboard the orbital station must strap themselves to resistance machines for two hours every day.
(2) Without Earth's constant pull, leg muscles weaken and bones gradually lose mineral density.
(3) Floating effortlessly in microgravity looks playful in video clips, yet it poses a serious challenge to the human body.
(4) These daily workouts keep crew members strong enough to walk safely once their capsule splashes down back on Earth.`,
    choices: [
      { id: 'A', text: '3 - 2 - 1 - 4' },
      { id: 'B', text: '2 - 3 - 1 - 4' },
      { id: 'C', text: '3 - 1 - 2 - 4' },
      { id: 'D', text: '1 - 4 - 3 - 2' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(3) เปิดประเด็นว่าสภาพไร้น้ำหนักเป็นความท้าทายต่อร่างกาย → (2) อธิบายผลกระทบ (กล้ามเนื้ออ่อนแรง กระดูกบางลง) → (1) ดังนั้น (Consequently) นักบินอวกาศจึงต้องออกกำลังกายวันละ 2 ชม. → (4) การฝึกประจำวันเหล่านี้ (These daily workouts) ช่วยให้เดินได้เมื่อกลับสู่โลก',
      distractors: {
        A: 'ถูกต้อง — 3 → 2 → 1 → 4 เชื่อมเหตุ→ผล→ทางแก้→ประโยชน์สมบูรณ์',
        B: "ผิด — (2) พูดถึง Without Earth's constant pull ก่อนที่ (3) จะแนะนำหัวข้อ microgravity",
        C: 'ผิด — ใส่ Consequently (1) ก่อนที่จะบอกเหตุผลเรื่องกล้ามเนื้อและกระดูกใน (2)',
        D: 'ผิด — ขึ้นต้นด้วยคำเชื่อมสรุปผล Consequently ไม่ได้',
      },
    },
    tips: ['คู่เชื่อมที่ชัดเจนมากคือ "for two hours every day" ใน (1) → "These daily workouts" ใน (4)'],
    tags: ['writing', 'paragraph-organization', 'science'],
    estimatedSeconds: 65,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-009',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) For example, bright orange cones alert drivers to roadwork from hundreds of meters away even in heavy drizzle.
(2) Color psychologists and safety engineers carefully select high-visibility hues to guide split-second human decisions.
(3) By contrast, calm shades of pale green and blue are often chosen for hospital waiting rooms to lower heart rates.
(4) Understanding how different wavelengths trigger alertness or relaxation allows designers to shape public spaces intentionally.`,
    choices: [
      { id: 'A', text: '2 - 3 - 1 - 4' },
      { id: 'B', text: '2 - 1 - 3 - 4' },
      { id: 'C', text: '1 - 3 - 2 - 4' },
      { id: 'D', text: '4 - 2 - 1 - 3' },
    ],
    answer: 'B',
    explanation: {
      summary:
        '(2) ประโยคหัวเรื่องเรื่องการเลือกสีเพื่อชี้นำการรับรู้ของมนุษย์ → (1) For example ยกตัวอย่างสีส้มสดที่กระตุ้นความตื่นตัว → (3) By contrast เปรียบเทียบตรงข้ามกับสีเขียวอ่อนและฟ้าที่ช่วยให้ผ่อนคลาย → (4) สรุปปิดย่อหน้าโดยรวมทั้งสองฝั่ง (alertness or relaxation)',
      distractors: {
        A: 'ผิด — เอา By contrast (3) มาก่อนตัวอย่างแรก For example (1) ไม่ได้',
        B: 'ถูกต้อง — 2 → 1 → 3 → 4 เรียงโครงสร้าง Topic → Example → Contrast → Conclusion สมบูรณ์',
        C: 'ผิด — ขึ้นต้นด้วย For example ไม่ได้',
        D: 'ผิด — ประโยค (4) สรุปรวม alertness or relaxation ต้องอยู่ปิดท้าย',
      },
    },
    tips: [
      'เช็กประโยคสรุป: คำว่า "alertness or relaxation" ใน (4) เป็นการรวมสองตัวอย่าง (1) และ (3) ไว้ปิดท้าย',
    ],
    tags: ['writing', 'paragraph-organization', 'contrast'],
    estimatedSeconds: 70,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-010',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Although the insects weigh less than a gram, their combined flapping produces enough vibration to dislodge trapped pollen grains.
(2) Tomato and blueberry blossoms hold their pollen tightly inside slender tubes that ordinary honeybees struggle to open.
(3) Farmers who grow greenhouse tomatoes therefore frequently purchase colonies of bumblebees to boost fruit yields naturally.
(4) Bumblebees overcome this barrier through a remarkable technique called "buzz pollination," gripping the flower and vibrating their flight muscles rapidly.`,
    choices: [
      { id: 'A', text: '2 - 4 - 1 - 3' },
      { id: 'B', text: '2 - 1 - 4 - 3' },
      { id: 'C', text: '4 - 1 - 2 - 3' },
      { id: 'D', text: '3 - 2 - 4 - 1' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(2) เปิดประเด็นอุปสรรคของดอกมะเขือเทศและบลูเบอร์รีที่เกสรปิดแน่น → (4) แมลงภู่แก้ "อุปสรรคนี้ (this barrier)" ด้วยวิธี buzz pollination ที่สั่นกล้ามเนื้อปีก → (1) แม้แมลงเหล่านี้ (the insects) จะหนักไม่ถึง 1 กรัม แต่แรงสั่นก็ทำให้เกสรหลุดออกมาได้ → (3) ดังนั้น (therefore) เกษตรกรจึงนิยมเลี้ยงแมลงภู่ในเรือนกระจก',
      distractors: {
        A: 'ถูกต้อง — 2 → 4 → 1 → 3 โซ่คำอ้างอิง this barrier → vibrating → vibration ลงตัวทุกข้อ',
        B: 'ผิด — (1) พูดถึง "combined flapping" และ "vibration" ก่อนที่ (4) จะแนะนำแมลงภู่และการสั่นปีก',
        C: 'ผิด — (4) มีคำว่า "this barrier" จึงขึ้นต้นไม่ได้',
        D: 'ผิด — (3) มีคำว่า "therefore" เป็นประโยคสรุปผล ต้องอยู่ท้ายสุด',
      },
    },
    tips: [
      'คู่เชื่อมคำพ้องราก: "vibrating" ใน (4) → "vibration" ใน (1) และ "this barrier" ใน (4) อ้างถึงปัญหาใน (2)',
    ],
    tags: ['writing', 'paragraph-organization', 'biology'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-011',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) That modest pause gives the shopper a chance to distinguish genuine necessity from a fleeting emotional urge.
(2) Online retailers design one-click checkout buttons to minimize friction between spotting an item and paying for it.
(3) Personal-finance coaches therefore recommend a "48-hour wishlist rule": leave non-essential items in the digital cart for two full days before deciding.
(4) While convenient for routine groceries, such frictionless purchasing makes impulse spending far harder to resist.`,
    choices: [
      { id: 'A', text: '2 - 3 - 1 - 4' },
      { id: 'B', text: '2 - 4 - 3 - 1' },
      { id: 'C', text: '4 - 2 - 3 - 1' },
      { id: 'D', text: '3 - 1 - 2 - 4' },
    ],
    answer: 'B',
    explanation: {
      summary:
        '(2) ร้านออนไลน์ออกแบบปุ่มสั่งซื้อคลิกเดียวเพื่อลดแรงเสียดทาน → (4) การซื้อไร้แรงเสียดทานดังกล่าว (such frictionless purchasing) ทำให้ยั้งใจจากการซื้อตามอารมณ์ได้ยาก → (3) ดังนั้น (therefore) โค้ชการเงินจึงแนะนำกฎรอ 48 ชม. → (1) ช่วงพักสั้น ๆ นั้น (That modest pause) ช่วยให้แยกความจำเป็นออกจากความอยากชั่ววูบ',
      distractors: {
        A: 'ผิด — เอา (4) ไปไว้หลังวิธีแก้ใน (3) และ (1) ทำให้เสียลำดับปัญหา→ทางแก้',
        B: 'ถูกต้อง — 2 → 4 → 3 → 1 ครบทุกคู่เชื่อมโยง (minimize friction → such frictionless purchasing; 48-hour rule → That modest pause)',
        C: 'ผิด — (4) ขึ้นต้นด้วย "such frictionless purchasing" ไม่ได้',
        D: 'ผิด — (3) มี "therefore" ขึ้นต้นไม่ได้',
      },
    },
    tips: [
      'ตามรอยกลุ่มคำชี้เฉพาะ: minimize friction (2) → such frictionless purchasing (4) → 48-hour rule (3) → That modest pause (1)',
    ],
    tags: ['writing', 'paragraph-organization', 'finance'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-012',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Rather than letting the fruit rot on orchard floors, regional cooperatives began drying and milling surplus bananas into gluten-free flour.
(2) Up to twenty percent of bananas harvested on small tropical farms are rejected by export supermarkets simply for curved shapes or bruised skins.
(3) This upcycled ingredient now supplies local bakeries with a shelf-stable product while raising farmers' annual earnings by nearly a fifth.
(4) Although cosmetically imperfect, these rejected bunches are just as nutritious and sweet as premium store-bought fruit.`,
    choices: [
      { id: 'A', text: '2 - 4 - 1 - 3' },
      { id: 'B', text: '2 - 1 - 4 - 3' },
      { id: 'C', text: '4 - 2 - 1 - 3' },
      { id: 'D', text: '1 - 3 - 2 - 4' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(2) กล้วยถึง 20% ถูกคัดทิ้งเพราะรูปร่างหรือเปลือกช้ำ → (4) แม้รูปลักษณ์ไม่สวย แต่กล้วยที่ถูกคัดทิ้งเหล่านี้ (these rejected bunches) ก็ยังมีคุณค่าทางโภชนาการเท่ากัน → (1) แทนที่จะปล่อยให้เน่า สหกรณ์จึงนำมาอบและบดเป็นแป้งกล้วย → (3) วัตถุดิบแปรรูปเพิ่มมูลค่านี้ (This upcycled ingredient) ช่วยเพิ่มรายได้เกษตรกร',
      distractors: {
        A: 'ถูกต้อง — 2 → 4 → 1 → 3 เชื่อม rejected → these rejected bunches → milling into flour → This upcycled ingredient',
        B: 'ผิด — เอา (4) ไปวางคั่นระหว่างการทำแป้ง (1) กับ This upcycled ingredient (3) ทำให้ขาดความต่อเนื่อง',
        C: 'ผิด — (4) ขึ้นต้นด้วย "these rejected bunches" ไม่ได้',
        D: 'ผิด — (1) พูดถึง "the fruit" ก่อนที่จะแนะนำกล้วยใน (2)',
      },
    },
    tips: [
      'คู่เชื่อมเด็ดขาด: "milling surplus bananas into gluten-free flour" (1) ต้องติดกับ "This upcycled ingredient" (3)',
    ],
    tags: ['writing', 'paragraph-organization', 'food-waste'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-013',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) When a bridge or tall tower vibrates during heavy gusts, these embedded filaments bend slightly, altering the light signal traveling through them.
(2) Civil engineers can now monitor the structural health of aging bridges in real time using hair-thin optical fibers.
(3) By reading those tiny shifts from a central dashboard, inspectors detect hidden cracks months before they become visible to the naked eye.
(4) Technicians bond the glass fibers directly onto steel cables and concrete beams during routine maintenance.`,
    choices: [
      { id: 'A', text: '2 - 1 - 4 - 3' },
      { id: 'B', text: '2 - 4 - 1 - 3' },
      { id: 'C', text: '4 - 2 - 1 - 3' },
      { id: 'D', text: '2 - 4 - 3 - 1' },
    ],
    answer: 'B',
    explanation: {
      summary:
        '(2) เปิดเรื่องการตรวจสุขภาพสะพานด้วยเส้นใยแก้วนำแสง → (4) ช่างติดตั้งเส้นใยแก้ว (the glass fibers) บนสายเคเบิลและคานคอนกรีต → (1) เมื่อสะพานสั่น เส้นใยที่ฝังไว้เหล่านี้ (these embedded filaments) จะงอเล็กน้อยทำให้สัญญาณแสงเปลี่ยน → (3) การอ่านค่าความเปลี่ยนแปลงเล็กน้อยเหล่านั้น (those tiny shifts) ช่วยให้พบรอยร้าวก่อนมองเห็นด้วยตาเปล่า',
      distractors: {
        A: 'ผิด — (1) พูดถึง "these embedded filaments" ก่อนที่จะอธิบายวิธีติดตั้งใน (4)',
        B: 'ถูกต้อง — 2 → 4 → 1 → 3 เรียงตามลำดับการติดตั้ง→การทำงาน→การวิเคราะห์ผล',
        C: 'ผิด — (4) พูดถึง "the glass fibers" ซึ่งต้องตามหลังการแนะนำ "optical fibers" ใน (2)',
        D: 'ผิด — (3) พูดถึง "those tiny shifts" ก่อนที่ (1) จะพูดถึงการเปลี่ยนสัญญาณแสง',
      },
    },
    tips: [
      'ตามรอยคำนามเรียกซ้ำ: optical fibers (2) → the glass fibers (4) → these embedded filaments (1) → those tiny shifts (3)',
    ],
    tags: ['writing', 'paragraph-organization', 'engineering'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-014',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) However, storing sensitive medical files across thousands of small clinics exposed records to accidental loss whenever local servers failed.
(2) Shifting from paper charts to electronic health records initially promised faster diagnoses and fewer prescription errors.
(3) Today, encrypted national health clouds allow authorized doctors to access an emergency patient's allergy list within seconds while keeping data backed up securely.
(4) To resolve this vulnerability, health ministries began investing in standardized cloud networks protected by multi-factor authentication.`,
    choices: [
      { id: 'A', text: '2 - 1 - 4 - 3' },
      { id: 'B', text: '2 - 4 - 1 - 3' },
      { id: 'C', text: '1 - 2 - 4 - 3' },
      { id: 'D', text: '2 - 1 - 3 - 4' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(2) จุดเริ่มต้นของการเปลี่ยนจากเวชระเบียนกระดาษเป็นอิเล็กทรอนิกส์ (initially) → (1) However การเก็บไว้ในเซิร์ฟเวอร์คลินิกย่อยเสี่ยงข้อมูลสูญหาย → (4) เพื่อแก้ช่องโหว่นี้ (this vulnerability) กระทรวงสาธารณสุขจึงลงทุนสร้างเครือข่ายคลาวด์มาตรฐาน → (3) ปัจจุบัน (Today) แพทย์จึงเข้าถึงประวัติแพ้ยาได้ในไม่กี่วินาทีอย่างปลอดภัย',
      distractors: {
        A: 'ถูกต้อง — 2 → 1 → 4 → 3 เรียงตามพัฒนาการ initially → However → resolve this vulnerability → Today',
        B: 'ผิด — (4) พูดถึง "this vulnerability" ก่อนที่จะบอกปัญหาใน (1)',
        C: 'ผิด — ขึ้นต้นด้วย However ไม่ได้',
        D: 'ผิด — เอาผลลัพธ์ปัจจุบัน Today (3) มาก่อนการเริ่มลงทุนแก้ปัญหาใน (4)',
      },
    },
    tips: ['เช็กกรอบเวลา: initially (2) → ปัญหาในอดีต (1) → เริ่มแก้ปัญหา (4) → ผลลัพธ์ในปัจจุบัน Today (3)'],
    tags: ['writing', 'paragraph-organization', 'healthcare'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-015',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) During that rehearsal period, a single song may be revised dozens of times as young males copy subtle trills from older neighbors.
(2) Songbirds are not born knowing the full melodies they will sing as adults.
(3) Much like human infants learning speech, fledgling sparrows spend their first spring listening closely to adult tutors before babbling imperfect notes of their own.
(4) By their second summer, each bird settles into a distinct local dialect that reveals which valley or woodland it grew up in.`,
    choices: [
      { id: 'A', text: '2 - 1 - 3 - 4' },
      { id: 'B', text: '2 - 3 - 1 - 4' },
      { id: 'C', text: '3 - 2 - 1 - 4' },
      { id: 'D', text: '2 - 3 - 4 - 1' },
    ],
    answer: 'B',
    explanation: {
      summary:
        '(2) ประโยคหัวเรื่อง: นกร้องเพลงไม่ได้เกิดมาแล้วร้องทำนองเต็มเป็นทันที → (3) เหมือนเด็กทารก ลูกนกใช้ฤดูใบไม้ผลิแรกฟังและหัดส่งเสียง (babbling imperfect notes) → (1) ระหว่างช่วงฝึกซ้อมนั้น (During that rehearsal period) เพลงถูกปรับแก้หลายสิบครั้ง → (4) เมื่อถึงฤดูร้อนที่สอง (By their second summer) นกแต่ละตัวจะมีสำเนียงท้องถิ่นของตนเอง',
      distractors: {
        A: 'ผิด — (1) พูดถึง "that rehearsal period" ก่อนที่ (3) จะแนะนำช่วงหัดร้องในฤดูใบไม้ผลิแรก',
        B: 'ถูกต้อง — 2 → 3 → 1 → 4 ลำดับพัฒนาการของลูกนกชัดเจน',
        C: 'ผิด — (2) เป็น Topic Sentence ที่เปิดประเด็นกว้างกว่า (3)',
        D: 'ผิด — เอาผลลัพธ์ฤดูร้อนที่สอง (4) มาก่อนช่วงฝึกซ้อม (1)',
      },
    },
    tips: [
      'ตามลำดับช่วงวัยของนก: not born knowing (2) → first spring (3) → that rehearsal period (1) → second summer (4)',
    ],
    tags: ['writing', 'paragraph-organization', 'nature'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-016',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Such low-pressure gatherings lowered the intimidation barrier, drawing nearly twice as many first-time borrowers as traditional library tours.
(2) Hoping to reach teenagers who rarely stepped inside public libraries, librarians in Melbourne tried hosting monthly "silent book cafés" with free hot cocoa.
(3) Instead of forcing attendees to discuss assigned chapters, hosts simply set a forty-five-minute timer for everyone to read whatever comic, novel, or magazine they brought.
(4) Once the timer chimed, participants were free either to chat casually about their picks or to head home without speaking a word.`,
    choices: [
      { id: 'A', text: '2 - 3 - 4 - 1' },
      { id: 'B', text: '2 - 4 - 3 - 1' },
      { id: 'C', text: '3 - 4 - 2 - 1' },
      { id: 'D', text: '2 - 1 - 3 - 4' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(2) บรรณารักษ์เมลเบิร์นจัดกิจกรรม silent book cafés เพื่อดึงดูดวัยรุ่น → (3) กติกาคือตั้งเวลา 45 นาทีให้ทุกคนอ่านอะไรก็ได้ตามใจ → (4) เมื่อนาฬิกาจับเวลาดังขึ้น (Once the timer chimed) จะคุยต่อหรือกลับบ้านเลยก็ได้ → (1) การรวมตัวแบบไร้แรงกดดันเช่นนี้ (Such low-pressure gatherings) ดึงผู้ยืมหน้าใหม่ได้เกือบสองเท่า',
      distractors: {
        A: 'ถูกต้อง — 2 → 3 → 4 → 1 เรียงตามลำดับกิจกรรมและผลลัพธ์ครบถ้วน',
        B: 'ผิด — (4) พูดถึง "Once the timer chimed" ก่อนที่จะตั้งเวลา 45 นาทีใน (3)',
        C: 'ผิด — (3) พูดถึง attendees และ hosts ก่อนที่ (2) จะแนะนำกิจกรรม',
        D: 'ผิด — (1) เป็นประโยคสรุปผลลัพธ์ ต้องอยู่ท้ายสุด',
      },
    },
    tips: ['คู่เชื่อมเด็ดขาด: "set a forty-five-minute timer" (3) → "Once the timer chimed" (4)'],
    tags: ['writing', 'paragraph-organization', 'education'],
    estimatedSeconds: 70,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-017',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) In reality, meteorologists define "a 40 percent chance of rain" to mean that four out of ten times under identical atmospheric conditions, measurable rain falls at a given point.
(2) Many smartphone users misread weather icons, assuming a 40 percent rain forecast means it will rain for forty percent of the afternoon.
(3) Knowing how this probability works helps outdoor event planners weigh risk far more accurately than simply glancing at a cloud icon.
(4) Others mistakenly believe the figure indicates that four-tenths of the city will get drenched while the rest stays completely dry.`,
    choices: [
      { id: 'A', text: '2 - 1 - 4 - 3' },
      { id: 'B', text: '2 - 4 - 1 - 3' },
      { id: 'C', text: '1 - 2 - 4 - 3' },
      { id: 'D', text: '2 - 4 - 3 - 1' },
    ],
    answer: 'B',
    explanation: {
      summary:
        'โครงสร้าง ความเข้าใจผิดที่ 1 → ความเข้าใจผิดที่ 2 → ความจริงที่ถูกต้อง → ประโยชน์ของการเข้าใจถูก: (2) Many users เข้าใจผิดแบบที่ 1 → (4) Others เข้าใจผิดแบบที่ 2 → (1) In reality นักอุตุนิยมวิทยานิยามความหมายที่แท้จริง → (3) การเข้าใจความน่าจะเป็นนี้ (this probability) ช่วยวางแผนงานกลางแจ้งได้แม่นยำขึ้น',
      distractors: {
        A: 'ผิด — เอา In reality (1) มาคั่นกลางระหว่าง Many users (2) กับ Others (4)',
        B: 'ถูกต้อง — 2 → 4 → 1 → 3 คู่เชื่อม Many... → Others... → In reality... สมบูรณ์แบบ',
        C: 'ผิด — ขึ้นต้นด้วย In reality ไม่ได้เพราะต้องมี misconception มาก่อน',
        D: 'ผิด — (3) พูดถึง "this probability" ซึ่งต้องตามหลังคำอธิบายจริงใน (1)',
      },
    },
    tips: [
      'จับคู่โครงสร้างคลาสสิก: Many [people] believe... → Others believe... → In reality / However...',
    ],
    tags: ['writing', 'paragraph-organization', 'science'],
    estimatedSeconds: 75,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-018',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 3,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Yet by placing tiny reflective mirrors along highway shoulders, conservationists have slashed nighttime deer collisions along forest corridors by more than half.
(2) Rural highways cutting through national parks create deadly barriers for nocturnal wildlife crossing in search of water.
(3) Startled by that flickering wall of red light, animals freeze safely beside the treeline until the traffic passes.
(4) When oncoming headlights strike the angled reflectors, they bounce thin red beams sideways into the woods rather than toward drivers.`,
    choices: [
      { id: 'A', text: '2 - 1 - 4 - 3' },
      { id: 'B', text: '2 - 4 - 1 - 3' },
      { id: 'C', text: '1 - 4 - 3 - 2' },
      { id: 'D', text: '2 - 1 - 3 - 4' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(2) เปิดปัญหาถนนตัดผ่านอุทยานเป็นอันตรายต่อสัตว์กลางคืน → (1) Yet นักอนุรักษ์ติดกระจกสะท้อนแสงเล็ก ๆ ริมทางจนลดการชนกวางได้กว่าครึ่ง → (4) อธิบายกลไกเมื่อไฟหน้ารถส่องโดนตัวสะท้อน (the angled reflectors) จะสะท้อนลำแสงสีแดงเข้าป่า → (3) สัตว์ตกใจกับแนวแสงสีแดงกะพริบนั้น (that flickering wall of red light) จึงหยุดรอจนรถผ่านไป',
      distractors: {
        A: 'ถูกต้อง — 2 → 1 → 4 → 3 เชื่อม reflective mirrors → angled reflectors → red beams → that flickering wall of red light',
        B: 'ผิด — (4) พูดถึง "the angled reflectors" ก่อนที่ (1) จะแนะนำกระจกสะท้อนแสง',
        C: 'ผิด — ขึ้นต้นด้วย Yet ไม่ได้',
        D: 'ผิด — (3) พูดถึง "red light" ก่อนที่ (4) จะบอกว่าลำแสงเป็นสีแดง',
      },
    },
    tips: ['ตามคำระบุสีและลักษณะ: "red beams" ใน (4) → "that flickering wall of red light" ใน (3)'],
    tags: ['writing', 'paragraph-organization', 'conservation'],
    estimatedSeconds: 80,
    source: 'original',
    version: 1,
  },
  {
    id: 'alevel-eng-p-po-019',
    exam: 'alevel-eng',
    pool: 'practice',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    subtopic: 'eng-paragraph-org',
    difficulty: 5,
    type: 'mcq',
    stem: `Choose the best sequence to form a coherent paragraph:
(1) Far from signaling laziness, this unhurried phase allows scattered observations to recombine below conscious awareness.
(2) Breakthrough ideas rarely strike while an inventor is frantically staring at a blank spreadsheet at midnight.
(3) Psychologists refer to this quiet cognitive stage as "incubation," a process often triggered during mundane routines like showering or folding laundry.
(4) Historically, accounts from mathematicians, novelists, and biochemists alike describe stepping away from an impossible puzzle only to see the answer surface effortlessly the next morning.
(5) Building deliberate breaks into intense project timelines may therefore be just as essential to innovation as focused analytical effort.`,
    choices: [
      { id: 'A', text: '2 - 4 - 3 - 1 - 5' },
      { id: 'B', text: '2 - 3 - 1 - 4 - 5' },
      { id: 'C', text: '4 - 2 - 3 - 1 - 5' },
      { id: 'D', text: '2 - 4 - 1 - 3 - 5' },
    ],
    answer: 'A',
    explanation: {
      summary:
        '(2) ประโยคหัวเรื่อง: ไอเดียก้าวกระโดดมักไม่เกิดตอนจ้องหน้าจอเครียด ๆ → (4) หลักฐานทางประวัติศาสตร์จากนักคณิตศาสตร์/นักเขียนที่ถอยห่างจากปัญหาแล้วคิดออกตอนเช้า → (3) นักจิตวิทยาเรียกช่วงสงบนี้ว่า "incubation" → (1) ช่วงที่ไม่เร่งรีบนี้ (this unhurried phase) ไม่ใช่ความขี้เกียจ แต่เปิดให้สมองเชื่อมโยงข้อมูลใต้จิตสำนึก → (5) ดังนั้น (therefore) การจัดเวลาพักอย่างตั้งใจจึงสำคัญไม่แพ้การคิดวิเคราะห์อย่างหนัก',
      distractors: {
        A: 'ถูกต้อง — 2 → 4 → 3 → 1 → 5 ลำดับข้อโต้แย้ง หลักฐาน นิยาม อธิบายกลไก และสรุป ลงตัวสมบูรณ์',
        B: 'ผิด — (3) พูดถึง "this quiet cognitive stage" ซึ่งต้องอ้างถึงการถอยห่างจากปัญหาใน (4) ก่อน',
        C: 'ผิด — (2) เป็นประโยคหัวเรื่องที่เปิดประเด็นได้ครอบคลุมกว่า (4)',
        D: 'ผิด — (1) อธิบายขยายความช่วง "incubation" (this unhurried phase) จึงควรตามหลังนิยามใน (3)',
      },
    },
    tips: [
      'โจทย์ 5 ประโยคระดับยากให้เช็กว่า "this + นามนามธรรม" (this quiet stage, this unhurried phase) อ้างถึงแนวคิดในประโยคใดแน่',
    ],
    tags: ['writing', 'paragraph-organization', 'creativity'],
    estimatedSeconds: 95,
    source: 'original',
    version: 1,
  },
];
