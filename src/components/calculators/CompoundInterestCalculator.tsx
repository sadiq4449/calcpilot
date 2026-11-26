'use client';

import { useState, type FormEvent } from 'react';
import { RotateCcw, TrendingUp, AlertCircle, DollarSign, PiggyBank, Percent } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import {
  calculateCompoundInterest,
  type CompoundingFrequency,
  type CompoundInterestResult,
} from '@/lib/calculations/finance';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils';

interface CalculatedState extends CompoundInterestResult {
  annualRate: number;
  years: number;
  compoundingFrequency: CompoundingFrequency;
  monthlyContribution: number;
}

interface ExampleCase {
  title: string;
  description: string;
  initialInvestment: string;
  monthlyContribution: string;
  annualRate: string;
  years: string;
  compoundingFrequency: CompoundingFrequency;
}

const FREQUENCY_OPTIONS: { value: CompoundingFrequency; label: string; shortLabel: string }[] = [
  { value: 365, label: 'Daily (365/year)', shortLabel: 'Daily' },
  { value: 12, label: 'Monthly (12/year)', shortLabel: 'Monthly' },
  { value: 4, label: 'Quarterly (4/year)', shortLabel: 'Quarterly' },
  { value: 2, label: 'Semi-Annually (2/year)', shortLabel: 'Semi-Annually' },
  { value: 1, label: 'Annually (1/year)', shortLabel: 'Annually' },
];

const EXAMPLES: ExampleCase[] = [
  {
    title: 'Long-Term Retirement Growth',
    description: '$10,000 initial + $500/mo at 7% for 20 years (monthly compounding)',
    initialInvestment: '10000',
    monthlyContribution: '500',
    annualRate: '7',
    years: '20',
    compoundingFrequency: 12,
  },
  {
    title: 'High-Yield Savings Plan',
    description: '$5,000 initial + $200/mo at 4.5% for 10 years (daily compounding)',
    initialInvestment: '5000',
    monthlyContribution: '200',
    annualRate: '4.5',
    years: '10',
    compoundingFrequency: 365,
  },
];

const FAQS = [
  {
    question: 'What is compound interest?',
    answer:
      'Compound interest is interest calculated on both your initial principal and the accumulated interest from previous periods. Because your earnings generate their own earnings over time, your balance grows exponentially rather than linearly.',
  },
  {
    question: 'How does compounding frequency affect growth?',
    answer:
      'Compounding frequency determines how many times per year earned interest is added back to your principal. More frequent compounding—such as daily (365×) or monthly (12×) instead of annually (1×)—produces a slightly higher future value for the same nominal interest rate because interest begins earning interest sooner.',
  },
  {
    question: 'What is the Rule of 72?',
    answer:
      'The Rule of 72 is a quick mental math shortcut to estimate how many years it takes for an investment to double at a fixed annual rate of return. Simply divide 72 by your annual interest rate percentage—for example, at 8% annual interest, your money doubles in roughly 72 ÷ 8 = 9 years.',
  },
  {
    question: 'Simple vs compound interest?',
    answer:
      'Simple interest is calculated only on the original principal amount (Principal × Rate × Time), so you earn the exact same dollar amount of interest each year. Compound interest is calculated on the principal plus all previously earned interest, causing your annual interest earnings to accelerate over time.',
  },
];

function getFrequencyLabel(freq: CompoundingFrequency): string {
  return FREQUENCY_OPTIONS.find((opt) => opt.value === freq)?.shortLabel ?? `${freq}×/year`;
}

export default function CompoundInterestCalculator() {
  const [initialInvestment, setInitialInvestment] = useState('10000');
  const [monthlyContribution, setMonthlyContribution] = useState('250');
  const [annualRate, setAnnualRate] = useState('7');
  const [years, setYears] = useState('10');
  const [compoundingFrequency, setCompoundingFrequency] = useState<CompoundingFrequency>(12);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CalculatedState | null>(() => ({
    ...calculateCompoundInterest(10000, 7, 10, 12, 250),
    annualRate: 7,
    years: 10,
    compoundingFrequency: 12,
    monthlyContribution: 250,
  }));

  const runCalculation = (
    principalStr: string,
    monthlyStr: string,
    rateStr: string,
    yearsStr: string,
    frequency: CompoundingFrequency
  ) => {
    const trimmedPrincipal = principalStr.trim();
    const trimmedMonthly = monthlyStr.trim();
    const trimmedRate = rateStr.trim();
    const trimmedYears = yearsStr.trim();

    if (trimmedPrincipal === '' || trimmedRate === '' || trimmedYears === '') {
      setError('Please fill in initial investment, annual interest rate, and number of years.');
      setResult(null);
      return;
    }

    const principalNum = Number(trimmedPrincipal);
    const monthlyNum = trimmedMonthly === '' ? 0 : Number(trimmedMonthly);
    const rateNum = Number(trimmedRate);
    const yearsNum = Number(trimmedYears);

    if (
      !Number.isFinite(principalNum) ||
      !Number.isFinite(monthlyNum) ||
      !Number.isFinite(rateNum) ||
      !Number.isFinite(yearsNum)
    ) {
      setError('Please enter valid numeric values for all fields.');
      setResult(null);
      return;
    }

    if (principalNum < 0) {
      setError('Initial investment cannot be negative.');
      setResult(null);
      return;
    }

    if (monthlyNum < 0) {
      setError('Monthly contribution cannot be negative.');
      setResult(null);
      return;
    }

    if (rateNum < 0 || rateNum > 100) {
      setError('Annual interest rate must be between 0% and 100%.');
      setResult(null);
      return;
    }

    if (yearsNum <= 0 || yearsNum > 100) {
      setError('Number of years must be greater than 0 and at most 100.');
      setResult(null);
      return;
    }

    if (principalNum === 0 && monthlyNum === 0) {
      setError('Enter an initial investment or a monthly contribution greater than 0.');
      setResult(null);
      return;
    }

    const calculated = calculateCompoundInterest(
      principalNum,
      rateNum,
      yearsNum,
      frequency,
      monthlyNum
    );

    if (!Number.isFinite(calculated.futureValue)) {
      setError('The resulting value is too large to display. Please lower the rate or duration.');
      setResult(null);
      return;
    }

    setError(null);
    setResult({
      ...calculated,
      annualRate: rateNum,
      years: yearsNum,
      compoundingFrequency: frequency,
      monthlyContribution: monthlyNum,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation(initialInvestment, monthlyContribution, annualRate, years, compoundingFrequency);
  };

  const handleReset = () => {
    setInitialInvestment('');
    setMonthlyContribution('');
    setAnnualRate('');
    setYears('');
    setCompoundingFrequency(12);
    setError(null);
    setResult(null);
  };

  const handleExampleClick = (example: ExampleCase) => {
    setInitialInvestment(example.initialInvestment);
    setMonthlyContribution(example.monthlyContribution);
    setAnnualRate(example.annualRate);
    setYears(example.years);
    setCompoundingFrequency(example.compoundingFrequency);
    runCalculation(
      example.initialInvestment,
      example.monthlyContribution,
      example.annualRate,
      example.years,
      example.compoundingFrequency
    );
  };

  const principalShare =
    result && result.futureValue > 0
      ? (result.initialInvestment / result.futureValue) * 100
      : 0;
  const contributionsOnly = result
    ? result.totalContributions - result.initialInvestment
    : 0;
  const contributionsShare =
    result && result.futureValue > 0 ? (contributionsOnly / result.futureValue) * 100 : 0;
  const interestShare =
    result && result.futureValue > 0
      ? (result.totalInterestEarned / result.futureValue) * 100
      : 0;

  const explanationSteps = result
    ? [
        {
          label: 'Convert rate and compounding periods',
          value: `r = ${formatPercent(result.annualRate)} = ${formatNumber(
            result.annualRate / 100,
            4
          )}, compounded ${getFrequencyLabel(result.compoundingFrequency).toLowerCase()} (n = ${
            result.compoundingFrequency
          }) over t = ${formatNumber(result.years, result.years % 1 === 0 ? 0 : 1)} years (${formatNumber(
            result.compoundingFrequency * result.years,
            0
          )} periods).`,
        },
        {
          label: 'Grow initial investment',
          value: `${formatCurrency(result.initialInvestment)} × (1 + ${formatNumber(
            result.annualRate / 100,
            4
          )} ÷ ${result.compoundingFrequency})^(${result.compoundingFrequency} × ${
            result.years
          }) = ${formatCurrency(
            result.initialInvestment *
              Math.pow(
                1 + result.annualRate / 100 / result.compoundingFrequency,
                result.compoundingFrequency * result.years
              )
          )}.`,
        },
        {
          label: 'Add monthly contributions',
          value:
            result.monthlyContribution > 0
              ? `${formatCurrency(result.monthlyContribution)}/month over ${formatNumber(
                  result.years * 12,
                  0
                )} months adds ${formatCurrency(contributionsOnly)} in principal contributions; total principal invested = ${formatCurrency(
                  result.totalContributions
                )}.`
              : `No monthly contributions added; total principal invested remains ${formatCurrency(
                  result.totalContributions
                )}.`,
        },
        {
          label: 'Calculate future value and interest earned',
          value: `Future Value = ${formatCurrency(
            result.futureValue
          )}, which includes ${formatCurrency(result.totalInterestEarned)} (${formatPercent(
            interestShare
          )} of final balance) in compound interest.`,
        },
      ]
    : [
        {
          label: 'Apply compound interest to principal',
          value: 'Calculate P × (1 + r / n)^(n × t), where P is initial investment, r is annual rate, n is compounding periods per year, and t is years.',
        },
        {
          label: 'Compound recurring contributions',
          value: 'Each monthly contribution earns compound interest for the remaining periods until the end of the investment horizon.',
        },
        {
          label: 'Separate contributions from interest',
          value: 'Subtract total contributions (initial investment + monthly deposits) from the future value to find total compound interest earned.',
        },
      ];

  return (
    <div>
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="initial-investment"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Initial Investment ($)
              </label>
              <input
                id="initial-investment"
                type="number"
                min="0"
                step="any"
                placeholder="e.g. 10000"
                value={initialInvestment}
                onChange={(e) => setInitialInvestment(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="monthly-contribution"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Monthly Contribution ($)
              </label>
              <input
                id="monthly-contribution"
                type="number"
                min="0"
                step="any"
                placeholder="e.g. 250"
                value={monthlyContribution}
                onChange={(e) => setMonthlyContribution(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="annual-rate"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Annual Interest Rate (%)
              </label>
              <input
                id="annual-rate"
                type="number"
                min="0"
                max="100"
                step="any"
                placeholder="e.g. 7"
                value={annualRate}
                onChange={(e) => setAnnualRate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label htmlFor="years" className="block text-sm font-medium text-[#232a34] mb-1.5">
                Length of Time (Years)
              </label>
              <input
                id="years"
                type="number"
                min="0.5"
                max="100"
                step="any"
                placeholder="e.g. 10"
                value={years}
                onChange={(e) => setYears(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="compounding-frequency"
              className="block text-sm font-medium text-[#232a34] mb-1.5"
            >
              Compounding Frequency
            </label>
            <select
              id="compounding-frequency"
              value={compoundingFrequency}
              onChange={(e) =>
                setCompoundingFrequency(Number(e.target.value) as CompoundingFrequency)
              }
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
            >
              {FREQUENCY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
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
                Calculate Compound Interest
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
            <div className="rounded-xl p-5 bg-[#e7eeea]/70 border border-blue-200">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#076a50] mb-1">
                    Estimated Future Value
                  </p>
                  <div className="flex items-center gap-2.5">
                    <TrendingUp className="w-7 h-7 text-[#076a50] flex-shrink-0" />
                    <span className="text-3xl sm:text-4xl font-bold text-[#232a34]">
                      {formatCurrency(result.futureValue)}
                    </span>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                  <Percent className="w-3.5 h-3.5" />
                  {formatPercent(result.annualRate)} • {getFrequencyLabel(result.compoundingFrequency)}
                </span>
              </div>

              <p className="mt-3 text-sm text-[#232a34]">
                After{' '}
                <span className="font-semibold">
                  {formatNumber(result.years, result.years % 1 === 0 ? 0 : 1)} years
                </span>
                , your investment grows to{' '}
                <span className="font-semibold">{formatCurrency(result.futureValue)}</span>, earning{' '}
                <span className="font-semibold text-emerald-700">
                  {formatCurrency(result.totalInterestEarned)}
                </span>{' '}
                in compound interest.
              </p>

              {/* Breakdown bar */}
              {result.futureValue > 0 && (
                <div className="mt-4">
                  <div className="h-3 w-full rounded-full overflow-hidden bg-gray-200 flex">
                    <div
                      className="bg-blue-700 h-full"
                      style={{ width: `${principalShare}%` }}
                      title={`Initial Investment: ${formatCurrency(result.initialInvestment)}`}
                    />
                    <div
                      className="bg-blue-400 h-full"
                      style={{ width: `${contributionsShare}%` }}
                      title={`Monthly Contributions: ${formatCurrency(contributionsOnly)}`}
                    />
                    <div
                      className="bg-emerald-500 h-full"
                      style={{ width: `${interestShare}%` }}
                      title={`Total Interest Earned: ${formatCurrency(result.totalInterestEarned)}`}
                    />
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-2.5 text-xs text-[#455363]">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-700" />
                      Initial ({formatPercent(principalShare, 1)})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                      Contributions ({formatPercent(contributionsShare, 1)})
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      Interest ({formatPercent(interestShare, 1)})
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-[#076a50]" />
                  Future Value
                </p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatCurrency(result.futureValue)}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1 flex items-center gap-1.5">
                  <PiggyBank className="w-3.5 h-3.5 text-[#076a50]" />
                  Total Contributions
                </p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatCurrency(result.totalContributions)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  Initial {formatCurrency(result.initialInvestment)} + {formatCurrency(contributionsOnly)} added
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1 flex items-center gap-1.5">
                  <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
                  Total Interest Earned
                </p>
                <p className="text-lg font-bold text-emerald-700">
                  {formatCurrency(result.totalInterestEarned)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  {formatPercent(interestShare, 1)} of final balance
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Example Calculations */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-[#232a34] mb-3">Example Calculations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {EXAMPLES.map((example) => {
            const previewResult = calculateCompoundInterest(
              Number(example.initialInvestment),
              Number(example.annualRate),
              Number(example.years),
              example.compoundingFrequency,
              Number(example.monthlyContribution)
            );
            return (
              <button
                key={example.title}
                type="button"
                onClick={() => handleExampleClick(example)}
                className="text-left p-4 rounded-lg border border-[#edf0f3] bg-white hover:border-blue-400 hover:bg-[#e7eeea]/40 transition-all"
              >
                <div className="text-sm font-semibold text-[#232a34]">{example.title}</div>
                <div className="text-xs text-[#455363] mt-1">{example.description}</div>
                <div className="text-xs font-medium text-[#076a50] mt-2">
                  Future Value: {formatCurrency(previewResult.futureValue)} (Interest:{' '}
                  {formatCurrency(previewResult.totalInterestEarned)})
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <StepExplanation steps={explanationSteps} />
      <FAQSection faqs={FAQS} />
    </div>
  );
}
