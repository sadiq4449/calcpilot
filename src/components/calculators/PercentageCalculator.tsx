'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { percentageOf, whatPercentage, percentageChange } from '@/lib/calculations/education';
import { formatNumber } from '@/lib/utils';

type Mode = 'of' | 'whatPercent' | 'change';

const faqs = [
  {
    question: 'How do I calculate a percentage of a number?',
    answer:
      'Divide the percentage by 100 and multiply by the number. For example, 20% of 150 is (20 ÷ 100) × 150 = 30.',
  },
  {
    question: 'How do I find what percentage one number is of another?',
    answer:
      'Divide the part by the whole and multiply by 100. For example, 45 out of 60 is (45 ÷ 60) × 100 = 75%.',
  },
  {
    question: 'What is the percentage change formula?',
    answer:
      'Percentage Change = ((New Value − Old Value) ÷ |Old Value|) × 100. Positive values indicate an increase; negative values indicate a decrease.',
  },
  {
    question: 'Can a percentage be greater than 100%?',
    answer:
      'Yes. For example, if a value doubles from 50 to 100, that is a 100% increase; if it triples to 150, that is a 200% increase.',
  },
];

export default function PercentageCalculator() {
  const [mode, setMode] = useState<Mode>('of');
  const [valA, setValA] = useState('25');
  const [valB, setValB] = useState('200');
  const [error, setError] = useState('');
  const [result, setResult] = useState<number | null>(() => percentageOf(25, 200));

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    setError('');
    const a = parseFloat(valA);
    const b = parseFloat(valB);
    if (!isNaN(a) && !isNaN(b)) {
      if (newMode === 'of') setResult(percentageOf(a, b));
      else if (newMode === 'whatPercent') setResult(b !== 0 ? whatPercentage(a, b) : null);
      else setResult(a !== 0 ? percentageChange(a, b) : null);
    } else {
      setResult(null);
    }
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const a = parseFloat(valA);
    const b = parseFloat(valB);
    if (isNaN(a) || isNaN(b)) {
      setError('Please enter valid numbers in both fields.');
      setResult(null);
      return;
    }
    if (mode === 'whatPercent' && b === 0) {
      setError('The whole value (Y) cannot be zero.');
      setResult(null);
      return;
    }
    if (mode === 'change' && a === 0) {
      setError('The starting value (X) cannot be zero.');
      setResult(null);
      return;
    }

    if (mode === 'of') setResult(percentageOf(a, b));
    else if (mode === 'whatPercent') setResult(whatPercentage(a, b));
    else setResult(percentageChange(a, b));
  };

  const handleReset = () => {
    setValA('');
    setValB('');
    setResult(null);
    setError('');
  };

  const labels = {
    of: { a: 'Percentage (%)', b: 'Number (Y)', heading: 'What is X% of Y?' },
    whatPercent: { a: 'Part (X)', b: 'Whole (Y)', heading: 'X is what % of Y?' },
    change: { a: 'From Value (X)', b: 'To Value (Y)', heading: 'Percentage change from X to Y' },
  }[mode];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm">
        {/* Mode Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-6">
          {(
            [
              { id: 'of', label: 'X% of Y' },
              { id: 'whatPercent', label: 'X is what % of Y' },
              { id: 'change', label: '% Change (X → Y)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleModeChange(tab.id)}
              className={`py-2.5 px-4 rounded-lg text-sm font-semibold transition-colors ${
                mode === tab.id
                  ? 'bg-[#076a50] text-white'
                  : 'bg-gray-100 text-[#232a34] hover:bg-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <h2 className="text-base font-semibold text-[#232a34] mb-4">{labels.heading}</h2>

        <form onSubmit={handleCalculate} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="valA" className="block text-sm font-medium text-[#232a34] mb-1">
                {labels.a}
              </label>
              <input
                id="valA"
                type="number"
                step="any"
                value={valA}
                onChange={(e) => setValA(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
              />
            </div>
            <div>
              <label htmlFor="valB" className="block text-sm font-medium text-[#232a34] mb-1">
                {labels.b}
              </label>
              <input
                id="valB"
                type="number"
                step="any"
                value={valB}
                onChange={(e) => setValB(e.target.value)}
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
              Calculate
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

        {result !== null && (
          <div className="mt-6 pt-6 border-t border-[#edf0f3]">
            <div className="bg-[#e7eeea] rounded-xl p-5 text-center">
              <p className="text-sm font-medium text-[#076a50] mb-1">Result</p>
              <p className="text-4xl font-extrabold text-[#232a34]">
                {formatNumber(result, 2)}
                {mode !== 'of' ? '%' : ''}
              </p>
            </div>

            <StepExplanation
              steps={
                mode === 'of'
                  ? [
                      { label: 'Formula', value: '(X ÷ 100) × Y' },
                      { label: 'Substitution', value: `(${valA} ÷ 100) × ${valB}` },
                      { label: 'Answer', value: formatNumber(result, 2) },
                    ]
                  : mode === 'whatPercent'
                  ? [
                      { label: 'Formula', value: '(X ÷ Y) × 100' },
                      { label: 'Substitution', value: `(${valA} ÷ ${valB}) × 100` },
                      { label: 'Answer', value: `${formatNumber(result, 2)}%` },
                    ]
                  : [
                      { label: 'Formula', value: '((Y − X) ÷ |X|) × 100' },
                      { label: 'Substitution', value: `((${valB} − ${valA}) ÷ |${valA}|) × 100` },
                      { label: 'Answer', value: `${formatNumber(result, 2)}%` },
                    ]
              }
            />
          </div>
        )}
      </div>

      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Example Percentage Calculations</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">25% of 200</h3>
            <p className="text-[#455363]">(25 ÷ 100) × 200 = 50</p>
          </div>
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">45 out of 60</h3>
            <p className="text-[#455363]">(45 ÷ 60) × 100 = 75%</p>
          </div>
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Change from 80 to 100</h3>
            <p className="text-[#455363]">((100 − 80) ÷ 80) × 100 = +25%</p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
