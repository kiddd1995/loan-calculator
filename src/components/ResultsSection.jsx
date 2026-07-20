import SectionCard from './SectionCard.jsx'
import ResultCard from './ResultCard.jsx'

function ResultsSection({ title, items, accent }) {
  return (
    <SectionCard title={title} description="填寫資料並開始試算後，結果將顯示於此。" index="03" accent={accent} className="results-section">
      <div className="results-grid">
        {items.map((item, index) => <ResultCard key={item} label={item} highlight={index === 0} />)}
      </div>
      <div className="results-note" role="status">目前尚未進行試算</div>
    </SectionCard>
  )
}

export default ResultsSection
