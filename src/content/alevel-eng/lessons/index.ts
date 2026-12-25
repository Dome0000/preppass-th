import type { Lesson } from '../../../lib/schema';

export const alevelEngLessons: Lesson[] = [
  {
    id: 'alevel-eng-lesson-listening-speaking',
    exam: 'alevel-eng',
    part: 'listening-speaking',
    section: 'short-conversations',
    topic: 'Listening & Speaking Expressions',
    titleTh: 'เจาะลึก Listening & Speaking (20 ข้อ): จับเจตนาคู่สนทนาและสำนวนเจ้าของภาษา',
    summaryTh:
      'เทคนิคทำข้อสอบ Short Conversations (3 เรื่อง × 4 ข้อ) และ Long Conversation (1 เรื่อง × 8 ข้อ) ให้เก็บคะแนนเต็มภายใน 15–18 นาที',
    estimatedMin: 8,
    keyTakeaways: [
      'พาร์ต Listening & Speaking มี 20 ข้อ (25 คะแนน) ควรทำจบภายใน 15–18 นาที เพื่อสำรองเวลาไว้ให้อ่านบทความยาวในพาร์ต Reading',
      'อ่านประโยค "หลังช่องว่าง" ก่อนเสมอ เพราะปฏิกิริยาของคู่สนทนา (เช่น Wonderful!, Count me in!, That makes sense) จะล็อกเจตนาของประโยคในช่องว่างได้ทันที',
      'จับระดับภาษา (Register) ตามบทบาทผู้พูด: ลูกค้า–พนักงาน / นักศึกษา–อาจารย์ / หัวหน้า–นักศึกษาฝึกงาน จะใช้โครงสร้างสุภาพ เช่น Would it be possible... หรือ Could you tell me...',
      'จำสำนวนเจ้าของภาษาที่ออกสอบบ่อย: cut it close, count me in/out, connect the dots, spot on, take a weight off my mind, give someone a ring',
    ],
    commonTraps: [
      'แปลสำนวนตรงตัว เช่น คิดว่า "give them a ring" เกี่ยวกับแหวน หรือ "shadow a colleague" แปลว่าหลบในเงามืด',
      'ตอบตรงข้ามกับประโยคเหตุผลด้านหลัง เช่น เจอ "I have to finish my presentation" แต่เผลอเลือกประโยคตอบตกลง',
      'หลงเลือกคำตอบที่ยืมคำศัพท์เดิมจากบรรทัดข้างเคียงมาใช้ แต่ความหมายขัดกับน้ำเสียงสุภาพของบทสนทนา',
    ],
    checkQuizIds: [
      'alevel-eng-p-sc-001',
      'alevel-eng-p-sc-002',
      'alevel-eng-p-sc-003',
      'alevel-eng-p-lc-001',
      'alevel-eng-p-lc-002',
    ],
    bodyMarkdown: `## โครงสร้างพาร์ต Listening & Speaking ใน A-Level 82

พาร์ตนี้มีน้ำหนัก **25 คะแนนจาก 100 คะแนน** (20 ข้อ × 1.25 คะแนน) แบ่งเป็น 2 ส่วน:

1. **Short Conversations (12 ข้อ):** บทสนทนาสั้น 3 สถานการณ์ สถานการณ์ละ 4 ช่องว่าง (เช่น คืนสินค้า, นัดหมายคลินิก, ซ้อมพรีเซนต์, ยืมอุปกรณ์)
2. **Long Conversation (8 ข้อ):** บทสนทนายาว 1 สถานการณ์ต่อเนื่อง 8 ช่องว่าง (เช่น วางแผนโปรเจกต์, สัมภาษณ์ฝึกงาน, แก้ปัญหาเฉพาะหน้า)

## สูตร 3 ขั้นพิชิตบทสนทนาในห้องสอบ

1. **ระบุฉากและบทบาท (Setting & Register):** อ่านชื่อเรื่องและชื่อผู้พูด 3 วินาทีแรกเพื่อรู้ว่ากำลังคุยเรื่องอะไรและเป็นทางการแค่ไหน
2. **ย้อนดูคำตอบรับหลังช่องว่าง (Backward Clues):**
   - ถ้าประโยคหลังตอบว่า *"Sure, we have two left"* → ช่องว่างต้องถามหาสินค้าหรือขอเปลี่ยน
   - ถ้าประโยคหลังตอบว่า *"No worries, let me pull up the calendar"* → ช่องว่างต้องขอเลื่อนนัด
   - ถ้าประโยคหลังตอบว่า *"Yes, please do."* → ช่องว่างต้องเป็นข้อเสนอรูป *Would you like me to...?*
3. **เช็กน้ำเสียง (Tone Check):** คำตอบมาตรฐานของข้อสอบ TCAS จะสุภาพ มีเหตุผล และร่วมมือกันเสมอ ตัดตัวเลือกที่ตำหนิรุนแรง ประชด หรือเปลี่ยนเรื่องกะทันหันทิ้งได้ทันที

## คลังสำนวนยอดฮิตที่ควรแม่นก่อนเข้าห้องสอบ

| สำนวนภาษาอังกฤษ | ความหมายจริงในบริบท | ตัวอย่างการใช้งาน |
| :--- | :--- | :--- |
| **Count me in / Count me out** | เอาด้วย / ขอผ่านไม่ร่วมด้วย | *Count me in! I'll meet you at noon.* |
| **Cut it too close** | กระชั้นชิดเวลาเกินไป | *Ten minutes is cutting it too close.* |
| **Take a weight off my mind** | โล่งอก คลายกังวล | *Thanks—that takes a weight off my mind.* |
| **Connect the dots** | เชื่อมโยงข้อมูลให้เห็นภาพรวม | *Don't assume readers will connect the dots.* |
| **Spot on** | ถูกต้องเป๊ะ ตรงประเด็น | *Spot on! Two sentences will make it clear.* |
| **Shadow someone** | ติดตามสังเกตการณ์การทำงานของรุ่นพี่ | *You'll shadow Maya for the first two sessions.* |
`,
  },
  {
    id: 'alevel-eng-lesson-reading-strategy',
    exam: 'alevel-eng',
    part: 'reading',
    section: 'general-article',
    topic: 'Reading Skimming, Scanning & Inference',
    titleTh: 'กลยุทธ์ Reading 5 แนว (40 ข้อ): Skimming, Scanning, Inference และจับน้ำเสียงผู้เขียน',
    summaryTh:
      'วิธีอ่านเร็วและแม่นยำสำหรับ Advertisement, Product Review, News Report และ General Articles ความยาว 500–600 คำ โดยไม่เสียเวลาแปลทุกคำ',
    estimatedMin: 9,
    keyTakeaways: [
      'พาร์ต Reading คิดเป็นครึ่งหนึ่งของข้อสอบทั้งหมด (40 ข้อ = 50 คะแนน) ควรบริหารเวลาไว้ราว 45–50 นาที',
      'ใช้ Scanning กับ Advertisement และ News Report เพื่อหาตัวเลข เงื่อนไข ข้อยกเว้น (except / only / cannot) ให้จบเร็ว',
      'ใช้ Skimming (อ่านย่อหน้าแรก + ประโยคแรกของแต่ละย่อหน้า + ย่อหน้าสุดท้าย) กับ Product Review และ General Article เพื่อสร้างแผนที่โครงเรื่องก่อนเจาะคำถาม',
      'ข้อสอบ Inference และ Tone ต้องอ้างอิงหลักฐานจากเรื่องจริงเสมอ หลีกเลี่ยงตัวเลือกที่สรุปเกินจริง (all / never / completely / ban permanently)',
    ],
    commonTraps: [
      'โดนตัวลวง Word-Matching: ตัวเลือกคัดลอกคำจากบทความตรง ๆ แต่สลับประธาน–กรรม หรือกลับความหมายจากเพิ่มเป็นลด',
      'สับสนระหว่างตัวอย่างที่อยู่ติดกันในย่อหน้าเดียวกัน เช่น คุณสมบัติของพืชชนิด A กับพืชชนิด B',
      'มองข้ามคำเชื่อมเปลี่ยนทิศทางอย่าง Yet, Still, However, Paradoxically ซึ่งเป็นจุดที่ข้อสอบชอบออกถามข้อจำกัดหรือทัศนคติผู้เขียน',
    ],
    checkQuizIds: [
      'alevel-eng-p-ad-002',
      'alevel-eng-p-rev-001',
      'alevel-eng-p-news-001',
      'alevel-eng-p-art-001',
      'alevel-eng-p-art-002',
    ],
    bodyMarkdown: `## แผนที่ข้อสอบ Reading ใน A-Level 82 (40 ข้อ / 50 คะแนน)

| ประเภทสื่อ | จำนวนข้อ | จุดเน้นที่ข้อสอบชอบถาม | เวลาแนะนำ |
| :--- | :---: | :--- | :---: |
| **Advertisement** (2 ชิ้น) | 6 ข้อ | เงื่อนไขส่วนลด, เวลาปิดรับ/เข้าชม, ข้อห้าม, คำนวณราคา | 5–6 นาที |
| **Product / Service Review** (1 เรื่อง) | 6 ข้อ | เหตุผลที่ซื้อ, ข้อดี–ข้อด้อย, น้ำเสียง (Tone), ผู้ใช้ที่ไม่เหมาะ | 6–7 นาที |
| **News Report** (1 เรื่อง) | 6 ข้อ | ใจความหลัก (Lead), กระบวนการ, สถิติ, ข้อจำกัดจากผู้เชี่ยวชาญ | 6–7 นาที |
| **Visual Reading** (2 ภาพ) | 6 ข้อ | แนวโน้มกราฟ, ผลต่าง/ร้อยละ, เงื่อนไขในหมายเหตุ | 6–7 นาที |
| **General Articles** (2 เรื่อง × 500–600 คำ) | 16 ข้อ | Main Idea, Reference, Vocab in Context, Inference, Attitude | 20–24 นาที |

## เทคนิค 4 ประเภทคำถามหลักใน General Articles

1. **Main Idea / Best Title:** ดูย่อหน้า 1 (เปิดปัญหา/ประเด็น) คู่กับย่อหน้าสุดท้าย (บทสรุปของผู้เขียน) ตัวเลือกที่ถูกต้องต้องครอบคลุมทั้งเรื่อง ไม่แคบแค่ย่อหน้าเดียว และไม่กว้างเกินเรื่อง
2. **Vocabulary in Context:** อย่าแปลจากความจำเดิมเพียงอย่างเดียว ให้อ่านประโยคก่อนหน้าและหลังคำนั้นเพื่อหาคำใบ้ (Contrast clue เช่น *predictable vs erratic*, Definition clue ในเครื่องหมายขีด \`—...—\`)
3. **Reference (this / that / such + noun):** ย้อนกลับไป 1–2 ประโยคหน้าคำอ้างอิง แล้วลองแทนค่าคำตอบลงไปในประโยคดูว่าความหมายลื่นไหลหรือไม่
4. **Author's Tone / Attitude:** สังเกตคำคุณศัพท์และกริยาวิเศษณ์ที่ผู้เขียนเลือกใช้ เช่น *compelling, promising, practical* (เชิงสนับสนุน) หรือ *caution, drawback, bottleneck* (สมดุล/ระมัดระวัง)
`,
  },
  {
    id: 'alevel-eng-lesson-visual-reading',
    exam: 'alevel-eng',
    part: 'reading',
    section: 'visual-reading',
    topic: 'Visual Data Reading',
    titleTh: 'อ่านกราฟ ตาราง และอินโฟกราฟิก (Visual Reading) ให้แม่นยำ 100% ไร้พลาดคำนวณ',
    summaryTh:
      'เจาะลึกวิธีอ่าน Bar Chart, Line Chart, Stacked Bar และ Comparison Table พร้อมคลังคำศัพท์บอกแนวโน้ม เศษส่วน และการคำนวณร้อยละ',
    estimatedMin: 7,
    keyTakeaways: [
      'อ่าน 4 จุดก่อนดูคำถามทุกครั้ง: ชื่อเรื่อง (Title) → หน่วยแกน (Units/Scale เช่น %, Thousands, kg) → คำอธิบายสี (Legend) → หมายเหตุใต้ภาพ (Footnote / Note)',
      'แยกคำถามให้ชัดระหว่าง Absolute Change (ผลต่างหน่วยจริง เช่น ลดลง 55 kg) กับ Percentage Change (ร้อยละที่เปลี่ยน เช่น ลดลง 66.7%)',
      'จำความต่างระหว่าง "tied / equal" (เท่ากันที่จุดตัดกราฟ) กับ "surpass / overtake / exceed" (แซงขึ้นไปสูงกว่าจริง)',
      'แปลงคำบอกสัดส่วนภาษาอังกฤษให้คล่อง: one-fifth (20%), one-quarter (25%), one-third (≈33.3%), half (50%), two-thirds (≈66.7%), three-quarters (75%)',
    ],
    commonTraps: [
      'เอาตัวเลขเปอร์เซ็นต์ (เช่น 12%) ไปตอบเป็นจำนวนคนหรือจำนวนลิตรโดยลืมคูณกับฐานข้อมูลทั้งหมด (n = 600 หรือ 250 L)',
      'อ่านข้ามหมายเหตุใต้ตารางที่มีคำว่า "except" (ยกเว้น) หรือเงื่อนไขเวลาปิดทำการที่ต่างกันระหว่างวันธรรมดากับเสาร์–อาทิตย์',
      'สับสนระหว่าง "grow by 50%" (เพิ่มขึ้น 50% จากเดิม เช่น 800 → 1,200) กับ "reach 150%"',
    ],
    checkQuizIds: [
      'alevel-eng-p-vis-003',
      'alevel-eng-p-vis-004',
      'alevel-eng-p-vis-005',
      'alevel-eng-p-vis-009',
      'alevel-eng-p-vis-010',
    ],
    bodyMarkdown: `## เช็กลิสต์ 15 วินาทีก่อนลงมือทำข้อสอบ Visual Reading

1. **Title & Sample Size:** ดูว่าข้อมูลวัดอะไรและมีจำนวนกลุ่มตัวอย่าง (เช่น \`n = 400\`) หรือค่าเฉลี่ยรวม (เช่น \`250 L/day\`) ระบุไว้หรือไม่
2. **Axes & Units:** ระวังหน่วยที่แอบซ่อน เช่น *Thousands* (พันคัน), *% of total* (ร้อยละ), หรือ *per 3-hour slot*
3. **Legend:** เทียบสีแท่ง/เส้นประให้ตรงกับกลุ่มข้อมูล อย่าจำสลับกันระหว่างปี 2024 กับ 2025 หรือวันธรรมดากับวันหยุด
4. **Footnotes (*):** ข้อสอบ A-Level แทบทุกปีจะหยิบเงื่อนไขจากบรรทัด \`Note:\` หรือ \`*\` มาออกเป็นข้อถาม TRUE / NOT TRUE

## คลังศัพท์สำคัญสำหรับบรรยายข้อมูลและกราฟ

| กลุ่มความหมาย | คำศัพท์ภาษาอังกฤษที่ออกบ่อย | ตัวอย่างการตีความ |
| :--- | :--- | :--- |
| **จุดสูงสุด / ต่ำสุด** | *peak at, reach a high of, hit a low of* | *peaked in April* = สูงสุดในเดือนเมษายน |
| **การแซง / เท่ากัน** | *surpass, overtake, outnumber, tie at* | *tied in 2024, surpassed in 2025* |
| **สัดส่วนและเศษส่วน** | *roughly a third (~33%), over two-thirds (>66.7%), a quarter (25%)* | 45% + 25% = 70% → *more than two-thirds* |
| **ผลต่างและการเปลี่ยนแปลง** | *absolute reduction, percentage drop, widest gap* | ผลต่างจริง = ค่าใหม่ − ค่าเดิม; ร้อยละ = (ผลต่าง ÷ ค่าเดิม) × 100 |

## เทคนิคคิดเลขไวในห้องสอบโดยไม่ใช้เครื่องคิดเลข

- หา **10%** ด้วยการเลื่อนจุดทศนิยม 1 ตำแหน่ง เช่น 10% ของ 250 = 25
- หา **12%** ของ 250 → คิดเป็น 10% (25) + 2% (5) = **30**
- หา **18%** ของ 400 → คิดเป็น 18 × 4 = **72**
`,
  },
  {
    id: 'alevel-eng-lesson-text-completion',
    exam: 'alevel-eng',
    part: 'writing',
    section: 'text-completion',
    topic: 'Grammar & Cloze Text Completion',
    titleTh: 'พิชิต Text Completion (15 ข้อ): โครงสร้างประโยค ไวยากรณ์ตัวท็อป และคำศัพท์ในบริบท',
    summaryTh:
      'สรุป 7 หัวข้อไวยากรณ์ที่ออกสอบ Cloze Test ใน A-Level 82 ซ้ำทุกปี พร้อมวิธีตัดตัวเลือกแบบเป็นระบบใน 40 วินาทีต่อข้อ',
    estimatedMin: 9,
    keyTakeaways: [
      'สแกนตัวเลือก 4 ข้อก่อนอ่านประโยค เพื่อแยกทันทีว่าข้อนี้วัด "Grammar/Structure" (รูปคำ/Tense/Connector) หรือ "Vocabulary" (คำศัพท์คนละความหมาย)',
      'หาประธานแท้ (Main Subject) และกริยาแท้ (Main Verb) ของประโยคก่อนทุกครั้ง เพื่อตัดสินใจว่าจะเติม Finite Verb หรือ Participle (V-ing / V3)',
      'จำกลุ่มคำเชื่อมตามโครงสร้างหลังช่องว่าง: Conjunction (+ S + V เช่น Although, Even though, Since) vs Preposition (+ Noun/V-ing เช่น Despite, Because of, Due to)',
      'ระวังโครงสร้างระดับสูงที่ออกประจำใน Cloze ชุดยาก: Negative Inversion (Not only / Rarely + Aux + S + V), Subjunctive (recommend that S + V.inf), และ Sentential ", which"',
    ],
    commonTraps: [
      'ใช้ ", that" หลังเครื่องหมายลูกน้ำใน Non-defining Relative Clause (ผิดกฎเสมอ ต้องใช้ ", which")',
      'ใช้ However หรือ Therefore เชื่อมสองประโยคหลังเครื่องหมายลูกน้ำเพียงอย่างเดียว (Comma Splice)',
      'สับสนคำพ้องเสียง/สะกดใกล้เคียง เช่น complement (เสริมเติมเต็ม) vs compliment (ชมเชย)',
    ],
    checkQuizIds: [
      'alevel-eng-p-tc-004',
      'alevel-eng-p-tc-005',
      'alevel-eng-p-tc-006',
      'alevel-eng-p-tc-009',
      'alevel-eng-p-tc-010',
    ],
    bodyMarkdown: `## 7 หัวข้อไวยากรณ์ออกบ่อยที่สุดใน A-Level Text Completion

1. **Subject–Verb Agreement & Tense:**
   - *Neither A nor B / Either A or B* → ผันตามประธานตัวหลัง (B)
   - *Since + Past Simple (เช่น opened three years ago)* → คู่กับประโยคหลัก Present Perfect
2. **Reduced Relative Clauses & Participles:**
   - ประโยคมีกริยาแท้แล้ว → ส่วนขยายต้องลดรูปเป็น **V-ing** (Active: *patients experiencing...*) หรือ **V3** (Passive: *coatings derived from...*)
   - ผลลัพธ์หลังลูกน้ำ → *, prompting operators to...*
3. **Connectors (ความหมาย + โครงสร้าง):**
   - ขัดแย้ง + ประโยค: *Although / Even though / While + S + V*
   - ขัดแย้ง + นามวลี: *Despite / In spite of + Noun / V-ing*
   - จุดประสงค์ + ประโยค: *so that / in order that + S + can/could + V*
4. **Relative Clauses:**
   - *where* (= in which) เมื่อขยายสถานที่และหลังช่องว่างครบ S + V + O
   - *, which* หลังลูกน้ำเมื่ออ้างถึงทั้งประโยคก่อนหน้า (ห้ามใช้ *that*)
5. **Word Form (Part of Speech):**
   - หลัง Adjective/Article (เช่น *maximum ___*) → **Noun** (*stability*)
   - หลัง *make + Object + (far more) ___* → **Adjective** (*accessible*)
6. **Parallelism & Comparison:**
   - ดูรูปกริยาหน้า *and / or* เพื่อล็อกรูปกริยาหลัง *and* ให้เหมือนกัน (*design ... and warn ...*)
   - *less + นามนับไม่ได้ + than* เทียบกับ *fewer + นามพหูพจน์นับได้ + than*
7. **Advanced Structures (ข้อระดับยาก 4–5):**
   - **Inversion:** *Not only / Rarely / Never + do/does/did + S + V.inf* และ *Had + S + V3, S + would have + V3*
   - **Subjunctive:** *recommend / suggest / insist + that + S + V.inf* (ไม่เติม -s)
`,
  },
  {
    id: 'alevel-eng-lesson-paragraph-org',
    exam: 'alevel-eng',
    part: 'writing',
    section: 'paragraph-organization',
    topic: 'Paragraph Organization',
    titleTh: 'สูตรเรียงย่อหน้า (Paragraph Organization 5 ข้อ) ด้วยโซ่คำอ้างอิงและคำเชื่อม',
    summaryTh:
      'เทคนิคหา Topic Sentence จับคู่โซ่คำอ้างอิง (Cohesion Chain) และตัดตัวเลือกอย่างรวดเร็วทั้งแบบ 4 ประโยคและ 5 ประโยค',
    estimatedMin: 7,
    keyTakeaways: [
      'Step 1 หาประโยคเปิด (Topic Sentence): แนะนำหัวข้อกว้าง ๆ และมักไม่มีคำอ้างอิงลอย ๆ เช่น This, These, Such, However, Therefore, Consequently, As a result',
      'Step 2 จับคู่โซ่คำอ้างอิง (Reference Pairs): จับคู่คำนามเปิดกับคำเรียกซ้ำ เช่น "mangrove belts → these roots", "optical fibers → the glass fibers → these embedded filaments"',
      'Step 3 เช็กโครงสร้างลำดับคำเชื่อม: แนวคิดหลัก → for instance / for example → Similarly / By contrast → Therefore / Such + นามสรุป',
      'Step 4 ใช้ตัวเลือก 4 ข้อช่วยตัดให้ไว: เมื่อมั่นใจคู่ติดกันเพียง 1–2 คู่ (เช่น 2→4 และ 1→3) มักตัดตัวเลือกผิดทิ้งได้ทันที 2–3 ข้อ',
    ],
    commonTraps: [
      'เผลอเอาประโยคที่มี "However / Yet / In reality" ขึ้นต้นย่อหน้า ทั้งที่ต้องมีประโยคตั้งต้นให้ขัดแย้งมาก่อน',
      'วางตัวอย่าง "Similarly" มาก่อนตัวอย่างแรก "For instance / For example"',
      'อ่านข้ามคำชี้เฉพาะอย่าง "that thin gritty film" หรือ "that modest pause" ซึ่งล็อกประโยคก่อนหน้าแบบตายตัว',
    ],
    checkQuizIds: [
      'alevel-eng-p-po-005',
      'alevel-eng-p-po-006',
      'alevel-eng-p-po-007',
      'alevel-eng-p-po-008',
      'alevel-eng-p-po-009',
    ],
    bodyMarkdown: `## 5 โครงสร้างย่อหน้าที่ออกสอบ A-Level บ่อยที่สุด

| โครงสร้างย่อหน้า | ลำดับเนื้อหา | สัญญาณคำเชื่อมที่พบบ่อย |
| :--- | :--- | :--- |
| **1. Problem → Solution** | ปัญหา → ผลกระทบ → ทางแก้ → ผลลัพธ์ดีขึ้น | *As a result, Rather than..., Thanks to this...* |
| **2. Process / Steps** | แนะนำกระบวนการ → ขั้น 1 → ขั้น 2 → ผลลัพธ์สุดท้าย | *First, Next, After..., Once dried...* |
| **3. Chronology (อดีต→ปัจจุบัน)** | ภาพรวมการเปลี่ยน → อดีต → ปัจจุบัน → ผลกระทบ | *Before the 1960s, Initially, Today, Within six months* |
| **4. Myth → Reality** | ความเชื่อผิดแบบที่ 1 → แบบที่ 2 → ความจริง → ประโยชน์ | *Many assume..., Others believe..., In reality / Yet...* |
| **5. Claim → Examples → Summary** | ประเด็นหลัก → ตัวอย่าง 1 → ตัวอย่าง 2 → สรุป | *For example / For instance → Similarly / By contrast → Such...* |

## วิธีฝึกจับ "คู่ล็อกตายตัว (Mandatory Pairs)"

แทนที่จะพยายามเรียงทั้ง 5 ประโยคพร้อมกันในหัว ให้หา **คู่ 2 ประโยคที่ต้องอยู่ติดกันแน่ ๆ** ก่อน:

- **Article เปลี่ยนจาก \`a/an\` เป็น \`the / this / these\`:**
  - *a forty-five-minute timer* → *Once **the timer** chimed*
  - *red beams* → ***that flickering wall of red light***
- **คำนามพ้องความหมาย (Lexical Cohesion):**
  - *milling surplus bananas into gluten-free flour* → ***This upcycled ingredient***
  - *leave items in the cart for two full days* → ***That modest pause***

เมื่อได้คู่ล็อก 1–2 คู่ แล้วเช็กกับตัวเลือก A–D คุณจะตัดตัวเลือกผิดและยืนยันคำตอบที่ถูกต้องได้ภายในไม่เกิน 60–75 วินาทีต่อข้อ!
`,
  },
];
