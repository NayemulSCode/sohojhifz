// Collapsible legend explaining the transliteration marks and how to use them
// while reciting. Native <details> so it works without JS and stays accessible.

const MARKS = [
  { sym: '–', name: 'ছোট মাদ', how: 'স্বরটি ২ হরকত (এক আলিফ পরিমাণ, ~১ সেকেন্ড) টেনে পড়ুন। যেমন: মা–লিক।' },
  { sym: '––', name: 'বড় মাদ', how: '৪–৬ হরকত — ছোট মাদের দুই–তিন গুণ টেনে পড়ুন (মুত্তাসিল/মুন্‌ফাসিল/লাযিম)। যেমন: দ্বা––ল্লীন।' },
  { sym: '্', name: 'সুকূন (হসন্ত)', how: 'অক্ষরটি স্বরবিহীন, থেমে পড়ুন। যেমন: মিন্‌, কুল্‌।' },
  { sym: '‘', name: '‘আইন (ع)', how: 'গলার গভীর থেকে আসা ধ্বনি — হামযার মতো নয়। যেমন: ‘আলা, না‘বুদু।' },
  { sym: "'", name: 'হামযা (ء)', how: 'গলার শুরু থেকে ঝটকা দিয়ে/থেমে উচ্চারণ। যেমন: মু’মিন, শাই’।' },
  { sym: 'ন্ন / ম্ম', name: 'শাদ্দা + গুন্না', how: 'দ্বিত্ব অক্ষর জোর দিয়ে দ্বিগুণ করে পড়ুন; নূন/মীম দ্বিত্বে নাক দিয়ে গুন্না (~২ হরকত) আসবে। যেমন: ইন্না, জিন্নাতি।' },
  { sym: 'গুন্না', name: 'নাসিক্য (ইখফা)', how: 'নূন সাকিন/তানভীনের পর কিছু অক্ষর এলে নূনটি নাক দিয়ে মৃদুভাবে মিশে যায়। যেমন: “মিন শাররি”-তে ন নাক দিয়ে।' },
]

export default function MarksGuide() {
  return (
    <details className="marks-guide">
      <summary>
        <span className="mg-title">তিলাওয়াতের চিহ্ন — কীভাবে পড়বেন</span>
        <span className="mg-caret" aria-hidden="true">⌄</span>
      </summary>
      <div className="mg-body">
        <ul>
          {MARKS.map((m) => (
            <li key={m.name}>
              <span className="mg-sym" dir="auto">{m.sym}</span>
              <span className="mg-text">
                <b>{m.name}</b>
                <span>{m.how}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mg-note">
          এই উচ্চারণ কেবল সহায়ক; নির্ভুল মাখরাজ ও তাজবিদের জন্য যোগ্য ক্বারীর কাছ
          থেকে শেখা উত্তম।
        </p>
      </div>
    </details>
  )
}
