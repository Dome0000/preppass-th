# Project Rules for "PrepPass TH" (TCAS TGAT / TPAT / A-Level prep web app)

- Stack: Vite + React + TypeScript (strict) + Tailwind CSS. Do not add dependencies without asking.
- Static site only (GitHub Pages). No backend, no secrets, no paid APIs. User data stays on-device (IndexedDB via Dexie) and schema upgrades MUST stay backwards-compatible with existing stored sessions/profiles/backups.
- All exam content lives in `src/content/<exam>/` where `<exam>` is one of:
  - TGAT: `tgat1`, `tgat2`, `tgat3`
  - TPAT: `tpat1`, `tpat5`
  - A-Level: `alevel-math1`, `alevel-eng`, `alevel-soc`, `alevel-thai`, `alevel-sci`, `alevel-chem`, `alevel-bio`
  Every pack MUST pass `npm run validate:content` (and `-- --strict-coverage` once `coverageReady: true`).
- All questions, passages, dialogues, SVGs, and lessons are 100% ORIGINAL, written from scratch. Never reproduce copyrighted past papers, commercial workbooks, or third-party question banks; imitate official MyTCAS format, style, and difficulty only.
- UI is Thai only. Keep every UI string in `src/lib/strings.ts` (no hard-coded copy in components).
- Content language rules:
  - `tgat1` and `alevel-eng`: stems, dialogues, passages, visuals, and choices in natural English; all explanations, tips, and lessons in clear Thai.
  - All other exams (TGAT2–3, TPAT1, TPAT5, A-Level Math 1, Social, Thai, Applied Sci, Chem, Bio): everything in Thai.
- Math & Chemistry accuracy: use KaTeX (`$...$` / `$$...$$`) for equations, formulas, ions, and equilibrium arrows (`\text{H}_2\text{SO}_4`, `\rightleftharpoons`, `\Delta H`). Every `numeric-input` answer MUST be non-negative in `0.00–9999.99` (TCAS 6-digit format `XXXX.XX`), with exact step-by-step arithmetic verification in the explanation.
- Mobile-first. Every UI change must be checked in the browser at 375px and 1280px widths; initial JS must stay under 200 KB gzip (`node scripts/check-bundle.mjs`).
- Definition of "done" for any task: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run validate:content`, `npm run build`, and `node scripts/check-bundle.mjs` all pass.
- Use Conventional Commits (`feat:`, `fix:`, `content:`, `docs:`, `chore:`, `test:`).
