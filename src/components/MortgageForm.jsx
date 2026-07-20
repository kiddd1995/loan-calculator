import { useEffect, useMemo, useRef, useState } from 'react'
import { calculateMortgageSummary, calculateSuggestedMortgageAmounts, calculateTraditionalMortgage } from '../calculations/mortgageCalculator.js'
import { normalizeWanValue } from '../utils/format.js'
import FormField from './FormField.jsx'
import SectionCard from './SectionCard.jsx'
import MortgageSuggestionSummary from './MortgageSuggestionSummary.jsx'
import TraditionalMortgageForm from './TraditionalMortgageForm.jsx'
import RevolvingMortgageForm from './RevolvingMortgageForm.jsx'
import MortgageResult from './MortgageResult.jsx'
import MortgageRepaymentDetails from './MortgageRepaymentDetails.jsx'

const defaultData = { traditionalYears: '30', traditionalGrace: '0' }

function MortgageForm({ data, onDataChange }) {
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const resultRef = useRef(null)
  const refs = {
    propertyValue: useRef(null), existingBalance: useRef(null), traditionalAmount: useRef(null), traditionalRate: useRef(null),
    traditionalYears: useRef(null), traditionalGrace: useRef(null), revolvingAmount: useRef(null), revolvingRate: useRef(null),
  }
  const propertyValue = Number(data.propertyValue || 0) * 10000
  const existingBalance = Number(data.existingBalance || 0) * 10000
  const suggestion = useMemo(() => calculateSuggestedMortgageAmounts(propertyValue, existingBalance), [propertyValue, existingBalance])

  useEffect(() => {
    const traditionalAmount = data.propertyValue || data.existingBalance ? normalizeWanValue(suggestion.suggestedTraditionalLoan / 10000) : ''
    const revolvingAmount = data.propertyValue || data.existingBalance ? normalizeWanValue(suggestion.suggestedRevolvingLoan / 10000) : ''
    onDataChange((current) => ({ ...current, traditionalAmount, revolvingAmount }))
    setResult(null)
  }, [data.propertyValue, data.existingBalance])

  const setField = (field, value) => {
    onDataChange({ ...data, [field]: value })
    setResult(null)
    if (errors[field]) setErrors((current) => ({ ...current, [field]: '' }))
  }

  const loanYears = data.traditionalYears === 'custom' ? Number(data.traditionalCustomYears) : Number(data.traditionalYears || 30)
  const graceMonths = data.traditionalGrace === 'custom' ? Number(data.traditionalCustomGrace) * 12 : Number(data.traditionalGrace || 0)

  const handleCalculate = () => {
    const nextErrors = {}
    const traditionalPrincipal = Number(data.traditionalAmount || 0) * 10000
    const revolvingPrincipal = Number(data.revolvingAmount || 0) * 10000
    const traditionalRate = Number(data.traditionalRate)
    const revolvingRate = Number(data.revolvingRate)
    if (!data.propertyValue || propertyValue <= 0) nextErrors.propertyValue = '請輸入大於0的房屋目前市值。'
    if (existingBalance < 0) nextErrors.existingBalance = '原房貸剩餘本金不得小於0。'
    if (traditionalPrincipal < 0) nextErrors.traditionalAmount = '傳統型貸款金額不得小於0。'
    if (data.traditionalRate === '' || data.traditionalRate == null || !Number.isFinite(traditionalRate) || traditionalRate < 0) nextErrors.traditionalRate = '請輸入大於或等於0的年利率。'
    if (!Number.isInteger(loanYears) || loanYears < 1 || loanYears > 50) nextErrors.traditionalYears = '貸款年期必須為1至50年的整數。'
    if (!Number.isInteger(graceMonths) || graceMonths < 0 || graceMonths >= loanYears * 12) nextErrors.traditionalGrace = '寬限期必須小於貸款年期。'
    if (revolvingPrincipal < 0) nextErrors.revolvingAmount = '理財型貸款金額不得小於0。'
    if (data.revolvingRate === '' || data.revolvingRate == null || !Number.isFinite(revolvingRate) || revolvingRate < 0) nextErrors.revolvingRate = '請輸入大於或等於0的年利率。'
    if (traditionalPrincipal <= 0 && revolvingPrincipal <= 0) nextErrors.traditionalAmount = '傳統型與理財型貸款金額至少一項必須大於0。'
    setErrors(nextErrors)
    const firstError = ['propertyValue', 'existingBalance', 'traditionalAmount', 'traditionalRate', 'traditionalYears', 'traditionalGrace', 'revolvingAmount', 'revolvingRate'].find((field) => nextErrors[field])
    if (firstError) {
      setResult(null)
      refs[firstError].current?.focus({ preventScroll: true })
      refs[firstError].current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    const traditional = calculateTraditionalMortgage({ principal: traditionalPrincipal, annualRate: traditionalRate, totalMonths: loanYears * 12, graceMonths })
    setResult(calculateMortgageSummary({ traditional, revolvingPrincipal, revolvingAnnualRate: revolvingRate, loanYears, graceMonths }))
    window.setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50)
  }

  const handleClear = () => { onDataChange(defaultData); setErrors({}); setResult(null) }
  const applyTraditional = () => setField('traditionalAmount', normalizeWanValue(suggestion.suggestedTraditionalLoan / 10000))
  const applyRevolving = () => setField('revolvingAmount', normalizeWanValue(suggestion.suggestedRevolvingLoan / 10000))

  return (
    <div className="loan-form loan-form--mortgage">
      <div className="mode-heading"><span>MORTGAGE</span><h2>房貸規劃試算</h2><p>比較傳統型與理財型配置，掌握月還款與長期資金規劃。</p></div>
      <SectionCard title="房屋與貸款資料" description="以房屋市值70%作為初步規劃基準。" index="01" accent="mortgage">
        <div className="property-layout">
          <div className="property-fields">
            <FormField id="home-value" label="房屋目前市值" unit="萬" inputMode="decimal" value={data.propertyValue} onChange={(value) => setField('propertyValue', value)} hint="請直接輸入萬元，例如1500代表房屋市值新臺幣1,500萬元。" error={errors.propertyValue} inputRef={refs.propertyValue} />
            <FormField id="mortgage-balance" label="原房貸剩餘本金" unit="萬" inputMode="decimal" value={data.existingBalance} onChange={(value) => setField('existingBalance', value)} hint="請輸入目前尚未償還的房貸本金。" error={errors.existingBalance} inputRef={refs.existingBalance} />
          </div>
          <MortgageSuggestionSummary suggestion={suggestion} hasPropertyValue={Boolean(data.propertyValue)} />
        </div>
      </SectionCard>
      <SectionCard title="房貸條件" description="分別設定傳統型與理財型房貸條件。" index="02" accent="mortgage">
        <div className="mortgage-plans">
          <TraditionalMortgageForm data={data} setField={setField} errors={errors} refs={refs} onApplySuggestion={applyTraditional} />
          <RevolvingMortgageForm data={data} setField={setField} errors={errors} refs={refs} onApplySuggestion={applyRevolving} />
        </div>
      </SectionCard>
      <div className="form-actions form-actions--mortgage"><div className="form-actions__buttons"><button type="button" className="button button--primary" onClick={handleCalculate}>開始試算</button><button type="button" className="button button--secondary" onClick={handleClear}>清除資料</button></div></div>
      <MortgageResult result={result} graceMonths={graceMonths} resultRef={resultRef} />
      <MortgageRepaymentDetails result={result} />
      <aside className="mortgage-disclaimer"><p>本試算採房屋市值70%作為初步規劃基準。實際貸款成數、額度、利率、寬限期及核貸條件，仍須依金融機構鑑價、個人信用與正式審核結果為準。</p><p>傳統型房貸採本息平均攤還；理財型月還款金額暫以每月利息估算，並不代表本金已償還。</p></aside>
    </div>
  )
}

export default MortgageForm
