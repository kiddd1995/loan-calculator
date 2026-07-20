import FormField from './FormField.jsx'
import LoanYearSelector from './LoanYearSelector.jsx'
import MortgageGracePeriodSelector from './MortgageGracePeriodSelector.jsx'

function TraditionalMortgageForm({ data, setField, errors, refs, onApplySuggestion }) {
  return (
    <article className="mortgage-plan-card mortgage-plan-card--traditional">
      <div className="mortgage-plan-card__header"><span className="section-dot" aria-hidden="true" /><div><p>TRADITIONAL</p><h3>傳統型房貸</h3></div></div>
      <button type="button" className="apply-suggestion" onClick={onApplySuggestion}>重新套用建議金額</button>
      <div className="mortgage-plan-card__fields">
        <FormField id="traditional-amount" label="貸款金額" unit="萬" inputMode="decimal" value={data.traditionalAmount} onChange={(value) => setField('traditionalAmount', value)} error={errors.traditionalAmount} inputRef={refs.traditionalAmount} />
        <FormField id="traditional-rate" label="年利率" unit="%" inputMode="decimal" value={data.traditionalRate} onChange={(value) => setField('traditionalRate', value)} error={errors.traditionalRate} inputRef={refs.traditionalRate} />
        <LoanYearSelector value={data.traditionalYears || '30'} customValue={data.traditionalCustomYears} onChange={(value) => setField('traditionalYears', value)} onCustomChange={(value) => setField('traditionalCustomYears', value)} error={errors.traditionalYears} groupRef={refs.traditionalYears} />
        <MortgageGracePeriodSelector value={data.traditionalGrace || '0'} customValue={data.traditionalCustomGrace} onChange={(value) => setField('traditionalGrace', value)} onCustomChange={(value) => setField('traditionalCustomGrace', value)} error={errors.traditionalGrace} groupRef={refs.traditionalGrace} />
      </div>
    </article>
  )
}

export default TraditionalMortgageForm
