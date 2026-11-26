'use client';

import { useState, type FormEvent } from 'react';
import { RotateCcw, Tag, Percent, DollarSign } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateDiscount } from '@/lib/calculations/everyday';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/utils';

interface ComputedDiscount {
  originalPrice: number;
  discount1Percent: number;
  discount1Amount: number;
  priceAfterFirst: number;
  discount2Percent: number;
  discount2Amount: number;
  subtotalAfterDiscounts: number;
  totalSavings: number;
  savedPercentage: number;
  taxPercent: number;
  taxAmount: number;
  finalPrice: number;
}

const EXAMPLES = [
  {
    title: 'Single 25% Discount',
    description: '$80.00 item with 25% off',
    originalPrice: '80',
    discountPercent: '25',
    secondDiscount: '',
    salesTax: '',
    summary: 'Final: $60.00 (Save $20.00)',
  },
  {
    title: 'Stackable Discounts (20% + 15%)',
    description: '$120.00 item with 20% off + extra 15% off',
    originalPrice: '120',
    discountPercent: '20',
    secondDiscount: '15',
    salesTax: '',
    summary: 'Final: $81.60 (Save $38.40 / 32%)',
  },
  {
    title: 'Discount + Sales Tax',
    description: '$250.00 item with 30% off + 8% tax',
    originalPrice: '250',
    discountPercent: '30',
    secondDiscount: '',
    salesTax: '8',
    summary: 'Final: $189.00 (Save $75.00)',
  },
];

const FAQS = [
  {
    question: 'How to calculate discount?',
    answer:
      'To calculate the discount amount, multiply the original price by the discount percentage divided by 100: Discount Amount = Original Price × (Discount % ÷ 100). For example, 25% off an $80 item is $80 × 0.25 = $20 saved.',
  },
  {
    question: 'How to calculate sale price?',
    answer:
      'Subtract the discount amount from the original price: Sale Price = Original Price − Discount Amount. You can also multiply directly by the remaining percentage: Sale Price = Original Price × (1 − Discount % ÷ 100). For 25% off $80, $80 × 0.75 = $60.',
  },
  {
    question: 'Do discounts stack?',
    answer:
      'When two discounts stack, they are applied sequentially rather than added together. The second discount is taken off the already-reduced price, not the original price. For example, 20% off followed by an extra 15% off equals a 32% total discount—not 35%—because 1 − (0.80 × 0.85) = 0.32.',
  },
  {
    question: 'How to calculate discount percentage from two prices?',
    answer:
      'Subtract the sale price from the original price to find the savings, divide by the original price, and multiply by 100: Discount % = ((Original Price − Sale Price) ÷ Original Price) × 100. For example, an item marked down from $80 to $60 is (($80 − $60) ÷ $80) × 100 = 25% off.',
  },
];

function computeResult(
  price: number,
  d1: number,
  d2: number,
  tax: number
): ComputedDiscount {
  const first = calculateDiscount(price, d1);
  const second =
    d2 > 0
      ? calculateDiscount(first.finalPrice, d2)
      : { discountAmount: 0, finalPrice: first.finalPrice, savedPercentage: 0 };

  const totalSavings = first.discountAmount + second.discountAmount;
  const savedPercentage = price > 0 ? (totalSavings / price) * 100 : 0;
  const subtotalAfterDiscounts = second.finalPrice;
  const taxAmount = tax > 0 ? (tax / 100) * subtotalAfterDiscounts : 0;
  const finalPrice = subtotalAfterDiscounts + taxAmount;

  return {
    originalPrice: price,
    discount1Percent: d1,
    discount1Amount: first.discountAmount,
    priceAfterFirst: first.finalPrice,
    discount2Percent: d2,
    discount2Amount: second.discountAmount,
    subtotalAfterDiscounts,
    totalSavings,
    savedPercentage,
    taxPercent: tax,
    taxAmount,
    finalPrice,
  };
}

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState('100');
  const [discountPercent, setDiscountPercent] = useState('20');
  const [secondDiscount, setSecondDiscount] = useState('');
  const [salesTax, setSalesTax] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ComputedDiscount | null>(() =>
    computeResult(100, 20, 0, 0)
  );

  const runCalculation = (
    priceStr: string,
    d1Str: string,
    d2Str: string,
    taxStr: string
  ) => {
    const price = parseFloat(priceStr);
    const d1 = parseFloat(d1Str);
    const d2 = d2Str.trim() === '' ? 0 : parseFloat(d2Str);
    const tax = taxStr.trim() === '' ? 0 : parseFloat(taxStr);

    if (Number.isNaN(price) || price <= 0) {
      setError('Please enter a valid original price greater than 0.');
      setResult(null);
      return;
    }

    if (Number.isNaN(d1) || d1 < 0 || d1 > 100) {
      setError('Please enter a discount percentage between 0% and 100%.');
      setResult(null);
      return;
    }

    if (Number.isNaN(d2) || d2 < 0 || d2 > 100) {
      setError('Second discount percentage must be between 0% and 100%.');
      setResult(null);
      return;
    }

    if (Number.isNaN(tax) || tax < 0 || tax > 100) {
      setError('Sales tax percentage must be between 0% and 100%.');
      setResult(null);
      return;
    }

    setError(null);
    setResult(computeResult(price, d1, d2, tax));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCalculation(originalPrice, discountPercent, secondDiscount, salesTax);
  };

  const handleReset = () => {
    setOriginalPrice('');
    setDiscountPercent('');
    setSecondDiscount('');
    setSalesTax('');
    setError(null);
    setResult(null);
  };

  const applyExample = (ex: (typeof EXAMPLES)[number]) => {
    setOriginalPrice(ex.originalPrice);
    setDiscountPercent(ex.discountPercent);
    setSecondDiscount(ex.secondDiscount);
    setSalesTax(ex.salesTax);
    runCalculation(ex.originalPrice, ex.discountPercent, ex.secondDiscount, ex.salesTax);
  };

  const steps: { label: string; value: string }[] = result
    ? [
        {
          label: 'Original Price',
          value: formatCurrency(result.originalPrice),
        },
        {
          label: `First Discount (${formatNumber(result.discount1Percent)}%)`,
          value: `${formatCurrency(result.originalPrice)} × ${formatNumber(result.discount1Percent)}% = ${formatCurrency(result.discount1Amount)} off → ${formatCurrency(result.priceAfterFirst)}`,
        },
        ...(result.discount2Percent > 0
          ? [
              {
                label: `Second Stackable Discount (${formatNumber(result.discount2Percent)}%)`,
                value: `${formatCurrency(result.priceAfterFirst)} × ${formatNumber(result.discount2Percent)}% = ${formatCurrency(result.discount2Amount)} off → ${formatCurrency(result.subtotalAfterDiscounts)}`,
              },
            ]
          : []),
        {
          label: 'Total You Save',
          value: `${formatCurrency(result.totalSavings)} (${formatPercent(result.savedPercentage)} total discount)`,
        },
        ...(result.taxPercent > 0
          ? [
              {
                label: `Sales Tax (${formatNumber(result.taxPercent)}%)`,
                value: `${formatCurrency(result.subtotalAfterDiscounts)} × ${formatNumber(result.taxPercent)}% = ${formatCurrency(result.taxAmount)}`,
              },
            ]
          : []),
        {
          label: result.taxPercent > 0 ? 'Final Price (with Tax)' : 'Final Sale Price',
          value: formatCurrency(result.finalPrice),
        },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] shadow-sm p-6 sm:p-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="original-price"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Original Price ($)
              </label>
              <div className="relative">
                <input
                  id="original-price"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 100"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="discount-percent"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Discount (%)
              </label>
              <input
                id="discount-percent"
                type="number"
                step="any"
                min="0"
                max="100"
                placeholder="e.g. 20"
                value={discountPercent}
                onChange={(e) => setDiscountPercent(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="second-discount"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Second Discount (%) <span className="text-gray-400 font-normal">(optional, stackable)</span>
              </label>
              <input
                id="second-discount"
                type="number"
                step="any"
                min="0"
                max="100"
                placeholder="e.g. 10"
                value={secondDiscount}
                onChange={(e) => setSecondDiscount(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="sales-tax"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Sales Tax (%) <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <input
                id="sales-tax"
                type="number"
                step="any"
                min="0"
                max="100"
                placeholder="e.g. 8.25"
                value={salesTax}
                onChange={(e) => setSalesTax(e.target.value)}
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
              Calculate Discount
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
          <div className="mt-8 pt-6 border-t border-[#edf0f3]">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50/70 border border-blue-200 rounded-xl p-6 text-center mb-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#076a50] mb-1">
                {result.taxPercent > 0 ? 'Final Price (Including Sales Tax)' : 'Final Sale Price'}
              </p>
              <p className="text-4xl sm:text-5xl font-extrabold text-[#232a34] tracking-tight">
                {formatCurrency(result.finalPrice)}
              </p>
              {result.taxPercent > 0 && (
                <p className="mt-2 text-xs text-[#455363]">
                  Sale Price Before Tax: {formatCurrency(result.subtotalAfterDiscounts)} + Tax:{' '}
                  {formatCurrency(result.taxAmount)}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-green-50/70 border border-green-200 rounded-lg p-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-green-700 mb-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>You Save</span>
                </div>
                <p className="text-xl font-bold text-green-800">
                  {formatCurrency(result.totalSavings)}
                </p>
              </div>

              <div className="bg-[#e7eeea]/60 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#076a50] mb-1">
                  <Percent className="w-3.5 h-3.5" />
                  <span>Savings Percentage</span>
                </div>
                <p className="text-xl font-bold text-blue-900">
                  {formatPercent(result.savedPercentage)}
                </p>
              </div>

              <div className="bg-[#f8fafb] border border-[#edf0f3] rounded-lg p-4">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#455363] mb-1">
                  <Tag className="w-3.5 h-3.5" />
                  <span>Original Price</span>
                </div>
                <p className="text-xl font-bold text-[#232a34]">
                  {formatCurrency(result.originalPrice)}
                </p>
              </div>
            </div>

            <StepExplanation steps={steps} />
          </div>
        )}
      </div>

      {/* Example Calculations */}
      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-lg font-bold text-[#232a34] mb-1">Example Calculations</h2>
        <p className="text-sm text-[#64707e] mb-4">
          Click any example below to load it into the calculator.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXAMPLES.map((ex, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyExample(ex)}
              className="text-left p-4 rounded-lg border border-[#edf0f3] hover:border-[#076a50]/40 hover:bg-[#e7eeea]/40 transition-all"
            >
              <p className="text-sm font-semibold text-[#232a34]">{ex.title}</p>
              <p className="text-xs text-[#455363] mt-1">{ex.description}</p>
              <p className="text-xs font-semibold text-[#076a50] mt-2">{ex.summary}</p>
            </button>
          ))}
        </div>
      </section>

      <FAQSection faqs={FAQS} />
    </div>
  );
}
