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

// Categories (for the memorize-by-type filter), in display order.
// Add a verse to a category by putting its slug in that entry's `categories`.
export const CATEGORIES = [
  { slug: 'uddeshyo', bn: 'জীবনের উদ্দেশ্য', en: 'Purpose of life' },
  { slug: 'santona', bn: 'সান্ত্বনা', en: 'Comfort' },
  { slug: 'tawba', bn: 'তওবা ও ক্ষমা', en: 'Repentance' },
  { slug: 'dua', bn: 'দোয়া', en: "Du'ā" },
  { slug: 'salam', bn: 'সালাম', en: 'Salām' },
  { slug: 'adesh', bn: 'আদেশ-নিষেধ', en: 'Commands' },
  { slug: 'roza', bn: 'রোজা', en: 'Fasting' },
  { slug: 'fozilot', bn: 'ফযিলত', en: 'Virtue' },
  { slug: 'hikmah', bn: 'হিকমা ও জ্ঞান', en: 'Wisdom' },
  { slug: 'kiyamot', bn: 'কিয়ামত', en: 'Day of Judgement' },
  { slug: 'jannat', bn: 'জান্নাত', en: 'Paradise' },
  { slug: 'jahannam', bn: 'জাহান্নাম', en: 'Hellfire' },
  { slug: 'ghotona', bn: 'ঘটনা', en: 'Events' },
  { slug: 'nirbachito', bn: 'নির্বাচিত', en: 'Selected' },
]

// Only the categories that actually have at least one entry, in display order.
export function usedCategories() {
  const present = new Set(surahs.flatMap((s) => s.categories || []))
  return CATEGORIES.filter((c) => present.has(c.slug))
}
