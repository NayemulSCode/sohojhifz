# উচ্চারণ চিহ্ন / Transliteration marks

The Bangla transliteration (`uccaron`) uses a small, consistent set of tajwīd
marks. This is the convention to follow when adding or correcting verses.

> ⚠️ The Arabic text is verified byte-for-byte against an authoritative Uthmani
> source. The transliteration marking has **no single authoritative dataset** —
> it is a careful, rule-based aid derived from the Arabic diacritics. It is a
> learning aid, not a replacement for learning tajwīd from a qualified teacher.

## The marks

| Mark | নাম | Meaning / how to recite |
|------|-----|-------------------------|
| `–` | ছোট মাদ (madd ṭabīʿī) | Hold the vowel ~2 counts (1 alif). From a plain long vowel (ā/ī/ū). e.g. `মা–লিক` |
| `––` | বড় মাদ (madd far‘ī) | Hold 4–6 counts. Used where the Uthmani text has the **maddah sign (ٓ)** — muttaṣil, munfaṣil, lāzim. e.g. `দ্বা––ল্লীন` |
| `্` | সুকূন / হসন্ত | Consonant with no vowel; stop on it. e.g. `মিন্‌`, `কুল্‌` |
| `‘` | ‘আইন (ع) | Deep-throat ʿayn, not a hamza. e.g. `‘আলা`, `না‘বুদু` |
| `'` | হামযা (ء) | Glottal stop / catch. e.g. `মু'মিন` |
| doubled letter (ন্ন, ম্ম, শ্শ, ল্ল) | শাদ্দা | Double the consonant with stress; ن/م doubled also carry **ghunnah** (nasal, ~2 counts). |
| ghunnah (nasal) | গুন্না | Nūn-sākin / tanwīn before certain letters nasalises (ikhfā, idghām, iqlāb). Taught in the on-screen guide rather than always spelled inline. |

## How `––` placement is decided

Long madd is **derived from the Arabic**, not guessed: wherever the authoritative
Uthmani text carries the maddah sign `ٓ` (U+0653) over a madd letter, that spot
gets `––`. Everything else that is a long vowel gets a single `–`.

**Exception — madd badal:** a word-initial alif-madda that is only hamza + alif
(e.g. `ٱلۡأٓخِرَة`, `ءَامَنُوا`) is 2 counts, so it gets a single `–` even if the
Uthmani text shows a maddah sign there (e.g. `আ–খিরাতি`).

**Exception — verse-end maddah:** a maddah on the last word of an ayah (e.g.
`فَتَرۡضَىٰٓ` 93:5) only applies when joined to the next ayah. Since each ayah is
read and played on its own here, it gets a single `–` (e.g. `ফাতারদা–`). A helper to
list maddah positions for any verse:

```python
import json
REF = {(v['chapter'], v['verse']): v['text']
       for v in json.load(open('uthmani.json'))['quran']}
t = REF[(1, 7)]
print([w for w in t.split() if 'ٓ' in w])   # -> ['ٱلضَّآلِّينَ']
```

## Marking progress

**✅ All ayāt are fully marked.** Original 85 completed 2026-12-03 in four batches;
the Qiyāmah / Jannah / Jahannam set (33 ayāt) was added fully marked on 2026-12-13:
- **Batch 0:** As-Saffat 109–116
- **Batch 1:** Al-Fātiḥah, Al-Ikhlāṣ, Al-Falaq, An-Nās, Al-ʿAṣr
- **Batch 2:** Ayat al-Kursī, Baqarah 152 & 284, Aʿrāf 56, Tawbah 119, Hūd 112,
  Ibrāhīm 7, Ṭā-Hā 114, Anbiyāʾ 87, Ḥajj 77, Dhāriyāt 56, Mulk 1, Furqān 63,
  Zumar 53, Fuṣṣilat 30
- **Batch 3:** Baqarah 21/25/286/153-156, Āl ʿImrān 102/103/159, Nisāʾ 36/58,
  Māʾidah 3/8, Anʿām 162-163, Anfāl 46, Yūnus 57, Naḥl 90, Isrāʾ 23-24, Kahf 10,
  Muʾminūn 1-11, Nūr 35, Aḥzāb 56, Ḥashr 18, Fatḥ 29
- **Batch 4:** Baqarah 201, Āl ʿImrān 133, Furqān 65-66, Raḥmān 46, Taḥrīm 6,
  ʿAbasa 34-37, Fajr 27-30, Az-Zalzalah (full), Al-Qāriʿah (full),
  An-Nabaʾ 31-36, Al-Infiṭār 1-5, Al-Humazah (full)
- **Batch 5 (জীবনের উদ্দেশ্য):** Ṭūr 35-36, Āl ʿImrān 185 & 190-191, Muʾminūn 115,
  Mulk 2, Ḥadīd 20, ʿAnkabūt 69, Raʿd 28
- **Batch 6 (সান্ত্বনা / তওবা):** Baqarah 186, Inshirāḥ 5-6, Ḍuḥā 3-5, Ṭalāq 3, Ḥijr 49-50,
  Āl ʿImrān 135, Ghāfir 60, Furqān 70, Nisāʾ 110, Aʿrāf 23, Hūd 90

Keep the same scheme when adding new verses. `––` is always placed from the
authoritative maddah sign; a quick coverage check: no `uccaron` should be left
without at least one mark unless it is genuinely a few short syllables.

### On-screen guide
The app shows a collapsible **তিলাওয়াতের চিহ্ন** guide (`MarksGuide.jsx`) that
explains each mark and plays an example ayah per mark (in the chosen reciter's
voice). Example ayat are referenced by `{sura, ayah}` and must exist in the data.
