import { useEffect, useState } from 'react'
import { hijriToday, formatHijri } from '../lib/hijri.js'

const gregBn = (d) => {
  try {
    return new Intl.DateTimeFormat('bn-BD', { weekday: 'long', day: 'numeric', month: 'long' }).format(d)
  } catch (e) { return '' }
}

const SOURCE = {
  bd: 'বাংলাদেশ জাতীয় চাঁদ দেখা কমিটির ঘোষণা অনুযায়ী।',
  estimate: 'এই মাসের চাঁদ দেখার ঘোষণা এখনো যোগ করা হয়নি, তাই তারিখটা আনুমানিক।',
  uq: 'উম্মুল কুরা (সৌদি) ক্যালেন্ডার অনুযায়ী।',
}

// Compact date strip for the home screen.
export default function HijriDate() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const tick = () => setNow(new Date())
    const id = setInterval(tick, 5 * 60 * 1000)
    const onVis = () => { if (!document.hidden) tick() }
    document.addEventListener('visibilitychange', onVis)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVis) }
  }, [])

  const h = hijriToday(now)
  if (!h) return null
  const f = formatHijri(h)
  const uqDiffers = h.uq && (h.uq.d !== h.d || h.uq.m !== h.m)

  return (
    <details className="datebar">
      <summary>
        <span className="d-main">
          <b className="h-bn">{f.bn}</b>
          <span className="h-greg">{gregBn(now)}</span>
        </span>
        <span className="h-ar" dir="rtl" lang="ar">{f.ar}</span>
      </summary>
      <p className="d-note">
        {SOURCE[h.source]}
        {uqDiffers && ` সৌদি আরবে (উম্মুল কুরা) আজ ${formatHijri(h.uq).short}।`}
        {' '}হিজরি দিন শুরু হয় মাগরিবের সময়, তাই সূর্যাস্তের পর থেকে পরের তারিখ গণ্য হয়।
      </p>
    </details>
  )
}
