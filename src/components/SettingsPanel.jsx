import { RECITERS } from '../data/reciters.js'

const SIZES = [
  { v: 's', label: 'ছোট' },
  { v: 'm', label: 'মাঝারি' },
  { v: 'l', label: 'বড়' },
]
const LAYERS = [
  { k: 'uccaron', label: 'বাংলা উচ্চারণ' },
  { k: 'ortho', label: 'বাংলা অর্থ' },
  { k: 'english', label: 'English অনুবাদ' },
]

function Segmented({ name, value, onChange }) {
  return (
    <div className="seg" role="radiogroup" aria-label={name}>
      {SIZES.map((s) => (
        <button key={s.v} type="button" role="radio" aria-checked={value === s.v}
          className={value === s.v ? 'is-on' : ''} onClick={() => onChange(s.v)}>
          {s.label}
        </button>
      ))}
    </div>
  )
}

export default function SettingsPanel({ prefs, update, toggleLayer, reciter, setReciter, onOpenMarks }) {
  return (
    <div className="settings">
      <section>
        <h3>আরবি লেখার আকার</h3>
        <Segmented name="আরবি লেখার আকার" value={prefs.ar} onChange={(v) => update({ ar: v })} />
        <p className="ar-sample" dir="rtl" lang="ar">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>
      </section>

      <section>
        <h3>উচ্চারণ ও অর্থের লেখার আকার</h3>
        <Segmented name="বাংলা লেখার আকার" value={prefs.tx} onChange={(v) => update({ tx: v })} />
      </section>

      <section>
        <h3>প্রতিটি আয়াতে দেখান</h3>
        <div className="toggles">
          {LAYERS.map((l) => (
            <label key={l.k} className="toggle">
              <input type="checkbox" checked={prefs.show[l.k]} onChange={() => toggleLayer(l.k)} />
              <span className="switch" aria-hidden="true" />
              {l.label}
            </label>
          ))}
        </div>
        <p className="hint">আরবি সবসময় দেখাবে। অন্তত একটা স্তর চালু থাকবে।</p>
      </section>

      <section>
        <h3><label htmlFor="reciter">ক্বারী</label></h3>
        <select id="reciter" className="select" value={reciter} onChange={(e) => setReciter(e.target.value)}>
          {RECITERS.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </section>

      <section>
        <button type="button" className="link-row" onClick={onOpenMarks}>
          তিলাওয়াতের চিহ্ন — কীভাবে পড়বেন
        </button>
      </section>
    </div>
  )
}
