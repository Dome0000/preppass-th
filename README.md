# PrepPass TH — แอปเตรียมสอบ TCAS (TGAT / TPAT)

[![CI](https://github.com/Dome0000/preppass-th/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Dome0000/preppass-th/actions/workflows/ci.yml)
[![Deploy to GitHub Pages](https://github.com/Dome0000/preppass-th/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Dome0000/preppass-th/actions/workflows/deploy.yml)

เว็บแอปพลิเคชันแบบ Static SPA (Progressive Web App) สำหรับนักเรียนไทยระดับ ม.5–ม.6 ที่เตรียมตัวสอบ **TCAS (TCAS70)** รวมบทเรียนสรุปเทคนิค การฝึกทำข้อสอบแยกบทพร้อมเฉลยละเอียดทีละตัวเลือก คลังข้อผิดแบบเว้นระยะ (Leitner SRS 5 กล่อง) และสนามสอบจำลอง (Mock Exam) ที่จำลองโครงสร้าง เวลา และระบบคิดคะแนนตาม Blueprint ทางการ **ฟรี 100% ไม่มีโฆษณา ไม่มีเซิร์ฟเวอร์ภายนอก ข้อมูลทั้งหมดอยู่ในเครื่องของคุณ และใช้งานแบบออฟไลน์ได้**

---

## Live Demo

- **GitHub Pages:** [https://dome0000.github.io/preppass-th/](https://dome0000.github.io/preppass-th/)
- **Deploy:** อัตโนมัติผ่าน GitHub Actions เมื่อพุชขึ้น `main` (CI ตรวจ lint / typecheck / test / validate:content / build / E2E และ budget ก่อน deploy)

---

## Screenshots

ภาพจริงจากเวอร์ชันที่ deploy บน GitHub Pages (mobile 375px / desktop 1280px):

| Mobile (375px) | Desktop (1280px) |
| :---: | :---: |
| ![หน้าหลักบนมือถือ](./docs/screenshots/home-mobile.png) | ![หน้าหลักบนเดสก์ท็อป](./docs/screenshots/home-desktop.png) |
| ![หน้าทำข้อสอบจำลองบนมือถือ](./docs/screenshots/mock-mobile.png) | ![หน้าทำข้อสอบจำลองบนเดสก์ท็อป](./docs/screenshots/mock-desktop.png) |
| ![หน้าผลสอบบนมือถือ](./docs/screenshots/results-mobile.png) | ![หน้าผลสอบบนเดสก์ท็อป](./docs/screenshots/results-desktop.png) |

---

## Features

- **Onboarding & Goal Tracker:** เลือกวิชาเป้าหมาย ตั้งวันสอบ TCAS70 กำหนดเป้าหมายจำนวนข้อต่อวัน และคะแนนเป้าหมายรายวิชา
- **Dashboard & Auto Study Plan:** นับถอยหลังวันสอบ สถิติต่อเนื่อง (Streak) วงแหวนเป้าหมายรายวัน ปุ่มทำต่อจากที่ค้างไว้ วิเคราะห์จุดอ่อน และสร้างแผนอ่านหนังสือแนะนำอัตโนมัติ
- **Tutoring Lessons (`/learn`):** บทเรียนสรุป Markdown ภาษาไทยครบทุกวิชา พร้อมหัวใจสำคัญ จุดหลอกที่ออกบ่อย ปรับขนาดตัวอักษรอ่านสบายตา และแบบทดสอบเช็กความเข้าใจท้ายบท 5 ข้อ
- **Topic Practice (`/practice`):** กรองข้อสอบตามวิชา พาร์ต หัวข้อ และระดับความยาก พร้อมตัวจับเวลาต่อข้อ เฉลยละเอียดทีละตัวเลือก และดึงข้อที่พลาดเข้าคลัง SRS อัตโนมัติ
- **Blueprint-Accurate Mock Exam (`/mock`):**
  - แยกชุดสอบจำลองออกจากคลังฝึกทำอย่างเด็ดขาด (Spoiler-free)
  - รองรับทั้งสอบแยกรายวิชา, **TGAT รวม 3 พาร์ต (180 นาที)**, **TPAT1 กสพท ครบ 3 ฉบับ (195 นาที)** และ **สร้างชุดสอบจำลองเอง** จากคลังฝึกทำ
  - Focus Mode ไร้สิ่งรบกวน นาฬิกานับถอยหลังไม่เพี้ยนแม้พักหน้าจอ แจ้งเตือน 5 นาทีสุดท้าย ปักธงทบทวน แผนผังข้อสอบ บันทึกอัตโนมัติทุกคลิก (รีเฟรชกลับมาทำต่อได้ทันที) ส่งอัตโนมัติเมื่อหมดเวลา และคีย์ลัด `1–5`, `F`, `←/→`
- **Full 5 Question Types Engine:**
  1. `mcq` — ปรนัย 4 หรือ 5 ตัวเลือก (รองรับสมการ KaTeX)
  2. `passage-group` — บทความ/บทสนทนาพร้อมข้อย่อย (จอใหญ่แสดงแบบ 2 คอลัมน์แยกซ้าย-ขวา)
  3. `figure-mcq` — ภาพ SVG มิติสัมพันธ์/พับกล่อง/แบบรูปภาพ พร้อมขยายดูเต็มจอ
  4. `weighted-sjt` — สถานการณ์จำลองแบบถ่วงน้ำหนัก (TGAT3, TPAT1 จริยธรรม, TPAT5) รวมถึงแบบเลือกหลายคำตอบ TGAT3 (+0.25 / -0.25)
  5. `linkage` — **ระบบความคิดเชื่อมโยง TPAT1 ฉบับที่ 3 เต็มรูปแบบ** (บทความไฮไลต์เลข 01–20 แตะเลือกได้ทันที ตารางเลือกรหัส A/D/F/99H ระบบหักคะแนนรหัสผิด และแผนภาพลูกศร SVG เฉลยเทียบคำตอบ)
- **Results & Analytics (`/results`):** คะแนนดิบ คะแนนเทียบเต็ม 100 คะแนนตามเกณฑ์วิชา (รวมสัดส่วน กสพท 30%) **ค่าประมาณ T-Score & เปอร์เซ็นไทล์จากสถิติ TCAS ย้อนหลัง** กราฟพัฒนาการ (Recharts) วิเคราะห์เวลาต่อข้อ และดาวน์โหลดการ์ดสรุปคะแนนเป็นรูป PNG
- **Mistake Notebook, Leitner 5-Box SRS, Bookmarks & Search (`/review`):** ทบทวนข้อที่เคยผิดตามรอบ 1 / 3 / 7 / 14 / 30 วัน บุ๊กมาร์ก และค้นหาข้ามทุกวิชา
- **On-Device Portability & PWA (`/settings`):** ธีมสว่าง/มืด/ตามระบบ ปรับขนาดตัวอักษร S/M/L ส่งออก/นำเข้าข้อมูลสำรองเป็น JSON และติดตั้งเป็น PWA ใช้งานออฟไลน์

---

## Exam Coverage (Phase 1)

| วิชา | ชื่อวิชา | โครงสร้าง Blueprint ทางการ | รูปแบบคะแนน | สถานะ |
| :--- | :--- | :--- | :--- | :---: |
| **TGAT1** | การสื่อสารภาษาอังกฤษ | 60 ข้อ / 60 นาที / 4 ตัวเลือก / 100 คะแนน | MCQ & Passage-Group (อังกฤษล้วน, เฉลยไทย) | Phase 1 (Seed + Schema พร้อม) |
| **TGAT2** | การคิดอย่างมีเหตุผล | 80 ข้อ / 60 นาที / 5 ตัวเลือก / 100 คะแนน | MCQ & Figure SVG (ภาษา, ตัวเลข, มิติสัมพันธ์, เหตุผล) | Phase 1 (Seed + Schema พร้อม) |
| **TGAT3** | สมรรถนะการทำงาน | 60 ข้อ / 60 นาที / 4 ตัวเลือก / 100 คะแนน | Weighted SJT (ถ่วงน้ำหนัก + หลายคำตอบ) | Phase 1 (Seed + Schema พร้อม) |
| **TPAT1** | วิชาเฉพาะแพทย์ (กสพท) | 3 ฉบับ / 195 นาที / 300 คะแนน (30% กสพท) | เชาวน์ (MCQ/SVG) + จริยธรรม (Weighted) + เชื่อมโยง (A/D/F/99H) | Phase 1 (Seed + Schema พร้อม) |
| **TPAT5** | ความถนัดครุศาสตร์-ศึกษาศาสตร์ | 100 ข้อ / 180 นาที / 5 ตัวเลือก / 100 คะแนน | ส่วนที่ 1 MCQ (50 ข้อ) + ส่วนที่ 2 Weighted SJT (50 ข้อ) | Phase 1 (Seed + Schema พร้อม) |

---

## Tech Stack

- **Core:** Vite 6, React 18, TypeScript (Strict), Tailwind CSS 3
- **UI & A11y:** Radix UI Primitives, Lucide Icons, `IBM Plex Sans Thai` + `Sarabun` (self-hosted WOFF2, no external font CDN)
- **Routing & State:** React Router (`BrowserRouter` + `404.html` GitHub Pages fallback), Zustand
- **On-Device Storage & Validation:** Dexie (IndexedDB), Zod
- **Rich Content & Charts (Lazy-loaded):** KaTeX, Marked + DOMPurify, Inline SVG, Recharts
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
| `npm run test` | รัน unit tests (Vitest: scoring, timer, SRS, schema) |
| `npm run test:e2e` | รัน E2E tests (Playwright บน Desktop Chrome & iPhone 13) |
| `npm run validate:content` | ตรวจสอบ Blueprint, Schema, ID ซ้ำ, เฉลย, SVG, Linkage graph |
| `npm run validate:content -- --strict-coverage` | ตรวจเข้มจำนวนข้อเต็มชุดสอบและสัดส่วนความยาก |

---

## Folder Structure

```text
preppass-th/
├── .github/workflows/       # CI (lint/typecheck/test/validate/build/e2e) & GitHub Pages deploy
├── docs/CONTENT_GUIDE.md    # คู่มือแต่งข้อสอบและบทเรียนฉบับสมบูรณ์พร้อมตัวอย่างครบ 5 แบบ
├── public/                  # 404.html (SPA fallback), favicon, PWA icons
├── scripts/validate-content.ts
├── src/
│   ├── app/                 # App, AppShell (Mobile BottomNav / Desktop Sidebar / FocusMode), routes
│   ├── components/ui/       # Design system primitives (Radix + Tailwind)
│   ├── components/exam/     # ตัวแสดงข้อสอบทั้ง 5 ชนิด (รวม LinkageView & SVG Diagram)
│   ├── content/<exam>/      # คลังข้อสอบและบทเรียนแยกโหลดแบบ Lazy ต่อวิชา
│   ├── data/blueprints/     # ไฟล์ Blueprint JSON ของแต่ละวิชา + benchmarks.json + registry.ts
│   ├── engine/              # Pure TS engine: scoring, session, timer, srs, studyPlan
│   ├── features/            # dashboard, onboarding, learn, practice, mock, results, review, settings
│   ├── lib/                 # db (Dexie), schema (Zod), strings (Thai UI copy), store, utils
│   └── styles/              # tokens.css (Light/Dark + Exam accents), index.css
└── tests/                   # unit/ (Vitest) & e2e/ (Playwright)
```

---

## Content Authoring Guide

รายละเอียดโครงสร้าง Schema ข้อสอบทั้ง 5 แบบ, กฎการตั้ง ID, กฎความปลอดภัย SVG, ไวยากรณ์เชื่อมโยง `[[01:ข้อความ]]` และวิธีเพิ่มวิชาใหม่ (เช่น TPAT2–4 หรือ A-Level แบบ Data-Only โดยไม่ต้องแก้โค้ดเอนจิน) อยู่ที่:

👉 **[docs/CONTENT_GUIDE.md](./docs/CONTENT_GUIDE.md)**

---

## Deployment (GitHub Pages)

โปรเจกต์ deploy อัตโนมัติที่ [https://dome0000.github.io/preppass-th/](https://dome0000.github.io/preppass-th/) ผ่าน `.github/workflows/deploy.yml`:

1. ทุกครั้งที่พุชขึ้น branch `main` workflow จะรันตามลำดับ: `npm ci` → `npm run lint` → `npm run typecheck` → `npm run test` → `npm run validate:content` → `npm run build` (ด้วย `VITE_BASE_PATH=/preppass-th/`) → ตรวจ budget initial JS (< 200 KB gzip) → `actions/configure-pages` → `actions/upload-pages-artifact` → `actions/deploy-pages`
2. GitHub Pages ตั้งเป็น **Source: GitHub Actions** แล้ว (repo `Dome0000/preppass-th`)
3. Deep link และการกด refresh รอดชีวิตผ่าน `public/404.html` (SPA fallback) + React Router `basename="/preppass-th/"`
4. PWA manifest มีไอคอน PNG 192×192 / 512×512 และ maskable 512×512, favicon, Open Graph/Twitter meta ภาษาไทย (`og-cover.png`), `robots.txt` และ `sitemap.xml`

---

## Roadmap

- **Phase 1 (Current):** Core Engine + UI + PWA + Seed Content ครบ 5 วิชา (TGAT1–3, TPAT1, TPAT5)
- **Phase 1.5 (Bulk Content):** เติมคลังข้อสอบต้นฉบับเต็ม Blueprint (≥1 Full Mock + ≥15 ข้อ/หัวข้อย่อย/วิชา) และเปิด `--strict-coverage`
- **Phase 2 (Data-Only Expansion):** เพิ่ม TPAT2 (ศิลปกรรม), TPAT3 (วิทย์-เทคโนฯ-วิศวะ), TPAT4 (สถาปัตย์) และ A-Level โดยเพิ่มเฉพาะไฟล์ Blueprint + Content Pack

---

## Contributing

ยินดีต้อนรับการร่วมพัฒนาโค้ดและข้อสอบต้นฉบับ (Original Items เท่านั้น — ห้ามคัดลอกข้อสอบเก่าที่มีลิขสิทธิ์หรือคลังข้อสอบเชิงพาณิชย์) กรุณาใช้ Conventional Commits (`feat:`, `fix:`, `content:`, `docs:`, `test:`, `chore:`) และตรวจสอบให้ทุกคำสั่งต่อไปนี้ผ่านก่อนเปิด Pull Request:

```bash
npm run lint && npm run typecheck && npm run test && npm run validate:content && npm run build
```

---

## Disclaimer

> แอปพลิเคชัน **PrepPass TH** พัฒนาขึ้นเพื่อการศึกษาและการฝึกฝนเท่านั้น **ไม่มีส่วนเกี่ยวข้อง รับรอง หรือเป็นทางการจาก ทปอ. (ที่ประชุมอธิการบดีแห่งประเทศไทย / MyTCAS) หรือ กสพท แต่อย่างใด** ข้อสอบ บทความ และคำอธิบายทุกข้อเป็นโจทย์ต้นฉบับที่แต่งขึ้นใหม่เพื่อเลียนแบบรูปแบบและระดับความยากของสนามสอบ ค่าประมาณ T-Score และเปอร์เซ็นไทล์คำนวณจากสถิติคะแนนย้อนหลังเพื่อประเมินแนวโน้มเบื้องต้นเท่านั้น

---

## License

เผยแพร่ภายใต้สัญญาอนุญาต **[MIT License](./LICENSE)**
