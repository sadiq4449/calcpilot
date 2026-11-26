'use client';

import { useState } from 'react';
import { RotateCcw, Home, DollarSign, Percent } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateMortgage, type MortgageResult } from '@/lib/calculations/finance';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils';

type DownPaymentMode = 'dollar' | 'percent';

const LOAN_TERMS = [10, 15, 20, 25, 30] as const;

const DEFAULTS = {
  homePrice: '400000',
  downPayment: '20',
  downPaymentMode: 'percent' as DownPaymentMode,
  interestRate: '6.5',
  loanTerm: '30',
  annualTax: '4800',
  annualInsurance: '1500',
};

const EXAMPLES = [
  {
    title: 'First-Time Homebuyer (30-Year Fixed)',
    description: '$350,000 home with 10% down at 6.50% interest',
    homePrice: '350000',
    downPayment: '10',
    downPaymentMode: 'percent' as DownPaymentMode,
    interestRate: '6.5',
    loanTerm: '30',
    annualTax: '4200',
    annualInsurance: '1400',
  },
  {
    title: '15-Year Fast Payoff ($500k Home)',
    description: '$500,000 home with $100,000 down at 5.75% interest',
    homePrice: '500000',
    downPayment: '100000',
    downPaymentMode: 'dollar' as DownPaymentMode,
    interestRate: '5.75',
    loanTerm: '15',
    annualTax: '6000',
    annualInsurance: '1800',
  },
];

const FAQS = [
  {
    question: 'How is mortgage calculated?',
    answer:
      'Your monthly principal and interest payment is calculated using the standard amortization formula: M = P × [r(1 + r)^n] / [(1 + r)^n − 1], where P is the loan principal (home price minus down payment), r is the monthly interest rate (annual rate divided by 12), and n is the total number of monthly payments (loan term in years multiplied by 12). Monthly property taxes and homeowners insurance are then added to estimate your full monthly housing payment.',
  },
  {
    question: 'What is a good mortgage rate?',
    answer:
      'A "good" mortgage rate depends on current market conditions, Federal Reserve policy, your credit score, down payment size, and loan term. Historically, 30-year fixed rates have ranged from around 3% to 7%+. Borrowers with credit scores of 740 or higher and at least 20% down typically qualify for the most competitive rates, and shorter loan terms (such as 15-year fixed) generally offer lower rates than 30-year loans.',
  },
  {
    question: 'How much house can I afford?',
    answer:
      'A common guideline is the 28/36 rule: your total monthly housing payment (principal, interest, taxes, and insurance) should not exceed 28% of your gross monthly income, and your total monthly debt payments (including mortgage, auto loans, student loans, and credit cards) should stay under 36% of gross monthly income. Also factor in closing costs, maintenance, and an emergency fund.',
  },
  {
    question: 'What is PMI?',
    answer:
      'PMI stands for Private Mortgage Insurance. Lenders typically require PMI on conventional loans when your down payment is less than 20% of the home purchase price. PMI protects the lender—not the borrower—against default and usually costs between 0.3% and 1.5% of the loan amount per year. Once your loan-to-value (LTV) ratio reaches 80% (or 78% automatically), you can generally request to cancel PMI.',
  },
];

interface ComputedSnapshot {
  homePrice: number;
  downPaymentDollar: number;
  downPaymentPercent: number;
  principal: number;
  annualRate: number;
  loanTerm: number;
  annualTax: number;
  annualInsurance: number;
  result: MortgageResult;
}

function computeSnapshot(
  homePriceStr: string,
  downPaymentStr: string,
  mode: DownPaymentMode,
  rateStr: string,
  termStr: string,
  taxStr: string,
  insuranceStr: string
): { snapshot?: ComputedSnapshot; error?: string } {
  const homePrice = Number(homePriceStr);
  const rawDown = downPaymentStr.trim() === '' ? 0 : Number(downPaymentStr);
  const annualRate = Number(rateStr);
  const loanTerm = Number(termStr);
  const annualTax = taxStr.trim() === '' ? 0 : Number(taxStr);
  const annualInsurance = insuranceStr.trim() === '' ? 0 : Number(insuranceStr);

  if (!Number.isFinite(homePrice) || homePrice <= 0) {
    return { error: 'Please enter a valid home price greater than $0.' };
  }
  if (!Number.isFinite(rawDown) || rawDown < 0) {
    return { error: 'Down payment cannot be negative.' };
  }

  const downPaymentDollar =
    mode === 'percent' ? (homePrice * rawDown) / 100 : rawDown;
  const downPaymentPercent =
    mode === 'percent' ? rawDown : (rawDown / homePrice) * 100;

  if (downPaymentDollar >= homePrice) {
    return {
      error:
        mode === 'percent'
          ? 'Down payment percentage must be less than 100%.'
          : 'Down payment must be less than the home price.',
    };
  }
  if (!Number.isFinite(annualRate) || annualRate < 0 || annualRate > 100) {
    return { error: 'Please enter an interest rate between 0% and 100%.' };
  }
  if (!LOAN_TERMS.includes(loanTerm as (typeof LOAN_TERMS)[number])) {
    return { error: 'Please select a valid loan term.' };
  }
  if (!Number.isFinite(annualTax) || annualTax < 0) {
    return { error: 'Annual property tax cannot be negative.' };
  }
  if (!Number.isFinite(annualInsurance) || annualInsurance < 0) {
    return { error: 'Annual homeowners insurance cannot be negative.' };
  }

  const result = calculateMortgage(
    homePrice,
    downPaymentDollar,
    annualRate,
    loanTerm,
    annualTax,
    annualInsurance
  );

  return {
    snapshot: {
      homePrice,
      downPaymentDollar,
      downPaymentPercent,
      principal: homePrice - downPaymentDollar,
      annualRate,
      loanTerm,
      annualTax,
      annualInsurance,
      result,
    },
  };
}

export default function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(DEFAULTS.homePrice);
  const [downPayment, setDownPayment] = useState(DEFAULTS.downPayment);
  const [downPaymentMode, setDownPaymentMode] = useState<DownPaymentMode>(
    DEFAULTS.downPaymentMode
  );
  const [interestRate, setInterestRate] = useState(DEFAULTS.interestRate);
  const [loanTerm, setLoanTerm] = useState(DEFAULTS.loanTerm);
  const [annualTax, setAnnualTax] = useState(DEFAULTS.annualTax);
  const [annualInsurance, setAnnualInsurance] = useState(DEFAULTS.annualInsurance);
  const [error, setError] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<ComputedSnapshot | null>(() => {
    const initial = computeSnapshot(
      DEFAULTS.homePrice,
      DEFAULTS.downPayment,
      DEFAULTS.downPaymentMode,
      DEFAULTS.interestRate,
      DEFAULTS.loanTerm,
      DEFAULTS.annualTax,
      DEFAULTS.annualInsurance
    );
    return initial.snapshot ?? null;
  });

  const handleModeChange = (nextMode: DownPaymentMode) => {
    if (nextMode === downPaymentMode) return;
    const price = Number(homePrice);
    const currentVal = Number(downPayment);
    if (Number.isFinite(price) && price > 0 && Number.isFinite(currentVal) && currentVal >= 0) {
      if (nextMode === 'percent') {
        const pct = (currentVal / price) * 100;
        setDownPayment(Number(pct.toFixed(2)).toString());
      } else {
        const dollars = (price * currentVal) / 100;
        setDownPayment(Math.round(dollars).toString());
      }
    }
    setDownPaymentMode(nextMode);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    const outcome = computeSnapshot(
      homePrice,
      downPayment,
      downPaymentMode,
      interestRate,
      loanTerm,
      annualTax,
      annualInsurance
    );
    if (outcome.error) {
      setError(outcome.error);
      return;
    }
    setError(null);
    setSnapshot(outcome.snapshot ?? null);
  };

  const handleReset = () => {
    setHomePrice(DEFAULTS.homePrice);
    setDownPayment(DEFAULTS.downPayment);
    setDownPaymentMode(DEFAULTS.downPaymentMode);
    setInterestRate(DEFAULTS.interestRate);
    setLoanTerm(DEFAULTS.loanTerm);
    setAnnualTax(DEFAULTS.annualTax);
    setAnnualInsurance(DEFAULTS.annualInsurance);
    setError(null);
    const resetResult = computeSnapshot(
      DEFAULTS.homePrice,
      DEFAULTS.downPayment,
      DEFAULTS.downPaymentMode,
      DEFAULTS.interestRate,
      DEFAULTS.loanTerm,
      DEFAULTS.annualTax,
      DEFAULTS.annualInsurance
    );
    setSnapshot(resetResult.snapshot ?? null);
  };

  const loadExample = (example: (typeof EXAMPLES)[number]) => {
    setHomePrice(example.homePrice);
    setDownPayment(example.downPayment);
    setDownPaymentMode(example.downPaymentMode);
    setInterestRate(example.interestRate);
    setLoanTerm(example.loanTerm);
    setAnnualTax(example.annualTax);
    setAnnualInsurance(example.annualInsurance);
    setError(null);
    const outcome = computeSnapshot(
      example.homePrice,
      example.downPayment,
      example.downPaymentMode,
      example.interestRate,
      example.loanTerm,
      example.annualTax,
      example.annualInsurance
    );
    setSnapshot(outcome.snapshot ?? null);
  };

  const numericPrice = Number(homePrice);
  const numericDown = Number(downPayment);
  const downPaymentPreview =
    Number.isFinite(numericPrice) &&
    numericPrice > 0 &&
    Number.isFinite(numericDown) &&
    numericDown >= 0
      ? downPaymentMode === 'percent'
        ? `${formatCurrency((numericPrice * numericDown) / 100)} down`
        : `${formatPercent((numericDown / numericPrice) * 100)} of home price`
      : null;

  const steps = snapshot
    ? (() => {
        const monthlyRate = snapshot.annualRate / 100 / 12;
        const totalPayments = snapshot.loanTerm * 12;
        const compoundFactor = Math.pow(1 + monthlyRate, totalPayments);
        const formulaText =
          monthlyRate === 0
            ? `${formatCurrency(snapshot.principal)} / ${totalPayments} = ${formatCurrency(
                snapshot.result.monthlyPrincipalAndInterest
              )}`
            : `M = P × [r(1 + r)^n] / [(1 + r)^n − 1] = ${formatCurrency(
                snapshot.principal
              )} × [${formatNumber(monthlyRate, 6)} × ${formatNumber(
                compoundFactor,
                4
              )}] / [${formatNumber(compoundFactor - 1, 4)}] = ${formatCurrency(
                snapshot.result.monthlyPrincipalAndInterest
              )}`;

        return [
          {
            label: 'Calculate Loan Principal (P)',
            value: `${formatCurrency(snapshot.homePrice)} − ${formatCurrency(
              snapshot.downPaymentDollar
            )} = ${formatCurrency(snapshot.principal)}`,
          },
          {
            label: 'Find Monthly Interest Rate (r)',
            value: `${formatPercent(snapshot.annualRate)} ÷ 12 = ${formatNumber(
              monthlyRate,
              6
            )} (${formatPercent(snapshot.annualRate / 12, 4)} per month)`,
          },
          {
            label: 'Determine Number of Payments (n)',
            value: `${snapshot.loanTerm} years × 12 months/year = ${totalPayments} monthly payments`,
          },
          {
            label: 'Apply Mortgage Formula for Principal & Interest (M)',
            value: formulaText,
          },
          {
            label: 'Add Monthly Taxes & Insurance',
            value: `${formatCurrency(snapshot.annualTax)} ÷ 12 (${formatCurrency(
              snapshot.result.monthlyTax
            )}) + ${formatCurrency(snapshot.annualInsurance)} ÷ 12 (${formatCurrency(
              snapshot.result.monthlyInsurance
            )}) = ${formatCurrency(
              snapshot.result.monthlyTax + snapshot.result.monthlyInsurance
            )}/mo`,
          },
          {
            label: 'Total Estimated Monthly Payment',
            value: `${formatCurrency(
              snapshot.result.monthlyPrincipalAndInterest
            )} + ${formatCurrency(snapshot.result.monthlyTax)} + ${formatCurrency(
              snapshot.result.monthlyInsurance
            )} = ${formatCurrency(snapshot.result.monthlyPayment)}`,
          },
        ];
      })()
    : [];

  const piShare =
    snapshot && snapshot.result.monthlyPayment > 0
      ? (snapshot.result.monthlyPrincipalAndInterest / snapshot.result.monthlyPayment) * 100
      : 0;
  const taxShare =
    snapshot && snapshot.result.monthlyPayment > 0
      ? (snapshot.result.monthlyTax / snapshot.result.monthlyPayment) * 100
      : 0;
  const insShare =
    snapshot && snapshot.result.monthlyPayment > 0
      ? (snapshot.result.monthlyInsurance / snapshot.result.monthlyPayment) * 100
      : 0;

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#edf0f3] rounded-xl shadow-sm p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Input Form */}
          <form onSubmit={handleCalculate} className="lg:col-span-6 space-y-5" noValidate>
            <div>
              <label
                htmlFor="home-price"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Home Price ($)
              </label>
              <input
                id="home-price"
                type="number"
                min="0"
                step="1000"
                value={homePrice}
                onChange={(e) => setHomePrice(e.target.value)}
                placeholder="400000"
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="down-payment"
                  className="block text-sm font-medium text-[#232a34]"
                >
                  Down Payment ({downPaymentMode === 'dollar' ? '$' : '%'})
                </label>
                <div
                  className="inline-flex rounded-lg border border-[#e8ebef] p-0.5 bg-[#f8fafb]"
                  role="group"
                  aria-label="Down payment unit"
                >
                  <button
                    type="button"
                    onClick={() => handleModeChange('dollar')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors flex items-center gap-1 ${
                      downPaymentMode === 'dollar'
                        ? 'bg-[#076a50] text-white'
                        : 'text-[#455363] hover:text-[#232a34]'
                    }`}
                  >
                    <DollarSign className="w-3 h-3" />
                    USD
                  </button>
                  <button
                    type="button"
                    onClick={() => handleModeChange('percent')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors flex items-center gap-1 ${
                      downPaymentMode === 'percent'
                        ? 'bg-[#076a50] text-white'
                        : 'text-[#455363] hover:text-[#232a34]'
                    }`}
                  >
                    <Percent className="w-3 h-3" />
                    Percent
                  </button>
                </div>
              </div>
              <input
                id="down-payment"
                type="number"
                min="0"
                step={downPaymentMode === 'percent' ? '0.5' : '1000'}
                value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
                placeholder={downPaymentMode === 'percent' ? '20' : '80000'}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
              {downPaymentPreview && (
                <p className="mt-1 text-xs text-[#64707e]">{downPaymentPreview}</p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="interest-rate"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Interest Rate (%)
                </label>
                <input
                  id="interest-rate"
                  type="number"
                  min="0"
                  max="100"
                  step="0.01"
                  value={interestRate}
                  onChange={(e) => setInterestRate(e.target.value)}
                  placeholder="6.5"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="loan-term"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Loan Term (Years)
                </label>
                <select
                  id="loan-term"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                >
                  {LOAN_TERMS.map((term) => (
                    <option key={term} value={term.toString()}>
                      {term} Years
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="annual-tax"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Annual Property Tax ($)
                </label>
                <input
                  id="annual-tax"
                  type="number"
                  min="0"
                  step="100"
                  value={annualTax}
                  onChange={(e) => setAnnualTax(e.target.value)}
                  placeholder="4800"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="annual-insurance"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Annual Insurance ($)
                </label>
                <input
                  id="annual-insurance"
                  type="number"
                  min="0"
                  step="50"
                  value={annualInsurance}
                  onChange={(e) => setAnnualInsurance(e.target.value)}
                  placeholder="1500"
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <button
                type="submit"
                className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
              >
                Calculate Mortgage
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 border border-[#e8ebef] text-[#232a34] font-semibold rounded-lg hover:bg-[#f8fafb] transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </form>

          {/* Results Panel */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-xl p-6">
            {snapshot ? (
              <div className="space-y-6">
                <div className="text-center pb-5 border-b border-slate-200">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#076a50] bg-blue-100 px-3 py-1 rounded-full mb-3">
                    <Home className="w-3.5 h-3.5" />
                    Estimated Monthly Payment
                  </div>
                  <div className="text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight">
                    {formatCurrency(snapshot.result.monthlyPayment)}
                  </div>
                  <p className="text-xs text-[#64707e] mt-2">
                    {snapshot.loanTerm}-year fixed at {formatPercent(snapshot.annualRate)} • Loan
                    amount {formatCurrency(snapshot.principal)}
                  </p>
                </div>

                {/* Monthly Payment Breakdown */}
                <div>
                  <h2 className="text-sm font-semibold text-[#232a34] mb-3">
                    Monthly Payment Breakdown
                  </h2>

                  {/* Visual proportion bar */}
                  <div className="w-full h-3 rounded-full overflow-hidden flex bg-gray-200 mb-4">
                    <div
                      className="bg-[#076a50] h-full"
                      style={{ width: `${piShare}%` }}
                      title={`Principal & Interest: ${formatCurrency(
                        snapshot.result.monthlyPrincipalAndInterest
                      )}`}
                    />
                    <div
                      className="bg-indigo-400 h-full"
                      style={{ width: `${taxShare}%` }}
                      title={`Property Tax: ${formatCurrency(snapshot.result.monthlyTax)}`}
                    />
                    <div
                      className="bg-sky-300 h-full"
                      style={{ width: `${insShare}%` }}
                      title={`Home Insurance: ${formatCurrency(
                        snapshot.result.monthlyInsurance
                      )}`}
                    />
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[#232a34]">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#076a50]" />
                        Principal &amp; Interest
                      </span>
                      <span className="font-semibold text-[#232a34]">
                        {formatCurrency(snapshot.result.monthlyPrincipalAndInterest)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[#232a34]">
                        <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                        Property Tax
                      </span>
                      <span className="font-semibold text-[#232a34]">
                        {formatCurrency(snapshot.result.monthlyTax)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[#232a34]">
                        <span className="w-2.5 h-2.5 rounded-full bg-sky-300" />
                        Home Insurance
                      </span>
                      <span className="font-semibold text-[#232a34]">
                        {formatCurrency(snapshot.result.monthlyInsurance)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Loan Lifetime Totals */}
                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg border border-[#edf0f3] p-3.5">
                    <div className="text-xs text-[#64707e] mb-1">
                      Total Payment ({snapshot.loanTerm * 12} mo)
                    </div>
                    <div className="text-lg font-bold text-slate-900">
                      {formatCurrency(snapshot.result.totalPayment)}
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-[#edf0f3] p-3.5">
                    <div className="text-xs text-[#64707e] mb-1">Total Interest Paid</div>
                    <div className="text-lg font-bold text-[#076a50]">
                      {formatCurrency(snapshot.result.totalInterest)}
                    </div>
                  </div>
                </div>

                {snapshot.downPaymentPercent < 20 && (
                  <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-lg p-3">
                    Note: With a {formatPercent(snapshot.downPaymentPercent, 1)} down payment
                    (under 20%), conventional lenders usually require Private Mortgage Insurance
                    (PMI), which is not included in the estimate above.
                  </p>
                )}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-center text-sm text-[#64707e] py-12">
                Enter your mortgage details and click Calculate Mortgage to view your payment
                breakdown.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Example Calculations */}
      <section className="bg-white border border-[#edf0f3] rounded-xl p-6">
        <h2 className="text-lg font-bold text-[#232a34] mb-1">Example Calculations</h2>
        <p className="text-sm text-[#455363] mb-4">
          Click an example below to load those numbers into the mortgage calculator.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXAMPLES.map((example) => {
            const outcome = computeSnapshot(
              example.homePrice,
              example.downPayment,
              example.downPaymentMode,
              example.interestRate,
              example.loanTerm,
              example.annualTax,
              example.annualInsurance
            );
            const res = outcome.snapshot?.result;
            return (
              <button
                key={example.title}
                type="button"
                onClick={() => loadExample(example)}
                className="text-left p-4 rounded-lg border border-[#edf0f3] hover:border-blue-400 hover:bg-[#e7eeea]/40 transition-all"
              >
                <div className="font-semibold text-[#232a34] text-sm mb-1">{example.title}</div>
                <div className="text-xs text-[#455363] mb-3">{example.description}</div>
                {res && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <span className="font-semibold text-[#076a50]">
                      Monthly: {formatCurrency(res.monthlyPayment)}
                    </span>
                    <span className="text-[#455363]">
                      P&amp;I: {formatCurrency(res.monthlyPrincipalAndInterest)}
                    </span>
                    <span className="text-[#455363]">
                      Total Interest: {formatCurrency(res.totalInterest)}
                    </span>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Step-by-Step Explanation */}
      <StepExplanation
        title="How Your Monthly Mortgage Payment Is Calculated"
        steps={steps}
      />

      {/* FAQ Section */}
      <FAQSection faqs={FAQS} />
    </div>
  );
}
