import { formatCurrency } from '../utils/format.js'

function AmountLine({ label, value }) {
  return <div className="mortgage-result-line"><span>{label}</span><strong>{value == null ? '—' : formatCurrency(value)}</strong></div>
}

function MortgageResult({ result, graceMonths, resultRef }) {
  const hasGrace = graceMonths > 0
  return (
    <section className="section-card section-card--mortgage mortgage-results" ref={resultRef} aria-labelledby="mortgage-results-heading">
      <header className="section-card__header"><span className="section-dot" aria-hidden="true" /><div><h2 id="mortgage-results-heading">房貸試算結果</h2><p>傳統型採本息平均攤還，理財型以每月利息估算。</p></div></header>
      <div className="section-card__body mortgage-result-grid">
        <article className="mortgage-result-card mortgage-result-card--traditional">
          <h3>傳統型月還款金額</h3>
          {hasGrace ? <><AmountLine label="寬限期內" value={result?.traditional.gracePayment} /><AmountLine label="寬限期後" value={result?.traditional.monthlyPayment} /></> : <AmountLine label="每月月付金" value={result?.traditional.monthlyPayment} />}
        </article>
        <article className="mortgage-result-card mortgage-result-card--revolving">
          <h3>理財型月還款金額</h3><AmountLine label="每月預估利息" value={result?.revolvingMonthlyPayment} /><small>以每月利息估算，不代表本金已攤還。</small>
        </article>
        <article className="mortgage-result-card mortgage-result-card--total">
          <h3>月還款總額</h3>
          {hasGrace ? <><AmountLine label="寬限期內" value={result?.totalGraceMonthlyPayment} /><AmountLine label="寬限期後" value={result?.totalMonthlyPayment} /></> : <AmountLine label="每月合計" value={result?.totalMonthlyPayment} />}
        </article>
      </div>
      {!result && <div className="results-note" role="status">尚未進行試算</div>}
    </section>
  )
}

export default MortgageResult
