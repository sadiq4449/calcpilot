'use client';

import { useState } from 'react';
import { ArrowLeftRight, RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { convertSpeed, speedUnits, speedUnitLabels } from '@/lib/calculations/conversion';

const faqs = [
  {
    question: 'How do I convert mph to km/h?',
    answer: 'Multiply miles per hour by 1.60934 to get kilometers per hour. For example, 60 mph ≈ 96.56 km/h.',
  },
  {
    question: 'What is a knot?',
    answer:
      'A knot is a unit of speed equal to 1 nautical mile per hour, which is 1.852 km/h or approximately 1.15078 mph. It is commonly used in aviation and maritime navigation.',
  },
  {
    question: 'What is the speed of sound vs speed of light?',
    answer:
      'In dry air at 20°C, the speed of sound is about 343 m/s (767 mph or 1,235 km/h). The speed of light in a vacuum is 299,792,458 m/s.',
  },
  {
    question: 'What is the average human walking speed?',
    answer:
      'Typical human walking speed is about 3 mph (4.8 km/h or 1.34 m/s).',
  },
];

export default function SpeedConverterCalculator() {
  const [value, setValue] = useState('60');
  const [fromUnit, setFromUnit] = useState('milesPerHour');
  const [toUnit, setToUnit] = useState('kilometersPerHour');

  const numValue = parseFloat(value);
  const isValid = value.trim() !== '' && !isNaN(numValue);
  const converted = isValid ? convertSpeed(numValue, fromUnit, toUnit) : null;

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const handleReset = () => {
    setValue('1');
    setFromUnit('milesPerHour');
    setToUnit('kilometersPerHour');
  };

  const oneUnitFactor = convertSpeed(1, fromUnit, toUnit);

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm space-y-5">
        <div>
          <label htmlFor="speedValue" className="block text-sm font-medium text-[#232a34] mb-1">
            Speed Value
          </label>
          <input
            id="speedValue"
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
            <label htmlFor="fromSpeed" className="block text-sm font-medium text-[#232a34] mb-1">
              From
            </label>
            <select
              id="fromSpeed"
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            >
              {speedUnits.map((u) => (
                <option key={u} value={u}>
                  {speedUnitLabels[u]}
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
            <label htmlFor="toSpeed" className="block text-sm font-medium text-[#232a34] mb-1">
              To
            </label>
            <select
              id="toSpeed"
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
            >
              {speedUnits.map((u) => (
                <option key={u} value={u}>
                  {speedUnitLabels[u]}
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
              <p className="text-sm font-medium text-[#076a50] mb-1">Converted Speed</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-[#232a34]">
                {Number(converted.toPrecision(8)).toLocaleString()}
              </p>
              <p className="text-sm text-[#455363] mt-1">
                {value} {speedUnitLabels[fromUnit]} = {Number(converted.toPrecision(8)).toLocaleString()}{' '}
                {speedUnitLabels[toUnit]}
              </p>
            </div>

            <StepExplanation
              steps={[
                {
                  label: 'Conversion Factor',
                  value: `1 ${speedUnitLabels[fromUnit]} = ${Number(
                    oneUnitFactor.toPrecision(6)
                  )} ${speedUnitLabels[toUnit]}`,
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
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Common Speed References</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          <div className="p-3 bg-[#f8fafb] rounded-lg">Walking: ~3 mph (4.8 km/h)</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">Highway Driving: 65 mph (104.6 km/h)</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">Commercial Jet: ~550 mph (885 km/h)</div>
          <div className="p-3 bg-[#f8fafb] rounded-lg">Speed of Sound: 767 mph (343 m/s)</div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
