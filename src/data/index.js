// Single source of truth for the app's static content.
// Edit src/data/surahs.json to add / mark / correct verses — the UI updates
// automatically. Each entry:
//   { id, sura, nameBn, nameEn, range, ayat: [ { n, arabic, uccaron, ortho, english } ] }
import surahs from './surahs.json'

export { surahs }

// Theme chips shown in the hero. Purely presentational.
export const THEMES = [
  { bn: 'তাওহীদ', en: 'একত্ববাদ' },
  { bn: 'তাকওয়া', en: 'আল্লাহভীতি' },
  { bn: 'ইবাদত', en: 'উপাসনা' },
  { bn: 'ন্যায়বিচার', en: 'আদল' },
  { bn: 'ধৈর্য', en: 'সবর' },
  { bn: 'তাওয়াক্কুল', en: 'ভরসা' },
  { bn: 'ক্ষমা', en: 'মাগফিরাত' },
  { bn: 'দোয়া', en: 'প্রার্থনা' },
  { bn: 'উত্তম চরিত্র', en: 'আখলাক' },
]

export const totalAyat = surahs.reduce((sum, s) => sum + s.ayat.length, 0)
