function calculateAmortizedPayment(principal, monthlyRate, months) {
  if (monthlyRate === 0) return principal / months
  const growth = (1 + monthlyRate) ** months
  return principal * monthlyRate * growth / (growth - 1)
}

export function calculatePersonalLoan({ principal, annualRate, months, gracePeriodMonths = 0, fees = 0 }) {
  const monthlyRate = annualRate / 100 / 12
  const amortizationMonths = months - gracePeriodMonths
  const interestOnlyPayment = principal * monthlyRate
  const monthlyPaymentAfterGrace = calculateAmortizedPayment(principal, monthlyRate, amortizationMonths)

  let remainingBalance = principal
  let cumulativeInterest = 0
  const schedule = []

  for (let period = 1; period <= months; period += 1) {
    const isGracePeriod = period <= gracePeriodMonths
    const interest = monthlyRate > 0 ? remainingBalance * monthlyRate : 0
    const isLastPeriod = period === months
    const principalPaid = isGracePeriod
      ? 0
      : isLastPeriod
        ? remainingBalance
        : Math.min(monthlyPaymentAfterGrace - interest, remainingBalance)
    const payment = principalPaid + interest

    if (!isGracePeriod) {
      remainingBalance = isLastPeriod ? 0 : Math.max(0, remainingBalance - principalPaid)
    }
    cumulativeInterest += interest
    schedule.push({ period, principalPaid, interest, payment, remainingBalance, cumulativeInterest })
  }

  const totalInterest = schedule.reduce((sum, row) => sum + row.interest, 0)
  const totalRepayment = principal + totalInterest

  return {
    principal,
    interestOnlyPayment,
    monthlyPayment: monthlyPaymentAfterGrace,
    monthlyPaymentAfterGrace,
    totalInterest,
    totalRepayment,
    fees,
    totalCost: totalRepayment + fees,
    schedule,
  }
}
