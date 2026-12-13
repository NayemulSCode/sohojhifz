import { readLast } from '../lib/pathStore.js'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

// Card that opens a guided path (or resumes it).
export default function PathEntry({ path }) {
  const last = readLast(path.id)
  const total = path.steps.length
  const resume = last > 1 && last <= total
  return (
    <a className="path-entry" href={`#/path/${path.id}/${resume ? last : 0}`}>
      <span className="pe-steps">{toBn(total)}টি ধাপ</span>
      <span className="pe-title">{path.short}</span>
      <span className="pe-sub">{path.subtitle}</span>
      {resume && (
        <span className="pe-progress" aria-hidden="true"><i style={{ width: `${Math.round(((last - 1) / total) * 100)}%` }} /></span>
      )}
      <span className="pe-cta">{resume ? `প্রশ্ন ${toBn(last)} থেকে চালিয়ে যাই` : 'শুরু করি'}</span>
    </a>
  )
}
