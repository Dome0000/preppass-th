# PrepPass TH — Content Authoring Guide (`docs/CONTENT_GUIDE.md`)

> **Audience:** Human contributors and parallel AI content-authoring agents expanding the PrepPass TH question bank, mock exams, and tutoring lessons.
> You should be able to author valid, production-ready content from this document alone.

---

## 1. Non-Negotiable Content Rules

1. **100% Original Content:** Every stem, passage, dialogue, figure SVG, choice, and explanation MUST be written from scratch. Never reproduce copyrighted past papers, commercial workbooks, or third-party question banks. Imitate official format, style, and difficulty only. Always set `source: "original"` and `version: 1`.
2. **Language Rules:**
   - **TGAT1 (`tgat1`):** Stems, dialogues, passages, and choices MUST be in natural, idiomatic **English**. All `explanation`, `tips`, and `lessons` MUST be in clear **Thai**.
   - **TGAT2, TGAT3, TPAT1, TPAT5:** All questions, choices, explanations, tips, and lessons MUST be in **Thai** (using natural Thai academic phrasing).
3. **Strict Pool Isolation (Spoiler-Free Mocks):**
   - `pool: "practice"` items belong ONLY in `practice[]`.
   - `pool: "mock"` items belong ONLY in `mocks[<mockSetId>].questions[]` and MUST define `mockSetId`.
   - Never reuse a practice item inside a curated mock set or vice versa.
4. **Target Phase 1 Volume & Difficulty Mix:**
   - Per exam: **≥ 1 full-length mock** matching `src/data/blueprints/<exam>.json` exact section counts, **≥ 15 practice items per subtopic**, and **1 lesson per topic** (with 5 `checkQuizIds` pointing to existing questions in that exam).
   - Difficulty scale `1` (พื้นฐาน) to `5` (ท้าทาย): target mix **≈ 30% easy (`1–2`) / 50% medium (`3`) / 20% hard (`4–5`)**.
5. **Math & SVG Safety:**
   - Inline math uses KaTeX syntax: `$x^2 + 1$` or display `$$\frac{a}{b}$$`. Escape backslashes in TS/JSON strings (`\\times`, `\\%`, `\\neg`).
   - Inline SVGs MUST start with `<svg xmlns="http://www.w3.org/2000/svg" viewBox="...">`, MUST NOT contain `<script>`, `<foreignObject>`, or inline event handlers (`onload`, `onclick`), and MUST provide a clear Thai `figureAltTh` / `svgAltTh` for screen readers.

---

## 2. Folder Structure & ID Conventions

```text
src/
├── data/
│   ├── blueprints/<exam>.json     # Official exam structure & section IDs
│   └── registry.ts                # Lazy loader registration
└── content/
    └── <exam>/
        ├── index.ts               # Exports `<exam>Pack: ExamContentPack`
        ├── practice/              # Optional split files imported by index.ts
        ├── mocks/                 # Optional split files imported by index.ts
        └── lessons/               # Optional split files imported by index.ts
```

### ID Naming Convention (Globally Unique)
- Practice item: `<exam>-p-<sectionShort>-<NNN>` (e.g. `tgat2-p-num-014`)
- Mock item: `<exam>-m<mockNum>-<sectionShort>-<NNN>` (e.g. `tgat1-m1-rc-046`)
- Passage sub-question: `<parentId>-<1..k>` (e.g. `tgat1-m1-rc-046-1`)
- Lesson: `<exam>-lesson-<slug>` (e.g. `tpat1-lesson-linkage-basics`)

---

## 3. Common Fields (All Question Types)

Every question MUST include:

| Field | Type | Rules |
| :--- | :--- | :--- |
| `id` | `string` | Globally unique across all exams |
| `exam` | `string` | Must match folder & blueprint (`tgat1 \| tgat2 \| tgat3 \| tpat1 \| tpat5`) |
| `pool` | `'practice' \| 'mock'` | Strict pool isolation |
| `mockSetId` | `string?` | **Required** when `pool === 'mock'` |
| `part` | `string` | Must match a `part.id` in `src/data/blueprints/<exam>.json` |
| `section` | `string` | Must match a `section.id` inside that part |
| `topic` | `string` | Human-readable Thai (or English for TGAT1) topic label |
| `subtopic` | `string` | Must match `subtopic.id` from the blueprint |
| `difficulty` | `1 \| 2 \| 3 \| 4 \| 5` | Target mix: 30% (1–2), 50% (3), 20% (4–5) |
| `explanation` | `{ summary, distractors }` | Thai step-by-step rationale + per-choice/code distractor explanations |
| `tips` | `string[]` | 1–3 concise exam-day strategies in Thai |
| `tags` | `string[]` | Lowercase search tags |
| `estimatedSeconds` | `number` | Realistic target seconds (e.g. 35–60s for MCQ, 300–600s for Linkage) |
| `source` | `'original'` | Literal `'original'` |
| `version` | `number` | Positive integer (`1`) |

---

## 4. Complete Examples (All 5 Question Types + Lesson)

### 4.1 Type `mcq` (4 or 5 Choices)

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

### 4.2 Type `passage-group` (Shared Passage / Dialogue / Table / Chart)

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

### 4.3 Type `figure-mcq` (Inline SVG Spatial / Visual Reasoning)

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

### 4.4 Type `weighted-sjt` (Single-Choice Partial Credit & TGAT3 Multi-Select)

```ts
// A) Single-choice weighted SJT (TGAT3 / TPAT1 Ethics / TPAT5 Part 2)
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

// B) Multi-select TGAT3 variant: add `multiSelect: true` and `correctChoiceIds: ['A', 'C']`
```

### 4.5 Type `linkage` (TPAT1 Part 3 — A / D / F / 99H)

- Wrap numbered phrases inside `passageMarked` using `[[01:ข้อความ]]` syntax so the UI automatically highlights and makes every phrase tappable.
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

### 4.6 Lesson Example (`LessonSchema`)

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

## 5. Validation & Bulk Content Workflow

Run after adding or editing any content:

```bash
# Structural, schema, unique ID, answer-key, linkage graph, SVG & lesson check:
npm run validate:content

# Strict blueprint volume & full mock coverage gate (use when flipping coverageReady: true):
npm run validate:content -- --strict-coverage
```

---

## 6. Adding a New Exam (TPAT2–4 or A-Level) — Data-Only!

No engine or UI code rewrite is needed:
1. Create `src/data/blueprints/<new-exam>.json` matching `ExamBlueprintSchema`.
2. Create `src/content/<new-exam>/index.ts` exporting an `ExamContentPack`.
3. Add **one** entry in `src/data/registry.ts` (and optional benchmark stats in `src/data/benchmarks.json`).
4. Run `npm run validate:content && npm run build`.
