export default function TableOfContents({ surahs }) {
  return (
    <nav className="toc" aria-label="সূচিপত্র">
      <h3>সূচিপত্র</h3>
      <div className="toc-grid">
        {surahs.map((s, i) => (
          <a key={s.id + i} href={`#s${i + 1}`} className="toc-item">
            <span className="toc-num">{String(i + 1).padStart(2, '0')}</span>
            <span className="toc-name">{s.nameBn}</span>
            <span className="toc-range">{s.range}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}
