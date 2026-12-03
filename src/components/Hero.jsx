import { Ornament } from './Icons.jsx'
import { THEMES } from '../data/index.js'
import ReciterPicker from './ReciterPicker.jsx'

export default function Hero({ reciter, onReciterChange }) {
  return (
    <section className="hero">
      <Ornament className="ornament" />
      <div className="bismillah" dir="rtl" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
      <h1>আল-কুরআনের নির্বাচিত আয়াত</h1>
      <div className="sub">Arabic · Uccaron · Ortho · English</div>
      <p className="lead">
        তাওহীদ, তাকওয়া, ইবাদত, ন্যায়বিচার, ধৈর্য, তাওয়াক্কুল, ক্ষমা, দোয়া ও উত্তম
        চরিত্র—ইসলামের মৌলিক শিক্ষাসমূহের নির্বাচিত আয়াত, আরবি উচ্চারণ, বাংলা অর্থ ও
        ইংরেজি অনুবাদসহ।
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
