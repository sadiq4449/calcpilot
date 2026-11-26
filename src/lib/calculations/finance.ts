// ── Mortgage Calculator ──

export interface MortgageResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
  monthlyPrincipalAndInterest: number;
  monthlyTax: number;
  monthlyInsurance: number;
}

export function calculateMortgage(
  homePrice: number,
  downPayment: number,
  annualRate: number,
  loanTermYears: number,
  annualTax = 0,
  annualInsurance = 0
): MortgageResult {
  const principal = homePrice - downPayment;
  const monthlyRate = annualRate / 100 / 12;
  const n = loanTermYears * 12;

  let monthlyPrincipalAndInterest: number;
  if (monthlyRate === 0) {
    monthlyPrincipalAndInterest = principal / n;
  } else {
    monthlyPrincipalAndInterest =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
      (Math.pow(1 + monthlyRate, n) - 1);
  }

  const monthlyTax = annualTax / 12;
  const monthlyInsurance = annualInsurance / 12;
  const monthlyPayment = monthlyPrincipalAndInterest + monthlyTax + monthlyInsurance;
  const totalPayment = monthlyPayment * n;
  const totalInterest = monthlyPrincipalAndInterest * n - principal;

  return {
    monthlyPayment,
    totalPayment,
    totalInterest,
    monthlyPrincipalAndInterest,
    monthlyTax,
    monthlyInsurance,
  };
}

// ── Loan Payment Calculator ──

export interface LoanResult {
  monthlyPayment: number;
  totalPayment: number;
  totalInterest: number;
}

export function calculateLoanPayment(
  loanAmount: number,
  annualRate: number,
  loanTermYears: number
): LoanResult {
  const monthlyRate = annualRate / 100 / 12;
  const n = loanTermYears * 12;

  let monthlyPayment: number;
  if (monthlyRate === 0) {
    monthlyPayment = loanAmount / n;
  } else {
    monthlyPayment =
      (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
      (Math.pow(1 + monthlyRate, n) - 1);
  }

  const totalPayment = monthlyPayment * n;
  const totalInterest = totalPayment - loanAmount;

  return { monthlyPayment, totalPayment, totalInterest };
}

// ── Compound Interest Calculator ──

export type CompoundingFrequency = 1 | 2 | 4 | 12 | 365;

export interface CompoundInterestResult {
  futureValue: number;
  totalContributions: number;
  totalInterestEarned: number;
  initialInvestment: number;
}

export function calculateCompoundInterest(
  principal: number,
  annualRate: number,
  years: number,
  compoundingFrequency: CompoundingFrequency,
  monthlyContribution = 0
): CompoundInterestResult {
  const r = annualRate / 100;
  const n = compoundingFrequency;

  // FV of principal
  const fvPrincipal = principal * Math.pow(1 + r / n, n * years);

  // FV of annuity (monthly contributions)
  let fvContributions = 0;
  if (monthlyContribution > 0) {
    const periodicRate = r / n;
    const totalPeriods = n * years;
    // Convert monthly contribution to per-period contribution
    const contributionPerPeriod = monthlyContribution * (12 / n);
    if (periodicRate > 0) {
      fvContributions =
        contributionPerPeriod *
        ((Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate);
    } else {
      fvContributions = contributionPerPeriod * totalPeriods;
    }
  }

  const futureValue = fvPrincipal + fvContributions;
  const totalContributions = principal + monthlyContribution * 12 * years;
  const totalInterestEarned = futureValue - totalContributions;

  return {
    futureValue,
    totalContributions,
    totalInterestEarned,
    initialInvestment: principal,
  };
}

// ── Savings Calculator ──

export interface SavingsResult {
  futureValue: number;
  totalDeposited: number;
  interestEarned: number;
}

export function calculateSavings(
  initialDeposit: number,
  monthlyDeposit: number,
  annualRate: number,
  years: number
): SavingsResult {
  const monthlyRate = annualRate / 100 / 12;
  const months = years * 12;

  let futureValue: number;
  if (monthlyRate === 0) {
    futureValue = initialDeposit + monthlyDeposit * months;
  } else {
    const fvInitial = initialDeposit * Math.pow(1 + monthlyRate, months);
    const fvDeposits =
      monthlyDeposit *
      ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
    futureValue = fvInitial + fvDeposits;
  }

  const totalDeposited = initialDeposit + monthlyDeposit * months;
  const interestEarned = futureValue - totalDeposited;

  return { futureValue, totalDeposited, interestEarned };
}
