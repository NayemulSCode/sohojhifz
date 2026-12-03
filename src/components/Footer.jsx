import { Ornament } from './Icons.jsx'
import { surahs, totalAyat } from '../data/index.js'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

export default function Footer() {
  return (
    <footer>
      <Ornament className="ornament" />
      <div className="dua" dir="rtl" lang="ar">رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ</div>
      <p className="note">
        হে আমাদের রব! আমাদের পক্ষ থেকে (এই আমল) কবুল করো; নিশ্চয়ই তুমি সর্বশ্রোতা,
        সর্বজ্ঞ। <span className="ref">(আল-বাকারা ১২৭)</span>
      </p>
      <p className="note small">
        উচ্চারণ কেবল সহায়ক; নির্ভুল তিলাওয়াতের জন্য যোগ্য ক্বারীর কাছ থেকে শেখা উত্তম।
        তিলাওয়াতের অডিও everyayah.com থেকে স্ট্রিম হয় — শোনার জন্য ইন্টারনেট সংযোগ প্রয়োজন।
      </p>
      <div className="small gold">
        — {toBn(surahs.length)} টি অংশ · {toBn(totalAyat)} আয়াত · আরবি + উচ্চারণ + বাংলা অর্থ + English + তিলাওয়াত —
      </div>
    </footer>
  )
}
