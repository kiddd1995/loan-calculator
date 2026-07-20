function ResultCard({ label, highlight = false }) {
  return (
    <article className={`result-item ${highlight ? 'result-item--highlight' : ''}`}>
      <span>{label}</span>
      <strong aria-label={`${label}尚未計算`}>—</strong>
    </article>
  )
}

export default ResultCard
