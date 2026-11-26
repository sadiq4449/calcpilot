'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateSavings, type SavingsResult } from '@/lib/calculations/finance';
import { formatCurrency } from '@/lib/utils';

const faqs = [
  {
    question: 'How much should I save each month?',
    answer:
      'A popular guideline is the 50/30/20 rule: allocate 50% of after-tax income to needs, 30% to wants, and 20% to savings and debt repayment.',
  },
  {
    question: 'What is a good savings interest rate?',
    answer:
      'High-yield savings accounts typically offer significantly higher APY than traditional brick-and-mortar accounts. Compare rates across FDIC- or NCUA-insured institutions.',
  },
  {
    question: 'How does compound interest help savings?',
    answer:
      'Compound interest earns interest on both your original deposits and the interest already accumulated, accelerating growth over multi-year horizons.',
  },
  {
    question: 'How much should be in an emergency fund?',
    answer:
      'Most financial planners recommend keeping 3 to 6 months of essential living expenses in an easily accessible savings account.',
  },
];

export default function SavingsCalculator() {
  const [initialDeposit, setInitialDeposit] = useState('5000');
  const [monthlyDeposit, setMonthlyDeposit] = useState('300');
  const [annualRate, setAnnualRate] = useState('4.5');
  const [years, setYears] = useState('10');
  const [error, setError] = useState('');
  const [result, setResult] = useState<SavingsResult | null>(() =>
    calculateSavings(5000, 300, 4.5, 10)
  );

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const init = parseFloat(initialDeposit);
    const monthly = parseFloat(monthlyDeposit);
    const rate = parseFloat(annualRate);
    const yrs = parseFloat(years);

    if (isNaN(init) || isNaN(monthly) || isNaN(rate) || isNaN(yrs)) {
      setError('Please enter valid numbers in all fields.');
      setResult(null);
      return;
    }
    if (init < 0 || monthly < 0 || rate < 0 || yrs <= 0) {
      setError('Deposits and rate cannot be negative, and years must be greater than 0.');
      setResult(null);
      return;
    }

    setResult(calculateSavings(init, monthly, rate, yrs));
  };

  const handleReset = () => {
    setInitialDeposit('');
    setMonthlyDeposit('');
    setAnnualRate('');
    setYears('');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm">
        <form onSubmit={handleCalculate} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="initialDeposit" className="block text-sm font-medium text-[#232a34] mb-1">
                Initial Deposit ($)
              </label>
              <input
                id="initialDeposit"
                type="number"
                step="any"
                min="0"
                value={initialDeposit}
                onChange={(e) => setInitialDeposit(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
              />
            </div>
            <div>
              <label htmlFor="monthlyDeposit" className="block text-sm font-medium text-[#232a34] mb-1">
                Monthly Deposit ($)
              </label>
              <input
                id="monthlyDeposit"
                type="number"
                step="any"
                min="0"
                value={monthlyDeposit}
                onChange={(e) => setMonthlyDeposit(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
              />
            </div>
            <div>
              <label htmlFor="annualRate" className="block text-sm font-medium text-[#232a34] mb-1">
                Annual Interest Rate (%)
              </label>
              <input
                id="annualRate"
                type="number"
                step="0.01"
                min="0"
                value={annualRate}
                onChange={(e) => setAnnualRate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
              />
            </div>
            <div>
              <label htmlFor="years" className="block text-sm font-medium text-[#232a34] mb-1">
                Time Period (Years)
              </label>
              <input
                id="years"
                type="number"
                step="1"
                min="1"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
              />
            </div>
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" role="alert">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="submit"
              className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
            >
              Calculate Savings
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

        {result && (
          <div className="mt-6 pt-6 border-t border-[#edf0f3]">
            <div className="bg-[#e7eeea] rounded-xl p-5 text-center mb-4">
              <p className="text-sm font-medium text-[#076a50] mb-1">Future Savings Balance</p>
              <p className="text-4xl font-extrabold text-[#232a34]">
                {formatCurrency(result.futureValue)}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#f8fafb] rounded-lg p-4 text-center">
                <p className="text-xs text-[#64707e] mb-1">Total Deposited</p>
                <p className="text-xl font-bold text-[#232a34]">
                  {formatCurrency(result.totalDeposited)}
                </p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-4 text-center">
                <p className="text-xs text-[#64707e] mb-1">Total Interest Earned</p>
                <p className="text-xl font-bold text-green-600">
                  {formatCurrency(result.interestEarned)}
                </p>
              </div>
            </div>

            <StepExplanation
              steps={[
                { label: 'Initial Deposit', value: formatCurrency(parseFloat(initialDeposit) || 0) },
                {
                  label: 'Total Monthly Contributions',
                  value: `${formatCurrency(parseFloat(monthlyDeposit) || 0)} × ${
                    (parseFloat(years) || 0) * 12
                  } months`,
                },
                { label: 'Total Principal Deposited', value: formatCurrency(result.totalDeposited) },
                {
                  label: 'Compounded Interest Earned',
                  value: `${formatCurrency(result.interestEarned)} at ${annualRate}% APY`,
                },
              ]}
            />
          </div>
        )}
      </div>

      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Example Savings Plans</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Emergency Fund (3 Years)</h3>
            <p className="text-[#455363]">
              $1,000 initial + $400/month at 4.5% APY grows to $16,547 ($1,147 in interest).
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Down Payment Goal (5 Years)</h3>
            <p className="text-[#455363]">
              $10,000 initial + $750/month at 5.0% APY grows to $63,836 ($8,836 in interest).
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
