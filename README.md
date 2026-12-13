# সহজ হিফয · Sohoj Hifz

A static **Vite + React** web app for Bangla speakers: curated Qur'anic
**du'ās, ayāt and events that are easy to memorize**, grouped by topic
(জীবনের উদ্দেশ্য · সান্ত্বনা · তওবা ও ক্ষমা · দোয়া · সালাম · আদেশ-নিষেধ · রোজা · ফযিলত · হিকমা ও জ্ঞান · কিয়ামত · জান্নাত · জাহান্নাম · ঘটনা · নির্বাচিত).
Each entry shows **Arabic (Uthmani) · বাংলা উচ্চারণ · বাংলা অর্থ · English · recitation**.
No backend — all content is static and audio streams from a public CDN.

**Live:** https://sohojhifz.vercel.app — deployed on Vercel; every push to `master` redeploys automatically.

## Run it

```bash
npm install
npm run dev        # local dev server (http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # preview the production build
```

Requires Node 18+.

## Update it day by day

Almost everything you'll touch lives in **`src/data/surahs.json`**.

**Add a passage** — append an object to the array:

```jsonc
{
  "id": "s78-1",                       // unique id: s<sura>-<first ayah>
  "sura": 78,                           // surah number (drives the audio URL)
  "nameBn": "আন-নাবা",
  "nameEn": "An-Nabaʾ",
  "range": "আয়াত ১–৫",
  "categories": ["ghotona"],           // one or more: uddeshyo, santona, tawba, dua, salam, adesh, roza, fozilot,
                                        //   hikmah, kiyamot, jannat, jahannam, ghotona, nirbachito
  "ayat": [
    {
      "n": 1,
      "arabic": "عَمَّ يَتَسَاءَلُونَ",   // Uthmani Arabic
      "uccaron": "আম্মা ইয়াতাসা–আলূন।",  // Bangla transliteration (aid)
      "ortho": "তারা পরস্পর কী বিষয়ে জিজ্ঞাসাবাদ করছে?",
      "english": "About what are they asking one another?"
    }
  ]
}
```

- **Order** in the file = order on the page, and the table of contents + numbers
  update automatically.
- **Categories** drive the filter chips in the hero. A category chip appears only
  when at least one entry uses it — so `roza` / `ghotona` show up the moment you
  add a verse to them. An entry can be in several categories. Labels live in
  `CATEGORIES` in `src/data/index.js`.
- **Mark transliteration** (madd/ghunnah) right in the `uccaron` string:
  `–` short madd, `––` long madd, `্` sukūn, `‘` ʿayn, `'` hamza, `ঁ` ghunnah.
- **Add a reciter** — add an entry to `src/data/reciters.js` using the folder
  name from everyayah.com.

Then `npm run build` (or just keep `npm run dev` running — it hot-reloads).

After each working session, jot a line in **`daily-log.md`**.

## ধাপে ধাপে পথ (guided paths)

A path is an ordered reading journey, separate from categories. Each step opens
with a question, shows the verse(s) that answer it, asks an open reflection
question (with a notes box saved only in the viewer's browser), then a one-line
bridge to the next question. Paths live in **`src/data/paths.json`**:

```jsonc
{
  "id": "keno-ekhane",                 // used in the URL: #/path/keno-ekhane/<step>
  "title": "ধাপে ধাপে: আমি কেন এখানে?",
  "short": "আমি কেন এখানে?",
  "subtitle": "…", "intro": "…", "outro": "…",
  "steps": [
    { "q": "আমি কি এমনি এমনি এসেছি?",
      "refs": [{ "sura": 52, "ayah": 35 }, { "sura": 52, "ayah": 36 }],
      "reflect": "…", "bridge": "যদি স্রষ্টা থাকেন, তাঁর চিহ্ন কোথায়?" }
  ]
}
```

Every `refs` ayah must already exist in `surahs.json` (add it there first, e.g.
under a category). URLs: `#/path/<id>/0` intro, `/1…n` steps, `/end` closing
screen — shareable, and they work on any static host. Each path gets an entry
card on the home page automatically.

## হিজরি তারিখ (monthly update)

The hero shows today's Hijri date (Bangla + Arabic) with the Gregorian date.
It follows **Bangladesh's national moon-sighting committee**, from
`src/data/hijri.json`. When a new month is announced, add one line:

```json
{ "year": 1448, "month": 8, "start": "2027-01-10" }
```

`month` is 1–12 (৭ = রজব, ৮ = শাবান, ৯ = রমজান …) and `start` is the Gregorian
date counted as day 1. Until the line is added, the site shows an estimate
(Umm al-Qura shifted by the last known Bangladesh offset) and says so.

## Icon & share image

`public/` holds the favicon (`favicon.svg`, `favicon-32.png`), home-screen icons
(`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`),
`manifest.webmanifest` (so the site can be added to a phone's home screen) and
`og-image.png` (1200×630 share card). Their sources are in `brand-src/`
(`icon.svg`, `og.html` — render `og.html` at 1200×630 with the app's fonts).

## Screens and links

| Link | Screen |
|---|---|
| `#/` | হোম: হিজরি তারিখ, আজকের আয়াত, পথ, বিষয় |
| `#/ayat`, `#/ayat/<topic>` | সব আয়াত, খোঁজা আর বিষয়-ফিল্টার সহ |
| `#/a/s2-255` | আয়াতের তালিকায় নির্দিষ্ট অংশে সরাসরি (পুরোনো `#s2-255` লিংকও চলে) |
| `#/paths`, `#/path/<id>/<step>` | ধাপে ধাপে পথ |

ফোনে নিচে ট্যাব বার, বড় স্ক্রিনে উপরে মেনু। "সেটিংস" থেকে আরবি ও বাংলা লেখার
আকার, কোন স্তর (উচ্চারণ / অর্থ / English) দেখাবে আর ক্বারী বদলানো যায়; পছন্দগুলো
ব্রাউজারে মনে থাকে।

## Project layout

```
src/
  data/      surahs.json (content) · reciters.js · index.js (loader + themes)
  lib/       audio.js (everyayah URL builder)
  hooks/     useAudioPlayer.js (one <audio>, queue, reciter) · useHashRoute.js · usePrefs.js
  views/     HomeView · AyatView (search + topic chips) · PathsView
  components/ AppBar · BottomNav · Sheet · SettingsPanel · SurahCard · Ayah · Player ·
             VerseOfDay · HijriDate · PathEntry · PathView · MarksGuide · Footer · ThemeToggle · Icons
  index.css  the design system (tokens, light/dark, print)
docs/
  architecture/ system-design.md · ADR-0001-vite-react-static.md
  design/       design-system.md
  roadmap.md
daily-log.md
```

## Notes

- Audio needs internet (streamed from everyayah.com). Text works offline.
- Transliteration is a learning aid, not a tajwīd authority.
- Arabic text was verified byte-for-byte against an authoritative Uthmani source.

## Deploy (any static host)

`npm run build` produces `dist/`. `vite.config.js` sets `base: './'`, so `dist/`
works at a domain root **or** in a subfolder (cPanel, GitHub Pages project page,
etc.). Upload `dist/` — nothing else to run.
