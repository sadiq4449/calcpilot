'use client';

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateTip, type TipResult } from '@/lib/calculations/everyday';
import { formatCurrency } from '@/lib/utils';

const QUICK_TIPS = [10, 15, 18, 20, 25];

const faqs = [
  {
    question: 'How much should I tip at a restaurant?',
    answer:
      'In the US and Canada, 15% to 20% of the pre-tax bill is standard for sit-down table service. 18%–20%+ is common for great service.',
  },
  {
    question: 'How do you calculate a 20% tip quickly?',
    answer:
      'Move the decimal point one place to the left to find 10%, then double that number. For example, 10% of $45.00 is $4.50, so 20% is $9.00.',
  },
  {
    question: 'Should I tip on the pre-tax or post-tax total?',
    answer:
      'Etiquette experts generally recommend calculating your tip based on the pre-tax subtotal, though many people tip on the final total for convenience.',
  },
  {
    question: 'How does bill splitting work?',
    answer:
      'Enter the number of people in your party, and the calculator divides both the tip amount and the total bill evenly across everyone.',
  },
];

export default function TipCalculator() {
  const [billAmount, setBillAmount] = useState('85.00');
  const [tipPercent, setTipPercent] = useState('18');
  const [splitBetween, setSplitBetween] = useState('2');
  const [error, setError] = useState('');
  const [result, setResult] = useState<TipResult | null>(() => calculateTip(85, 18, 2));

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const bill = parseFloat(billAmount);
    const tip = parseFloat(tipPercent);
    const people = parseInt(splitBetween, 10);

    if (isNaN(bill) || isNaN(tip) || isNaN(people)) {
      setError('Please enter valid numbers in all fields.');
      setResult(null);
      return;
    }
    if (bill < 0 || tip < 0 || people < 1) {
      setError('Bill and tip cannot be negative, and number of people must be at least 1.');
      setResult(null);
      return;
    }

    setResult(calculateTip(bill, tip, people));
  };

  const handleQuickTip = (pct: number) => {
    setTipPercent(String(pct));
    const bill = parseFloat(billAmount);
    const people = parseInt(splitBetween, 10) || 1;
    if (!isNaN(bill) && bill >= 0) {
      setError('');
      setResult(calculateTip(bill, pct, Math.max(1, people)));
    }
  };

  const handleReset = () => {
    setBillAmount('');
    setTipPercent('18');
    setSplitBetween('1');
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm">
        <form onSubmit={handleCalculate} className="space-y-5">
          <div>
            <label htmlFor="billAmount" className="block text-sm font-medium text-[#232a34] mb-1">
              Bill Amount ($)
            </label>
            <input
              id="billAmount"
              type="number"
              step="0.01"
              min="0"
              value={billAmount}
              onChange={(e) => setBillAmount(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            />
          </div>

          <div>
            <label htmlFor="tipPercent" className="block text-sm font-medium text-[#232a34] mb-2">
              Tip Percentage (%)
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {QUICK_TIPS.map((pct) => (
                <button
                  key={pct}
                  type="button"
                  onClick={() => handleQuickTip(pct)}
                  className={`px-3.5 py-1.5 rounded-lg text-sm font-semibold border transition-colors ${
                    tipPercent === String(pct)
                      ? 'bg-[#076a50] text-white border-[#076a50]'
                      : 'bg-[#f8fafb] text-[#232a34] border-[#edf0f3] hover:bg-gray-100'
                  }`}
                >
                  {pct}%
                </button>
              ))}
            </div>
            <input
              id="tipPercent"
              type="number"
              step="0.5"
              min="0"
              value={tipPercent}
              onChange={(e) => setTipPercent(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            />
          </div>

          <div>
            <label htmlFor="splitBetween" className="block text-sm font-medium text-[#232a34] mb-1">
              Split Between (People)
            </label>
            <input
              id="splitBetween"
              type="number"
              min="1"
              step="1"
              value={splitBetween}
              onChange={(e) => setSplitBetween(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            />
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
              Calculate Tip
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
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#e7eeea] rounded-lg p-4 text-center">
                <p className="text-xs font-medium text-[#076a50] mb-1">Tip Amount</p>
                <p className="text-xl font-extrabold text-[#232a34]">
                  {formatCurrency(result.tipAmount)}
                </p>
              </div>
              <div className="bg-[#e7eeea] rounded-lg p-4 text-center">
                <p className="text-xs font-medium text-[#076a50] mb-1">Total Bill</p>
                <p className="text-xl font-extrabold text-[#232a34]">
                  {formatCurrency(result.totalBill)}
                </p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-4 text-center">
                <p className="text-xs text-[#64707e] mb-1">Tip / Person</p>
                <p className="text-xl font-bold text-[#232a34]">
                  {formatCurrency(result.perPersonTip)}
                </p>
              </div>
              <div className="bg-[#f8fafb] rounded-lg p-4 text-center">
                <p className="text-xs text-[#64707e] mb-1">Total / Person</p>
                <p className="text-xl font-bold text-[#232a34]">
                  {formatCurrency(result.perPersonTotal)}
                </p>
              </div>
            </div>

            <StepExplanation
              steps={[
                {
                  label: 'Calculate Tip',
                  value: `${formatCurrency(parseFloat(billAmount) || 0)} × ${tipPercent}% = ${formatCurrency(
                    result.tipAmount
                  )}`,
                },
                {
                  label: 'Add to Bill',
                  value: `${formatCurrency(parseFloat(billAmount) || 0)} + ${formatCurrency(
                    result.tipAmount
                  )} = ${formatCurrency(result.totalBill)}`,
                },
                {
                  label: 'Split Per Person',
                  value: `${formatCurrency(result.totalBill)} ÷ ${splitBetween || 1} = ${formatCurrency(
                    result.perPersonTotal
                  )} each`,
                },
              ]}
            />
          </div>
        )}
      </div>

      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Example Tip Calculations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">$60 Dinner, 20% Tip, 1 Person</h3>
            <p className="text-[#455363]">Tip = $12.00 | Total Bill = $72.00</p>
          </div>
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">$120 Group Bill, 18% Tip, 4 People</h3>
            <p className="text-[#455363]">
              Tip = $21.60 | Total = $141.60 | $35.40 per person
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
