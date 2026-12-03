# Daily Log

Newest first. One short entry per working day — what changed, what's next,
anything to remember. This is the "update it day by day" file.

---

## 2026-12-03 — Project born
- Converted the single-file HTML prototype into a **Vite + React** static app.
- Imported **41 passages / 84 ayat** from the verified HTML into
  `src/data/surahs.json` (every ayah has Arabic + উচ্চারণ + অর্থ + English).
- Re-confirmed all Arabic is **byte-identical to the authoritative Uthmani**
  source (done in the prototype stage).
- Built components: Hero, TOC, SurahCard, Ayah (4 layers), floating Player,
  reciter picker, light/dark toggle. Audio via `useAudioPlayer` (per-ayah +
  "সব শুনুন" queue).
- Wrote architecture docs, ADR-0001 (static Vite+React), design-system doc.
- **Next:** finish tajwīd marking across all ayat (As-Saffat 109–116 done);
  then pick a host and deploy.

<!--
## YYYY-MM-DD — <title>
- 
- **Next:** 
-->
