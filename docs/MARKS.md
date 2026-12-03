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
gets `––`. Everything else that is a long vowel gets a single `–`. A helper to
list maddah positions for any verse:

```python
import json
REF = {(v['chapter'], v['verse']): v['text']
       for v in json.load(open('uthmani.json'))['quran']}
t = REF[(1, 7)]
print([w for w in t.split() if 'ٓ' in w])   # -> ['ٱلضَّآلِّينَ']
```

## Marking progress

Done (full marking): **As-Saffat 109–116**, **Al-Fātiḥah**, **Al-Ikhlāṣ**,
**Al-Falaq**, **An-Nās**, **Al-ʿAṣr**. The rest are being marked in reviewed
batches, keeping the same scheme and density. Update this list as batches land.
