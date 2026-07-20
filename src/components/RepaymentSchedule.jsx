import { useEffect, useState } from 'react'
import { formatCurrency } from '../utils/format.js'

const summaryItems = [
  { key: 'principal', label: '貸款本金' },
  { key: 'totalInterest', label: '總利息' },
  { key: 'totalRepayment', label: '總還款金額' },
  { key: 'fees', label: '相關費用' },
  { key: 'totalCost', label: '總支出', highlight: true },
]

function RepaymentSchedule({ result }) {
  const [expanded, setExpanded] = useState(false)

  useEffect(() => setExpanded(false), [result])

  return (
    <section className={`schedule-section ${expanded ? 'is-expanded' : ''}`} aria-labelledby="schedule-heading">
      <button type="button" className="schedule-toggle" aria-expanded={expanded} onClick={() => setExpanded((current) => !current)}>
        {expanded ? '收合還款明細 ↑' : '展開全部還款明細 ↓'}
      </button>

      {expanded && (
        <div className="schedule-content">
          <div className="schedule-heading">
            <div className="schedule-title-row"><span className="section-dot" aria-hidden="true" /><div><p>PAYMENT SCHEDULE</p><h3 id="schedule-heading">每月還款明細</h3></div></div>
            <span>共 {result.schedule.length} 期</span>
          </div>
          <div className="schedule-scroll" tabIndex="0" aria-label="每月還款明細表格，可左右捲動">
            <table>
              <thead><tr><th>期數</th><th>當期償還本金</th><th>當期利息</th><th>當期月付金</th><th>剩餘本金</th><th>累計利息</th></tr></thead>
              <tbody>
                {result.schedule.map((row) => (
                  <tr key={row.period}>
                    <td>{row.period}</td>
                    <td>{formatCurrency(row.principalPaid)}</td>
                    <td>{formatCurrency(row.interest)}</td>
                    <td>{formatCurrency(row.payment)}</td>
                    <td>{formatCurrency(row.remainingBalance)}</td>
                    <td>{formatCurrency(row.cumulativeInterest)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="schedule-summary" aria-label="貸款總計">
            <h4>總計</h4>
            <div className="schedule-summary__grid">
              {summaryItems.map((item) => (
                <div className={item.highlight ? 'is-highlighted' : ''} key={item.key}>
                  <span>{item.label}</span>
                  <strong>{formatCurrency(result[item.key])}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default RepaymentSchedule
