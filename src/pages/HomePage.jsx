import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import LoanTypeSelector from '../components/LoanTypeSelector.jsx'
import EmptyState from '../components/EmptyState.jsx'
import PersonalLoanForm from '../components/PersonalLoanForm.jsx'
import MortgageForm from '../components/MortgageForm.jsx'

const validTypes = ['personal-loan', 'mortgage']

function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const queryType = searchParams.get('type')
  const selectedType = validTypes.includes(queryType) ? queryType : ''
  const contentRef = useRef(null)
  const hasInteracted = useRef(false)

  const [personalData, setPersonalData] = useState({})
  const [mortgageData, setMortgageData] = useState({})

  useEffect(() => {
    if (hasInteracted.current && selectedType && contentRef.current) {
      window.setTimeout(() => {
        contentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 90)
    }
  }, [selectedType])

  const selectType = (type) => {
    hasInteracted.current = true
    setSearchParams({ type })
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero__inner">
          <a className="back-link" href="https://kiddd1995.github.io/mobile-office/#/calculators">
            <span aria-hidden="true">←</span> 返回各類計算機
          </a>
          <div className="hero__title-row">
            <span className="hero__tool-icon" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
            <div>
              <p className="hero__overline">FINANCIAL TOOLS</p>
              <h1>貸款試算工具</h1>
              <p className="hero__subtitle">快速試算信貸、房貸與資金規劃方案</p>
            </div>
          </div>
        </div>
      </header>

      <div className="workspace">
        <LoanTypeSelector selectedType={selectedType} onSelect={selectType} />

        <div ref={contentRef} className="mode-content" key={selectedType || 'empty'}>
          {!selectedType && <EmptyState />}
          {selectedType === 'personal-loan' && (
            <PersonalLoanForm
              data={personalData}
              onDataChange={setPersonalData}
            />
          )}
          {selectedType === 'mortgage' && (
            <MortgageForm data={mortgageData} onDataChange={setMortgageData} />
          )}
        </div>
      </div>

      <footer>
        <p>貸款規劃計算機</p>
        <span>試算結果僅供規劃參考</span>
      </footer>
    </main>
  )
}

export default HomePage
