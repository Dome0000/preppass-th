# Implementation Plan — Phase 2 Expansion: 7 A-Level Subjects (Engine & Schema v1.1)

## Goal Description

Expand **PrepPass TH** from 5 Phase 1 exams (`tgat1`, `tgat2`, `tgat3`, `tpat1`, `tpat5`) to **12 exams** by upgrading the schema, exam engine, validator, PWA config, and UI from **v1.0 → v1.1** and adding **7 A-Level subjects** with authentic MyTCAS question formats, mixed-weight scoring, a lazy-loaded Chemistry Periodic Table & Constants reference sheet, dual TGAT/TPAT + A-Level countdowns, and seed content (~5 items + 1 lesson per A-Level subject) ready for the upcoming 3 parallel `/swarm` bulk-content waves.

All upgrades preserve **100% backwards compatibility** with Phase 1 content packs, Phase 1 full-mock tests (`coverageReady: true`), existing IndexedDB records (`PrepPassTH_DB` v1), and v1 JSON backups. Zero new npm dependencies are required.

---

## User Review Required

> [!IMPORTANT]
> **1. PWA Workbox Strategy for 12 Exam Content Packs (`vite.config.ts`)**
> With 5 full Phase 1 exams, Workbox already precaches `5.62 MiB` (99 entries, with `tpat5` at `1.19 MiB`). Once 7 full A-Level packs are populated in `/swarm` waves, eager precaching of all 12 packs would exceed `12–15 MiB` on first mobile install and risk hitting Workbox's default `2 MiB` per-file cap.
> - **Recommended plan:** Keep **eager precaching** for the app shell, CSS, icons, fonts, and core JS (`globIgnores: ['**/assets/tgat*.js', '**/assets/tpat*.js', '**/assets/alevel-*.js']`), and cache all 12 exam content packs + lazy lessons via a **`CacheFirst` Workbox `runtimeCaching` rule** (`cacheName: 'exam-content-packs'`, `maxEntries: 60`, `maxAgeSeconds: 30 days`). Every exam a student opens is automatically stored offline without downloading unrelated subjects over cellular data.
> - *Alternative:* Keep eager precaching for all 12 packs and raise `maximumFileSizeToCacheInBytes: 3 * 1024 * 1024` (heavier initial install, 100% offline before opening an exam). Let me know if you prefer the alternative.

> [!NOTE]
> **2. Seven Accessible A-Level Accent Tokens (`src/styles/tokens.css`, `tailwind.config.ts`, `src/lib/utils.ts`)**
> Adding 7 high-contrast WCAG 2.2 AA tokens (both light `*-800/700` and dark `*-200/300`):
> - `alevel-math1` → `indigo` | `alevel-eng` → `sky` | `alevel-soc` → `orange` | `alevel-thai` → `slate` | `alevel-sci` → `cyan` | `alevel-chem` → `fuchsia` | `alevel-bio` → `emerald`.

> [!NOTE]
> **3. No New Dependencies & Zero Breaking Storage Migrations**
> Everything (6-box TCAS numeric preview, complex MCQ yes/no grid, lazy Periodic Table + Constants dialog, category tabs, dual countdowns) builds cleanly on existing React 18, Tailwind, Radix Dialog, Lucide, Zod, Dexie, and KaTeX. IndexedDB stays on `version(1)` with backwards-compatible default merging in `getOrCreateProfile()` and optional `alevelExamDate` in `UserProfileSchema`.

---

## Verified MyTCAS Blueprints, Benchmarks & Unverified Numbers

Verified against `mytcas.com` and published **TCAS68 A-Level** statistics (TCAS69 A-Level stats publish after April–May admission processing):

| Exam ID | Code | Thai Title | Items / Time | Scoring Structure (`pointsPerItem`) | TCAS68 Mean / SD | Status |
| :--- | :--- | :--- | :---: | :--- | :---: | :--- |
| `alevel-math1` | `A-Level 61` | คณิตศาสตร์ประยุกต์ 1 | 30 / 90m | 25 MCQ (5-choice, `3` pts = 75) + 5 `numeric-input` (`5` pts = 25) | `20.998` / `11.886` | **Verified** |
| `alevel-eng` | `A-Level 82` | ภาษาอังกฤษ | 80 / 90m | 80 MCQ (4-choice, `1.25` pts = 100) across Listening/Speaking (20), Reading (40), Writing (20) | `46.300` / `18.461` | **Verified** |
| `alevel-soc` | `A-Level 70` | สังคมศึกษา | 50 / 90m | 50 MCQ (5-choice, `2` pts = 100), 5 strands × 10 | `41.652` / `9.898` | **Verified** |
| `alevel-thai` | `A-Level 81` | ภาษาไทย | 50 / 90m | 50 MCQ (5-choice, `2` pts = 100) — Reading 20, Writing 10, Speaking/Listening 5, Usage 15 | `56.089` / `10.888` | **Total verified**; per-section split estimated (see below) |
| `alevel-sci` | `A-Level 63` | วิทยาศาสตร์ประยุกต์ | 30 / 90m | 26 MCQ (5-choice, `3.2` pts = 83.2) + 4 `complex-mcq` (`4.2` pts = 16.8; 3/3=4.2, 2/3=2.1, ≤1/3=0) | `38.497` / `11.618` | **Verified** |
| `alevel-chem` | `A-Level 65` | เคมี | 35 / 90m | 30 MCQ (5-choice, `2.5` pts = 75) + 5 `numeric-input` (`5` pts = 25) + Periodic Table | `25.222` / `11.864` | **Verified** |
| `alevel-bio` | `A-Level 66` | ชีววิทยา | 40 / 90m | 35 MCQ (5-choice, `2.4` pts = 84) + 5 `complex-mcq` (`3.2` pts = 16; 3/3=3.2, 2/3=1.6, ≤1/3=0) | `34.956` / `13.273` | **Verified** |

### Unverified / Year-Variable Numbers (Documented in Blueprint `notes`)
1. **A-Level 81 (Thai) per-section item split:** MyTCAS publishes 50 items / 90 min / 5 choices / 100 pts across 4 skills without locking exact per-section item counts. Blueprint sets `20 / 10 / 5 / 15` to reflect typical exam balance and notes this explicitly.
2. **A-Level 61 / 63 / 65 / 66 strand ranges:** MyTCAS publishes ranges (e.g., Math 1: Number & Algebra 15–17, Measurement & Geometry 3–5, Stats & Prob 6–8, Calculus 2–4) across all items rather than fixed section counts. Blueprints group items by scoring format (`*-mcq` vs `*-numeric` / `*-complex`) with subtopics per strand and document the exact target strand ranges in `notes` and `docs/CONTENT_GUIDE.md` v1.1.
3. **TCAS69 A-Level Mean/SD:** Not yet published at verification date; TCAS68 official Mean/SD values are used and clearly labeled `"TCAS68 (mytcas.com)"`. Note: MyTCAS A-Level official T-Score uses a custom scaling factor (`6.10840` in TCAS68), whereas PrepPass TH uses standard $T = 50 + 10z$ consistently across TGAT/TPAT/A-Level with the existing clear disclaimer (`ค่าประมาณจากสถิติ TCAS ย้อนหลัง`).

---

## Architecture Overview (v1.1 Extensions)

```mermaid
flowchart TB
    subgraph Schema["Frozen Schema v1.1 (src/lib/schema.ts)"]
        QTypes["Question Union: mcq | passage-group | figure-mcq | weighted-sjt | linkage | +numeric-input | +complex-mcq"]
        BP["ExamBlueprint: +category (tgat|tpat|alevel), +referenceSheet ('periodic-table'), Section +pointsPerItem"]
        Profile["UserProfile: examDate (TGAT/TPAT) + optional alevelExamDate (backwards-compatible)"]
    end

    subgraph Engine["Scoring & Planning Engine (src/engine/)"]
        ScoreQ["scoreQuestion(): numeric tolerance (0–9999.99) + complex-mcq (3/3=1, 2/3=0.5, ≤1/3=0)"]
        ScoreS["scoreExamSession(): section pointsPerItem weighting (Math1 3/5, Chem 2.5/5, Sci 3.2/4.2, Bio 2.4/3.2)"]
        Plan["studyPlan.ts: uses alevelExamDate for alevel category, examDate for tgat/tpat"]
    end

    subgraph UI["Exam UI & 12-Exam Scaling"]
        NumView["NumericInputView (decimal input + TCAS 6-box XXXX.XX preview)"]
        CpxView["ComplexMcqView (3-row ใช่/ไม่ใช่ ARIA radiogroups + partial credit feedback)"]
        PTable["Lazy PeriodicTableDialog (Groups 1–18 + Constants tab, 0 KB initial JS)"]
        CatNav["Category Filters (ทั้งหมด | TGAT | TPAT | A-Level) + Dual Countdown + Presets"]
    end

    subgraph Data["Single-Point Registry (src/data/registry.ts)"]
        Reg["12 ExamRegistryEntry items (each owns loadContent + loadLessons)"]
        Seeds["7 A-Level Blueprints + Seed Packs (~5 items + 1 lesson each, coverageReady: false)"]
    end

    Schema --> Engine --> UI
    Data --> Engine
    Data --> UI
```

---

## Proposed Changes

### 1. Schema v1.1, Design Tokens & Backwards-Compatible Storage

#### [MODIFY] [schema.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/lib/schema.ts)
- Expand `AccentTokenSchema` to include `'indigo' | 'emerald' | 'cyan' | 'orange' | 'fuchsia' | 'sky' | 'slate'`.
- Add `ExamCategorySchema = z.enum(['tgat', 'tpat', 'alevel'])` and `ReferenceSheetSchema = z.enum(['periodic-table'])`.
- Expand `ScoringModeSchema` to `z.enum(['mcq', 'weighted-sjt', 'linkage', 'numeric-input', 'complex-mcq'])`.
- Add `pointsPerItem: z.number().positive().optional()` to `BlueprintSectionSchema`.
- Add `category: ExamCategorySchema.default('tgat')` (backfilled explicitly on all 5 Phase 1 blueprints) and `referenceSheet: ReferenceSheetSchema.optional()` to `ExamBlueprintSchema`.
- Update `ExamId` union to list all 12 exam IDs + `(string & {})`.
- Add two new discriminated-union question schemas to `QuestionSchema`:
  ```ts
  export const NumericInputQuestionSchema = BaseQuestionSchema.extend({
    type: z.literal('numeric-input'),
    stem: z.string().min(1),
    figureSvg: z.string().min(10).optional(),
    figureAltTh: z.string().min(3).optional(),
    answerValue: z.number().min(0).max(9999.99),
    tolerance: z.number().min(0).max(1).optional(), // default 0.005
    unitTh: z.string().min(1).optional(),
    decimalPlaces: z.number().int().min(0).max(2).optional(), // default 2
    minValue: z.number().min(0).optional(), // default 0
    maxValue: z.number().max(9999.99).optional(), // default 9999.99
  });

  export const ComplexMcqStatementSchema = z.object({
    id: z.string().min(1),
    text: z.string().min(1),
    answer: z.enum(['yes', 'no']),
  });

  export const ComplexMcqQuestionSchema = BaseQuestionSchema.extend({
    type: z.literal('complex-mcq'),
    stem: z.string().min(1),
    figureSvg: z.string().min(10).optional(),
    figureAltTh: z.string().min(3).optional(),
    statements: z.array(ComplexMcqStatementSchema).length(3),
  });
  ```
- Extend `QuestionAnswer` & `QuestionAnswerSchema`:
  ```ts
  | { kind: 'numeric'; raw: string; value: number | null }
  | { kind: 'complex'; choices: Record<string, 'yes' | 'no'> }
  ```
- Add `alevelExamDate: z.string().optional()` to `UserProfileSchema`.

#### [MODIFY] [defaults.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/lib/defaults.ts) & [db.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/lib/db.ts)
- In `DEFAULT_PROFILE`: add `alevelExamDate: '2027-03-14'` and default `targetScores` for all 7 A-Level subjects (`alevel-math1: 60`, `alevel-eng: 70`, `alevel-soc: 65`, `alevel-thai: 70`, `alevel-sci: 65`, `alevel-chem: 60`, `alevel-bio: 65`).
- In `getOrCreateProfile()` and `importAllData()`: merge stored/imported profiles with `DEFAULT_PROFILE` (preserving user values while filling missing `alevelExamDate` and missing A-Level `targetScores` keys) so v1.0 IndexedDB records and v1.0 JSON backups upgrade seamlessly in memory and on save.

#### [MODIFY] [tokens.css](file:///c:/Users/Windows/Documents/Education/preppass-th/src/styles/tokens.css), [tailwind.config.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/tailwind.config.ts), [utils.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/lib/utils.ts)
- Add CSS variables & Tailwind mappings for all 7 A-Level exam accents and extend `getExamAccentClasses(token)` with WCAG 2.2 AA badge/border/bar/text classes for `indigo`, `emerald`, `cyan`, `orange`, `fuchsia`, `sky`, `slate`.
- Add pure helper `parseTcasNumericInput(raw: string, min = 0, max = 9999.99): { value: number | null; errorKey?: 'invalid' | 'outOfRange' | 'tooManyDecimals' }` and `formatTcasSixBox(value: number | null, raw: string): { intDigits: string[]; decDigits: string[] }` for consistent parsing & 6-box preview between engine and UI.

---

### 2. Scoring Engine & Dual-Date Study Plan

#### [MODIFY] [scoring.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/engine/scoring.ts)
- In `scoreQuestion()`:
  - `numeric-input`: parse `answer.value` (falling back to `parseTcasNumericInput(answer.raw)` if needed), validate finite & within `[minValue ?? 0, maxValue ?? 9999.99]`; compare `Math.abs(given - question.answerValue) <= (question.tolerance ?? 0.005)`. Return `{ earned: 1, possible: 1, isFullCredit: true }` or `{ earned: 0, possible: 1, isFullCredit: false }`.
  - `complex-mcq`: count matched statements out of 3; `matched === 3 → 1`, `matched === 2 → 0.5`, `matched <= 1 → 0` (`possible: 1`, `isFullCredit: matched === 3`).
- In `isQuestionAnswered()`, `countAnsweredItems()`, `countUnansweredItems()`:
  - `numeric`: `raw.trim().length > 0 && value !== null`.
  - `complex`: `Object.keys(choices).length > 0` (at least 1 statement selected; `ComplexMcqView` also displays `ตอบแล้ว X/3 ข้อย่อย`).
- In `scoreExamSession()`:
  - Track per-section `pointsPerItem` from the blueprint.
  - When a blueprint part's sections present in the session specify `pointsPerItem`:
    - Each question contributes `weightedPossible = countQuestionItems(q) * sec.pointsPerItem` and `weightedEarned = itemResult.possible > 0 ? (itemResult.earned / itemResult.possible) * weightedPossible : 0`.
    - For `sectionBreakdown`: display `earned` & `possible` in weighted points (e.g., `75/75`, `14.7/16.8`) when `sec.pointsPerItem` is defined.
    - For `officialScore`: `partScore = (partWeightedEarned / partWeightedPossible) * part.maxScore`. On a full blueprint mock where `partWeightedPossible === part.maxScore`, this equals `partWeightedEarned` directly to exact official TCAS decimals (e.g., `26×3.2 + 3×4.2 + 1×2.1 = 97.90`); on a seed mock (`coverageReady: false`), it preserves exact relative section ratios (`3:5`, `2.5:5`, `3.2:4.2`, `2.4:3.2`) while scaling cleanly to `0–100`.
  - When `pointsPerItem` is omitted (all 5 Phase 1 blueprints): keep the existing formula 100% unchanged!

#### [MODIFY] [studyPlan.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/engine/studyPlan.ts)
- Select target exam date per blueprint: `bp.category === 'alevel' ? (profile.alevelExamDate ?? profile.examDate) : profile.examDate` so urgency messages and mock recommendations reflect each track's real calendar!

---

### 3. New Exam UI Components & Reference Sheet

#### [NEW] [NumericInputView.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/components/exam/NumericInputView.tsx)
- Renders `stem` (`RichText` + KaTeX) and optional zoomable `figureSvg` (`Dialog` + `sanitizeSvg`).
- Mobile-friendly `<input type="text" inputMode="decimal" autoComplete="off" />` (`min-h-[48px]`) with `unitTh`, clear button, live validation feedback (`0.00–9999.99`, max 2 decimals), and **TCAS 6-box visual preview** (`[0][0][1][2] . [5][0]`) showing exact grid-in alignment.
- Feedback mode displays user's answer vs. exact `answerValue` (both simplified and `XXXX.XX` grid-in form) with emerald/rose accessible styling.

#### [NEW] [ComplexMcqView.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/components/exam/ComplexMcqView.tsx)
- Renders `stem` (`RichText`), optional zoomable `figureSvg`, and 3 statement rows.
- Each statement row renders an accessible `role="radiogroup"` with two `min-h-[44px]` touch buttons: **ใช่** (`yes`) and **ไม่ใช่** (`no`).
- Feedback mode highlights each statement's right/wrong status, displays the matched count (`ถูก X/3 ข้อย่อย`), and badges the official partial credit (`ได้คะแนนเต็ม 100%` / `ได้คะแนนกึ่งหนึ่ง 50%` / `ไม่ได้คะแนน 0%`).

#### [NEW] [PeriodicTableDialog.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/components/exam/PeriodicTableDialog.tsx)
- **Lazy-loaded (`React.lazy`)** modal (`0 KB` added to initial JS bundle!) mounted in `MockRunnerPage` and `PracticePage` only when `blueprint?.referenceSheet === 'periodic-table'`.
- Two tabs (Radix Tabs):
  1. **ตารางธาตุ (Periodic Table):** Full 118-element compact grid (Groups 1–18 + Lanthanides/Actinides, atomic number, symbol, standard TCAS-rounded atomic mass, Thai name on tap/hover, color-coded categories, quick search input by symbol/number/Thai name, horizontal scroll on 375px mobile).
  2. **ค่าคงที่สำคัญ (Constants):** KaTeX-formatted TCAS Chemistry reference constants ($R = 0.0821\ \text{L}\cdot\text{atm}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$, $R = 8.314\ \text{J}\cdot\text{mol}^{-1}\cdot\text{K}^{-1}$, $N_A = 6.02 \times 10^{23}\ \text{mol}^{-1}$, $K_w = 1.0 \times 10^{-14}$, $F = 96{,}500\ \text{C}\cdot\text{mol}^{-1}$, STP $22.4\ \text{L/mol}$, $h = 6.626 \times 10^{-34}\ \text{J}\cdot\text{s}$, $c = 3.00 \times 10^8\ \text{m/s}$, $0^\circ\text{C} = 273.15\ \text{K}$).

#### [MODIFY] [QuestionRenderer.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/components/exam/QuestionRenderer.tsx), [index.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/components/exam/index.ts), [MockRunnerPage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/mock/MockRunnerPage.tsx), [PracticePage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/practice/PracticePage.tsx), [ReviewPage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/review/ReviewPage.tsx)
- Wire `numeric-input` → `NumericInputView` and `complex-mcq` → `ComplexMcqView` inside `QuestionRenderer`.
- Add `"ตารางธาตุและค่าคงที่"` trigger button + lazy `<PeriodicTableDialog />` in `MockRunnerPage` header (when active exam blueprint has `referenceSheet === 'periodic-table'`) and `PracticePage` active runner bar.
- Verify `MockRunnerPage` keyboard shortcut handler already ignores `<input>` elements (confirmed at line 299) and also ignore shortcut keys while `PeriodicTableDialog` is open (`modalOpenRef.current`).
- Confirm `ReviewPage` mistake preview & global search handle `numeric-input` and `complex-mcq` stems cleanly (they already fall through to `q.stem`, plus index `statements` text for `complex-mcq` search!).

---

### 4. Scaling UI to 12 Exams & Dual Countdown

#### [MODIFY] [strings.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/lib/strings.ts)
- Update `app.examLine` (`TCAS TGAT / TPAT / A-Level`) and `app.tagline`.
- Add category labels (`ทั้งหมด`, `TGAT`, `TPAT`, `A-Level`), quick-select onboarding presets (`สายแพทย์ กสพท`, `สายวิทย์-วิศวะ`, `สายศิลป์-สังคม`), dual countdown titles (`วันสอบ TGAT / TPAT`, `วันสอบ A-Level`), `numeric-input`, `complex-mcq`, and `periodicTable` Thai strings — zero hard-coded copy in any component.

#### [MODIFY] [OnboardingPage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/onboarding/OnboardingPage.tsx)
- Add 3 one-click preset buttons (`สายแพทย์ กสพท`: TGAT1–3 + TPAT1 + A-Level Math1/Eng/Soc/Thai/Chem/Bio; `สายวิทย์-วิศวะ`: TGAT1–3 + A-Level Math1/Eng/Chem; `สายศิลป์-สังคม`: TGAT1–3 + A-Level Eng/Soc/Thai/Sci) plus grouped exam sections (**TGAT**, **TPAT**, **A-Level**).
- Add dual date inputs in Step 2: `examDate` (TGAT/TPAT) and `alevelExamDate` (A-Level).

#### [MODIFY] [DashboardPage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/dashboard/DashboardPage.tsx)
- Show compact dual countdown inside the Countdown KPI card (or side-by-side TGAT/TPAT + A-Level countdown dates when user targets both tracks) so mobile 2-col KPI strip stays uncluttered.
- Add category filter pills (`ทั้งหมด | TGAT | TPAT | A-Level`) above the 12-exam progress grid.

#### [MODIFY] [LearnPage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/learn/LearnPage.tsx), [PracticePage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/practice/PracticePage.tsx), [MockHubPage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/mock/MockHubPage.tsx), [SettingsPage.tsx](file:///c:/Users/Windows/Documents/Education/preppass-th/src/features/settings/SettingsPage.tsx)
- `LearnPage`: category filter tabs (`ทั้งหมด | TGAT | TPAT | A-Level`) + exam pill row for the active category so 12 exams never overflow or crowd mobile.
- `PracticePage` & `MockHubPage` (Custom Builder): group `<select>` options with `<optgroup label="TGAT">`, `<optgroup label="TPAT">`, `<optgroup label="A-Level">`; add category filter pills on `MockHubPage` Curated tab (`ทั้งหมด | TGAT | TPAT | A-Level`) and show a clear badge on `coverageReady: false` seed mocks without alarming Phase 1 users.
- `SettingsPage`: grouped exam toggles by category, dual exam-date inputs (`examDate` & `alevelExamDate`), and grouped target-score inputs for all 12 exams.

---

### 5. Registry Cleanup, 7 A-Level Blueprints, Seed Content, Validator, PWA & Docs

#### [MODIFY] Phase 1 Blueprints (`tgat1.json`, `tgat2.json`, `tgat3.json`, `tpat1.json`, `tpat5.json`)
- Backfill `"category": "tgat"` (TGAT1–3) and `"category": "tpat"` (TPAT1, TPAT5). Keep `"coverageReady": true` untouched.

#### [NEW] 7 A-Level Blueprints (`src/data/blueprints/alevel-{math1,eng,soc,thai,sci,chem,bio}.json`)
- Exact sections, `itemCount`, `choiceCount`, `scoringMode`, `pointsPerItem`, `subtopics` (`targetPracticeCount: 15`), `category: "alevel"`, `referenceSheet: "periodic-table"` on `alevel-chem`, `coverageReady: false`, `source`, `lastVerified: "2026-12-25"`, and strand-range `notes`.

#### [MODIFY] [registry.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/data/registry.ts), [mockCatalog.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/src/data/mockCatalog.ts), [benchmarks.json](file:///c:/Users/Windows/Documents/Education/preppass-th/src/data/benchmarks.json), [vite.config.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/vite.config.ts), [index.html](file:///c:/Users/Windows/Documents/Education/preppass-th/index.html), [package.json](file:///c:/Users/Windows/Documents/Education/preppass-th/package.json)
- Refactor `ExamRegistryEntry` to include `loadLessons: () => Promise<Lesson[]>` (removing the `switch (exam)` in `loadExamLessons`). Register all 7 A-Level exams.
- Add all 7 A-Level seed mock entries to `MOCK_CATALOG` and all 7 TCAS68 A-Level Mean/SD entries to `benchmarks.json`.
- Update PWA manifest title/description and Workbox runtimeCaching for lazy exam packs in `vite.config.ts`; update meta description/title in `index.html` and `package.json`.

#### [NEW] 7 A-Level Seed Content Packs (`src/content/alevel-{math1,eng,soc,thai,sci,chem,bio}/{index.ts,lessons.ts}`)
- **Seed volume only** (no bulk generation): ~5 original practice items + 1 small seed mock (~3–5 items covering every question type used by that exam) + 1 original Thai lesson (with `checkQuizIds` referencing seed items) per A-Level subject:
  - `alevel-math1`: KaTeX MCQ + `numeric-input` items (verified arithmetic in `0.00–9999.99`).
  - `alevel-eng`: English `passage-group` (dialogue, ad/visual SVG, reading article, cloze) + `mcq` (paragraph org), Thai explanations/lesson.
  - `alevel-soc`: 5-choice Thai `mcq` across religion/civics/economics/history/geography.
  - `alevel-thai`: 5-choice Thai `mcq` + reading `passage-group`.
  - `alevel-sci`: 5-choice Thai `mcq` + `complex-mcq` (3 yes/no statements) with SVG/KaTeX.
  - `alevel-chem`: KaTeX/chemical formula 5-choice `mcq` + `numeric-input` stoichiometry/equilibrium calculation (`\text{H}_2\text{SO}_4`, `\rightleftharpoons`, `\Delta H`).
  - `alevel-bio`: 5-choice Thai `mcq` + `figure-mcq` SVG + `complex-mcq` (3 yes/no statements).

#### [MODIFY] [validate-content.ts](file:///c:/Users/Windows/Documents/Education/preppass-th/scripts/validate-content.ts) & [CONTENT_GUIDE.md](file:///c:/Users/Windows/Documents/Education/preppass-th/docs/CONTENT_GUIDE.md)
- Upgrade validator for `numeric-input`, `complex-mcq`, `pointsPerItem` part-score sum checks (`Math.abs(sum - part.maxScore) <= 1e-6`), and safe SVG checks on optional `figureSvg`.
- Upgrade `docs/CONTENT_GUIDE.md` to **v1.1** with `numeric-input` & `complex-mcq` schemas, complete examples, KaTeX/Chemistry formula standards, `0.00–9999.99` TCAS numeric verification checklist, and the exact `part` / `section` / `subtopic` / `pointsPerItem` / strand-range matrix for all 7 A-Level exams.

---

## Milestones

- **M2-1 (Schema v1.1, Scoring Engine, Registry & Validator):** Update `schema.ts`, `defaults.ts`, `db.ts`, `utils.ts`, `tokens.css`, `tailwind.config.ts`, `scoring.ts`, `studyPlan.ts`, `registry.ts` (`loadLessons`), and `validate-content.ts`. Add unit tests for `numeric-input`, `complex-mcq`, mixed `pointsPerItem`, and v1.0 backup backwards compatibility.
- **M2-2 (Exam UI Components & Chemistry Reference Sheet):** Build `NumericInputView.tsx`, `ComplexMcqView.tsx`, lazy `PeriodicTableDialog.tsx`, wire into `QuestionRenderer.tsx`, `MockRunnerPage.tsx`, `PracticePage.tsx`, `ReviewPage.tsx`, and `strings.ts`.
- **M2-3 (12-Exam Scaling UX, Dual Countdown & PWA):** Add category tabs/grouping (`ทั้งหมด | TGAT | TPAT | A-Level`) and dual countdowns across `OnboardingPage`, `DashboardPage`, `LearnPage`, `PracticePage`, `MockHubPage`, and `SettingsPage`; update `vite.config.ts` Workbox caching, `index.html`, and `package.json`.
- **M2-4 (7 A-Level Blueprints, Seed Content, `CONTENT_GUIDE.md` v1.1, E2E & Verification):** Backfill `category` on Phase 1 blueprints, author 7 A-Level blueprints + `benchmarks.json` + `mockCatalog.ts` + 7 original seed packs (`index.ts` + `lessons.ts`), update `docs/CONTENT_GUIDE.md` to v1.1, update `tests/unit/schema.test.ts` & `tests/unit/content.test.ts`, add E2E tests in `tests/e2e/` (`numeric-input`, `complex-mcq`, Periodic Table modal, category filter), verify at `375px` & `1280px` in browser, and run full DoD gate.

---

## Verification Plan

### Automated Tests
1. `npm.cmd run lint` — ESLint + Prettier across all modified/new files.
2. `npm.cmd run typecheck` — strict TypeScript check (`tsconfig.app.json` & `tsconfig.node.json`).
3. `npm.cmd run test` — Vitest suite including all 28 existing Phase 1 tests PLUS new unit tests for:
   - `numeric-input` parsing & scoring (exact, `±0.005` tolerance, `0012.50`, blank, NaN, negative/out-of-range).
   - `complex-mcq` scoring (`3/3 → 1.0`, `2/3 → 0.5`, `1/3 → 0.0`, `0/3 → 0.0`).
   - Mixed `pointsPerItem` session scoring (Math 1 `25×3 + 5×5 = 100`, Chem `30×2.5 + 5×5 = 100`, Applied Sci `26×3.2 + 4×4.2 = 100` with 2/3 partial `= 2.1`, Bio `35×2.4 + 5×3.2 = 100` with 2/3 partial `= 1.6`).
   - Backwards compatibility: loading/importing v1.0 profile & backups without `alevelExamDate` + round-tripping v1.1 `numeric`/`complex` answers.
   - `content.test.ts`: Phase 1 (`coverageReady: true`) full-mock assertions preserved 100%; all 12 exams validate catalog sync, lessons loader sync, types/choices, and 100% scoring.
4. `npm.cmd run validate:content` — All 12 exams pass (Phase 1 strict coverage enforced; Phase 2 seed packs structurally validated + `pointsPerItem` sums verified).
5. `npm.cmd run build && node scripts/check-bundle.mjs` — Verify production PWA build succeeds and initial JS stays strictly `< 200 KB` gzip (and `PeriodicTableDialog` is in its own lazy chunk).
6. `npm.cmd run test:e2e` — Playwright tests on Desktop Chrome & iPhone 13 covering Phase 1 flows plus new Phase 2 tests (`numeric-input` grid-in entry, `complex-mcq` 3-row yes/no selection, Chemistry Periodic Table & Constants modal, and category filtering).

### Manual & Browser Verification
- Inspect rendered UI in browser at **`375px`** and **`1280px`** (Light & Dark modes) across Onboarding (presets + dual dates), Dashboard (dual countdown + category tabs), Mock Hub (A-Level tab), Math 1/Chem `NumericInputView` (6-box preview), Chem `PeriodicTableDialog`, Bio/Sci `ComplexMcqView`, and Results breakdown — confirming zero console errors and zero horizontal page overflow.
