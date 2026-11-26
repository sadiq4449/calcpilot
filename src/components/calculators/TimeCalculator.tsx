'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { addTime, subtractTime, timeToSeconds, type TimeValue } from '@/lib/calculations/everyday';

const faqs = [
  {
    question: 'How do I add hours and minutes?',
    answer:
      'Add the seconds together, carry any multiple of 60 into minutes, add the minutes, carry any multiple of 60 into hours, and sum the hours.',
  },
  {
    question: 'How do I convert minutes to hours?',
    answer:
      'Divide the number of minutes by 60. For example, 90 minutes ÷ 60 = 1.5 hours (1 hour and 30 minutes).',
  },
  {
    question: 'How many seconds are in an hour?',
    answer: 'There are 60 seconds in a minute and 60 minutes in an hour, so 60 × 60 = 3,600 seconds in 1 hour.',
  },
  {
    question: 'What happens if I subtract a larger time from a smaller time?',
    answer:
      'In this calculator, subtracting a larger duration from a smaller duration clamps at 00:00:00.',
  },
];

export default function TimeCalculator() {
  const [operation, setOperation] = useState<'add' | 'subtract'>('add');
  const [t1, setT1] = useState({ hours: '2', minutes: '45', seconds: '30' });
  const [t2, setT2] = useState({ hours: '1', minutes: '30', seconds: '45' });
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ time: TimeValue; totalSeconds: number } | null>(() => {
    const res = addTime({ hours: 2, minutes: 45, seconds: 30 }, { hours: 1, minutes: 30, seconds: 45 });
    return { time: res, totalSeconds: timeToSeconds(res) };
  });

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const a: TimeValue = {
      hours: parseInt(t1.hours || '0', 10),
      minutes: parseInt(t1.minutes || '0', 10),
      seconds: parseInt(t1.seconds || '0', 10),
    };
    const b: TimeValue = {
      hours: parseInt(t2.hours || '0', 10),
      minutes: parseInt(t2.minutes || '0', 10),
      seconds: parseInt(t2.seconds || '0', 10),
    };

    if (
      [a.hours, a.minutes, a.seconds, b.hours, b.minutes, b.seconds].some(
        (n) => isNaN(n) || n < 0
      )
    ) {
      setError('All time values must be non-negative whole numbers.');
      setResult(null);
      return;
    }

    const res = operation === 'add' ? addTime(a, b) : subtractTime(a, b);
    setResult({ time: res, totalSeconds: timeToSeconds(res) });
  };

  const handleReset = () => {
    setT1({ hours: '0', minutes: '0', seconds: '0' });
    setT2({ hours: '0', minutes: '0', seconds: '0' });
    setResult(null);
    setError('');
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm">
        <div className="grid grid-cols-2 gap-2 mb-6">
          <button
            type="button"
            onClick={() => setOperation('add')}
            className={`py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              operation === 'add'
                ? 'bg-[#076a50] text-white'
                : 'bg-gray-100 text-[#232a34] hover:bg-gray-200'
            }`}
          >
            + Add Time
          </button>
          <button
            type="button"
            onClick={() => setOperation('subtract')}
            className={`py-2.5 rounded-lg text-sm font-semibold transition-colors ${
              operation === 'subtract'
                ? 'bg-[#076a50] text-white'
                : 'bg-gray-100 text-[#232a34] hover:bg-gray-200'
            }`}
          >
            − Subtract Time
          </button>
        </div>

        <form onSubmit={handleCalculate} className="space-y-5">
          <div>
            <p className="text-sm font-medium text-[#232a34] mb-2">Time 1</p>
            <div className="grid grid-cols-3 gap-3">
              {(['hours', 'minutes', 'seconds'] as const).map((unit) => (
                <div key={unit}>
                  <label htmlFor={`t1-${unit}`} className="block text-xs text-[#64707e] mb-1 capitalize">
                    {unit}
                  </label>
                  <input
                    id={`t1-${unit}`}
                    type="number"
                    min="0"
                    value={t1[unit]}
                    onChange={(e) => setT1({ ...t1, [unit]: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-[#232a34] mb-2">Time 2</p>
            <div className="grid grid-cols-3 gap-3">
              {(['hours', 'minutes', 'seconds'] as const).map((unit) => (
                <div key={unit}>
                  <label htmlFor={`t2-${unit}`} className="block text-xs text-[#64707e] mb-1 capitalize">
                    {unit}
                  </label>
                  <input
                    id={`t2-${unit}`}
                    type="number"
                    min="0"
                    value={t2[unit]}
                    onChange={(e) => setT2({ ...t2, [unit]: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
                  />
                </div>
              ))}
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
              Calculate Time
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
              <p className="text-sm font-medium text-[#076a50] mb-1">Result (HH:MM:SS)</p>
              <p className="text-4xl font-extrabold text-[#232a34] font-mono">
                {pad(result.time.hours)}:{pad(result.time.minutes)}:{pad(result.time.seconds)}
              </p>
              <p className="text-sm text-[#455363] mt-1">
                {result.time.hours} hrs, {result.time.minutes} min, {result.time.seconds} sec
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#f8fafb] rounded-lg p-3">
                <p className="text-xs text-[#64707e]">Total Hours</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {(result.totalSeconds / 3600).toFixed(2)}
                </p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-3">
                <p className="text-xs text-[#64707e]">Total Minutes</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {(result.totalSeconds / 60).toFixed(2)}
                </p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-3">
                <p className="text-xs text-[#64707e]">Total Seconds</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {result.totalSeconds.toLocaleString()}
                </p>
              </div>
            </div>

            <StepExplanation
              steps={[
                {
                  label: 'Convert to Seconds',
                  value: `Time 1 = ${
                    (parseInt(t1.hours || '0', 10) * 3600) +
                    (parseInt(t1.minutes || '0', 10) * 60) +
                    parseInt(t1.seconds || '0', 10)
                  }s, Time 2 = ${
                    (parseInt(t2.hours || '0', 10) * 3600) +
                    (parseInt(t2.minutes || '0', 10) * 60) +
                    parseInt(t2.seconds || '0', 10)
                  }s`,
                },
                {
                  label: operation === 'add' ? 'Add Seconds' : 'Subtract Seconds',
                  value: `Total = ${result.totalSeconds.toLocaleString()} seconds`,
                },
                {
                  label: 'Convert Back to HH:MM:SS',
                  value: `${result.time.hours}h ${result.time.minutes}m ${result.time.seconds}s`,
                },
              ]}
            />
          </div>
        )}
      </div>

      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Example Time Calculations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Adding Shift Hours</h3>
            <p className="text-[#455363]">02:45:30 + 01:30:45 = 04:16:15 (4.27 hours)</p>
          </div>
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Subtracting Break Time</h3>
            <p className="text-[#455363]">08:30:00 − 00:45:00 = 07:45:00 (7.75 hours)</p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
