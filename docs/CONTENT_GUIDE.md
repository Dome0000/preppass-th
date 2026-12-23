# PrepPass TH — Content Authoring Guide & Frozen Schema/Engine Contract

> **Schema Version:** `1.0` (FROZEN)
> **Audience:** Human contributors and parallel AI content-authoring agents expanding the PrepPass TH question bank, mock exams, and tutoring lessons.
> This document is self-contained: you can author valid, production-ready Phase 1 (and Phase 2) exam content from this file alone without modifying any engine or UI code.

---

## 1. Non-Negotiable Content Rules

1. **100% Original Content:** Every stem, passage, dialogue, figure SVG, choice, explanation, and lesson MUST be written from scratch. Never reproduce copyrighted past papers, commercial workbooks, or third-party question banks. Imitate official format, style, and difficulty only. Always set `source: "original"` and `version: 1`.
2. **Language Rules:**
   - **TGAT1 (`tgat1`):** Stems, dialogues, passages, and choices MUST be in natural, idiomatic **English**. All `explanation`, `tips`, and `lessons` MUST be in clear **Thai**.
   - **TGAT2, TGAT3, TPAT1, TPAT5:** All questions, choices, explanations, tips, and lessons MUST be in **Thai**.
3. **Strict Pool Isolation (Spoiler-Free Mocks):**
   - `pool: "practice"` items belong ONLY in `practice[]`.
   - `pool: "mock"` items belong ONLY in `mocks[<mockSetId>].questions[]` and MUST define `mockSetId`.
   - Never reuse a practice item inside a curated mock set or vice versa.
4. **Target Phase 1 Volume & Difficulty Mix:**
   - Per exam: **≥ 1 full-length mock** matching `src/data/blueprints/<exam>.json` exact section counts, **≥ 15 practice items per subtopic**, and **1 lesson per topic** (with 5 `checkQuizIds` referencing existing questions in that exam).
   - Difficulty scale `1` (พื้นฐาน) to `5` (ท้าทาย): target mix **≈ 30% easy (`1–2`) / 50% medium (`3`) / 20% hard (`4–5`)**.
5. **Math & SVG Safety:**
   - Inline math uses KaTeX syntax: `$x^2 + 1$` or display `$$\frac{a}{b}$$`. Escape backslashes in TS/JSON strings (`\\times`, `\\%`, `\\neg`).
   - Inline SVGs MUST start with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">`, MUST NOT contain `<script>`, `<foreignObject>`, or inline event handlers (`onload`, `onclick`), and MUST provide a clear Thai `figureAltTh` / `svgAltTh` for screen readers.

---

## 2. Exact Blueprint Coverage Matrix (Topics & Subtopics to Cover)

Every `part`, `section`, and `subtopic` value in your questions MUST match the exact IDs listed below (source of truth: `src/data/blueprints/<exam>.json`).

### 2.1 `tgat1` — การสื่อสารภาษาอังกฤษ (60 items / 60 min / 4 choices / 100 pts)

| `part` | `section` | Mock `itemCount` | `choiceCount` | `scoringMode` | `subtopic` (Exact ID) | Subtopic Title (TH) | Min Practice |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| `speaking` | `question-response` | 10 | 4 | `mcq` | `daily-expressions` | สำนวนและมารยาทในชีวิตประจำวัน | 15 |
| `speaking` | `short-conversations` | 10 | 4 | `mcq` | `situational-dialogue` | บทสนทนาตามสถานการณ์สั้น (`passage-group`) | 15 |
| `speaking` | `long-conversations` | 10 | 4 | `mcq` | `extended-dialogue` | บทสนทนาเชิงวิชาการและชีวิตประจำวัน (`passage-group`) | 15 |
| `reading` | `text-completion` | 15 | 4 | `mcq` | `grammar-vocab-cloze` | ไวยากรณ์และคำศัพท์ในบริบท | 15 |
| `reading` | `reading-comprehension` | 15 | 4 | `mcq` | `main-idea-inference` | ใจความสำคัญ การอนุมาน และน้ำเสียงผู้เขียน (`passage-group`) | 15 |

### 2.2 `tgat2` — การคิดอย่างมีเหตุผล (80 items / 60 min / 5 choices / 100 pts)

| `part` | `section` | Mock `itemCount` | `choiceCount` | `scoringMode` | `subtopic` (Exact ID) | Subtopic Title (TH) | Min Practice |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| `critical-thinking` | `verbal` | 20 | 5 | `mcq` | `verbal-usage` | การสื่อความหมาย การใช้ภาษา และการสรุปความ | 15 |
| `critical-thinking` | `numerical` | 20 | 5 | `mcq` | `number-series-quant` | อนุกรม การเปรียบเทียบเชิงปริมาณ และโจทย์ปัญหา | 15 |
| `critical-thinking` | `spatial` | 20 | 5 | `mcq` | `folding-rotation` | การพับกล่อง การหมุนภาพ 3 มิติ และแบบรูป (`figure-mcq`) | 15 |
| `critical-thinking` | `reasoning` | 20 | 5 | `mcq` | `logic-deduction` | อนุกรมภาพ ตรรกศาสตร์ และเงื่อนไขสัญลักษณ์ | 15 |

### 2.3 `tgat3` — สมรรถนะการทำงาน (60 items / 60 min / 4 choices / 100 pts)

| `part` | `section` | Mock `itemCount` | `choiceCount` | `scoringMode` | `subtopic` (Exact ID) | Subtopic Title (TH) | Min Practice |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| `workforce-competencies` | `value-innovation` | 15 | 4 | `weighted-sjt` | `design-thinking` | การคิดเชิงวิเคราะห์และการออกแบบนวัตกรรม | 15 |
| `workforce-competencies` | `complex-problem-solving` | 15 | 4 | `weighted-sjt` | `root-cause-crisis` | การระบุสาเหตุและการตัดสินใจในสถานการณ์วิกฤต | 15 |
| `workforce-competencies` | `emotional-management` | 15 | 4 | `weighted-sjt` | `eq-empathy` | ความตระหนักรู้ตนเองและการรับมือความเครียด | 15 |
| `workforce-competencies` | `civic-engagement` | 15 | 4 | `weighted-sjt` | `sustainability-ethics` | ความรับผิดชอบต่อสังคมและความยั่งยืน | 15 |

*(Note: TGAT3 supports both single-choice partial credit `1.0 / 0.75 / 0.5 / 0.25` and `multiSelect: true` items with `+partial / -0.25` wrong-selection penalty.)*

### 2.4 `tpat1` — วิชาเฉพาะแพทย์ กสพท (101 items across 3 parts / 195 min / 300 pts = 30% weight)

| `part` | `section` | Mock `itemCount` | Time | `choiceCount` | `scoringMode` | `subtopic` (Exact ID) | Subtopic Title (TH) | Min Practice |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :---: |
| `part1-reasoning` | `iq-numerical-logic` | 30 | 75m (P1) | 5 | `mcq` | `iq-series-math` | อนุกรม คณิตศาสตร์ประยุกต์ และตรรกะ | 15 |
| `part1-reasoning` | `iq-numerical-logic` | *(included above)* | 75m (P1) | 5 | `mcq` | `iq-spatial` | มิติสัมพันธ์และแบบรูปภาพ (`figure-mcq`) | 15 |
| `part1-reasoning` | `iq-verbal` | 15 | 75m (P1) | 5 | `mcq` | `iq-reading-logic` | การสรุปความและการวิเคราะห์บทความ | 15 |
| `part2-ethics` | `medical-ethics` | 55 | 60m (P2) | 5 | `weighted-sjt` | `patient-rights` | สิทธิผู้ป่วย ความลับทางการแพทย์ และจรรยาบรรณ | 15 |
| `part2-ethics` | `medical-ethics` | *(included above)* | 60m (P2) | 5 | `weighted-sjt` | `social-dilemma` | การตัดสินใจในสถานการณ์ขัดแย้งทางสังคม | 15 |
| `part3-linkage` | `linkage-passage` | 1 (20 statements) | 60m (P3) | 0 | `linkage` | `linkage-mapping` | การวิเคราะห์ความสัมพันธ์เหตุ-ผล องค์ประกอบ และยับยั้ง | 15 |

### 2.5 `tpat5` — ความถนัดครุศาสตร์-ศึกษาศาสตร์ (100 items / 180 min / 5 choices / 100 pts)

| `part` | `section` | Mock `itemCount` | `choiceCount` | `scoringMode` | `subtopic` (Exact ID) | Subtopic Title (TH) | Min Practice |
| :--- | :--- | :---: | :---: | :--- | :--- | :--- | :---: |
| `part1-fundamentals` | `communication` | 10 | 5 | `mcq` | `comm-skills` | การใช้ภาษาและการสื่อสารเชิงวิชาชีพ | 15 |
| `part1-fundamentals` | `analytical-thinking` | 10 | 5 | `mcq` | `analysis-data` | การวิเคราะห์ข้อมูลและเหตุผล | 15 |
| `part1-fundamentals` | `information-tech` | 10 | 5 | `mcq` | `edtech-digital` | เทคโนโลยีดิจิทัลเพื่อการเรียนรู้และความปลอดภัยไซเบอร์ | 15 |
| `part1-fundamentals` | `understanding-self-others` | 10 | 5 | `mcq` | `psychology-classroom` | จิตวิทยาพัฒนาการและความเข้าใจผู้เรียน | 15 |
| `part1-fundamentals` | `thinking-for-learning` | 10 | 5 | `mcq` | `learning-design` | การออกแบบการเรียนรู้และการประเมินผล | 15 |
| `part2-characteristics` | `human-relations` | 10 | 5 | `weighted-sjt` | `school-collaboration` | การทำงานร่วมกับผู้ปกครอง เพื่อนร่วมงาน และนักเรียน | 15 |
| `part2-characteristics` | `responsibility-fairness` | 10 | 5 | `weighted-sjt` | `teacher-integrity` | จรรยาบรรณและความเป็นธรรมในชั้นเรียน | 15 |
| `part2-characteristics` | `acceptance-others` | 10 | 5 | `weighted-sjt` | `inclusive-classroom` | ความหลากหลายและการเรียนรวม | 15 |
| `part2-characteristics` | `learning-sharing` | 10 | 5 | `weighted-sjt` | `lifelong-plc` | การพัฒนาตนเองและชุมชนแห่งการเรียนรู้ (PLC) | 15 |
| `part2-characteristics` | `creativity-leadership` | 10 | 5 | `weighted-sjt` | `creative-facilitation` | การสร้างแรงบันดาลใจและภาวะผู้นำเชิงสร้างสรรค์ | 15 |

---

## 3. Folder Structure & ID Conventions

```text
src/
├── data/
│   ├── blueprints/<exam>.json     # Official exam structure & section IDs
│   ├── benchmarks.json            # Published TCAS historical Mean & SD
│   └── registry.ts                # Single lazy-loader registration table
└── content/
    └── <exam>/
        ├── index.ts               # Exports `<exam>Pack: ExamContentPack`
        ├── practice/              # Recommended split files per section (imported by index.ts)
        ├── mocks/                 # Recommended split files per mock set (imported by index.ts)
        └── lessons/               # Recommended split files per lesson (imported by index.ts)
```

### Globally Unique ID Naming Convention
- Practice item: `<exam>-p-<sectionShort>-<NNN>` (e.g. `tgat2-p-num-014`)
- Mock item: `<exam>-m<mockNum>-<sectionShort>-<NNN>` (e.g. `tgat1-m1-rc-046`)
- Passage sub-question: `<parentId>-<1..k>` (e.g. `tgat1-m1-rc-046-1`)
- Lesson: `<exam>-lesson-<slug>` (e.g. `tpat1-lesson-linkage-basics`)

---

## 4. Frozen Content Schema (`src/lib/schema.ts`, v1.0)

### 4.1 Common Fields (All Question Types)

| Field | Type | Rules |
| :--- | :--- | :--- |
| `id` | `string` | Globally unique across all exams (`min(3)`) |
| `exam` | `string` | Must match folder & blueprint (`tgat1 \| tgat2 \| tgat3 \| tpat1 \| tpat5`) |
| `pool` | `'practice' \| 'mock'` | Strict pool isolation |
| `mockSetId` | `string?` | **Required** when `pool === 'mock'` |
| `part` | `string` | Must match a `part.id` in `src/data/blueprints/<exam>.json` |
| `section` | `string` | Must match a `section.id` inside that part |
| `topic` | `string` | Human-readable topic label |
| `subtopic` | `string` | Must match `subtopic.id` from Section 2 above |
| `difficulty` | `1 \| 2 \| 3 \| 4 \| 5` | Target mix: 30% (1–2), 50% (3), 20% (4–5) |
| `explanation` | `{ summary: string; distractors: Record<string, string> }` | Thai step-by-step rationale + per-choice/code explanations |
| `tips` | `string[]` | 1–3 concise exam-day strategies in Thai (supports inline `$KaTeX$`) |
| `tags` | `string[]` | Lowercase search tags |
| `estimatedSeconds` | `number` | Realistic target seconds |
| `source` | `'original'` | Literal `'original'` |
| `version` | `number` | Positive integer (`1`) |

### 4.2 Complete Examples (Every Question Type + Lesson)

#### A. Type `mcq` (4 or 5 Choices)

```ts
{
  id: 'tgat2-p-num-010',
  exam: 'tgat2',
  pool: 'practice',
  part: 'critical-thinking',
  section: 'numerical',
  topic: 'อนุกรมตัวเลข',
  subtopic: 'number-series-quant',
  difficulty: 2,
  type: 'mcq',
  stem: 'จงหาจำนวนถัดไปในอนุกรม: $5, 11, 23, 47, \\dots$',
  choices: [
    { id: 'A', text: '71' },
    { id: 'B', text: '85' },
    { id: 'C', text: '93' },
    { id: 'D', text: '95' },
    { id: 'E', text: '97' },
  ],
  answer: 'D',
  explanation: {
    summary: 'แต่ละพจน์สัมพันธ์กันด้วยสูตร $a_{n+1} = 2a_n + 1$ ดังนั้น $47 \\times 2 + 1 = 95$',
    distractors: {
      A: 'บวกเพียง 24 แทนที่จะเป็น 48',
      B: 'คำนวณคลาดเคลื่อน',
      C: 'ใช้ $2a_n - 1$ ผิดเครื่องหมาย',
      D: 'ถูกต้อง — $47 \\times 2 + 1 = 95$',
      E: 'บวกเกินไป 2',
    },
  },
  tips: ['ตรวจผลต่างขั้นที่ 1 (+6, +12, +24, +48) จะเห็นรูปแบบคูณสองทันที'],
  tags: ['numerical', 'series'],
  estimatedSeconds: 40,
  source: 'original',
  version: 1,
}
```

#### B. Type `passage-group` (Shared Passage / Dialogue / Table / Chart)

```ts
{
  id: 'tgat1-p-rc-010',
  exam: 'tgat1',
  pool: 'practice',
  part: 'reading',
  section: 'reading-comprehension',
  topic: 'Reading Comprehension',
  subtopic: 'main-idea-inference',
  difficulty: 3,
  type: 'passage-group',
  stimulus: {
    title: 'Community Seed Libraries',
    kind: 'passage', // 'passage' | 'dialogue' | 'table' | 'chart'
    body: 'Several public libraries have introduced seed-lending programs that allow residents to borrow heirloom vegetable seeds in spring and return harvested seeds in autumn...',
  },
  subQuestions: [
    {
      id: 'tgat1-p-rc-010-1',
      stem: 'What is the main benefit of seed-lending programs mentioned in the passage?',
      choices: [
        { id: 'A', text: 'Preserving diverse local plant varieties' },
        { id: 'B', text: 'Replacing printed books with gardening tools' },
        { id: 'C', text: 'Selling rare seeds to commercial farms' },
        { id: 'D', text: 'Charging residents annual membership fees' },
      ],
      answer: 'A',
      explanation: {
        summary: 'โครงการยืมเมล็ดพันธุ์ช่วยอนุรักษ์พันธุ์พืชท้องถิ่นที่หลากหลายผ่านการหมุนเวียนในชุมชน',
        distractors: {
          A: 'ถูกต้อง — สอดคล้องกับเป้าหมายของ heirloom seed lending',
          B: 'ไม่ได้ระบุว่าแทนที่หนังสือ',
          C: 'ไม่ใช่เพื่อการค้า',
          D: 'ไม่มีการกล่าวถึงค่าสมาชิก',
        },
      },
    },
  ],
  explanation: {
    summary: 'อ่านคำถามก่อนแล้วสแกนหาคำสำคัญในย่อหน้าจะช่วยประหยัดเวลาในสนามสอบ TGAT1',
    distractors: {},
  },
  tips: ['ใช้โหมดสองคอลัมน์บนจอใหญ่เพื่อเทียบข้อความกับตัวเลือกพร้อมกัน'],
  tags: ['reading', 'community'],
  estimatedSeconds: 90,
  source: 'original',
  version: 1,
}
```

#### C. Type `figure-mcq` (Inline SVG Spatial / Visual Reasoning)

```ts
{
  id: 'tgat2-p-spa-010',
  exam: 'tgat2',
  pool: 'practice',
  part: 'critical-thinking',
  section: 'spatial',
  topic: 'การหมุนภาพ',
  subtopic: 'folding-rotation',
  difficulty: 3,
  type: 'figure-mcq',
  stem: 'หากหมุนรูปสามเหลี่ยมดังภาพตามเข็มนาฬิกา $90^\\circ$ ปลายลูกศรจะชี้ไปทางทิศใด?',
  figureSvg:
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120"><rect width="120" height="120" fill="#F8FAFC"/><polygon points="60,20 95,90 25,90" fill="#4338CA"/></svg>',
  figureAltTh: 'รูปสามเหลี่ยมสีน้ำเงินชี้ยอดขึ้นด้านบน (ทิศเหนือ)',
  choices: [
    { id: 'A', text: 'ทิศเหนือ (ขึ้นบน)' },
    { id: 'B', text: 'ทิศตะวันออก (ชี้ขวา)' },
    { id: 'C', text: 'ทิศใต้ (ชี้ลง)' },
    { id: 'D', text: 'ทิศตะวันตก (ชี้ซ้าย)' },
    { id: 'E', text: 'ทิศตะวันออกเฉียงเหนือ' },
  ],
  answer: 'B',
  explanation: {
    summary: 'ยอดสามเหลี่ยมเดิมชี้ขึ้นด้านบน (12 นาฬิกา) เมื่อหมุนตามเข็มนาฬิกา $90^\\circ$ จะชี้ไปทางขวา (3 นาฬิกา / ทิศตะวันออก)',
    distractors: {
      A: 'คือตำแหน่งเดิม (0 องศา)',
      B: 'ถูกต้อง — หมุนตามเข็ม 90 องศา',
      C: 'คือการหมุน 180 องศา',
      D: 'คือการหมุนทวนเข็ม 90 องศา',
      E: 'คือการหมุนเพียง 45 องศา',
    },
  },
  tips: ['เทียบทิศทางกับหน้าปัดนาฬิกา (90 องศา = เดินหน้า 3 ชั่วโมง)'],
  tags: ['spatial', 'rotation'],
  estimatedSeconds: 30,
  source: 'original',
  version: 1,
}
```

#### D. Type `weighted-sjt` (Single-Choice Partial Credit)

```ts
{
  id: 'tpat5-p-char-010',
  exam: 'tpat5',
  pool: 'practice',
  part: 'part2-characteristics',
  section: 'human-relations',
  topic: 'การทำงานร่วมกับผู้ปกครอง',
  subtopic: 'school-collaboration',
  difficulty: 3,
  type: 'weighted-sjt',
  stem: 'ผู้ปกครองโทรมาต่อว่าด้วยอารมณ์โกรธเรื่องคะแนนเก็บของบุตรหลาน คุณควรรับมืออย่างไร?',
  choices: [
    { id: 'A', text: 'รับฟังอย่างสงบไม่ขัดจังหวะ จากนั้นนำหลักฐานเกณฑ์คะแนนมาชี้แจงอย่างโปร่งใสและวางแผนช่วยเหลือนักเรียนร่วมกัน' },
    { id: 'B', text: 'ขอให้ผู้ปกครองส่งอีเมลมาแทนแล้ววางสาย' },
    { id: 'C', text: 'อธิบายเสียงดังกลับเพื่อยืนยันว่าครูทำถูกต้องแล้ว' },
    { id: 'D', text: 'ปรับเพิ่มคะแนนให้เพื่อตัดปัญหา' },
    { id: 'E', text: 'โอนสายให้หัวหน้าระดับชั้นจัดการแทนทั้งหมดโดยไม่ชี้แจง' },
  ],
  weights: { A: 1, B: 0.5, C: 0, D: 0, E: 0.75 },
  maxWeight: 1,
  bestChoiceId: 'A',
  explanation: {
    summary: 'การรับฟังอย่างตั้งใจ (Active Listening) + หลักฐานโปร่งใส + เป้าหมายร่วมเพื่อเด็ก คือมาตรฐานวิชาชีพครู',
    distractors: {
      A: 'ดีที่สุด (1.0) — ลดอารมณ์โกรธและสร้างความร่วมมือ',
      B: 'ปานกลาง (0.5) — หลีกเลี่ยงการสื่อสาร',
      C: 'ศูนย์ (0.0) — เพิ่มความขัดแย้ง',
      D: 'ศูนย์ (0.0) — ขาดความยุติธรรมและจรรยาบรรณ',
      E: 'รองลงมา (0.75) — ประสานผู้บังคับบัญชาได้แต่ครูควรชี้แจงข้อมูลเบื้องต้นด้วยตนเองก่อน',
    },
  },
  tips: ['ตัวเลือกคะแนนเต็มจะครบ 3 ขั้น: รับฟัง → ชี้แจงด้วยข้อมูล → ร่วมกันหาทางช่วยเด็ก'],
  tags: ['tpat5', 'human-relations'],
  estimatedSeconds: 50,
  source: 'original',
  version: 1,
}
```

#### E. Type `weighted-sjt` (TGAT3 Multi-Select Variant)

```ts
{
  id: 'tgat3-p-civ-010',
  exam: 'tgat3',
  pool: 'practice',
  part: 'workforce-competencies',
  section: 'civic-engagement',
  topic: 'การเป็นพลเมืองดิจิทัล',
  subtopic: 'sustainability-ethics',
  difficulty: 3,
  type: 'weighted-sjt',
  multiSelect: true,
  correctChoiceIds: ['A', 'C'],
  stem: '(แบบเลือกหลายคำตอบ) เมื่อพบข้อมูลสุขภาพที่ยังไม่มีแหล่งอ้างอิงน่าเชื่อถือถูกแชร์ในกลุ่มครอบครัว ควรปฏิบัติอย่างไรบ้าง?',
  choices: [
    { id: 'A', text: 'ตรวจสอบข้อเท็จจริงจากหน่วยงานสาธารณสุขที่น่าเชื่อถือก่อนเชื่อหรือส่งต่อ' },
    { id: 'B', text: 'รีบส่งต่อให้เพื่อนทันทีเพื่อเตือนภัยล่วงหน้า' },
    { id: 'C', text: 'แบ่งปันข้อมูลที่ถูกต้องพร้อมแหล่งอ้างอิงอย่างสุภาพในกลุ่ม' },
    { id: 'D', text: 'ตำหนิผู้ส่งอย่างรุนแรงต่อหน้าทุกคนในกลุ่ม' },
  ],
  weights: { A: 0.5, B: 0, C: 0.5, D: 0 },
  maxWeight: 1,
  bestChoiceId: 'A',
  explanation: {
    summary: 'A และ C ถูกต้อง (+0.5 ต่อข้อเมื่อเลือกครบ); การเลือก B หรือ D จะถูกหักข้อละ -0.25 คะแนนตามกติกา TGAT3',
    distractors: {
      A: 'ถูกต้อง — ตรวจสอบแหล่งข้อมูลก่อนเสมอ',
      B: 'ผิด (-0.25) — เสี่ยงแพร่ข่าวลวง',
      C: 'ถูกต้อง — แก้ข้อมูลคลาดเคลื่อนอย่างสร้างสรรค์และสุภาพ',
      D: 'ผิด (-0.25) — สื่อสารรุนแรงทำลายความสัมพันธ์',
    },
  },
  tips: ['เลือกเฉพาะข้อที่มั่นใจ เพราะเลือกผิดโดนหักข้อละ 0.25 คะแนน'],
  tags: ['tgat3', 'multi-select', 'digital-literacy'],
  estimatedSeconds: 55,
  source: 'original',
  version: 1,
}
```

#### F. Type `linkage` (TPAT1 Part 3 — A / D / F / 99H)

- Wrap numbered phrases inside `passageMarked` using `[[01:ข้อความ]]` so the UI highlights and makes each phrase tappable.
- Every statement code in `statements[]` MUST have an entry in `answerKey`.
- Valid relations: `'A'` (cause → effect), `'D'` (component/detail/example), `'F'` (inhibits/reduces/prevents), `'H'` (ONLY paired with target `'99'`, exclusive — cannot mix `99H` with other links on the same statement).
- Self-links (`01 -> 01`) and duplicate links are rejected by `npm run validate:content`.

```ts
{
  id: 'tpat1-p-lnk-010',
  exam: 'tpat1',
  pool: 'practice',
  part: 'part3-linkage',
  section: 'linkage-passage',
  topic: 'ความคิดเชื่อมโยง',
  subtopic: 'linkage-mapping',
  difficulty: 4,
  type: 'linkage',
  passageTitle: 'การออกกำลังกายกับความแข็งแรงของกระดูก',
  passageMarked:
    '[[01:การออกกำลังกายแบบลงน้ำหนัก]] เช่น [[02:การเดินเร็ว]] ช่วยกระตุ้น [[03:การสร้างมวลกระดูก]] และช่วยป้องกัน [[04:ภาวะกระดูกพรุน]]',
  statements: [
    { code: '01', text: 'การออกกำลังกายแบบลงน้ำหนัก' },
    { code: '02', text: 'การเดินเร็ว' },
    { code: '03', text: 'การสร้างมวลกระดูก' },
    { code: '04', text: 'ภาวะกระดูกพรุน' },
  ],
  answerKey: {
    '01': [
      { target: '02', relation: 'D' },
      { target: '03', relation: 'A' },
      { target: '04', relation: 'F' },
    ],
    '02': [{ target: '99', relation: 'H' }],
    '03': [{ target: '99', relation: 'H' }],
    '04': [{ target: '99', relation: 'H' }],
  },
  explanation: {
    summary: '01 มีตัวอย่างคือ 02 (D), กระตุ้นให้เกิด 03 (A) และช่วยป้องกัน 04 (F)',
    distractors: {
      '01': '02D, 03A, 04F',
      '02': '99H — เป็นตัวอย่างปลายทาง',
      '03': '99H — เป็นผลปลายทาง',
      '04': '99H — ถูกป้องกันแต่ไม่ได้โยงออกต่อ',
    },
  },
  tips: ['ระวังคำว่า "เช่น" คือ D, "กระตุ้นให้เกิด" คือ A, "ป้องกัน" คือ F'],
  tags: ['tpat1', 'linkage'],
  estimatedSeconds: 240,
  source: 'original',
  version: 1,
}
```

#### G. Lesson Example (`LessonSchema`)

```ts
{
  id: 'tgat2-lesson-verbal-analogy',
  exam: 'tgat2',
  part: 'critical-thinking',
  section: 'verbal',
  topic: 'อุปมาอุปไมย',
  titleTh: 'เจาะลึกอุปมาอุปไมย 7 ความสัมพันธ์ยอดฮิตใน TGAT2',
  summaryTh: 'เทคนิคสร้างประโยคเชื่อมคู่คำเพื่อหาคำตอบแม่นยำภายใน 25 วินาที',
  estimatedMin: 6,
  keyTakeaways: ['แต่งประโยคเชื่อมคู่คำแรกให้ชัดเจนก่อนอ่านตัวเลือก'],
  commonTraps: ['สลับทิศทางความสัมพันธ์ (เหตุ-ผล vs ผล-เหตุ)'],
  checkQuizIds: ['tgat2-p-num-001', 'tgat2-p-num-002', 'tgat2-p-spa-003', 'tgat2-p-spa-004', 'tgat2-p-rea-005'],
  bodyMarkdown: '## เนื้อหาบทเรียน\n\nเขียนอธิบายด้วย Markdown ภาษาไทยที่อ่านง่าย...',
}
```

---

## 5. Frozen Engine & Registry APIs (v1.0)

Content writers and downstream feature modules rely on these frozen TypeScript interfaces:

- **Exam Registry (`src/data/registry.ts`):**
  - `ExamContentPack`: `{ exam: ExamId; practice: Question[]; mocks: Record<string, { id: string; titleTh: string; descriptionTh: string; questions: Question[] }>; lessons: Lesson[] }`
  - `EXAM_REGISTRY`, `getBlueprint(exam)`, `getAllBlueprints()`, `loadExamContent(exam)`, `loadAllExamContents()`
- **Scoring Engine (`src/engine/scoring.ts`):**
  - `scoreQuestion(question, answer, options?): { earned: number; possible: number; isFullCredit: boolean }`
  - `scoreLinkageStatement(expected, given, wrongCodePenaltyRatio = 0.25): number`
  - `scoreExamSession(session, questions, blueprintOverride?): ScoreSummary`
  - `isQuestionAnswered(question, answer): boolean`
- **Session & Persistence (`src/engine/session.ts`, `src/engine/sessionPersistence.ts`):**
  - `createMockSession(params): ExamSessionRecord`
  - `createCombinedTgatSession(packs, titleTh, nowMs?): { session, questions }`
  - `sampleCustomQuestions(pool, count, seedFn?): Question[]`
  - `finalizeAndPersistSession(session, questions): Promise<{ completedSession, summary }>`
- **Timer Engine (`src/engine/timer.ts`):**
  - `computeRemainingSeconds(remainingAtLastSaveSec, lastSavedAtMs, nowMs?): number`
  - `isFiveMinuteWarning(remainingSec, timeLimitSec): boolean`
  - `isTimeUp(remainingSec): boolean`
- **SRS Engine (`src/engine/srs.ts`):**
  - `LEITNER_INTERVAL_DAYS = [1, 3, 7, 14, 30]`
  - `enrollOrFailSrsCard(existing, question, nowMs?): SrsCardRecord`
  - `reviewSrsCard(card, remembered, nowMs?): SrsCardRecord`
  - `isSrsCardDue(card, nowMs?): boolean`

---

## 6. Validation & Bulk Content Workflow

Run after adding or editing any content:

```bash
# Structural, schema, unique ID, answer-key, linkage graph, SVG & lesson check:
npm run validate:content

# Strict blueprint volume & full mock coverage gate (use when flipping coverageReady: true):
npm run validate:content -- --strict-coverage
```

---

## 7. Adding a New Exam (TPAT2–4 or A-Level) — Data-Only!

No engine or UI code rewrite is needed:
1. Create `src/data/blueprints/<new-exam>.json` matching `ExamBlueprintSchema`.
2. Create `src/content/<new-exam>/index.ts` exporting an `ExamContentPack`.
3. Add **one** entry in `src/data/registry.ts` (and optional benchmark stats in `src/data/benchmarks.json`).
4. Run `npm run validate:content && npm run build`.
