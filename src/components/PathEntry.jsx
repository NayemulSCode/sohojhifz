import { readLast } from '../lib/pathStore.js'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

// Home-page invitation into a step-by-step path.
export default function PathEntry({ path }) {
  const last = readLast(path.id)
  const resume = last > 1 && last <= path.steps.length
  return (
    <a className="path-entry" href={`#/path/${path.id}/${resume ? last : 0}`}>
      <span className="pe-kicker">ধাপে ধাপে পড়ো</span>
      <span className="pe-title">{path.short}</span>
      <span className="pe-sub">{path.subtitle}</span>
      <span className="pe-cta">{resume ? `প্রশ্ন ${toBn(last)} থেকে চালিয়ে যাই` : 'শুরু করি'}</span>
    </a>
  )
}
