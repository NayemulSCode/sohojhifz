import { Ornament } from './Icons.jsx'
import { THEMES } from '../data/index.js'
import ReciterPicker from './ReciterPicker.jsx'
import HijriDate from './HijriDate.jsx'

export default function Hero({ reciter, onReciterChange }) {
  return (
    <section className="hero">
      <HijriDate />
      <Ornament className="ornament" />
      <div className="bismillah" dir="rtl" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <h1>সহজ হিফয</h1>
      <div className="sub">Sohoj Hifz</div>
      <p className="lead">
        কুরআনের নির্বাচিত দোয়া, আয়াত ও ঘটনা—যেগুলো সহজে মুখস্থ করা যায়। প্রতিটির
        সাথে আরবি, বাংলা উচ্চারণ, বাংলা অর্থ, ইংরেজি অনুবাদ ও তিলাওয়াত।
      </p>
      <ReciterPicker value={reciter} onChange={onReciterChange} />
      <div className="rule-gold"><span /></div>
      <div className="themes">
        {THEMES.map((t) => (
          <span className="theme" key={t.bn}>
            <b>{t.bn}</b>
            <i>{t.en}</i>
          </span>
        ))}
      </div>
    </section>
  )
}
