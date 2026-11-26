'use client';

import { useState, type FormEvent } from 'react';
import { RotateCcw, Banknote, AlertCircle } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateLoanPayment, type LoanResult } from '@/lib/calculations/finance';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils';

interface LoanCalculationState extends LoanResult {
  loanAmount: number;
  annualRate: number;
  loanTermYears: number;
  totalMonths: number;
}

interface ExampleCase {
  title: string;
  description: string;
  loanAmount: string;
  annualRate: string;
  loanTermYears: string;
  preview: string;
}

const EXAMPLES: ExampleCase[] = [
  {
    title: 'Auto Loan',
    description: '$25,000 borrowed at 6.5% APR for 5 years',
    loanAmount: '25000',
    annualRate: '6.5',
    loanTermYears: '5',
    preview: '$489.15 / month',
  },
  {
    title: 'Personal Loan',
    description: '$10,000 borrowed at 9% APR for 3 years',
    loanAmount: '10000',
    annualRate: '9',
    loanTermYears: '3',
    preview: '$318.00 / month',
  },
];

const FAQS = [
  {
    question: 'How are loan payments calculated?',
    answer:
      'Fixed monthly loan payments are calculated using the standard amortization formula: M = P × [r(1 + r)^n] / [(1 + r)^n − 1], where P is the loan principal, r is the monthly interest rate (annual rate divided by 12 and 100), and n is the total number of monthly payments (loan term in years multiplied by 12). If the interest rate is 0%, the monthly payment is simply the principal divided by n.',
  },
  {
    question: 'What affects my monthly payment?',
    answer:
      'Three main factors determine your monthly payment: the loan amount (principal), the annual interest rate (APR), and the loan term. A larger principal or higher interest rate increases your monthly payment, while a longer loan term lowers your monthly payment at the cost of paying more total interest over the life of the loan.',
  },
  {
    question: 'Should I pay extra on my loan?',
    answer:
      'Paying extra toward your principal reduces your remaining balance faster, which cuts down future interest charges and shortens your payoff timeline. Before making extra payments, check that your lender does not charge prepayment penalties and confirm that extra funds are applied directly to the principal rather than advancing future due dates.',
  },
  {
    question: 'Fixed vs variable rate?',
    answer:
      'A fixed interest rate stays the same for the entire loan term, giving you predictable monthly payments and protection if market rates rise. A variable rate starts at an initial rate that can adjust periodically based on a benchmark index—it may offer a lower starting payment, but your monthly cost can increase over time.',
  },
];

export default function LoanPaymentCalculator() {
  const [loanAmount, setLoanAmount] = useState('');
  const [annualRate, setAnnualRate] = useState('');
  const [loanTermYears, setLoanTermYears] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LoanCalculationState | null>(null);

  const runCalculation = (amountStr: string, rateStr: string, termStr: string) => {
    const trimmedAmount = amountStr.trim();
    const trimmedRate = rateStr.trim();
    const trimmedTerm = termStr.trim();

    if (trimmedAmount === '' || trimmedRate === '' || trimmedTerm === '') {
      setError('Please enter the loan amount, annual interest rate, and loan term.');
      setResult(null);
      return;
    }

    const amountNum = Number(trimmedAmount);
    const rateNum = Number(trimmedRate);
    const termNum = Number(trimmedTerm);

    if (!Number.isFinite(amountNum) || !Number.isFinite(rateNum) || !Number.isFinite(termNum)) {
      setError('Please enter valid numeric values for all fields.');
      setResult(null);
      return;
    }

    if (amountNum <= 0) {
      setError('Loan amount must be greater than $0.');
      setResult(null);
      return;
    }

    if (rateNum < 0) {
      setError('Annual interest rate cannot be negative.');
      setResult(null);
      return;
    }

    if (termNum <= 0) {
      setError('Loan term must be greater than 0 years.');
      setResult(null);
      return;
    }

    const calculated = calculateLoanPayment(amountNum, rateNum, termNum);
    setError(null);
    setResult({
      ...calculated,
      loanAmount: amountNum,
      annualRate: rateNum,
      loanTermYears: termNum,
      totalMonths: Math.round(termNum * 12),
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation(loanAmount, annualRate, loanTermYears);
  };

  const handleReset = () => {
    setLoanAmount('');
    setAnnualRate('');
    setLoanTermYears('');
    setError(null);
    setResult(null);
  };

  const handleExampleClick = (example: ExampleCase) => {
    setLoanAmount(example.loanAmount);
    setAnnualRate(example.annualRate);
    setLoanTermYears(example.loanTermYears);
    runCalculation(example.loanAmount, example.annualRate, example.loanTermYears);
  };

  const explanationSteps = result
    ? [
        {
          label: 'Convert annual rate to monthly rate',
          value: `${formatPercent(result.annualRate)} ÷ 12 ÷ 100 = ${formatNumber(
            result.annualRate / 100 / 12,
            6
          )} per month`,
        },
        {
          label: 'Determine total number of monthly payments',
          value: `${formatNumber(result.loanTermYears, result.loanTermYears % 1 === 0 ? 0 : 2)} years × 12 = ${formatNumber(
            result.loanTermYears * 12,
            0
          )} payments`,
        },
        {
          label: 'Compute monthly payment',
          value:
            result.annualRate === 0
              ? `${formatCurrency(result.loanAmount)} ÷ ${formatNumber(
                  result.loanTermYears * 12,
                  0
                )} = ${formatCurrency(result.monthlyPayment)} / month`
              : `Using M = P × [r(1 + r)^n] / [(1 + r)^n − 1] on ${formatCurrency(
                  result.loanAmount
                )} gives ${formatCurrency(result.monthlyPayment)} / month`,
        },
        {
          label: 'Calculate total payment and total interest',
          value: `Total Payment = ${formatCurrency(result.totalPayment)}; Total Interest = ${formatCurrency(
            result.totalPayment
          )} − ${formatCurrency(result.loanAmount)} = ${formatCurrency(result.totalInterest)}`,
        },
      ]
    : [
        {
          label: 'Find the monthly interest rate',
          value: 'Divide the annual interest rate (%) by 12 and by 100 (r = APR / 12 / 100).',
        },
        {
          label: 'Find the total number of payments',
          value: 'Multiply the loan term in years by 12 months (n = years × 12).',
        },
        {
          label: 'Apply the amortization formula',
          value: 'Calculate M = P × [r(1 + r)^n] / [(1 + r)^n − 1] to find your monthly payment.',
        },
        {
          label: 'Calculate total cost and interest',
          value: 'Multiply monthly payment by n for total payment, then subtract principal for total interest.',
        },
      ];

  const principalShare =
    result && result.totalPayment > 0
      ? (result.loanAmount / result.totalPayment) * 100
      : 100;
  const interestShare = result ? Math.max(0, 100 - principalShare) : 0;

  return (
    <div>
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="loan-amount" className="block text-sm font-medium text-[#232a34] mb-1.5">
                Loan Amount ($)
              </label>
              <input
                id="loan-amount"
                type="number"
                step="any"
                min="0"
                placeholder="e.g. 25000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label htmlFor="annual-rate" className="block text-sm font-medium text-[#232a34] mb-1.5">
                Annual Interest Rate (%)
              </label>
              <input
                id="annual-rate"
                type="number"
                step="any"
                min="0"
                placeholder="e.g. 6.5"
                value={annualRate}
                onChange={(e) => setAnnualRate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label htmlFor="loan-term" className="block text-sm font-medium text-[#232a34] mb-1.5">
                Loan Term (Years)
              </label>
              <input
                id="loan-term"
                type="number"
                step="any"
                min="0"
                placeholder="e.g. 5"
                value={loanTermYears}
                onChange={(e) => setLoanTermYears(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
              >
                Calculate Loan Payment
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 border border-[#e8ebef] text-[#232a34] font-semibold rounded-lg hover:bg-[#f8fafb] transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>
        </form>

        {result && (
          <div className="mt-6 pt-6 border-t border-[#edf0f3]">
            <div className="rounded-xl p-5 border bg-[#e7eeea]/70 border-blue-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64707e] mb-1">
                    Estimated Monthly Payment
                  </p>
                  <div className="flex items-center gap-2.5">
                    <Banknote className="w-7 h-7 text-[#076a50]" />
                    <span className="text-3xl font-bold text-blue-900">
                      {formatCurrency(result.monthlyPayment)}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center self-start sm:self-center px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                  {result.totalMonths} Monthly Payments
                </span>
              </div>

              <p className="mt-3 text-sm text-[#232a34]">
                For a <span className="font-semibold">{formatCurrency(result.loanAmount)}</span> loan at{' '}
                <span className="font-semibold">{formatPercent(result.annualRate)}</span> APR over{' '}
                <span className="font-semibold">
                  {formatNumber(result.loanTermYears, result.loanTermYears % 1 === 0 ? 0 : 2)} years
                </span>
                , your monthly payment is{' '}
                <span className="font-semibold">{formatCurrency(result.monthlyPayment)}</span>.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Monthly Payment</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatCurrency(result.monthlyPayment)}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Total Payment</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatCurrency(result.totalPayment)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">Principal + Interest</p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Total Interest</p>
                <p className="text-lg font-bold text-[#076a50]">
                  {formatCurrency(result.totalInterest)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  {formatPercent(interestShare)} of total cost
                </p>
              </div>
            </div>

            {/* Principal vs. Interest Breakdown Bar */}
            <div className="mt-4 p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
              <div className="flex items-center justify-between text-xs font-medium text-[#455363] mb-2">
                <span>Principal ({formatPercent(principalShare)})</span>
                <span>Interest ({formatPercent(interestShare)})</span>
              </div>
              <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden flex">
                <div
                  className="bg-[#076a50] h-full transition-all"
                  style={{ width: `${principalShare}%` }}
                />
                <div
                  className="bg-blue-300 h-full transition-all"
                  style={{ width: `${interestShare}%` }}
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Example Calculations */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-[#232a34] mb-3">Example Calculations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EXAMPLES.map((example) => (
            <button
              key={example.title}
              type="button"
              onClick={() => handleExampleClick(example)}
              className="text-left p-4 rounded-lg border border-[#edf0f3] bg-white hover:border-blue-400 hover:bg-[#e7eeea]/40 transition-all"
            >
              <div className="text-sm font-semibold text-[#232a34]">{example.title}</div>
              <div className="text-xs text-[#455363] mt-1">{example.description}</div>
              <div className="text-xs font-medium text-[#076a50] mt-2">{example.preview}</div>
            </button>
          ))}
        </div>
      </section>

      <StepExplanation steps={explanationSteps} />
      <FAQSection faqs={FAQS} />
    </div>
  );
}
