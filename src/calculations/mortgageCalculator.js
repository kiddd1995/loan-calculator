import { normalizeWanValue } from '../utils/format.js'

function amortizedPayment(principal, monthlyRate, months) {
  if (principal === 0) return 0
  if (monthlyRate === 0) return principal / months
  const growth = (1 + monthlyRate) ** months
  return principal * monthlyRate * growth / (growth - 1)
}

export function calculateSuggestedMortgageAmounts(propertyValue, existingMortgageBalance) {
  const propertyValueWan = normalizeWanValue(propertyValue / 10000)
  const existingMortgageBalanceWan = normalizeWanValue(existingMortgageBalance / 10000)
  const suggestedTotalLoanWan = normalizeWanValue(propertyValueWan * 0.7)
  const suggestedTraditionalLoanWan = existingMortgageBalanceWan
  const suggestedRevolvingLoanWan = normalizeWanValue(Math.max(suggestedTotalLoanWan - existingMortgageBalanceWan, 0))
  const suggestedTotalLoan = suggestedTotalLoanWan * 10000
  const suggestedTraditionalLoan = suggestedTraditionalLoanWan * 10000
  const suggestedRevolvingLoan = suggestedRevolvingLoanWan * 10000
  return {
    suggestedTotalLoan,
    suggestedTraditionalLoan,
    suggestedRevolvingLoan,
    balanceExceedsSuggestion: existingMortgageBalance > suggestedTotalLoan,
  }
}

export function calculateTraditionalSchedule({ principal, annualRate, totalMonths, graceMonths }) {
  const monthlyRate = annualRate / 100 / 12
  const amortizationMonths = totalMonths - graceMonths
  const gracePayment = principal * monthlyRate
  const monthlyPayment = amortizedPayment(principal, monthlyRate, amortizationMonths)
  let remainingBalance = principal
  let cumulativeInterest = 0
  const schedule = []

  for (let period = 1; period <= totalMonths; period += 1) {
    const inGrace = period <= graceMonths
    const interest = monthlyRate > 0 ? remainingBalance * monthlyRate : 0
    const isLast = period === totalMonths
    const principalPaid = inGrace ? 0 : isLast ? remainingBalance : Math.min(monthlyPayment - interest, remainingBalance)
    const payment = principalPaid + interest
    if (!inGrace) remainingBalance = isLast ? 0 : Math.max(0, remainingBalance - principalPaid)
    cumulativeInterest += interest
    schedule.push({ period, principalPaid, interest, payment, remainingBalance, cumulativeInterest })
  }

  const totalInterest = schedule.reduce((sum, row) => sum + row.interest, 0)
  return { principal, gracePayment, monthlyPayment, totalInterest, totalRepayment: principal + totalInterest, schedule }
}

export function calculateTraditionalMortgage(input) {
  return calculateTraditionalSchedule(input)
}

export function calculateRevolvingMonthlyInterest(principal, annualRate) {
  return principal * annualRate / 100 / 12
}

export function calculateMortgageSummary({ traditional, revolvingPrincipal, revolvingAnnualRate, loanYears, graceMonths }) {
  const revolvingMonthlyPayment = calculateRevolvingMonthlyInterest(revolvingPrincipal, revolvingAnnualRate)
  const revolvingAnnualInterest = revolvingMonthlyPayment * 12
  return {
    traditional,
    revolvingPrincipal,
    revolvingAnnualRate,
    revolvingMonthlyPayment,
    revolvingAnnualInterest,
    totalMonthlyPayment: traditional.monthlyPayment + revolvingMonthlyPayment,
    totalGraceMonthlyPayment: traditional.gracePayment + revolvingMonthlyPayment,
    combinedLoanAmount: traditional.principal + revolvingPrincipal,
    loanYears,
    graceMonths,
  }
}
