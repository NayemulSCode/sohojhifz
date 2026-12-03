import { PlayIcon, PauseIcon, SpinIcon } from './Icons.jsx'

// Each mark has an example ayah (already in the data) that clearly demonstrates
// it, played in the chosen reciter's voice so the learner hears the mark applied.
const MARKS = [
  { sym: '–', name: 'ছোট মাদ',
    how: 'স্বরটি ২ হরকত (এক আলিফ পরিমাণ, ~১ সেকেন্ড) টেনে পড়ুন। যেমন: মা–লিক।',
    ex: { sura: 114, ayah: 3, ref: 'আন-নাস ৩' } },
  { sym: '––', name: 'বড় মাদ',
    how: '৪–৬ হরকত — ছোট মাদের দুই–তিন গুণ টেনে পড়ুন (মুত্তাসিল/মুন্‌ফাসিল/লাযিম)। যেমন: দ্বা––ল্লীন।',
    ex: { sura: 1, ayah: 7, ref: 'ফাতিহা ৭' } },
  { sym: '্', name: 'সুকূন (হসন্ত)',
    how: 'অক্ষরটি স্বরবিহীন, থেমে পড়ুন। যেমন: মিন্‌, কুল্‌।',
    ex: { sura: 112, ayah: 1, ref: 'ইখলাস ১' } },
  { sym: '‘', name: '‘আইন (ع)',
    how: 'গলার গভীর থেকে আসা ধ্বনি — হামযার মতো নয়। যেমন: ‘আলা, না‘বুদু।',
    ex: { sura: 103, ayah: 1, ref: 'আসর ১' } },
  { sym: "'", name: 'হামযা (ء)',
    how: 'গলার শুরু থেকে ঝটকা দিয়ে/থেমে উচ্চারণ। যেমন: মু’মিন, আহাদ।',
    ex: { sura: 112, ayah: 4, ref: 'ইখলাস ৪' } },
  { sym: 'ন্ন / ম্ম', name: 'শাদ্দা + গুন্না',
    how: 'দ্বিত্ব অক্ষর জোর দিয়ে দ্বিগুণ করে পড়ুন; নূন/মীম দ্বিত্বে নাক দিয়ে গুন্না (~২ হরকত) আসবে। যেমন: জিন্নাতি।',
    ex: { sura: 114, ayah: 6, ref: 'আন-নাস ৬' } },
  { sym: 'গুন্না', name: 'নাসিক্য (ইখফা)',
    how: 'নূন সাকিন/তানভীনের পর কিছু অক্ষর এলে নূনটি নাক দিয়ে মৃদুভাবে মিশে যায়। যেমন: “মিন শাররি”।',
    ex: { sura: 113, ayah: 2, ref: 'ফালাক ২' } },
]

export default function MarksGuide({ player }) {
  const btnState = (ex) => {
    const cur = player.current
    if (!cur || cur.sura !== ex.sura || cur.ayah !== ex.ayah) return 'idle'
    return player.status
  }

  return (
    <details className="marks-guide">
      <summary>
        <span className="mg-title">তিলাওয়াতের চিহ্ন — কীভাবে পড়বেন</span>
        <span className="mg-caret" aria-hidden="true">⌄</span>
      </summary>
      <div className="mg-body">
        <p className="mg-intro">প্রতিটি চিহ্নের পাশের ▶ চাপলে একটি উদাহরণ-আয়াত ক্বারীর কণ্ঠে শুনে চিহ্নটির উচ্চারণ বুঝে নিতে পারবেন।</p>
        <ul>
          {MARKS.map((m) => {
            const st = btnState(m.ex)
            const playing = st === 'playing'
            const loading = st === 'loading'
            return (
              <li key={m.name}>
                <span className="mg-sym" dir="auto">{m.sym}</span>
                <span className="mg-text">
                  <b>{m.name}</b>
                  <span>{m.how}</span>
                </span>
                <button
                  type="button"
                  className={'mg-play' + (playing ? ' is-playing' : '') + (loading ? ' is-loading' : '')}
                  onClick={() => player.playAyah({ sura: m.ex.sura, ayah: m.ex.ayah, surahName: `চিহ্ন: ${m.name} · ${m.ex.ref}` })}
                  aria-label={`${m.name} — উদাহরণ (${m.ex.ref}) ${playing ? 'থামান' : 'শুনুন'}`}
                >
                  {loading ? <SpinIcon /> : playing ? <PauseIcon /> : <PlayIcon />}
                </button>
              </li>
            )
          })}
        </ul>
        <p className="mg-note">
          এই উচ্চারণ কেবল সহায়ক; নির্ভুল মাখরাজ ও তাজবিদের জন্য যোগ্য ক্বারীর কাছ
          থেকে শেখা উত্তম। (অডিও everyayah.com থেকে স্ট্রিম হয় — ইন্টারনেট প্রয়োজন।)
        </p>
      </div>
    </details>
  )
}
