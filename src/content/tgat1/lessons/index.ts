import type { Lesson } from '../../../lib/schema';

export const tgat1Lessons: Lesson[] = [
  {
    id: 'tgat1-lesson-core-strategies',
    exam: 'tgat1',
    part: 'speaking',
    section: 'question-response',
    topic: 'Question-Response',
    titleTh: 'กลยุทธ์ TGAT1 และพิชิตพาร์ต Question-Response ใน 30 วินาทีต่อข้อ',
    summaryTh:
      'วางแผนบริหารเวลา 60 ข้อ / 60 นาที พร้อมเจาะลึกคู่คำถาม–คำตอบ สำนวนมารยาท Negative Question และกับดักคำซ้ำในพาร์ต Question-Response',
    estimatedMin: 8,
    keyTakeaways: [
      'TGAT1 มีเวลาเฉลี่ยเพียง 1 นาทีต่อข้อ — ควรเก็บพาร์ต Speaking (30 ข้อ) ให้จบภายใน 20–22 นาที เพื่อเหลือเวลาอ่าน Reading อย่างน้อย 35–38 นาที',
      'พาร์ต Question-Response ให้ดู "เจตนาการสื่อสาร" (Request / Offer / Apology / Sympathy / Opinion) และ "Tense" ก่อนอ่านตัวเลือก',
      'เมื่อเจอ Negative Question (Didn’t...? / Isn’t...?) ให้ยึดข้อเท็จจริง: จริง = Yes + บอกเล่า, ไม่จริง = No + ปฏิเสธ',
      'ตัวเลือกที่แปลสำนวนตรงตัวหรือหยิบคำซ้ำจากโจทย์มาเล่นคำ (เช่น go → by bus, moon → moonlight) มักเป็นตัวลวงเสมอ',
    ],
    commonTraps: [
      'ตอบ Yes เมื่อเจอ Would you mind...? หากยินดีทำให้ต้องตอบเชิงปฏิเสธว่า Not at all / Certainly not',
      'สับสนระหว่างการตอบรับข้อเสนอ (That would be great!) กับการตอบรับคำขอบคุณ (My pleasure / Anytime)',
      'แปลสำนวนเจ้าของภาษาตรงตัว เช่น How did it go? หรือ down to the wire แล้วหลงเลือกตัวลวงที่เล่นคำ',
    ],
    checkQuizIds: [
      'tgat1-p-qr-001',
      'tgat1-p-qr-002',
      'tgat1-p-qr-003',
      'tgat1-p-qr-007',
      'tgat1-p-qr-013',
    ],
    bodyMarkdown: `## โครงสร้างข้อสอบ TGAT1 (60 ข้อ / 60 นาที)

TGAT1 แบ่งคะแนนออกเป็น 2 ทักษะหลักอย่างละครึ่ง (50/50 คะแนน) รวม 100 คะแนน:

1. **Speaking Skill (30 ข้อ):** Question-Response 10 ข้อ, Short Conversations 10 ข้อ และ Long Conversations 10 ข้อ
2. **Reading Skill (30 ข้อ):** Text Completion 15 ข้อ และ Reading Comprehension 15 ข้อ

> **แผนแบ่งเวลาแนะนำ:** เก็บ Question-Response 10 ข้อใน 5–6 นาที, Short & Long Conversations 20 ข้อใน 14–16 นาที แล้วทุ่มเวลาที่เหลือ 38–40 นาทีให้กับพาร์ต Reading

## คู่เจตนา (Functional Pairs) ที่ออกสอบบ่อยใน Question-Response

อย่าแปลตรงตัวทีละคำ ให้จับเจตนาของประโยค A แล้วมองหาคำตอบที่เจ้าของภาษาใช้จริง:

| เจตนาของผู้พูด A | ตัวอย่างประโยคตั้งต้น | คำตอบที่เหมาะสม |
| :--- | :--- | :--- |
| ขอร้องอย่างสุภาพ | Would you mind + V.ing? | Not at all. / Of course not. |
| ขออนุญาต | Do you mind if I...? | Go right ahead. / Be my guest. |
| เสนอความช่วยเหลือ | Would you like me to...? / Would you care for...? | I would really appreciate that. / No, thank you. |
| รับคำขอบคุณ | Thank you so much for... | Happy to help! / Think nothing of it. / Anytime. |
| ถามผลลัพธ์กิจกรรม | How did the event go? | It turned out better than expected. |
| ถามความคิดเห็น | What do you make of...? | I really like it, though... |
| เห็นต่างอย่างสุภาพ | Don't you think...? | I see your point, but... |

## เทคนิคหลบกับดัก 3 แบบในห้องสอบ

- **กับดักที่ 1 — Yes/No ขัดแย้งในตัวเอง:** เช็กเสมอว่าครึ่งหน้า (Yes/No) ไปทางเดียวกับครึ่งหลังหรือไม่ เช่น *"Yes, I completely disagree"* หรือ *"No, they moved it to Thursday"* (เมื่อโจทย์ถามว่าย้ายไปพฤหัสใช่ไหม) ถือว่าขัดแย้งกันเอง
- **กับดักที่ 2 — คำพ้องและคำซ้ำ (Word-Association Trap):** ข้อสอบมักเอาคำจากโจทย์มาใส่ในตัวเลือกผิด เช่น โจทย์มี *over the moon* → ตัวลวงใส่ *moonlight* หรือ *rocket*
- **กับดักที่ 3 — โทนไม่สุภาพหรือประชดประชัน:** ในมาตรฐาน TGAT1 คำตอบที่ถูกต้องจะสื่อสารอย่างมีมารยาท เห็นอกเห็นใจ และสมเหตุสมผลตามกาลเทศะเสมอ
`,
  },
  {
    id: 'tgat1-lesson-short-conversations',
    exam: 'tgat1',
    part: 'speaking',
    section: 'short-conversations',
    topic: 'Short Conversations',
    titleTh: 'เทคนิคพิชิต Short Conversations: จับบริบท สถานการณ์ และสำนวนเจ้าของภาษา',
    summaryTh:
      'เรียนรู้วิธีอ่านประโยคก่อนและหลังช่องว่างเพื่อล็อกเจตนาของบทสนทนาสั้นตามสถานการณ์จริง เช่น ห้องสมุด ร้านค้า การเดินทาง และการนัดหมาย',
    estimatedMin: 7,
    keyTakeaways: [
      'อ่านประโยค "หลังช่องว่าง" ก่อนเสมอ เพราะคำตอบของอีกฝ่ายมักซ่อนคำใบ้ตรงตัวว่าช่องว่างคือคำถาม ข้อเสนอ หรือคำเตือน',
      'มองหา Reference Words (เช่น there, it, that, those) หลังช่องว่าง เพื่อยืนยันคำนามหรือสถานที่ที่ต้องปรากฏในช่องว่าง',
      'จำศัพท์เฉพาะสถานการณ์ยอดฮิต: ห้องสมุด (place a hold), ร้านค้า (substitute / refund / replacement), การเดินทาง (round-trip / platform), นัดหมาย (reschedule / That works for me)',
    ],
    commonTraps: [
      'อ่านแค่บรรทัดหน้าช่องว่างแล้วรีบตอบ โดยไม่อ่านคำตอบรับของคู่สนทนาในบรรทัดถัดไป',
      'ตีความสำนวนนัดหมายอย่าง "How does Saturday sound?" ผิดไปเป็นเรื่องเสียง',
      'มองข้ามคำชมเชิงตอบรับอย่าง "Good catch!" หรือ "That would be great!" ซึ่งเป็นตัวบอกว่าประโยคก่อนหน้าต้องเป็นข้อเสนอหรือคำเตือนที่เป็นประโยชน์',
    ],
    checkQuizIds: [
      'tgat1-p-sc-004',
      'tgat1-p-sc-005',
      'tgat1-p-sc-007',
      'tgat1-p-sc-008',
      'tgat1-p-sc-011',
    ],
    bodyMarkdown: `## สูตร "3 ขั้นล็อกคำตอบ" สำหรับ Short Conversations

บทสนทนาสั้นใน TGAT1 มักมี 4–6 บรรทัดและเว้นช่องว่าง 2 จุด ให้ทำตามลำดับนี้:

1. **ระบุสถานที่และบทบาท (Setting & Roles):** อ่านชื่อเรื่องและชื่อผู้พูด เช่น *Barista vs Customer*, *Librarian vs Student*, *Advisor vs Student* เพื่อกำหนดระดับความสุภาพ (Register)
2. **อ่านบรรทัดหลังช่องว่างเป็นหลัก (Backward Clues):** บทสนทนาเป็นเหตุ–ผลต่อกันเสมอ หากบรรทัดถัดไปตอบว่า *"Platform 4"* ช่องว่างต้องถามเรื่องชานชาลา หากตอบว่า *"Yes, I kept the receipt"* ช่องว่างต้องถามหาใบเสร็จ
3. **เช็กคำอ้างอิงข้ามบรรทัด (Cohesion Check):** เช่น หากบรรทัดหลังพูดว่า *"I printed my portfolio **there** last week"* ช่องว่างก่อนหน้าจะต้องระบุชื่อสถานที่หรือร้านพิมพ์

## คลังสำนวนสถานการณ์จริงที่ต้องรู้

| สถานการณ์ | สำนวนและคำศัพท์สำคัญ | ความหมาย |
| :--- | :--- | :--- |
| ห้องสมุด / บริการ | place a hold on a book | จองคิวหนังสือที่ถูกยืมอยู่ |
| ร้านกาแฟ / ร้านอาหาร | substitute X for Y / nut-free | เปลี่ยนส่วนผสมเป็น X / ปลอดถั่ว |
| ซื้อของ / เคลมสินค้า | full refund / replacement / receipt | คืนเงินเต็มจำนวน / เปลี่ยนชิ้นใหม่ / ใบเสร็จ |
| นัดหมาย / เลื่อนนัด | reschedule / How does [time] sound? / That works for me. | เลื่อนนัด / เวลานี้สะดวกไหม / เวลานั้นลงตัวเลย |
| ทำงานกลุ่ม / ให้คำปรึกษา | Good catch! / stretched thin / bite off more than you can chew | เตือนได้ดีมาก / งานล้นมือ / รับภาระเกินกำลัง |

## เช็กลิสต์ตัดตัวเลือกผิดอย่างไว

- **ตัดตัวเลือกที่ขัดบทบาท:** เช่น พนักงานไล่ลูกค้า หรืออาจารย์ที่ปรึกษาบอกไม่ให้ขอคำแนะนำ
- **ตัดตัวเลือกที่หลุดหัวข้อ:** แม้ไวยากรณ์ถูก 100% แต่ถ้าไม่รับกับบรรทัดถัดไปถือว่าผิดทันที
`,
  },
  {
    id: 'tgat1-lesson-long-conversations',
    exam: 'tgat1',
    part: 'speaking',
    section: 'long-conversations',
    topic: 'Long Conversations',
    titleTh: 'วิเคราะห์ Long Conversations: แกะรอยน้ำเสียง เป้าหมาย และความต่อเนื่องของบทสนทนา',
    summaryTh:
      'เจาะเทคนิคทำบทสนทนาแบบยาว 3–5 ช่องว่าง จับความเชื่อมโยงของตัวเลข เงื่อนไขสองกรณี จุดยืนของผู้พูด และคำเชื่อมข้ามย่อหน้า',
    estimatedMin: 8,
    keyTakeaways: [
      'อ่านกวาดทั้งบทสนทนา 1 รอบเร็วๆ (15–20 วินาที) เพื่อจับเป้าหมายหลักของการคุย (เช่น สมัครชมรม ซ้อมนำเสนอ สมัครงาน หรือจัดทริป) ก่อนเริ่มเติมทีละช่อง',
      'ระวังจุดเชื่อมข้อมูลข้ามหลายบรรทัด เช่น ตัวเลข (35 จาก 40 → เหลือ 5 ที่), เอกสาร (short form → my form), หรือช่วงฝึกงาน (orientation shifts → Once you finish that)',
      'จับคำเชื่อมสัญญาณอย่าง "Either way" (ต้องมีเงื่อนไข 2 แบบมาก่อนหน้า) และ "You only need..." (ต้องแจ้งสิ่งที่ผู้จัดเตรียมไว้ให้แล้วมาก่อนหน้า)',
      'ในบทสนทนาถกประเด็น ให้เช็กจุดยืน (Stance) ว่าทั้งคู่เห็นพ้องหรือเห็นต่าง และจำสำนวน "Couldn’t agree more" ว่าแปลว่าเห็นด้วยอย่างยิ่ง',
    ],
    commonTraps: [
      'แปล "Couldn’t agree more" ผิดว่าไม่เห็นด้วยเพราะเห็นคำว่า Couldn’t',
      'ไม่ตรวจความสอดคล้องของตัวเลขและข้อเท็จจริงที่กล่าวไว้ตั้งแต่ต้นบทสนทนา',
      'เลือกประโยคที่ดูสมเหตุสมผลในตัวเอง แต่ไม่ต่อติดกับคำสรรพนามหรือคำเชื่อมในบรรทัดถัดไป',
    ],
    checkQuizIds: [
      'tgat1-p-lc-001',
      'tgat1-p-lc-002',
      'tgat1-p-lc-003',
      'tgat1-p-lc-004',
      'tgat1-p-lc-005',
    ],
    bodyMarkdown: `## ความต่างระหว่าง Short และ Long Conversations

ในข้อสอบจริง TGAT1 พาร์ต Long Conversations มี 2 บทสนทนา × 5 ข้อ (รวม 10 ข้อ) ความท้าทายไม่ได้อยู่ที่ศัพท์ยากเพียงอย่างเดียว แต่อยู่ที่ **ความต่อเนื่องของเรื่องราว (Discourse Flow)** และ **การเปลี่ยนหัวข้อย่อย** ภายในบทสนทนาเดียว

## 4 สัญญาณทองที่ใช้ล็อกคำตอบในบทสนทนายาว

1. **สัญญาณตัวเลขและสัดส่วน (Numerical Clues):**
   - ตัวอย่าง: บรรทัดถัดไปพูดว่า *"That leaves five empty seats"* → ช่องว่างต้องระบุจำนวนคนที่ลงชื่อแล้วน้อยกว่าความจุอยู่ 5 คน
   - ตัวอย่าง: *"the remaining four"* → ช่องว่างอาจใช้สำนวน *"all but four"* (ทุกคนยกเว้น 4 คน)
2. **สัญญาณเงื่อนไขคู่ (Two-Case Signals):**
   - เมื่อเห็นคำว่า *"Either way..."* ในประโยคหลัง แสดงว่าช่องว่างต้องกล่าวถึง 2 ทางเลือกหรือ 2 กรณี เช่น ฝนปรอยจัดต่อ vs พายุเลื่อนวัน
3. **สัญญาณแบ่งหน้าที่หรือรายการ (Complement Clues):**
   - เมื่อเห็น *"You only need..."* หรือ *"We will supply..."* ให้สังเกตว่าช่องว่างจะพูดถึงอุปกรณ์ฝั่งตรงข้ามที่อีกฝ่ายเตรียมไว้ให้แล้ว
4. **สัญญาณความเห็นพ้องและต่อยอด (Stance & Follow-up):**
   - หากผู้พูดอีกฝ่ายตอบ *"I ran into the exact same issue!"* หรือ *"Couldn't agree more."* ประโยคก่อนหน้าต้องสอดคล้องกับจุดยืนหรือประสบการณ์เดียวกัน

## ศัพท์และสำนวนกึ่งทางการที่พบบ่อยใน Long Conversations

- **การทำงานกลุ่ม / เรียน:** *run-through* (ซ้อมใหญ่), *watch our pacing* (คุมจังหวะการพูด), *backup slide* (สไลด์สำรอง)
- **สมัครฝึกงาน / งานพาร์ตไทม์:** *shortlisted* (ผ่านรอบคัดเลือก), *stipend* (เบี้ยเลี้ยง), *swap / trade shifts* (แลกกะงาน), *give notice* (แจ้งล่วงหน้า)
- **กิจกรรมอาสา / ชมรม:** *tag along* (ขอติดสอยห้อยตามไปด้วย), *count me in* (นับฉันรวมด้วยเลย), *logistical questions* (คำถามด้านการจัดการเดินทาง/สถานที่)
`,
  },
  {
    id: 'tgat1-lesson-text-completion',
    exam: 'tgat1',
    part: 'reading',
    section: 'text-completion',
    topic: 'Text Completion',
    titleTh: 'เจาะลึก Text Completion: ไวยากรณ์ คำเชื่อม และคำศัพท์ในบริบทแบบแม่นยำ',
    summaryTh:
      'สรุป 7 โครงสร้างไวยากรณ์ออกสอบซ้ำทุกปี (S-V Agreement, Participles, Connectors, Relative Clauses, Inversion, Parallelism, Word Forms) พร้อมวิธีทำ Cloze Passage ให้ไวและไม่พลาด',
    estimatedMin: 10,
    keyTakeaways: [
      'แยกประเภทข้อสอบจากตัวเลือกก่อนอ่านประโยค: ถ้ารากศัพท์เดียวกันต่างท้ายคำ = Part of Speech / Tense; ถ้าคำเชื่อมต่างกัน = Connectors; ถ้าคำคนละความหมาย = Vocabulary / Collocations',
      'ตัด Prepositional Phrase (of / in / with + N.) ออกก่อนหาประธานตัวจริง และจำไว้ว่า Gerund Phrase (V.ing...) ที่เป็นประธานนับเป็นเอกพจน์เสมอ',
      'เช็ก Active vs Passive ใน Participial Clause ด้วยการดึงประธานหลังคอมมามาถามว่า "ทำเอง (V.ing)" หรือ "ถูกทำ (V.3)"',
      'แยกตัวเชื่อมตามโครงสร้างหลังช่องว่าง: Despite + นามวลี vs Although + ประโยค (S+V), และจำคู่คำเชื่อม neither...nor / not only...but also',
    ],
    commonTraps: [
      'ผันกริยาตามคำนามพหูพจน์ที่อยู่ใกล้กริยามากที่สุด แทนที่จะผันตามประธานหลัก (เช่น The collection of illustrations HAS been...)',
      'ลืมกลับรูป Inversion เมื่อประโยคขึ้นต้นด้วย Not only / Rarely / Had (ละ If แบบที่ 3)',
      'ใส่ which แทน where เมื่ออนุประโยคขยายสถานที่ข้างหลังสมบูรณ์แล้ว (ขาดแค่คำว่า "ที่ซึ่ง")',
    ],
    checkQuizIds: [
      'tgat1-p-tc-001',
      'tgat1-p-tc-002',
      'tgat1-p-tc-003',
      'tgat1-p-tc-005',
      'tgat1-p-tc-006',
    ],
    bodyMarkdown: `## แผนผังวิเคราะห์ตัวเลือกก่อนเติม Cloze (5 วินาทีรู้แนวโจทย์)

เมื่อเห็นช่องว่างในพาร์ต Text Completion ให้กวาดตาดู 4 ตัวเลือกก่อน จะรู้ทันทีว่าข้อนั้นวัดเรื่องอะไร:

| ลักษณะของ 4 ตัวเลือก | สิ่งที่โจทย์กำลังวัด | จุดที่ต้องโฟกัสในประโยค |
| :--- | :--- | :--- |
| คำรากเดียวกัน ต่าง Suffix (flex / flexible / flexibly / flexibility) | Part of Speech | ดูคำหน้าและหลังช่องว่างทันที (ขยายกริยา = Adv., ขยายนาม = Adj.) |
| กริยาผันต่างรูป (acts / act / acting / to act) | Finite Verb / Tense / Participle | เช็กว่าประโยคมีกริยาแท้แล้วหรือยัง และดูคำบอกเวลา (since, for decades) |
| คำเชื่อม (Although / Despite / However / Therefore) | Connectors & Logic | เช็ก 2 อย่าง: ความหมาย (เสริม/ขัด/เหตุผล) + โครงสร้างหลังช่องว่าง (N. vs S+V) |
| คำสรรพนามเชื่อม (who / which / where / whose) | Relative Clauses | ดูคำนามข้างหน้า (คน/สิ่งของ/สถานที่) + ดูว่าข้างหลังขาดประธานหรือกรรมไหม |
| คำศัพท์คนละคำ (implement / imply / impress / imitate) | Vocabulary & Collocation | อ่านทั้งประโยค ดูโทนบวก/ลบ และคำนามที่จับคู่กัน (เช่น implement a program) |

## 5 ไวยากรณ์ระดับกลาง–ยากที่ออก TGAT1 บ่อยที่สุด

1. **Subject-Verb Agreement + Gerund Subject:**
   - *The collection of rare prints **has** been preserved.* (ประธานคือ collection)
   - *Planting layered hedges **acts** as a barrier.* (ประธานคือการปลูก = เอกพจน์)
2. **Participial Clauses (ลดรูปหน้า/หลังประโยค):**
   - ***Built** a century ago, the bridge still stands.* (สะพานถูกสร้าง → V.3)
   - *...placed behind glass, **keeping** reading rooms quiet.* (ผลลัพธ์ที่มีกรรมตามหลัง → V.ing)
3. **Negative & Conditional Inversion:**
   - ***Not only did** the team finish early, but they also cut costs.*
   - ***Had** sensors detected the tide earlier, the crew would have moved...* (= If sensors had detected...)
4. **Subjunctive หลังกริยาเสนอแนะ:**
   - *recommend / suggest / insist + that + S + **(should) V.inf / be + V.3***
5. **Parallel Structure & Correlative Conjunctions:**
   - *to **build** confidence, **strengthen** teamwork, and **broaden** awareness*
   - *neither ... **nor** ...* / *either ... **or** ...* / *not only ... **but also** ...*
`,
  },
  {
    id: 'tgat1-lesson-reading-comprehension',
    exam: 'tgat1',
    part: 'reading',
    section: 'reading-comprehension',
    topic: 'Reading Comprehension',
    titleTh: 'กลยุทธ์อ่านจับใจความ TGAT1: Main Idea, Inference, Tone และ Vocabulary in Context',
    summaryTh:
      'ฝึกอ่านบทความวิชาการและสารคดีร่วมสมัยอย่างเป็นระบบด้วยวิธี Question-First, Skimming & Scanning พร้อมแยกตัวลวงสุดโต่งและเดาศัพท์จากเบาะแสบริบท',
    estimatedMin: 9,
    keyTakeaways: [
      'อ่านคำถามก่อนอ่านบทความ (Question-First) เพื่อแยกข้อที่สแกนหาคำตอบได้ทันที (Detail / Vocab / EXCEPT) ออกจากข้อที่ต้องเห็นภาพรวม (Main Idea / Tone)',
      'คำตอบ Main Idea ที่ดีต้อง "ครอบคลุมทุกย่อหน้าอย่างสมดุล" ไม่แคบเกินไป (แค่ตัวอย่างเดียว) และไม่กว้างเกินไป (เกินขอบเขตบทความ)',
      'สำหรับคำถาม Inference และ Attitude ให้ตัดตัวเลือกที่มีคำสุดโต่ง (always, never, completely, eliminate all, guarantees) ออกก่อนเสมอ',
      'เดาคำศัพท์ในบริบท (Vocabulary in Context) จากเครื่องหมายอธิบายในตัว เช่น เครื่องหมายขีดยาว (—), คำว่า "such as", "of X and Y", หรือคำเชื่อมเปรียบเทียบตรงข้าม (however, instead of, rather than)',
    ],
    commonTraps: [
      'อ่านทุกคำตั้งแต่ต้นจนจบอย่างช้าๆ ก่อนเปิดดูคำถาม ทำให้หมดเวลาช่วงบทความที่ 3',
      'หลงเลือกคำตอบที่มีคำศัพท์ตรงเป๊ะกับในบทความแต่บิดเบือนเงื่อนไขหรือกลับด้านเหตุ–ผล',
      'เลือกความหมายหลักในพจนานุกรมของคำศัพท์ โดยไม่เช็กความหมายจริงในบริบทนั้น (เช่น amplify, prescribe, discard)',
    ],
    checkQuizIds: [
      'tgat1-p-rc-005',
      'tgat1-p-rc-006',
      'tgat1-p-rc-007',
      'tgat1-p-rc-008',
      'tgat1-p-rc-009',
    ],
    bodyMarkdown: `## ลำดับการทำ Reading Comprehension (3 บทความ = 15 ข้อ ใน 25 นาที)

เฉลี่ยบทความละ **8 นาที** (อ่านโครงสร้าง 2 นาที + ตอบ 5 ข้อ ข้อละ 1 นาทีนิดๆ):

1. **สแกนคำถามทั้ง 5 ข้อก่อน (30 วินาที):** ขีดเส้นใต้คำสำคัญ เช่น ชื่อเฉพาะ, ย่อหน้าที่ระบุ (*"in the second paragraph"*), คำศัพท์ในเครื่องหมายคำพูด (*"discarding"*), หรือคำถามประเภท *NOT mentioned*
2. **อ่านแบบ Skimming เพื่อทำแผนที่ย่อหน้า (1.5 นาที):** อ่านประโยคแรก (Topic Sentence) และประโยคสุดท้ายของแต่ละย่อหน้า เพื่อรู้ว่าย่อหน้าไหนพูดเรื่องปัญหา ประโยชน์ ข้อจำกัด หรือข้อเสนอแนะ
3. **ตอบข้อเจาะจงก่อน แล้วค่อยปิดท้ายด้วย Main Idea / Tone:** การทำข้อ Detail และ Vocab ก่อนจะทำให้เข้าใจเนื้อหาครบถ้วนพอดีเมื่อกลับมาสรุป Main Idea และน้ำเสียงผู้เขียน

## คู่มือรับมือคำถาม 5 ประเภทหลักใน TGAT1

| ประเภทคำถาม | คำขึ้นต้นที่พบบ่อย | กลยุทธ์หาคำตอบ |
| :--- | :--- | :--- |
| **Main Idea / Purpose** | *What is the passage mainly about?* / *central thesis* | รวมใจความของทุกย่อหน้า ตัดข้อที่พูดถึงแค่ย่อหน้าเดียว (Too narrow) |
| **Detail / Cause-Effect** | *According to paragraph 2, why...?* | สแกนหาคำสำคัญในย่อหน้านั้น แล้วหาคำตอบที่เขียนใหม่ (Paraphrase) อย่างแม่นยำ |
| **NOT / EXCEPT** | *Which is NOT mentioned...?* | หาจุดที่มีการเรียงรายการด้วยคอมมา (A, B, and C) แล้วขีดฆ่าทีละตัวเลือกที่เจอจริง |
| **Vocab in Context** | *The word "X" is closest in meaning to...* | อ่านประโยคก่อนหน้าและประโยคที่มีคำนั้น มองหาคำเชื่อมตรงข้าม (*Instead of, Yet, However*) หรือคำนิยามหลังขีดยาว (—) |
| **Inference / Tone / Analogy** | *What can be inferred...?* / *author's attitude* | ยึดหลักฐานในบทความ ไม่เดาเกินจริง; บทความวิชาการมักมีโทน *cautiously optimistic*, *balanced*, หรือ *analytical* |

## สัญญาณตัวลวง 4 แบบที่ต้องระวัง

- **Extreme Words:** *completely, always, never, every, guarantees, only* → มักผิดในบทความวิจัยที่เขียนอย่างระมัดระวัง
- **Opposite / Distorted:** ใช้คำจากบทความจริงแต่สลับเหตุ–ผล หรือเปลี่ยนจาก "ลดลง" เป็น "หมดสิ้นไป"
- **Not Mentioned:** ฟังดูมีเหตุผลในชีวิตจริง แต่ผู้เขียนไม่ได้กล่าวถึงในบทความ
- **Literal Analogy:** ตีความอุปมาตรงตัว (เช่น บทความเปรียบการเลือกสื่อกับ *balanced diet* แล้วตัวลวงโยงไปเรื่องโภชนาการจริง)
`,
  },
];
