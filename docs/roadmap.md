# Roadmap

Rough phases. Check things off as you go; keep the detail in `daily-log.md`.

## Phase 1 — Foundation ✅ (2026-12-03)
- [x] Vite + React scaffold, static data layer
- [x] 41 passages / 84 ayat imported, Arabic verified vs Uthmani source
- [x] Four-layer ayah UI, recitation (per-ayah + per-surah), reciter picker
- [x] Light/dark, print, accessibility pass
- [x] Architecture docs + ADR-0001 + design system

## Phase 2 — Content polish (in progress)
- [ ] Tajwīd marking (madd –/––, ghunnah, hasant, ‘ayn/hamza) across all ayat
      — started with As-Saffat 109–116
- [ ] Review all উচ্চারণ for consistency
- [ ] Add any new passages Dev wants

## Phase 3 — Features (later, optional)
- [ ] Deploy to a host (GitHub Pages / Netlify) + share link
- [ ] Offline audio (service worker cache) — needs ADR-0002
- [ ] "Jump to surah" from the floating player
- [ ] Client-side search / filter by theme
- [ ] Copy-ayah and share-ayah buttons

## Someday / maybe
- [ ] Bookmark / last-read (localStorage)
- [ ] Font-size control
- [ ] Multiple translation sets toggle
