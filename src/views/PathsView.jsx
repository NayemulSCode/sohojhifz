import PATHS from '../data/paths.json'
import PathEntry from '../components/PathEntry.jsx'

export default function PathsView() {
  return (
    <div className="view paths-view">
      <div className="list-head">
        <h1>ধাপে ধাপে পড়ো</h1>
        <p>
          প্রতিটা পথে কয়েকটা প্রশ্ন আছে, আর প্রতিটা প্রশ্নের উত্তর কুরআনের একটা আয়াতে।
          এক স্ক্রিনে একটা ধাপ, ভাবার জন্য একটু জায়গা, আর যেখানে থেমেছিলেন সেখান থেকে আবার শুরু।
        </p>
      </div>
      <div className="path-grid big">
        {PATHS.map((p) => <PathEntry key={p.id} path={p} />)}
      </div>
    </div>
  )
}
