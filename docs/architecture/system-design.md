# System Design — আল-কুরআনের নির্বাচিত আয়াত

**Status:** Living document · **Last updated:** 2026-12-03

## 1. What this is

A static, client-only web app that presents a hand-picked set of Qur'anic
passages. Each ayah shows four layers — Arabic (Uthmani), Bangla transliteration
(উচ্চারণ), Bangla meaning (অর্থ), English meaning — plus per-ayah and
per-surah recitation audio. There is **no backend**: all content is static data
shipped with the app, and audio is streamed from a public CDN.

## 2. Goals & non-goals

**Goals**
- Fast, offline-friendly reading (text works with no network; only audio needs it).
- Content is trivially editable: add/mark/correct verses by editing one data file.
- Accurate Arabic (verified against an authoritative Uthmani source).
- Beautiful, calm, reverent UI; light + dark; printable; accessible.

**Non-goals**
- No full-Qur'an index, no search, no accounts, no server, no database.
- Not a tajwīd authority — transliteration is a learning aid only.

## 3. Architecture at a glance

```
                       ┌─────────────────────────────┐
  Browser (static)     │  index.html → main.jsx       │
                       │        └─ <App/>             │
                       │   ┌──────────────────────┐   │
   src/data/surahs.json├──▶│ data layer (index.js) │   │
   src/data/reciters.js│   └──────────────────────┘   │
                       │        │ props               │
                       │   ┌────▼───────────────────┐ │
                       │   │ Views · SurahCard · Path│ │
                       │   │ Ayah · Player · Footer  │ │
                       │   └────┬───────────────────┘ │
                       │   ┌────▼───────────┐          │
                       │   │ useAudioPlayer │──┐       │
                       │   └────────────────┘  │       │
                       └───────────────────────┼───────┘
                                               ▼
                               everyayah.com/<reciter>/SSSAAA.mp3
```

- **Build tool:** Vite (`base: './'` so it works at root or in a subfolder).
- **UI:** React 18, function components + hooks. No UI framework; hand-written
  CSS design system with design tokens (light/dark).
- **State:** local component state + one audio hook. No global store needed.
- **Audio:** a single `HTMLAudioElement` driven by `useAudioPlayer`, with a
  sequential queue for "play all" and a reciter switch.

## 4. Data model

`src/data/surahs.json` is an array of entries:

```jsonc
{
  "id": "al-fatihah",       // slug, used for React keys
  "sura": 1,                 // surah number (for audio URL)
  "nameBn": "আল-ফাতিহা",
  "nameEn": "Al-Fātiḥah",
  "range": "আয়াত ১–৭ · সম্পূর্ণ সূরা",
  "ayat": [
    { "n": 1, "arabic": "…", "uccaron": "…", "ortho": "…", "english": "…" }
  ]
}
```

Rendering order = array order. Audio for an ayah = `(sura, n)` → everyayah URL.

## 5. Key flows

- **Play one ayah:** click its button → `playAyah` loads `(sura,n)` → bar shows,
  ayah highlights. Click again → pause.
- **Play a surah:** card "সব শুনুন" → `playSurah(ayat)` queues all; on `ended`
  the hook advances to the next ayah.
- **Switch reciter:** restarts the current ayah with the new voice, keeping the
  queue.
- **Theme:** `data-theme` on `<html>`, remembered in `localStorage`.
- **Guided paths:** `src/data/paths.json` defines ordered steps that reference
  ayat in `surahs.json`. A tiny hash router (`#/path/<id>/<step>`) swaps the main
  list for `PathView`; notes and last step live in `localStorage` only.

## 6. Risks / things to revisit

- **Audio source** (everyayah.com) is third-party. If it rate-limits or moves,
  swap the base URL in `src/lib/audio.js`, or self-host files. See ADR-0001.
- **Transliteration marking** (madd/ghunnah) is a careful hand-applied layer,
  not verifiable against a single authority — treat as an aid.
- No automated content tests yet; Arabic was verified once at import time.

## 7. Open items (update daily)

- [ ] Finish tajwīd marking across all 84 ayat (started: As-Saffat 109–116).
- [ ] Decide: offline audio caching (service worker) — yes/no.
- [ ] Add a lightweight "jump to surah" from the floating player.
