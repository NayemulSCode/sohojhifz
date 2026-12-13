import { surahs, totalAyat, usedCategories } from '../data/index.js'
import PATHS from '../data/paths.json'
import HijriDate from '../components/HijriDate.jsx'
import VerseOfDay from '../components/VerseOfDay.jsx'
import PathEntry from '../components/PathEntry.jsx'
import Footer from '../components/Footer.jsx'
import { ChevronIcon } from '../components/Icons.jsx'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

export default function HomeView({ player, onOpenMarks }) {
  const counts = {}
  surahs.forEach((s) => (s.categories || []).forEach((c) => { counts[c] = (counts[c] || 0) + 1 }))
  const cats = usedCategories()

  return (
    <div className="view home">
      <HijriDate />

      <section className="intro">
        <p className="intro-bism" dir="rtl" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
        <h1>সহজ হিফয</h1>
        <p className="intro-lead">
          কুরআনের নির্বাচিত দোয়া, আয়াত ও ঘটনা, সহজে মুখস্থ করার জন্য। প্রতিটির সাথে
          আরবি, বাংলা উচ্চারণ, অর্থ আর তিলাওয়াত।
        </p>
        <div className="intro-actions">
          <a className="btn btn-primary" href="#/ayat">আয়াত পড়ুন</a>
          <a className="btn btn-ghost" href="#/paths">ধাপে ধাপে পড়ো</a>
        </div>
        <p className="intro-stats">{toBn(surahs.length)}টি অংশ · {toBn(totalAyat)}টি আয়াত · {toBn(PATHS.length)}টি পথ</p>
      </section>

      <VerseOfDay player={player} />

      <section className="block" aria-labelledby="h-paths">
        <div className="block-head">
          <h2 id="h-paths">ধাপে ধাপে পড়ো</h2>
          <a href="#/paths" className="more">সব পথ <ChevronIcon /></a>
        </div>
        <div className="path-grid">
          {PATHS.map((p) => <PathEntry key={p.id} path={p} />)}
        </div>
      </section>

      <section className="block" aria-labelledby="h-topics">
        <div className="block-head">
          <h2 id="h-topics">বিষয় অনুযায়ী</h2>
          <a href="#/ayat" className="more">সব আয়াত <ChevronIcon /></a>
        </div>
        <div className="topics">
          {cats.map((c) => (
            <a key={c.slug} className="topic" href={`#/ayat/${c.slug}`}>
              <b>{c.bn}</b>
              <span>{toBn(counts[c.slug] || 0)}টি অংশ</span>
            </a>
          ))}
        </div>
      </section>

      <section className="block">
        <button type="button" className="marks-card" onClick={onOpenMarks}>
          <span className="mc-sym" aria-hidden="true">–</span>
          <span className="mc-text">
            <b>তিলাওয়াতের চিহ্ন — কীভাবে পড়বেন</b>
            <span>উচ্চারণে – ও –– কেন, ‘ আর ' কী বোঝায়, শুনে শিখুন</span>
          </span>
          <ChevronIcon className="mc-chev" />
        </button>
      </section>

      <Footer />
    </div>
  )
}
