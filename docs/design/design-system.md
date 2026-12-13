# Design System — আল-কুরআনের নির্বাচিত আয়াত

**Last updated:** 2026-12-03

A calm, reverent *illuminated-manuscript* identity — warm paper, deep emerald,
antique gold — deliberately **not** the generic cream + terracotta AI look.
One memorable move (the gold 8-point star + emerald gradient surah headers);
everything else quiet.

## Color tokens

Defined as CSS variables in `src/index.css`, with a dark override under
`[data-theme="dark"]` and `prefers-color-scheme: dark`.

| Token | Light | Role |
|-------|-------|------|
| `--paper` | `#F6F0E4` | page background (warm ivory) |
| `--paper-2` | `#FBF7EE` | cards, chips |
| `--ink` | `#233029` | body text (pine ink) |
| `--ink-soft` | `#4B564E` | secondary text |
| `--emerald` | `#0E5A48` | headings, Arabic, accents |
| `--emerald-deep` | `#0A3C31` | header gradient end, title |
| `--gold` | `#A47A17` | gold accents, labels |
| `--gold-soft` | `#C6A24C` | hairlines, roundels |
| `--rule` | `#E0D4BC` | dividers, borders |

Dark theme shifts paper to deep green-black (`#0C1512`), text to warm parchment
(`#E9E1CF`), and brightens emerald/gold for contrast.

## Type

Four families, each with a clear job — not interchangeable:

- **Amiri** (serif, Arabic) — the ayah text + du'ā. Large, generous line-height.
- **Noto Serif Bengali** — Bangla headings + অর্থ (translation).
- **Hind Siliguri** — উচ্চারণ (transliteration) + small UI labels; lighter voice.
- **Cormorant Garamond** (italic) — Latin accents, surah English names, numerals.

Transliteration's fallback chain leads with Hind Siliguri but falls back to
**Noto Serif Bengali** (never generic `sans-serif`) so Bangla always renders.

## The four content layers (per ayah)

1. **Arabic** — RTL, Amiri, emerald, right-aligned, with a gold ayah-number roundel.
2. **উচ্চারণ** — gold-tinted band, gold left-border, gold "উচ্চারণ" tag.
3. **অর্থ** — emerald left-border, emerald tag, primary ink text.
4. **English** — muted sage left-border, italic serif, Cormorant tag.

Left-border color + tag encode *which layer* you're reading — structure as
information, not decoration.

## Components

- **AppBar** — sticky, translucent; logo + name, top tabs on wide screens,
  settings and sun/moon buttons.
- **BottomNav** — phone tab bar (হোম · আয়াত · ধাপে ধাপে · সেটিংস), ≤760px only.
- **Sheet** — native `<dialog>`; bottom sheet on phones, centred panel on desktop.
  Holds **SettingsPanel** (Arabic / Bangla text size, layer toggles, reciter) and
  the **MarksGuide**.
- **Home** — Hijri date strip, short intro with two actions, **VerseOfDay**
  (same ayah for everyone on a date), path cards, topic tiles.
- **AyatView** — sticky search + one-row scrolling topic chips (wrapping on
  desktop), then the cards.
- **SurahCard** — light header (number tile, BN/EN name, range, "সব শুনুন"),
  then the ayah stack.
- **Ayah** — a small "আয়াত N" row with the play button, full-width Arabic, then
  the three reading layers.
- **Player** — floating bar; sits above the tab bar on phones.

Reading sizes come from `usePrefs`: `data-ar` / `data-tx` on `<html>` set
`--ar-size` / `--tx-size`; `data-hide` hides layers.

## Motion

Restrained: the floating player rises once on mount; buttons have hover/active
feedback; the loading spinner rotates. Everything is disabled under
`prefers-reduced-motion`.

## Quality floor

Responsive to phone width (side gutter, no horizontal scroll), visible keyboard
focus rings (gold), ARIA labels on all controls, print stylesheet (hides audio
controls, avoids card page-breaks), and accessible color contrast in both themes.
