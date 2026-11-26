'use client';

import { useState } from 'react';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { convertWeight, weightUnits, weightUnitLabels } from '@/lib/calculations/conversion';

const faqs = [
  {
    question: 'How many pounds are in a kilogram?',
    answer: '1 kilogram equals approximately 2.20462 pounds.',
  },
  {
    question: 'How do I convert ounces to grams?',
    answer: 'Multiply ounces by 28.3495 to get grams.',
  },
  {
    question: 'What is a stone in pounds?',
    answer: '1 stone equals exactly 14 pounds (about 6.35029 kilograms).',
  },
  {
    question: 'What is the difference between mass and weight?',
    answer:
      'Mass measures the amount of matter in an object (in kilograms or grams), while weight is the gravitational force acting on that mass. In everyday usage on Earth, both are converted interchangeably.',
  },
];

export default function WeightConverterCalculator() {
  const [value, setValue] = useState('70');
  const [fromUnit, setFromUnit] = useState('kilogram');
  const [toUnit, setToUnit] = useState('pound');

  const numValue = parseFloat(value);
  const isValid = value.trim() !== '' && !isNaN(numValue);
  const converted = isValid ? convertWeight(numValue, fromUnit, toUnit) : null;

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleReset = () => {
    setValue('1');
    setFromUnit('kilogram');
    setToUnit('pound');
  };

  const oneUnitFactor = convertWeight(1, fromUnit, toUnit);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm space-y-5">
        <div>
          <label htmlFor="weightValue" className="block text-sm font-medium text-[#232a34] mb-1">
            Value to Convert
          </label>
          <input
            id="weightValue"
            type="number"
            step="any"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter a number"
            className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-end">
          <div>
            <label htmlFor="fromWeight" className="block text-sm font-medium text-[#232a34] mb-1">
              From
            </label>
            <select
              id="fromWeight"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            >
              {weightUnits.map((u) => (
                <option key={u} value={u}>
                  {weightUnitLabels[u]}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleSwap}
            className="p-2.5 rounded-lg border border-[#e8ebef] text-[#455363] hover:bg-[#f8fafb] flex items-center justify-center"
            aria-label="Swap units"
          >
            <ArrowLeftRight className="w-5 h-5" />
          </button>

          <div>
            <label htmlFor="toWeight" className="block text-sm font-medium text-[#232a34] mb-1">
              To
            </label>
            <select
              id="toWeight"
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            >
              {weightUnits.map((u) => (
                <option key={u} value={u}>
                  {weightUnitLabels[u]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {!isValid && value.trim() !== '' && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" role="alert">
            Please enter a valid number.
          </div>
        )}

        <button
          type="button"
          onClick={handleReset}
          className="w-full py-2.5 border border-[#e8ebef] text-[#232a34] font-semibold rounded-lg hover:bg-[#f8fafb] transition-colors flex items-center justify-center gap-2 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>

        {converted !== null && (
          <div className="pt-4 border-t border-[#edf0f3]">
            <div className="bg-[#e7eeea] rounded-xl p-5 text-center">
              <p className="text-sm font-medium text-[#076a50] mb-1">Converted Weight</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#232a34]">
                {Number(converted.toPrecision(8)).toLocaleString()}
              </p>
              <p className="text-sm text-[#455363] mt-1">
                {value} {weightUnitLabels[fromUnit]} = {Number(converted.toPrecision(8)).toLocaleString()}{' '}
                {weightUnitLabels[toUnit]}
              </p>
            </div>

            <StepExplanation
              steps={[
                {
                  label: 'Conversion Factor',
                  value: `1 ${weightUnitLabels[fromUnit]} = ${Number(
                    oneUnitFactor.toPrecision(6)
                  )} ${weightUnitLabels[toUnit]}`,
                },
                {
                  label: 'Calculation',
                  value: `${value} × ${Number(oneUnitFactor.toPrecision(6))} = ${Number(
                    converted.toPrecision(8)
                  )}`,
                },
              ]}
            />
          </div>
        )}
      </div>

      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Common Weight Conversions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 kilogram = 2.20462 pounds</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 pound = 16 ounces = 453.592 grams</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 ounce = 28.3495 grams</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 stone = 14 pounds = 6.35029 kg</div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
