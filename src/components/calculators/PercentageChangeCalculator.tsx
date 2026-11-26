'use client';

import { useState, type FormEvent } from 'react';
import { RotateCcw, TrendingUp, TrendingDown, Minus, AlertCircle } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculatePercentageChange } from '@/lib/calculations/everyday';
import { formatNumber, formatPercent } from '@/lib/utils';

interface PercentageChangeState {
  change: number;
  type: 'increase' | 'decrease' | 'no change';
  difference: number;
  oldVal: number;
  newVal: number;
}

interface ExampleCase {
  title: string;
  description: string;
  oldValue: string;
  newValue: string;
  preview: string;
}

const EXAMPLES: ExampleCase[] = [
  {
    title: 'Salary Raise',
    description: 'Annual salary grows from 50,000 to 57,500',
    oldValue: '50000',
    newValue: '57500',
    preview: '+15.00% increase',
  },
  {
    title: 'Price Discount',
    description: 'Product price drops from 120 to 90',
    oldValue: '120',
    newValue: '90',
    preview: '-25.00% decrease',
  },
  {
    title: 'Traffic Surge',
    description: 'Monthly visits jump from 40 to 100',
    oldValue: '40',
    newValue: '100',
    preview: '+150.00% increase',
  },
];

const FAQS = [
  {
    question: 'How to calculate percentage change?',
    answer:
      'Subtract the old value from the new value to find the difference, divide that difference by the absolute value of the old value, and multiply by 100. Formula: ((New Value − Old Value) / |Old Value|) × 100. A positive result indicates a percentage increase, while a negative result indicates a percentage decrease.',
  },
  {
    question: 'What is percentage increase formula?',
    answer:
      'The percentage increase formula is: Percentage Increase = ((New Value − Old Value) / |Old Value|) × 100, where the New Value is greater than the Old Value. For example, going from 80 to 100 gives ((100 − 80) / 80) × 100 = 25% increase.',
  },
  {
    question: 'Percentage change vs percentage difference?',
    answer:
      'Percentage change is directional—it measures how much a value grew or shrank relative to a specific starting (old) value. Percentage difference is non-directional—it compares two independent values by dividing their absolute difference by their average, so the order of the two numbers does not matter.',
  },
  {
    question: 'Can percentage change exceed 100%?',
    answer:
      'Yes, a percentage increase can exceed 100% whenever the new value is more than double the old value. For example, growing from 40 to 100 is a 150% increase. In contrast, a percentage decrease from a positive starting value cannot exceed 100% unless the new value becomes negative.',
  },
];

export default function PercentageChangeCalculator() {
  const [oldValue, setOldValue] = useState('');
  const [newValue, setNewValue] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PercentageChangeState | null>(null);

  const runCalculation = (oldStr: string, newStr: string) => {
    const trimmedOld = oldStr.trim();
    const trimmedNew = newStr.trim();

    if (trimmedOld === '' || trimmedNew === '') {
      setError('Please enter both an old value and a new value.');
      setResult(null);
      return;
    }

    const oldNum = Number(trimmedOld);
    const newNum = Number(trimmedNew);

    if (!Number.isFinite(oldNum) || !Number.isFinite(newNum)) {
      setError('Please enter valid numeric values.');
      setResult(null);
      return;
    }

    if (oldNum === 0) {
      setError('Old value cannot be 0 because percentage change requires dividing by the initial value.');
      setResult(null);
      return;
    }

    const calculated = calculatePercentageChange(oldNum, newNum);
    setError(null);
    setResult({
      ...calculated,
      oldVal: oldNum,
      newVal: newNum,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation(oldValue, newValue);
  };

  const handleReset = () => {
    setOldValue('');
    setNewValue('');
    setError(null);
    setResult(null);
  };

  const handleExampleClick = (example: ExampleCase) => {
    setOldValue(example.oldValue);
    setNewValue(example.newValue);
    runCalculation(example.oldValue, example.newValue);
  };

  const explanationSteps = result
    ? [
        {
          label: 'Subtract old value from new value',
          value: `${formatNumber(result.newVal)} − ${formatNumber(result.oldVal)} = ${
            result.difference > 0 ? '+' : ''
          }${formatNumber(result.difference)}`,
        },
        {
          label: 'Find the absolute difference',
          value: `|${formatNumber(result.difference)}| = ${formatNumber(Math.abs(result.difference))}`,
        },
        {
          label: 'Divide by the magnitude of the old value',
          value: `${formatNumber(result.difference)} ÷ |${formatNumber(result.oldVal)}| = ${formatNumber(
            result.difference / Math.abs(result.oldVal),
            4
          )}`,
        },
        {
          label: 'Multiply by 100 to get percentage change',
          value: `${formatNumber(result.difference / Math.abs(result.oldVal), 4)} × 100 = ${
            result.type === 'increase' ? '+' : result.type === 'decrease' ? '-' : ''
          }${formatPercent(result.change)} (${result.type})`,
        },
      ]
    : [
        {
          label: 'Find the difference',
          value: 'Subtract the old value from the new value (New Value − Old Value).',
        },
        {
          label: 'Divide by the old value',
          value: 'Divide the difference by the absolute old value (|Old Value|).',
        },
        {
          label: 'Convert to percentage',
          value: 'Multiply the result by 100 to express the change as a percentage.',
        },
      ];

  const isIncrease = result?.type === 'increase';
  const isDecrease = result?.type === 'decrease';

  const typeLabel = result
    ? result.type === 'increase'
      ? 'Increase'
      : result.type === 'decrease'
      ? 'Decrease'
      : 'No Change'
    : '';

  return (
    <div>
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="old-value" className="block text-sm font-medium text-[#232a34] mb-1.5">
                Old Value (Initial)
              </label>
              <input
                id="old-value"
                type="number"
                step="any"
                placeholder="e.g. 100"
                value={oldValue}
                onChange={(e) => setOldValue(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label htmlFor="new-value" className="block text-sm font-medium text-[#232a34] mb-1.5">
                New Value (Final)
              </label>
              <input
                id="new-value"
                type="number"
                step="any"
                placeholder="e.g. 125"
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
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
                Calculate Percentage Change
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
            <div
              className={`rounded-xl p-5 border ${
                isIncrease
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : isDecrease
                  ? 'bg-red-50/70 border-red-200'
                  : 'bg-[#e7eeea]/70 border-blue-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64707e] mb-1">
                    Percentage Change Result
                  </p>
                  <div className="flex items-center gap-2.5">
                    {isIncrease && <TrendingUp className="w-7 h-7 text-emerald-600" />}
                    {isDecrease && <TrendingDown className="w-7 h-7 text-red-600" />}
                    {!isIncrease && !isDecrease && <Minus className="w-7 h-7 text-[#076a50]" />}
                    <span
                      className={`text-3xl font-bold ${
                        isIncrease
                          ? 'text-emerald-700'
                          : isDecrease
                          ? 'text-red-700'
                          : 'text-[#076a50]'
                      }`}
                    >
                      {isIncrease ? '+' : isDecrease ? '-' : ''}
                      {formatPercent(result.change)}
                    </span>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-full text-xs font-semibold ${
                    isIncrease
                      ? 'bg-emerald-100 text-emerald-800'
                      : isDecrease
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {isIncrease && <TrendingUp className="w-3.5 h-3.5" />}
                  {isDecrease && <TrendingDown className="w-3.5 h-3.5" />}
                  {!isIncrease && !isDecrease && <Minus className="w-3.5 h-3.5" />}
                  {typeLabel}
                </span>
              </div>

              <p className="mt-3 text-sm text-[#232a34]">
                {result.type === 'no change' ? (
                  <>
                    Both values are <span className="font-semibold">{formatNumber(result.oldVal)}</span>, so there is{' '}
                    <span className="font-semibold">no change</span> ({formatPercent(0)}).
                  </>
                ) : (
                  <>
                    Moving from <span className="font-semibold">{formatNumber(result.oldVal)}</span> to{' '}
                    <span className="font-semibold">{formatNumber(result.newVal)}</span> is a{' '}
                    <span className="font-semibold">
                      {formatPercent(result.change)} {result.type}
                    </span>
                    .
                  </>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Percentage Change</p>
                <p className="text-lg font-bold text-[#232a34] flex items-center gap-1.5">
                  {isIncrease && <TrendingUp className="w-4 h-4 text-emerald-600" />}
                  {isDecrease && <TrendingDown className="w-4 h-4 text-red-600" />}
                  {!isIncrease && !isDecrease && <Minus className="w-4 h-4 text-[#076a50]" />}
                  <span>
                    {isIncrease ? '+' : isDecrease ? '-' : ''}
                    {formatPercent(result.change)}
                  </span>
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Absolute Difference</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(Math.abs(result.difference))}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  Net: {result.difference > 0 ? '+' : ''}
                  {formatNumber(result.difference)}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Change Type</p>
                <p className="text-lg font-bold text-[#232a34] capitalize">{result.type}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Example Calculations */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-[#232a34] mb-3">Example Calculations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
