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
  if (
    !Number.isFinite(homePrice) ||
    !Number.isFinite(downPayment) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(loanTermYears) ||
    homePrice <= 0 ||
    loanTermYears <= 0 ||
    annualRate < 0
  ) {
    return {
      monthlyPayment: 0,
      totalPayment: 0,
      totalInterest: 0,
      monthlyPrincipalAndInterest: 0,
      monthlyTax: 0,
      monthlyInsurance: 0,
    };
  }

  const principal = Math.max(0, homePrice - Math.max(0, downPayment));
  const monthlyRate = annualRate / 100 / 12;
  const n = loanTermYears * 12;

  let monthlyPrincipalAndInterest: number;
  if (principal === 0) {
    monthlyPrincipalAndInterest = 0;
  } else if (monthlyRate === 0) {
    monthlyPrincipalAndInterest = principal / n;
  } else {
    monthlyPrincipalAndInterest =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, n))) /
      (Math.pow(1 + monthlyRate, n) - 1);
  }

  const monthlyTax = Number.isFinite(annualTax) ? Math.max(0, annualTax) / 12 : 0;
  const monthlyInsurance = Number.isFinite(annualInsurance) ? Math.max(0, annualInsurance) / 12 : 0;
  const monthlyPayment = monthlyPrincipalAndInterest + monthlyTax + monthlyInsurance;
  const totalPayment = monthlyPayment * n;
  const totalInterest = Math.max(0, monthlyPrincipalAndInterest * n - principal);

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
  if (
    !Number.isFinite(loanAmount) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(loanTermYears) ||
    loanAmount <= 0 ||
    loanTermYears <= 0 ||
    annualRate < 0
  ) {
    return { monthlyPayment: 0, totalPayment: 0, totalInterest: 0 };
  }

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
  const totalInterest = Math.max(0, totalPayment - loanAmount);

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
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(years) ||
    !Number.isFinite(monthlyContribution) ||
    principal < 0 ||
    annualRate < 0 ||
    years <= 0 ||
    monthlyContribution < 0
  ) {
    return {
      futureValue: 0,
      totalContributions: 0,
      totalInterestEarned: 0,
      initialInvestment: 0,
    };
  }

  const r = annualRate / 100;
  const n = compoundingFrequency;

  const fvPrincipal = principal * Math.pow(1 + r / n, n * years);

  let fvContributions = 0;
  if (monthlyContribution > 0) {
    const periodicRate = r / n;
    const totalPeriods = n * years;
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
  const totalInterestEarned = Math.max(0, futureValue - totalContributions);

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
  if (
    !Number.isFinite(initialDeposit) ||
    !Number.isFinite(monthlyDeposit) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(years) ||
    initialDeposit < 0 ||
    monthlyDeposit < 0 ||
    annualRate < 0 ||
    years <= 0
  ) {
    return { futureValue: 0, totalDeposited: 0, interestEarned: 0 };
  }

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
  const interestEarned = Math.max(0, futureValue - totalDeposited);

  return { futureValue, totalDeposited, interestEarned };
}
