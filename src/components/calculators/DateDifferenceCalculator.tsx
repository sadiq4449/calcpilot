'use client';

import { useState, type FormEvent } from 'react';
import { CalendarDays, RotateCcw, AlertCircle, ArrowRight } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateDateDifference, type DateDiffResult } from '@/lib/calculations/everyday';
import { formatNumber } from '@/lib/utils';

interface DateDiffState extends DateDiffResult {
  startFormatted: string;
  endFormatted: string;
  wasSwapped: boolean;
  remainingDaysAfterWeeks: number;
}

interface ExampleCase {
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  preview: string;
}

const EXAMPLES: ExampleCase[] = [
  {
    title: 'Leap Year Span',
    description: 'Full leap year from Jan 1, 2024 to Jan 1, 2025',
    startDate: '2024-01-01',
    endDate: '2025-01-01',
    preview: '1 year (366 days)',
  },
  {
    title: 'Project Timeline',
    description: 'Multi-month span from Mar 1, 2026 to Nov 15, 2026',
    startDate: '2026-03-01',
    endDate: '2026-11-15',
    preview: '8 months, 14 days (259 days)',
  },
];

const FAQS = [
  {
    question: 'How to calculate days between two dates?',
    answer:
      'Count the exact number of calendar days from the start date up to the end date, accounting for the actual length of each month (28, 29, 30, or 31 days). You can also find it by converting both dates to timestamps, subtracting the earlier timestamp from the later one, and dividing by the number of milliseconds in a day (86,400,000).',
  },
  {
    question: 'Does it count leap years?',
    answer:
      'Yes. Any February 29 that falls between your start date and end date is automatically included in the total day count. For example, January 1, 2024 to January 1, 2025 equals 366 days instead of 365 because 2024 is a leap year.',
  },
  {
    question: 'How many weeks between dates?',
    answer:
      'To find the number of full weeks between two dates, divide the total number of days by 7 and take the whole number quotient. Any remainder represents the extra days beyond complete 7-day weeks.',
  },
  {
    question: 'How many business days?',
    answer:
      'Business days count only Monday through Friday and exclude weekends (Saturdays and Sundays) as well as public holidays. As a quick estimate, multiply the number of full weeks by 5, then add any remaining weekdays between the two dates (excluding holidays).',
  },
];

function parseDateInput(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

function formatDisplayDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${formatNumber(count, 0)} ${count === 1 ? singular : plural}`;
}

export default function DateDifferenceCalculator() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DateDiffState | null>(null);

  const runCalculation = (startStr: string, endStr: string) => {
    if (!startStr.trim() || !endStr.trim()) {
      setError('Please select both a start date and an end date.');
      setResult(null);
      return;
    }

    const parsedStart = parseDateInput(startStr);
    const parsedEnd = parseDateInput(endStr);

    if (!parsedStart || !parsedEnd) {
      setError('Please enter valid calendar dates.');
      setResult(null);
      return;
    }

    const wasSwapped = parsedStart > parsedEnd;
    const earlier = wasSwapped ? parsedEnd : parsedStart;
    const later = wasSwapped ? parsedStart : parsedEnd;

    const diff = calculateDateDifference(parsedStart, parsedEnd);

    setError(null);
    setResult({
      ...diff,
      startFormatted: formatDisplayDate(earlier),
      endFormatted: formatDisplayDate(later),
      wasSwapped,
      remainingDaysAfterWeeks: diff.totalDays % 7,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation(startDate, endDate);
  };

  const handleReset = () => {
    setStartDate('');
    setEndDate('');
    setError(null);
    setResult(null);
  };

  const handleExampleClick = (example: ExampleCase) => {
    setStartDate(example.startDate);
    setEndDate(example.endDate);
    runCalculation(example.startDate, example.endDate);
  };

  const durationSummary = result
    ? `${pluralize(result.years, 'year')}, ${pluralize(result.months, 'month')}, ${pluralize(
        result.days,
        'day'
      )}`
    : '';

  const explanationSteps = result
    ? [
        {
          label: 'Order the dates',
          value: `Start on ${result.startFormatted} and end on ${result.endFormatted}.`,
        },
        {
          label: 'Break down into years, months, and days',
          value: `Subtracting calendar years, months, and remaining days yields ${durationSummary}.`,
        },
        {
          label: 'Count total elapsed days',
          value: `Accounting for exact month lengths and leap years gives ${formatNumber(
            result.totalDays,
            0
          )} total days.`,
        },
        {
          label: 'Convert to total weeks and total months',
          value: `${formatNumber(result.totalDays, 0)} days ÷ 7 = ${pluralize(
            result.totalWeeks,
            'full week'
          )} (${pluralize(result.remainingDaysAfterWeeks, 'remaining day')}), and ${pluralize(
            result.totalMonths,
            'full month'
          )}.`,
        },
      ]
    : [
        {
          label: 'Compare calendar years, months, and days',
          value: 'Find the difference between the start and end dates in years, months, and remaining days.',
        },
        {
          label: 'Borrow days or months if needed',
          value: 'When the end day or month is smaller than the start, borrow from the previous calendar month or year.',
        },
        {
          label: 'Compute total days',
          value: 'Sum the exact number of days across all intervening months, including February 29 in leap years.',
        },
        {
          label: 'Convert to weeks and months',
          value: 'Divide total days by 7 for full weeks and multiply years by 12 plus remaining months for total months.',
        },
      ];

  return (
    <div>
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="start-date" className="block text-sm font-medium text-[#232a34] mb-1.5">
                Start Date
              </label>
              <input
                id="start-date"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label htmlFor="end-date" className="block text-sm font-medium text-[#232a34] mb-1.5">
                End Date
              </label>
              <input
                id="end-date"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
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
                Calculate Date Difference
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
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#076a50]">
                  Date Difference
                </p>
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#455363]">
                  <CalendarDays className="w-3.5 h-3.5 text-[#076a50]" />
                  <span>{result.startFormatted}</span>
                  <ArrowRight className="w-3 h-3 text-gray-400" />
                  <span>{result.endFormatted}</span>
                </div>
              </div>

              <p className="text-2xl sm:text-3xl font-bold text-[#232a34]">{durationSummary}</p>

              {result.wasSwapped && (
                <p className="mt-2 text-xs text-[#076a50]">
                  Note: Start date was after end date, so the absolute difference is shown.
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Years / Months / Days</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.years, 0)}y {formatNumber(result.months, 0)}m{' '}
                  {formatNumber(result.days, 0)}d
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Total Days</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.totalDays, 0)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  {result.totalDays === 1 ? 'day' : 'days'}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Total Weeks</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.totalWeeks, 0)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  + {pluralize(result.remainingDaysAfterWeeks, 'day')}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Total Months</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.totalMonths, 0)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  + {pluralize(result.days, 'day')}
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
