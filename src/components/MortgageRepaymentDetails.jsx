import { useEffect, useState } from 'react'
import { formatCurrency } from '../utils/format.js'

function SummaryItem({ label, value, text }) { return <div><span>{label}</span><strong>{text ?? formatCurrency(value)}</strong></div> }

function MortgageRepaymentDetails({ result }) {
  const [expanded, setExpanded] = useState(false)
  useEffect(() => setExpanded(false), [result])
  if (!result) return null
  return (
    <section className="mortgage-details">
      <button type="button" className="mortgage-details__toggle" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>{expanded ? '收合還款明細 ↑' : '展開全部還款明細 ↓'}</button>
      {expanded && <div className="mortgage-details__content">
        <div className="schedule-heading"><div className="schedule-title-row"><span className="section-dot" aria-hidden="true" /><div><p>TRADITIONAL SCHEDULE</p><h3>傳統型還款明細</h3></div></div><span>共 {result.traditional.schedule.length} 期</span></div>
        <div className="schedule-scroll" tabIndex="0" aria-label="傳統型還款明細，可左右捲動"><table><thead><tr><th>期數</th><th>當期償還本金</th><th>當期利息</th><th>當期月付金</th><th>剩餘本金</th><th>累計利息</th></tr></thead><tbody>{result.traditional.schedule.map((row) => <tr key={row.period}><td>{row.period}</td><td>{formatCurrency(row.principalPaid)}</td><td>{formatCurrency(row.interest)}</td><td>{formatCurrency(row.payment)}</td><td>{formatCurrency(row.remainingBalance)}</td><td>{formatCurrency(row.cumulativeInterest)}</td></tr>)}</tbody></table></div>
        <div className="mortgage-summary-card"><h4>傳統型總計</h4><div><SummaryItem label="傳統型貸款本金" value={result.traditional.principal} /><SummaryItem label="傳統型總利息" value={result.traditional.totalInterest} /><SummaryItem label="傳統型總還款金額" value={result.traditional.totalRepayment} /></div></div>
        <div className="revolving-summary"><h3>理財型試算摘要</h3><div><SummaryItem label="理財型貸款金額" value={result.revolvingPrincipal} /><SummaryItem label="年利率" text={`${result.revolvingAnnualRate}%`} /><SummaryItem label="每月預估利息" value={result.revolvingMonthlyPayment} /><SummaryItem label="每年預估利息" value={result.revolvingAnnualInterest} /><SummaryItem label="本金未攤還金額" value={result.revolvingPrincipal} /></div><p>此試算假設理財型貸款每月僅支付利息，本金仍維持未償還狀態。</p></div>
        <div className="planning-summary"><h3>房貸規劃摘要</h3><div><SummaryItem label="傳統型貸款金額" value={result.traditional.principal} /><SummaryItem label="理財型貸款金額" value={result.revolvingPrincipal} /><SummaryItem label="貸款總金額" value={result.combinedLoanAmount} /><SummaryItem label="傳統型總利息" value={result.traditional.totalInterest} /><SummaryItem label="理財型每年預估利息" value={result.revolvingAnnualInterest} /><SummaryItem label="傳統型寬限期" text={`${result.graceMonths / 12} 年`} /><SummaryItem label="傳統型貸款年期" text={`${result.loanYears} 年`} /></div></div>
      </div>}
    </section>
  )
}

export default MortgageRepaymentDetails
