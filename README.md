# PrepPass TH — แอปเตรียมสอบ TCAS ครบ 12 วิชา (TGAT / TPAT / A-Level)

[![CI](https://github.com/Dome0000/preppass-th/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Dome0000/preppass-th/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/Dome0000/preppass-th/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Dome0000/preppass-th/actions/workflows/deploy.yml)

เว็บแอปพลิเคชันแบบ Static SPA (Progressive Web App) สำหรับนักเรียนไทยระดับ ม.5–ม.6 ที่เตรียมตัวสอบ **TCAS (TCAS70)** ครอบคลุมครบ **12 วิชา** (TGAT1–3, TPAT1 กสพท, TPAT5 และ A-Level 7 วิชา) รวม **1,001 ข้อฝึกทำ**, **12 ชุดสอบจำลองเต็ม Blueprint (716 ข้อ)** และ **61 บทเรียน** ผ่านเกณฑ์ `--strict-coverage` ครบทุกวิชา พร้อมเฉลยละเอียดทีละตัวเลือก คลังข้อผิดแบบเว้นระยะ (Leitner SRS 5 กล่อง) และสนามสอบจำลองตามเกณฑ์ทางการ **ฟรี 100% ไม่มีโฆษณา ไม่มีเซิร์ฟเวอร์ภายนอก ข้อมูลทั้งหมดอยู่ในเครื่องของคุณ และใช้งานแบบออฟไลน์ได้**

---

## Live Demo

- **GitHub Pages:** [https://dome0000.github.io/preppass-th/](https://dome0000.github.io/preppass-th/)
- **Deploy:** อัตโนมัติผ่าน GitHub Actions เมื่อพุชขึ้น `main` (CI ตรวจ lint / typecheck / test / validate:content / build / E2E และ bundle budget ก่อน deploy)

---

## Screenshots

ภาพจริงจาก Phase 2 v1.1 (mobile 375px / desktop 1280px):

| View | Mobile (375px) | Desktop (1280px) |
| :--- | :---: | :---: |
| **12-Exam Dashboard**<br/>(Category Tabs + Dual Countdown) | ![หน้าหลัก 12 วิชาบนมือถือ](./docs/screenshots/home-mobile.png) | ![หน้าหลัก 12 วิชาบนเดสก์ท็อป](./docs/screenshots/home-desktop.png) |
| **A-Level `numeric-input` Mock**<br/>(6-digit `XXXX.XX` Preview) | ![ข้อสอบอัตนัยตัวเลข A-Level คณิต 1 บนมือถือ](./docs/screenshots/mock-mobile.png) | ![ข้อสอบอัตนัยตัวเลข A-Level คณิต 1 บนเดสก์ท็อป](./docs/screenshots/mock-desktop.png) |
| **A-Level `complex-mcq` Mock**<br/>(3-Statement Partial Credit) | ![ข้อสอบเชิงซ้อน A-Level ชีววิทยาบนมือถือ](./docs/screenshots/complex-mcq-mobile.png) | ![ข้อสอบเชิงซ้อน A-Level ชีววิทยาบนเดสก์ท็อป](./docs/screenshots/complex-mcq-desktop.png) |
| **Chemistry Periodic Table**<br/>(Elements + Constants Modal) | ![ตารางธาตุเคมีและค่าคงที่บนมือถือ](./docs/screenshots/periodic-table-mobile.png) | ![ตารางธาตุเคมีและค่าคงที่บนเดสก์ท็อป](./docs/screenshots/periodic-table-desktop.png) |
| **Results & Estimated T-Score**<br/>(Decimal Score + TCAS68) | ![หน้าผลสอบ A-Level บนมือถือ](./docs/screenshots/results-mobile.png) | ![หน้าผลสอบ A-Level บนเดสก์ท็อป](./docs/screenshots/results-desktop.png) |

---

## Features

### New in v1.1 (Phase 2 — A-Level Release)

- **12-Exam Category Filtering:** กรองหมวด `ทั้งหมด / TGAT / TPAT / A-Level` ข้ามทุกหน้าหลัก (Dashboard, Learn, Practice, Mock Hub และ Review)
- **Dual Countdown Timers:** ตั้งและแสดงเวลานับถอยหลังแยก 2 รอบสอบพร้อมกัน — รอบ **TGAT / TPAT** และรอบ **A-Level** (ใน Onboarding, Dashboard และ Settings)
- **`numeric-input` (6-Digit TCAS Grid-in Preview):** พิมพ์คำตอบตัวเลข `0.00–9999.99` พร้อมตัวอย่างรหัสระบายกระดาษคำตอบ `XXXX.XX` แบบเรียลไทม์ รองรับ tolerance `±0.005` และป้องกันคีย์ลัด `1–5` / `F` ทำงานซ้อนขณะพิมพ์
- **`complex-mcq` (Partial Credit Scoring):** ข้อสอบเชิงซ้อน 3 ข้อความ (ใช่ / ไม่ใช่) พร้อมให้คะแนนบางส่วนตามเกณฑ์ทางการ — A-Level 63 วิทย์ประยุกต์ (`4.2 / 2.1 / 0`) และ A-Level 66 ชีววิทยา (`3.2 / 1.6 / 0`) รองรับแป้นพิมพ์ `ArrowLeft/ArrowRight` ภายใน radiogroup และเตือนเมื่อตอบไม่ครบทั้ง 3 ข้อความก่อนส่ง
- **Chemistry Periodic Table & Constants Modal (`alevel-chem`):** ตารางธาตุและค่าคงที่เคมีแบบแยกโหลด lazy chunk เปิดค้นหาธาตุ/ดูค่าคงที่ได้ทั้งในหน้า Practice และระหว่างสอบ Mock โดยไม่รีเซ็ตนาฬิกาหรือคำตอบที่เลือกไว้
- **Estimated T-Score (TCAS68 Benchmarks):** ประมาณค่า T-Score และเปอร์เซ็นไทล์เทียบกับสถิติ TCAS68 ครอบคลุมทั้ง TGAT, TPAT และ A-Level 7 วิชา

### Core Features

- **Onboarding & Goal Tracker:** เลือกวิชาเป้าหมายจาก 12 วิชา ตั้งวันสอบทั้ง 2 รอบ กำหนดเป้าหมายจำนวนข้อต่อวัน และคะแนนเป้าหมายรายวิชา (รองรับนำเข้าไฟล์สำรองจาก Phase 1 ย้อนหลัง)
- **Dashboard & Auto Study Plan:** สถิติต่อเนื่อง (Streak) วงแหวนเป้าหมายรายวัน ปุ่มทำต่อจากที่ค้างไว้ วิเคราะห์จุดอ่อน และสร้างแผนอ่านหนังสือแนะนำอัตโนมัติ
- **Tutoring Lessons (`/learn`):** บทเรียนสรุป Markdown ภาษาไทยครบทุกวิชา พร้อมสมการ KaTeX, แผนภาพ SVG, หัวใจสำคัญ, จุดหลอกที่ออกบ่อย และแบบทดสอบเช็กความเข้าใจท้ายบท
- **Topic Practice (`/practice`):** กรองข้อสอบตามหมวด วิชา พาร์ต หัวข้อ และระดับความยาก พร้อมตัวจับเวลาต่อข้อ เฉลยละเอียดทีละตัวเลือก และดึงข้อที่พลาดเข้าคลัง SRS อัตโนมัติ
- **Blueprint-Accurate Mock Exam (`/mock`):**
  - แยกชุดสอบจำลองออกจากคลังฝึกทำอย่างเด็ดขาด (Spoiler-free)
  - รองรับสอบแยกรายวิชาครบ 12 วิชา, **TGAT รวม 3 พาร์ต (180 นาที)**, **TPAT1 กสพท ครบ 3 ฉบับ (195 นาที)** และ **สร้างชุดสอบจำลองเอง**
  - Focus Mode, นาฬิกานับถอยหลังไม่เพี้ยนแม้พักหน้าจอ, แจ้งเตือน 5 นาทีสุดท้าย, ปักธงทบทวน, แผนผังข้อสอบ, บันทึกอัตโนมัติทุกคลิก (รีเฟรชกลับมาทำต่อได้ทันที), ส่งอัตโนมัติเมื่อหมดเวลา และคีย์ลัด `1–5`, `F`, `←/→`
- **Full 7 Question Types Engine:**
  1. `mcq` — ปรนัย 4 หรือ 5 ตัวเลือก (รองรับสมการ KaTeX)
  2. `passage-group` — บทความ/บทสนทนาพร้อมข้อย่อย (จอใหญ่แสดงแบบ 2 คอลัมน์แยกซ้าย-ขวา)
  3. `figure-mcq` — ภาพ SVG มิติสัมพันธ์/พับกล่อง/กราฟวิทยาศาสตร์ พร้อมขยายดูเต็มจอ
  4. `weighted-sjt` — สถานการณ์จำลองแบบถ่วงน้ำหนัก (TGAT3, TPAT1 จริยธรรม, TPAT5) รวมถึงแบบเลือกหลายคำตอบ TGAT3
  5. `linkage` — ระบบความคิดเชื่อมโยง TPAT1 ฉบับที่ 3 เต็มรูปแบบ (บทความไฮไลต์ 01–20, รหัส A/D/F/99H, หักคะแนนรหัสผิด และแผนภาพลูกศร SVG)
  6. `numeric-input` — ข้อสอบอัตนัยตัวเลข 6 หลัก `XXXX.XX` (A-Level คณิต 1 และเคมี)
  7. `complex-mcq` — ข้อสอบเชิงซ้อน 3 ข้อความ (ใช่/ไม่ใช่) คิดคะแนนบางส่วน (A-Level วิทย์ประยุกต์ และชีววิทยา)
- **Results & Analytics (`/results`):** คะแนนดิบ คะแนนทศนิยมตามสัดส่วนจริง คะแนนเทียบเต็ม 100 / สัดส่วน กสพท 30%, ค่าประมาณ T-Score & เปอร์เซ็นไทล์ (TCAS68), กราฟพัฒนาการ (Recharts), วิเคราะห์เวลาต่อข้อ และดาวน์โหลดการ์ดสรุปคะแนนเป็นรูป PNG
- **Mistake Notebook, Leitner 5-Box SRS, Bookmarks & Search (`/review`):** ทบทวนข้อที่เคยผิดตามรอบ 1 / 3 / 7 / 14 / 30 วัน บุ๊กมาร์ก และค้นหาข้ามทั้ง 12 วิชา
- **On-Device Portability & PWA (`/settings`):** ธีมสว่าง/มืด/ตามระบบ ปรับขนาดตัวอักษร S/M/L ส่งออก/นำเข้าข้อมูลสำรอง JSON (เข้ากันได้ย้อนหลังกับ Phase 1) และติดตั้งเป็น PWA ใช้งานออฟไลน์

---

## Exam Coverage (12 Exams — Phase 1 & 2 Complete)

ทุกวิชาผ่าน `npm run validate:content -- --strict-coverage` ครบทั้งจำนวนข้อเต็ม Blueprint และสัดส่วนความยาก (ง่าย ~30% / กลาง ~50% / ยาก ~20%):

| วิชา | ชื่อวิชา | ข้อสอบจำลอง (ข้อ / นาที / คะแนน) | รูปแบบข้อสอบและคะแนน | คลังฝึกทำ | บทเรียน |
| :--- | :--- | :--- | :--- | :---: | :---: |
| **TGAT1** | การสื่อสารภาษาอังกฤษ | 60 ข้อ / 60 นาที / 100 | MCQ & Passage-Group (EN + เฉลย TH) | 77 ข้อ | 5 บท |
| **TGAT2** | การคิดอย่างมีเหตุผล | 80 ข้อ / 60 นาที / 100 | MCQ & Figure SVG (5 ตัวเลือก) | 64 ข้อ | 4 บท |
| **TGAT3** | สมรรถนะการทำงาน | 60 ข้อ / 60 นาที / 100 | Weighted SJT (+หลายคำตอบ) | 60 ข้อ | 4 บท |
| **TPAT1** | วิชาเฉพาะแพทย์ (กสพท) | 101 ข้อ (3 ฉบับ) / 195 นาที / 300 | เชาวน์ (MCQ/SVG) + จริยธรรม (Weighted) + เชื่อมโยง (A/D/F/99H) | 90 ข้อ | 6 บท |
| **TPAT5** | ความถนัดครุศาสตร์-ศึกษาศาสตร์ | 100 ข้อ / 180 นาที / 100 | MCQ (50 ข้อ) + Weighted SJT (50 ข้อ) | 150 ข้อ | 10 บท |
| **A-Level 61** | คณิตศาสตร์ประยุกต์ 1 | 30 ข้อ / 90 นาที / 100 | 25 MCQ (×3) + 5 Numeric-Input (×5, `XXXX.XX`) | 75 ข้อ | 5 บท |
| **A-Level 82** | ภาษาอังกฤษ | 80 ข้อ / 90 นาที / 100 | MCQ & Passage-Group (×1.25, EN + เฉลย TH) | 140 ข้อ | 5 บท |
| **A-Level 70** | สังคมศึกษา | 50 ข้อ / 90 นาที / 100 | 50 MCQ (×2, 5 สาระ) | 75 ข้อ | 5 บท |
| **A-Level 81** | ภาษาไทย | 50 ข้อ / 90 นาที / 100 | 50 MCQ (×2) | 60 ข้อ | 4 บท |
| **A-Level 63** | วิทยาศาสตร์ประยุกต์ | 30 ข้อ / 90 นาที / 100 | 26 MCQ (×3.2) + 4 Complex-MCQ (4.2 / 2.1 / 0) | 60 ข้อ | 4 บท |
| **A-Level 65** | เคมี | 35 ข้อ / 90 นาที / 100 | 30 MCQ (×2.5) + 5 Numeric-Input (×5) + ตารางธาตุ | 60 ข้อ | 4 บท |
| **A-Level 66** | ชีววิทยา | 40 ข้อ / 90 นาที / 100 | 35 MCQ (×2.4) + 5 Complex-MCQ (3.2 / 1.6 / 0) | 90 ข้อ | 5 บท |
| **รวมทั้งหมด** | **12 วิชา** | **716 ข้อ (12 ชุดจำลองเต็ม Blueprint)** | **ครบ 7 รูปแบบข้อสอบ** | **1,001 ข้อ** | **61 บท** |

---

## Tech Stack

- **Core:** Vite 6, React 18, TypeScript (Strict), Tailwind CSS 3
- **UI & A11y:** Radix UI Primitives, Lucide Icons, `IBM Plex Sans Thai` + `Sarabun` (self-hosted WOFF2, no external font CDN)
- **Routing & State:** React Router (`BrowserRouter` + `404.html` GitHub Pages fallback), Zustand
- **On-Device Storage & Validation:** Dexie (IndexedDB), Zod
- **Rich Content & Charts (Lazy-loaded):** KaTeX, Marked + DOMPurify, Inline SVG, Recharts, `PeriodicTableDialog`
- **PWA & Quality:** `vite-plugin-pwa` (Workbox), Vitest + Testing Library + `fake-indexeddb`, Playwright, ESLint + Prettier

---

## Local Setup

```bash
git clone https://github.com/Dome0000/preppass-th.git
cd preppass-th
npm install
npm run dev
```

*(บน Windows PowerShell ที่เปิด ExecutionPolicy จำกัด สามารถใช้ `npm.cmd` แทน `npm` ได้)*

---

## Scripts

| คำสั่ง | หน้าที่ |
| :--- | :--- |
| `npm run dev` | เปิดเซิร์ฟเวอร์พัฒนา (Vite HMR) |
| `npm run build` | ตรวจสอบ TypeScript และสร้าง production bundle |
| `npm run preview` | พรีวิว production build ในเครื่อง |
| `npm run lint` | ตรวจ ESLint และ Prettier |
| `npm run format` | จัดรูปแบบโค้ดอัตโนมัติด้วย Prettier |
| `npm run typecheck` | ตรวจชนิดข้อมูล TypeScript แบบ strict ทั้งหมด |
| `npm run test` | รัน unit tests (Vitest: scoring, timer, SRS, schema, db, RichText) |
| `npm run test:e2e` | รัน E2E tests (Playwright บน Desktop Chrome & iPhone 13) |
| `npm run validate:content` | ตรวจสอบ Blueprint, Schema, ID ซ้ำ, เฉลย, SVG, Linkage graph |
| `npm run validate:content -- --strict-coverage` | ตรวจเข้มจำนวนข้อเต็มชุดสอบและสัดส่วนความยากครบ 12 วิชา |
| `node scripts/check-bundle.mjs` | ตรวจงบขนาด initial JS (< 200 KB gzip) |

---

## Folder Structure

```text
preppass-th/
├── .github/workflows/       # CI (lint/typecheck/test/validate/build/e2e) & GitHub Pages deploy
├── docs/
│   ├── CONTENT_GUIDE.md     # คู่มือแต่งข้อสอบและบทเรียนฉบับสมบูรณ์ครบทุกชนิดข้อสอบ
│   └── screenshots/         # ภาพตัวอย่างหน้าจอจริง (mobile 375px / desktop 1280px)
├── public/                  # 404.html (SPA fallback), favicon, PWA icons, robots.txt, sitemap.xml
├── scripts/                 # validate-content.ts & check-bundle.mjs
├── src/
│   ├── app/                 # App, AppShell (Mobile BottomNav / Desktop Sidebar / FocusMode), routes
│   ├── components/ui/       # Design system primitives (Radix + Tailwind)
│   ├── components/exam/     # ตัวแสดงข้อสอบครบ 7 ชนิด + PeriodicTableDialog (Lazy) + RichText (KaTeX)
│   ├── content/<exam>/      # คลังข้อสอบและบทเรียนแยกโหลดแบบ Lazy ต่อวิชา (12 วิชา)
│   ├── data/blueprints/     # ไฟล์ Blueprint JSON ทั้ง 12 วิชา + benchmarks.json + registry.ts
│   ├── engine/              # Pure TS engine: scoring, session, timer, srs, studyPlan
│   ├── features/            # dashboard, onboarding, learn, practice, mock, results, review, settings
│   ├── lib/                 # db (Dexie), schema (Zod), strings (Thai UI copy), store, utils
│   └── styles/              # tokens.css (Light/Dark + 12 Exam accents), index.css
└── tests/                   # unit/ (Vitest) & e2e/ (Playwright)
```

---

## Content Authoring Guide

รายละเอียดโครงสร้าง Schema ข้อสอบทุกชนิด, กฎการตั้ง ID, กฎความปลอดภัย SVG, ไวยากรณ์เชื่อมโยง `[[01:ข้อความ]]` และวิธีเพิ่มวิชาใหม่ (แบบ Data-Only โดยไม่ต้องแก้โค้ดเอนจิน) อยู่ที่:

👉 **[docs/CONTENT_GUIDE.md](./docs/CONTENT_GUIDE.md)**

---

## Deployment (GitHub Pages)

โปรเจกต์ deploy อัตโนมัติที่ [https://dome0000.github.io/preppass-th/](https://dome0000.github.io/preppass-th/) ผ่าน `.github/workflows/deploy.yml`:

1. ทุกครั้งที่พุชขึ้น branch `main` workflow จะรันตามลำดับ: `npm ci` → `npm run lint` → `npm run typecheck` → `npm run test` → `npm run validate:content` → `npm run build` (ด้วย `VITE_BASE_PATH=/preppass-th/`) → ตรวจ budget initial JS (< 200 KB gzip) → `actions/configure-pages` → `actions/upload-pages-artifact` → `actions/deploy-pages`
2. GitHub Pages ตั้งเป็น **Source: GitHub Actions** แล้ว (repo `Dome0000/preppass-th`)
3. Deep link และการกด refresh รอดชีวิตผ่าน `public/404.html` (SPA fallback) + React Router `basename="/preppass-th/"`
4. PWA manifest มีไอคอน PNG 192×192 / 512×512 และ maskable 512×512, favicon, Open Graph/Twitter meta ภาษาไทย (`og-cover.png`), `robots.txt` และ `sitemap.xml` (รวม deep link บทเรียน A-Level ทั้ง 7 วิชา)
5. Asset ของข้อสอบทั้ง 12 วิชาถูกแยกเป็น lazy chunk (`CacheFirst` runtime caching) เพื่อให้ initial JS ต่ำกว่า 200 KB gzip และ Workbox precache สะอาดไม่มีไฟล์เกินขนาด

---

## Roadmap

- **Phase 1 (Completed):** Core Engine + UI + PWA + ข้อสอบเต็ม Blueprint 5 วิชา (TGAT1–3, TPAT1, TPAT5)
- **Phase 2 (Completed — v1.1):** ครบ A-Level 7 วิชา (61, 63, 65, 66, 70, 81, 82), `numeric-input` 6 หลัก `XXXX.XX`, `complex-mcq` partial credit, ตารางธาตุและค่าคงที่เคมี, Dual Countdown, Category Filter และ `--strict-coverage` ผ่านครบ 12 วิชา
- **Phase 3 (Planned):** ขยายวิชาที่เหลือ — TPAT2 (ศิลปกรรม), TPAT3 (วิทย์-เทคโนฯ-วิศวะ), TPAT4 (สถาปัตย์), A-Level คณิตศาสตร์ประยุกต์ 2 (62), ฟิสิกส์ (64), ภาษาต่างประเทศเพิ่มเติม และชุด Mock ชุดที่ 2+

---

## Contributing

ยินดีต้อนรับการร่วมพัฒนาโค้ดและข้อสอบต้นฉบับ (Original Items เท่านั้น — ห้ามคัดลอกข้อสอบเก่าที่มีลิขสิทธิ์หรือคลังข้อสอบเชิงพาณิชย์) กรุณาใช้ Conventional Commits (`feat:`, `fix:`, `content:`, `docs:`, `test:`, `chore:`) และตรวจสอบให้ทุกคำสั่งต่อไปนี้ผ่านก่อนเปิด Pull Request:

```bash
npm run lint && npm run typecheck && npm run test && npm run validate:content -- --strict-coverage && npm run build && node scripts/check-bundle.mjs
```

---

## Disclaimer

> แอปพลิเคชัน **PrepPass TH** พัฒนาขึ้นเพื่อการศึกษาและการฝึกฝนเท่านั้น **ไม่มีส่วนเกี่ยวข้อง รับรอง หรือเป็นทางการจาก ทปอ. (ที่ประชุมอธิการบดีแห่งประเทศไทย / MyTCAS) หรือ กสพท แต่อย่างใด** ข้อสอบ บทความ และคำอธิบายทุกข้อเป็นโจทย์ต้นฉบับที่แต่งขึ้นใหม่เพื่อเลียนแบบรูปแบบและระดับความยากของสนามสอบ ค่าประมาณ T-Score และเปอร์เซ็นไทล์คำนวณจากสถิติคะแนน TCAS68 เพื่อประเมินแนวโน้มเบื้องต้นเท่านั้น

---

## License

เผยแพร่ภายใต้สัญญาอนุญาต **[MIT License](./LICENSE)**
