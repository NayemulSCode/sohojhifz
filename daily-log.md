# Daily Log

Newest first. One short entry per working day — what changed, what's next,
anything to remember. This is the "update it day by day" file.

---

## 2026-12-13 — অ্যাপের মতো চেহারা (app shell)
- New shell: sticky app bar, phone tab bar (হোম · আয়াত · ধাপে ধাপে · সেটিংস),
  top tabs on desktop. Hash routes `#/`, `#/ayat[/topic]`, `#/a/<id>`, `#/paths`.
- Home is now short: Hijri date strip, intro, আজকের আয়াত, path cards, topic tiles.
  Mobile home went from ~129 screens to ~3.
- Ayat screen: search (Bangla/English/উচ্চারণ/"২:২৫৫") + one-row topic chips.
- Settings sheet: Arabic and Bangla text size, show/hide layers, reciter, marks guide.
- Lighter cards, full-width Arabic, Arabic-Indic verse numbers.
- Brought back the সূচি (index) on the ayat screen: opens by itself when a topic
  is chosen or a search is typed, folded for "সব"; tapping a name scrolls to it.
- Bangla digits now come from a tiny Noto Sans Bengali subset (`public/fonts/bn-digits-*.woff2`,
  OFL): Hind Siliguri draws ১ without its top curl, so it looked cut. Also load Hind 600/700
  (was faux-bold). Back-to-top arrow added.
- Added Ṭā-Hā 20:25–28 (রাব্বিশরাহ লী সাদরী…) to দোয়া; Arabic verified.
- **Next:** more passages; maybe offline (PWA) caching.

---

## 2026-12-13 — কিয়ামত · জান্নাত · জাহান্নাম
- New categories **কিয়ামত, জান্নাত, জাহান্নাম** with filter chips.
- Added 9 passages / 33 ayat, all with verified Arabic + full tajwid marks:
  Az-Zalzalah, Al-Qāriʿah (full), ʿAbasa 34-37 (কিয়ামত); Fajr 27-30, Āl ʿImrān 133,
  Raḥmān 46 (জান্নাত); Taḥrīm 6, Baqarah 201, Furqān 65-66 (জাহান্নাম; last two also দোয়া).
- Also tagged Baqarah 25 & Fuṣṣilat 30 → জান্নাত, Baqarah 284 & Ḥashr 18 → কিয়ামত.
- Later: added An-Nabaʾ 31-36 (জান্নাত), Al-Infiṭār 1-5 (কিয়ামত), Al-Humazah full (জাহান্নাম).
- Now 54 passages / 138 ayat.
- New category **জীবনের উদ্দেশ্য** (first chip): Ṭūr 35-36, Āl ʿImrān 190-191 & 185,
  Muʾminūn 115, Mulk 2 (added to the Mulk card), Ḥadīd 20, ʿAnkabūt 69, Raʿd 28;
  Dhāriyāt 56 also tagged. These are the 9 steps of the seeker's path.
- Now 61 passages / 148 ayat.
- Built the **ধাপে ধাপে পথ** section: first path "আমি কেন এখানে?" (9 steps, Ṭūr 35 →
  Raʿd 28). One step per screen, progress bar, reflection notes saved locally,
  resume from last step, closing screen lists your notes. Data: `src/data/paths.json`.
- Two more paths: **দুঃখে সান্ত্বনা** (8 steps: Baqarah 186 → Raʿd 28) and **ক্ষমার আশা**
  (8 steps: Zumar 53 → Hūd 90). New categories **সান্ত্বনা** and **তওবা ও ক্ষমা**;
  11 new ayat. Now 72 passages / 163 ayat, 3 paths.
- **Live on Vercel:** https://sohojhifz.vercel.app (auto-deploys from `master`).
  Added Open Graph meta so shared links show the name and description.
- Brand: app icon (gold 8-point star with an open book on emerald), favicon,
  home-screen icons + web manifest, and a 1200×630 share image ("সহজ হিফয" with اقْرَأْ).
- **হিজরি তারিখ** in the hero (Bangla + Arabic + Gregorian), following the BD moon-sighting
  committee via `src/data/hijri.json` (1 Rajab 1448 = 2026-12-11). **Monthly:** add the
  new month's start date when it is announced (next: Sha'ban 1448).

---

## 2026-12-03 (later) — Named + categorised
- Named the project **সহজ হিফয · Sohoj Hifz** (for Bangla speakers). Rebranded
  hero, tagline, title, package, README. Repo: NayemulSCode/sohojhifz.
- Added **categories** (দোয়া · সালাম · আদেশ-নিষেধ · রোজা · ফযিলত · হিকমা ও জ্ঞান ·
  ঘটনা · নির্বাচিত) with filter chips in the hero. Chips appear only for
  categories that have entries. Stable ids now `s<sura>-<ayah>`.
- Tagged the existing 41 passages (আদেশ ১৪, দোয়া ৯, ফযিলত ৮, হিকমা ৭, সালাম ২,
  নির্বাচিত ১). `roza` / `ghotona` ready for new verses.
- **Next:** add রোজা / ফযিলত / হিকমা / ঘটনা passages; finish tajwīd marking.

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
