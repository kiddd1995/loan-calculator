import { useRef, useState } from 'react'
import { calculatePersonalLoan } from '../calculations/personalLoanCalculator.js'
import { formatCurrency } from '../utils/format.js'
import SectionCard from './SectionCard.jsx'
import FormField from './FormField.jsx'
import LoanTermSelector from './LoanTermSelector.jsx'
import GracePeriodSelector from './GracePeriodSelector.jsx'
import RepaymentSchedule from './RepaymentSchedule.jsx'

function PersonalLoanForm({ data, onDataChange }) {
  const months = data.months || '60'
  const gracePeriodMonths = data.gracePeriodMonths || '0'
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const amountRef = useRef(null)
  const termRef = useRef(null)
  const graceRef = useRef(null)
  const rateRef = useRef(null)
  const feesRef = useRef(null)
  const resultsRef = useRef(null)

  const setField = (field, value) => {
    onDataChange({ ...data, [field]: value })
    setResult(null)
    if (errors[field]) setErrors((current) => ({ ...current, [field]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    const loanAmountWan = Number(data.amount)
    const principal = loanAmountWan * 10000
    const annualRate = Number(data.rate)
    const fees = data.fees === '' || data.fees == null ? 0 : Number(data.fees)
    const validTerms = [36, 60, 84, 120]
    const validGracePeriods = [0, 6, 12, 24]
    const numericGracePeriod = Number(gracePeriodMonths)

    if (!data.amount || !Number.isFinite(loanAmountWan) || loanAmountWan <= 0) nextErrors.amount = '請輸入大於0的貸款金額。'
    if (!validTerms.includes(Number(months))) nextErrors.months = '請選擇有效的貸款期數。'
    if (!validGracePeriods.includes(numericGracePeriod) || numericGracePeriod < 0 || numericGracePeriod >= Number(months)) nextErrors.gracePeriodMonths = '寬限期必須小於貸款總期數，請重新選擇。'
    if (data.rate === '' || data.rate == null || !Number.isFinite(annualRate) || annualRate < 0) nextErrors.rate = '請輸入大於或等於 0 的年利率。'
    if (!Number.isFinite(fees) || fees < 0) nextErrors.fees = '相關費用不可小於 0。'

    setErrors(nextErrors)
    return { nextErrors, values: { principal, annualRate, months: Number(months), gracePeriodMonths: numericGracePeriod, fees } }
  }

  const handleCalculate = () => {
    const { nextErrors, values } = validate()
    const firstError = ['amount', 'months', 'gracePeriodMonths', 'rate', 'fees'].find((field) => nextErrors[field])
    if (firstError) {
      setResult(null)
      const refs = { amount: amountRef, months: termRef, gracePeriodMonths: graceRef, rate: rateRef, fees: feesRef }
      refs[firstError].current?.focus({ preventScroll: true })
      refs[firstError].current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }

    setResult(calculatePersonalLoan(values))
    window.setTimeout(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  const handleClear = () => {
    onDataChange({ months: '60', gracePeriodMonths: '0' })
    setErrors({})
    setResult(null)
  }

  return (
    <div className="loan-form loan-form--personal">
      <div className="mode-heading"><span>PERSONAL LOAN</span><h2>信貸月付金試算</h2><p>以本息平均攤還方式，快速掌握每月還款與整體利息支出。</p></div>

      <SectionCard title="信貸試算條件" description="填寫申請金額、期數與利率，建立信貸還款計畫。" index="01" accent="personal">
        <div className="form-grid personal-condition-grid">
          <FormField id="personal-amount" label="貸款金額" unit="萬" inputMode="decimal" value={data.amount} onChange={(value) => setField('amount', value)} hint="請直接輸入萬元，例如100代表新臺幣100萬元。" error={errors.amount} inputRef={amountRef} />
          <LoanTermSelector value={months} onChange={(value) => setField('months', value)} error={errors.months} groupRef={termRef} />
          <GracePeriodSelector value={gracePeriodMonths} onChange={(value) => setField('gracePeriodMonths', value)} error={errors.gracePeriodMonths} groupRef={graceRef} />
          <FormField id="personal-rate" label="年利率" unit="%" inputMode="decimal" value={data.rate} onChange={(value) => setField('rate', value)} hint="請輸入貸款年利率。" error={errors.rate} inputRef={rateRef} />
          <FormField id="personal-fees" label="相關費用" unit="元" inputMode="numeric" value={data.fees} onChange={(value) => setField('fees', value)} hint="例如開辦費、帳務管理費或其他一次性費用。" error={errors.fees} formatThousands inputRef={feesRef} />
        </div>
      </SectionCard>

      <section className="section-card section-card--personal personal-results" ref={resultsRef} aria-labelledby="personal-results-heading">
        <header className="section-card__header">
          <span className="section-dot" aria-hidden="true" />
          <div><h2 id="personal-results-heading">信貸試算結果</h2><p>金額以新臺幣整數顯示，實際繳款資訊仍以契約為準。</p></div>
        </header>
        <div className="section-card__body">
          <div className={`payment-result ${Number(gracePeriodMonths) > 0 ? 'payment-result--split' : ''}`}>
            {Number(gracePeriodMonths) === 0 ? (
              <article className="payment-result__item">
                <span>每月月付金</span>
                <strong>{result ? formatCurrency(result.monthlyPayment) : '—'}</strong>
                <small>每期應繳的本金與利息合計</small>
              </article>
            ) : (
              <>
                <article className="payment-result__item">
                  <span>寬限期內每月月付金</span>
                  <strong>{result ? formatCurrency(result.interestOnlyPayment) : '—'}</strong>
                  <small>寬限期間僅繳利息</small>
                </article>
                <article className="payment-result__item">
                  <span>寬限期後每月月付金</span>
                  <strong>{result ? formatCurrency(result.monthlyPaymentAfterGrace) : '—'}</strong>
                  <small>開始攤還本金與利息</small>
                </article>
              </>
            )}
          </div>
          {result && Number(gracePeriodMonths) > 0 && <p className="grace-result-note">前{gracePeriodMonths}期僅繳利息，第{Number(gracePeriodMonths) + 1}期起開始攤還本金與利息。</p>}
          {!result && <div className="results-note" role="status">尚未進行試算</div>}
          {result && <RepaymentSchedule result={result} />}
          <aside className="calculation-notice">本試算採本息平均攤還方式，結果僅供規劃參考。實際貸款額度、利率、費用及每期繳款金額，仍以金融機構核准條件與正式契約為準。</aside>
        </div>
      </section>

      <div className="form-actions form-actions--personal">
        <div className="form-actions__buttons">
          <button type="button" className="button button--primary" onClick={handleCalculate}>開始試算</button>
          <button type="button" className="button button--secondary" onClick={handleClear}>清除資料</button>
        </div>
      </div>
    </div>
  )
}

export default PersonalLoanForm
