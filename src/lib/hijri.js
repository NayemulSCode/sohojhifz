// Today's Hijri date for Bangladesh.
// Primary source: month starts announced by the national moon-sighting committee,
// listed in src/data/hijri.json. If the current month has no entry yet, the date
// is estimated from the Umm al-Qura calendar, shifted by the same offset that the
// last known Bangladesh month had.
import cfg from '../data/hijri.json'

const BN = '০১২৩৪৫৬৭৮৯'
const AR = '٠١٢٣٤٥٦٧٨٩'
export const toBn = (n) => String(n).replace(/\d/g, (d) => BN[d])
const toAr = (n) => String(n).replace(/\d/g, (d) => AR[d])

export const MONTHS_BN = ['মুহাররম', 'সফর', 'রবিউল আউয়াল', 'রবিউস সানি', 'জমাদিউল আউয়াল',
  'জমাদিউস সানি', 'রজব', 'শাবান', 'রমজান', 'শাওয়াল', 'জিলকদ', 'জিলহজ']
export const MONTHS_AR = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى',
  'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة']

const DAY = 86400000
// a calendar day as UTC-midnight ms, so day arithmetic ignores time zones / DST
const dayOf = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d) }

function umalqura(dayMs) {
  try {
    const f = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',
      { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' })
    if (!/islamic/.test(f.resolvedOptions().calendar)) return null
    const p = {}
    f.formatToParts(new Date(dayMs + 12 * 3600000)).forEach((x) => { p[x.type] = x.value })
    const r = { y: parseInt(p.year, 10), m: parseInt(p.month, 10), d: parseInt(p.day, 10) }
    return r.y && r.m && r.d ? r : null
  } catch (e) { return null }
}

// -> { y, m, d, source: 'bd' | 'estimate' | 'uq', uq } or null
export function hijriToday(now = new Date()) {
  const today = dayOf(now)
  const uq = umalqura(today)
  const months = [...(cfg.months || [])].sort((a, b) => parse(a.start) - parse(b.start))
  const last = months.filter((x) => parse(x.start) <= today).pop()

  if (last) {
    const days = Math.round((today - parse(last.start)) / DAY)
    if (days < 30) return { y: last.year, m: last.month, d: days + 1, source: 'bd', uq }
    const uqStart = umalqura(parse(last.start))
    if (uqStart) {
      const off = uqStart.m === last.month ? 1 - uqStart.d : (uqStart.d >= 29 ? 1 : 0)
      const est = umalqura(today + off * DAY)
      if (est) return { ...est, source: 'estimate', uq }
    }
  }
  return uq ? { ...uq, source: 'uq', uq } : null
}

export function formatHijri(h) {
  return {
    bn: `${toBn(h.d)} ${MONTHS_BN[h.m - 1]} ${toBn(h.y)} হিজরি`,
    ar: `${toAr(h.d)} ${MONTHS_AR[h.m - 1]} ${toAr(h.y)} هـ`,
    short: `${toBn(h.d)} ${MONTHS_BN[h.m - 1]}`,
  }
}
