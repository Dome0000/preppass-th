# Project Rules for "PrepPass TH" (TCAS TGAT/TPAT prep web app)

- Stack: Vite + React + TypeScript (strict) + Tailwind CSS. Do not add dependencies without asking.
- Static site only (GitHub Pages). No backend, no secrets, no paid APIs. User data stays on-device (IndexedDB via Dexie).
- All exam content lives in `src/content/<exam>/` (`exam = tgat1 | tgat2 | tgat3 | tpat1 | tpat5`) and MUST pass `npm run validate:content`.
- All questions are ORIGINAL, written from scratch. Never reproduce copyrighted past papers or commercial question banks; imitate official format, style, and difficulty only.
- UI is Thai only. Keep every UI string in `src/lib/strings.ts` (no hard-coded copy in components) so another language could be added later.
- TGAT1 items are written in English; all explanations, lessons, and other content are in Thai.
- Mobile-first. Every UI change must be checked in the browser at 375px and 1280px widths.
- Definition of "done" for any task: `npm run lint`, `npm run typecheck`, `npm run test`, `npm run validate:content`, and `npm run build` all pass.
- Use Conventional Commits (`feat:`, `fix:`, `content:`, `docs:`, `chore:`, `test:`).
