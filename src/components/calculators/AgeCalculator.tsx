'use client';

import { useState } from 'react';
import { RotateCcw, Cake } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateAge, type AgeResult } from '@/lib/calculations/everyday';

const faqs = [
  {
    question: 'How is age calculated exactly?',
    answer:
      'Exact age is calculated by counting the completed calendar years, remaining full months, and remaining days from your date of birth to the target date, accounting for varying month lengths and leap years.',
  },
  {
    question: 'Does this age calculator account for leap years?',
    answer:
      'Yes. Total days, total weeks, and exact month/day remainders automatically account for 28-, 29-, 30-, and 31-day months as well as leap years.',
  },
  {
    question: 'How is age in months calculated?',
    answer:
      'Total months equals (completed years × 12) plus any additional completed months since your last birthday.',
  },
  {
    question: 'Can I calculate my age on a future or past date?',
    answer:
      'Yes. You can change the "Age at Date" field to any past or future date to see what your age was or will be on that specific day.',
  },
];

export default function AgeCalculator() {
  const [birthDate, setBirthDate] = useState('1995-06-15');
  const [targetDate, setTargetDate] = useState('2026-11-26');
  const [result, setResult] = useState<AgeResult | null>(() =>
    calculateAge(new Date('1995-06-15T00:00:00'), new Date('2026-11-26T00:00:00'))
  );
  const [error, setError] = useState('');

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!birthDate || !targetDate) {
      setError('Please select both a date of birth and a target date.');
      setResult(null);
      return;
    }
    const dob = new Date(birthDate + 'T00:00:00');
    const target = new Date(targetDate + 'T00:00:00');
    if (isNaN(dob.getTime()) || isNaN(target.getTime())) {
      setError('Please enter valid dates.');
      setResult(null);
      return;
    }
    if (dob > target) {
      setError('Date of birth cannot be after the target date.');
      setResult(null);
      return;
    }
    setResult(calculateAge(dob, target));
  };

  const handleReset = () => {
    const todayStr = new Date().toISOString().split('T')[0];
    setBirthDate('');
    setTargetDate(todayStr);
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm">
        <form onSubmit={handleCalculate} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="dob" className="block text-sm font-medium text-[#232a34] mb-1">
                Date of Birth
              </label>
              <input
                id="dob"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>
            <div>
              <label htmlFor="targetDate" className="block text-sm font-medium text-[#232a34] mb-1">
                Age at Date
              </label>
              <input
                id="targetDate"
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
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
              Calculate Age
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
              <p className="text-sm font-medium text-[#076a50] mb-1">Your Exact Age</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#232a34]">
                {result.years} <span className="text-lg font-semibold text-[#455363]">yrs</span>{' '}
                {result.months} <span className="text-lg font-semibold text-[#455363]">mos</span>{' '}
                {result.days} <span className="text-lg font-semibold text-[#455363]">days</span>
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#f8fafb] rounded-lg p-3 text-center">
                <p className="text-xs text-[#64707e]">Total Months</p>
                <p className="text-lg font-bold text-[#232a34]">{result.totalMonths.toLocaleString()}</p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-3 text-center">
                <p className="text-xs text-[#64707e]">Total Weeks</p>
                <p className="text-lg font-bold text-[#232a34]">{result.totalWeeks.toLocaleString()}</p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-3 text-center">
                <p className="text-xs text-[#64707e]">Total Days</p>
                <p className="text-lg font-bold text-[#232a34]">{result.totalDays.toLocaleString()}</p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-3 text-center">
                <p className="text-xs text-[#64707e] flex items-center justify-center gap-1">
                  <Cake className="w-3.5 h-3.5 text-[#076a50]" /> Next Birthday
                </p>
                <p className="text-lg font-bold text-[#076a50]">{result.nextBirthdayDays} days</p>
              </div>
            </div>

            <StepExplanation
              steps={[
                { label: 'Birth Date', value: birthDate },
                { label: 'Target Date', value: targetDate },
                {
                  label: 'Year, Month & Day Breakdown',
                  value: `${result.years} full years, ${result.months} full months, and ${result.days} days`,
                },
                {
                  label: 'Total Elapsed Days',
                  value: `${result.totalDays.toLocaleString()} days (${result.totalWeeks.toLocaleString()} weeks)`,
                },
              ]}
            />
          </div>
        )}
      </div>

      {/* Example Calculations */}
      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Example Age Calculations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Born January 1, 2000</h3>
            <p className="text-[#455363]">
              On January 1, 2026: Exactly 26 years, 0 months, 0 days (9,497 days including 7 leap days).
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Born August 20, 1990</h3>
            <p className="text-[#455363]">
              On November 26, 2026: 36 years, 3 months, 6 days (13,247 days total).
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
