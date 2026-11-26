'use client';

import { useState } from 'react';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { convertLength, lengthUnits, lengthUnitLabels } from '@/lib/calculations/conversion';

const faqs = [
  {
    question: 'How many feet are in a meter?',
    answer: '1 meter equals approximately 3.28084 feet (since 1 foot = 0.3048 meters exactly).',
  },
  {
    question: 'How do I convert miles to kilometers?',
    answer: 'Multiply the number of miles by 1.609344 to get kilometers.',
  },
  {
    question: 'How many inches are in a foot?',
    answer: 'There are exactly 12 inches in 1 foot, and 3 feet (36 inches) in 1 yard.',
  },
  {
    question: 'What is the difference between metric and imperial length units?',
    answer:
      'Metric units (millimeters, centimeters, meters, kilometers) scale by powers of 10, while imperial/US customary units (inches, feet, yards, miles) use historical ratios.',
  },
];

export default function LengthConverterCalculator() {
  const [value, setValue] = useState('10');
  const [fromUnit, setFromUnit] = useState('meter');
  const [toUnit, setToUnit] = useState('foot');

  const numValue = parseFloat(value);
  const isValid = value.trim() !== '' && !isNaN(numValue);
  const converted = isValid ? convertLength(numValue, fromUnit, toUnit) : null;

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleReset = () => {
    setValue('1');
    setFromUnit('meter');
    setToUnit('foot');
  };

  const oneUnitFactor = convertLength(1, fromUnit, toUnit);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm space-y-5">
        <div>
          <label htmlFor="lengthValue" className="block text-sm font-medium text-[#232a34] mb-1">
            Value to Convert
          </label>
          <input
            id="lengthValue"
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
            <label htmlFor="fromLength" className="block text-sm font-medium text-[#232a34] mb-1">
              From
            </label>
            <select
              id="fromLength"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            >
              {lengthUnits.map((u) => (
                <option key={u} value={u}>
                  {lengthUnitLabels[u]}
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
            <label htmlFor="toLength" className="block text-sm font-medium text-[#232a34] mb-1">
              To
            </label>
            <select
              id="toLength"
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            >
              {lengthUnits.map((u) => (
                <option key={u} value={u}>
                  {lengthUnitLabels[u]}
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
              <p className="text-sm font-medium text-[#076a50] mb-1">Converted Length</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#232a34]">
                {Number(converted.toPrecision(8)).toLocaleString()}
              </p>
              <p className="text-sm text-[#455363] mt-1">
                {value} {lengthUnitLabels[fromUnit]} = {Number(converted.toPrecision(8)).toLocaleString()}{' '}
                {lengthUnitLabels[toUnit]}
              </p>
            </div>

            <StepExplanation
              steps={[
                {
                  label: 'Conversion Factor',
                  value: `1 ${lengthUnitLabels[fromUnit]} = ${Number(
                    oneUnitFactor.toPrecision(6)
                  )} ${lengthUnitLabels[toUnit]}`,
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

      {/* Common Conversions Reference */}
      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Common Length Conversions</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 meter = 3.28084 feet</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 kilometer = 0.621371 miles</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 inch = 2.54 centimeters</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">1 mile = 1.60934 kilometers</div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
