import { formatCurrency } from '../utils/format.js'

const rows = [
  ['suggestedTotalLoan', '建議可貸總金額', '依房屋目前市值70%初步估算'],
  ['suggestedTraditionalLoan', '傳統型建議貸款金額', '初步以原房貸剩餘本金估算'],
  ['suggestedRevolvingLoan', '理財型建議貸款金額', '房屋市值70%扣除原房貸剩餘本金'],
]

function MortgageSuggestionSummary({ suggestion, hasPropertyValue }) {
  return (
    <aside className="mortgage-suggestion" aria-live="polite">
      <p className="mortgage-suggestion__kicker">SUGGESTED AMOUNT</p>
      <h3>建議可貸金額</h3>
      <div className="mortgage-suggestion__list">
        {rows.map(([key, label, note]) => (
          <div key={key}><span>{label}</span><strong>{hasPropertyValue ? formatCurrency(suggestion[key]) : '—'}</strong><small>{note}</small></div>
        ))}
      </div>
      {suggestion.balanceExceedsSuggestion && <p className="mortgage-suggestion__warning">原房貸剩餘本金已高於依房屋市值70%估算的建議可貸總額。</p>}
      <p className="mortgage-suggestion__disclaimer">此處為規劃試算，不代表金融機構實際核貸成數或額度。</p>
    </aside>
  )
}

export default MortgageSuggestionSummary
