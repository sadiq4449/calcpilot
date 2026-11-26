'use client';

import { useState } from 'react';
import { ArrowLeftRight, RotateCcw, Thermometer } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import {
  convertTemperature,
  tempUnits,
  tempUnitLabels,
  type TempUnit,
} from '@/lib/calculations/conversion';
import { formatNumber } from '@/lib/utils';

const unitSymbols: Record<TempUnit, string> = {
  celsius: '°C',
  fahrenheit: '°F',
  kelvin: 'K',
};

interface ReferencePoint {
  name: string;
  description: string;
  value: number;
  unit: TempUnit;
}

const referencePoints: ReferencePoint[] = [
  {
    name: 'Absolute Zero',
    description: 'Lowest theoretically possible temperature',
    value: 0,
    unit: 'kelvin',
  },
  {
    name: 'Celsius & Fahrenheit Equal',
    description: 'The temperature where °C and °F match',
    value: -40,
    unit: 'celsius',
  },
  {
    name: 'Water Freezing Point',
    description: 'Standard freezing point of pure water',
    value: 0,
    unit: 'celsius',
  },
  {
    name: 'Room Temperature',
    description: 'Typical comfortable indoor temperature',
    value: 20,
    unit: 'celsius',
  },
  {
    name: 'Normal Body Temperature',
    description: 'Average healthy human body temperature',
    value: 37,
    unit: 'celsius',
  },
  {
    name: 'Water Boiling Point',
    description: 'Boiling point of water at sea level',
    value: 100,
    unit: 'celsius',
  },
];

const faqs = [
  {
    question: 'How to convert Celsius to Fahrenheit?',
    answer:
      'To convert Celsius to Fahrenheit, multiply the Celsius temperature by 9/5 (or 1.8) and then add 32. The formula is °F = (°C × 9/5) + 32. For example, 25 °C × 1.8 + 32 = 77 °F.',
  },
  {
    question: 'What is absolute zero?',
    answer:
      'Absolute zero is the lowest possible temperature in physics, where all thermal motion of particles theoretically stops. It equals 0 Kelvin (0 K), -273.15 °C, or -459.67 °F.',
  },
  {
    question: 'What is normal body temperature?',
    answer:
      'Normal human body temperature is approximately 37 °C, which equals 98.6 °F or 310.15 K. Healthy readings can vary slightly between 36.1 °C (97 °F) and 37.2 °C (99 °F) depending on time of day and measurement method.',
  },
  {
    question: 'Celsius vs Fahrenheit — which countries use which?',
    answer:
      'Nearly every country in the world uses Celsius (°C) as the official temperature scale for weather, cooking, and science. Fahrenheit (°F) is primarily used for everyday weather and cooking in the United States and a few territories such as the Bahamas, Belize, Cayman Islands, and Liberia.',
  },
];

function getConversionSteps(
  value: number,
  from: TempUnit,
  to: TempUnit
): { label: string; value: string }[] {
  const result = convertTemperature(value, from, to);

  if (from === to) {
    return [
      {
        label: 'Input Temperature',
        value: `${formatNumber(value)} ${unitSymbols[from]}`,
      },
      {
        label: 'Conversion Rule',
        value: `Source and target units are both ${tempUnitLabels[from]}, so the value stays unchanged.`,
      },
      {
        label: 'Result',
        value: `${formatNumber(result)} ${unitSymbols[to]}`,
      },
    ];
  }

  if (from === 'celsius' && to === 'fahrenheit') {
    const scaled = value * (9 / 5);
    return [
      { label: 'Formula', value: '°F = (°C × 9/5) + 32' },
      {
        label: 'Multiply by 9/5 (1.8)',
        value: `${formatNumber(value)} × 1.8 = ${formatNumber(scaled)}`,
      },
      {
        label: 'Add 32',
        value: `${formatNumber(scaled)} + 32 = ${formatNumber(result)} °F`,
      },
    ];
  }

  if (from === 'celsius' && to === 'kelvin') {
    return [
      { label: 'Formula', value: 'K = °C + 273.15' },
      {
        label: 'Add 273.15',
        value: `${formatNumber(value)} + 273.15 = ${formatNumber(result)} K`,
      },
    ];
  }

  if (from === 'fahrenheit' && to === 'celsius') {
    const diff = value - 32;
    return [
      { label: 'Formula', value: '°C = (°F − 32) × 5/9' },
      {
        label: 'Subtract 32',
        value: `${formatNumber(value)} − 32 = ${formatNumber(diff)}`,
      },
      {
        label: 'Multiply by 5/9',
        value: `${formatNumber(diff)} × 5/9 = ${formatNumber(result)} °C`,
      },
    ];
  }

  if (from === 'fahrenheit' && to === 'kelvin') {
    const celsius = convertTemperature(value, 'fahrenheit', 'celsius');
    return [
      { label: 'Formula', value: 'K = (°F − 32) × 5/9 + 273.15' },
      {
        label: 'Convert Fahrenheit to Celsius',
        value: `(${formatNumber(value)} − 32) × 5/9 = ${formatNumber(celsius)} °C`,
      },
      {
        label: 'Convert Celsius to Kelvin',
        value: `${formatNumber(celsius)} + 273.15 = ${formatNumber(result)} K`,
      },
    ];
  }

  if (from === 'kelvin' && to === 'celsius') {
    return [
      { label: 'Formula', value: '°C = K − 273.15' },
      {
        label: 'Subtract 273.15',
        value: `${formatNumber(value)} − 273.15 = ${formatNumber(result)} °C`,
      },
    ];
  }

  // kelvin -> fahrenheit
  const celsius = convertTemperature(value, 'kelvin', 'celsius');
  return [
    { label: 'Formula', value: '°F = (K − 273.15) × 9/5 + 32' },
    {
      label: 'Convert Kelvin to Celsius',
      value: `${formatNumber(value)} − 273.15 = ${formatNumber(celsius)} °C`,
    },
    {
      label: 'Convert Celsius to Fahrenheit',
      value: `(${formatNumber(celsius)} × 9/5) + 32 = ${formatNumber(result)} °F`,
    },
  ];
}

export default function TemperatureConverterCalculator() {
  const [inputValue, setInputValue] = useState<string>('25');
  const [fromUnit, setFromUnit] = useState<TempUnit>('celsius');
  const [toUnit, setToUnit] = useState<TempUnit>('fahrenheit');
  const [error, setError] = useState<string>('');

  const trimmed = inputValue.trim();
  const parsedValue = trimmed === '' ? NaN : Number(trimmed);
  const isValidNumber =
    trimmed !== '' && !Number.isNaN(parsedValue) && Number.isFinite(parsedValue);

  const handleInputChange = (val: string) => {
    setInputValue(val);
    const nextTrimmed = val.trim();
    if (nextTrimmed === '') {
      setError('Please enter a temperature value.');
      return;
    }
    if (nextTrimmed === '-' || nextTrimmed === '.' || nextTrimmed === '-.') {
      setError('');
      return;
    }
    const num = Number(nextTrimmed);
    if (Number.isNaN(num) || !Number.isFinite(num)) {
      setError('Please enter a valid numeric temperature.');
      return;
    }
    setError('');
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidNumber) {
      setError('Please enter a valid numeric temperature.');
      return;
    }
    setError('');
  };

  const handleReset = () => {
    setInputValue('25');
    setFromUnit('celsius');
    setToUnit('fahrenheit');
    setError('');
  };

  const handleSwapUnits = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  const applyReferencePoint = (point: ReferencePoint) => {
    setInputValue(String(point.value));
    setFromUnit(point.unit);
    setToUnit(point.unit === 'celsius' ? 'fahrenheit' : 'celsius');
    setError('');
  };

  const convertedTarget = isValidNumber
    ? convertTemperature(parsedValue, fromUnit, toUnit)
    : null;
  const kelvinValue = isValidNumber
    ? convertTemperature(parsedValue, fromUnit, 'kelvin')
    : null;
  const isBelowAbsoluteZero = kelvinValue !== null && kelvinValue < -1e-9;

  const steps = isValidNumber
    ? getConversionSteps(parsedValue, fromUnit, toUnit)
    : [];

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleCalculate} noValidate className="space-y-5">
          <div>
            <label
              htmlFor="temperature-value"
              className="block text-sm font-medium text-[#232a34] mb-1.5"
            >
              Temperature Value
            </label>
            <input
              id="temperature-value"
              type="number"
              step="any"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Enter temperature (e.g., 25, -40, 98.6)"
              className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
            />
            {error && (
              <p className="mt-1.5 text-sm text-red-600" role="alert">
                {error}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-end">
            <div>
              <label
                htmlFor="from-unit"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                From Unit
              </label>
              <select
                id="from-unit"
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value as TempUnit)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
              >
                {tempUnits.map((unit) => (
                  <option key={unit} value={unit}>
                    {tempUnitLabels[unit]}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleSwapUnits}
              aria-label="Swap temperature units"
              title="Swap units"
              className="px-3 py-2.5 rounded-lg border border-[#e8ebef] text-[#455363] hover:bg-[#f8fafb] hover:text-[#076a50] transition-colors flex items-center justify-center"
            >
              <ArrowLeftRight className="w-4 h-4" />
            </button>

            <div>
              <label
                htmlFor="to-unit"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                To Unit
              </label>
              <select
                id="to-unit"
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value as TempUnit)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
              >
                {tempUnits.map((unit) => (
                  <option key={unit} value={unit}>
                    {tempUnitLabels[unit]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="submit"
              className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
            >
              Convert Temperature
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

        {isValidNumber && convertedTarget !== null && (
          <div className="mt-6 pt-6 border-t border-[#edf0f3] space-y-5">
            {isBelowAbsoluteZero && (
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-800">
                Note: {formatNumber(parsedValue)} {unitSymbols[fromUnit]} is below
                absolute zero (0 K / -273.15 °C / -459.67 °F), which is below the
                lowest physically possible temperature.
              </div>
            )}

            <div className="bg-[#e7eeea] border border-blue-200 rounded-xl p-5 flex items-center justify-between flex-wrap gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#076a50] mb-1">
                  Converted Result
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-[#232a34]">
                  {formatNumber(parsedValue)} {unitSymbols[fromUnit]} ={' '}
                  <span className="text-[#076a50]">
                    {formatNumber(convertedTarget)} {unitSymbols[toUnit]}
                  </span>
                </p>
              </div>
              <div className="w-11 h-11 rounded-full bg-blue-100 text-[#076a50] flex items-center justify-center">
                <Thermometer className="w-5 h-5" />
              </div>
            </div>

            <div>
              <h2 className="text-sm font-semibold text-[#232a34] mb-3">
                All Temperature Scales
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {tempUnits.map((unit) => {
                  const val = convertTemperature(parsedValue, fromUnit, unit);
                  const isTarget = unit === toUnit;
                  const isSource = unit === fromUnit;

                  return (
                    <div
                      key={unit}
                      className={`p-4 rounded-lg border transition-colors ${
                        isTarget
                          ? 'border-blue-500 bg-[#e7eeea]/60'
                          : 'border-[#edf0f3] bg-[#f8fafb]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-medium text-[#64707e]">
                          {tempUnitLabels[unit]}
                        </span>
                        {isTarget && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 text-[#076a50]">
                            Target
                          </span>
                        )}
                        {!isTarget && isSource && (
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-gray-200 text-[#232a34]">
                            Input
                          </span>
                        )}
                      </div>
                      <p className="text-xl font-bold text-[#232a34]">
                        {formatNumber(val)} {unitSymbols[unit]}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <StepExplanation steps={steps} />
          </div>
        )}
      </div>

      {/* Common Reference Points / Example Calculations */}
      <section className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-[#232a34]">
            Common Reference Points &amp; Examples
          </h2>
          <p className="text-sm text-[#455363] mt-1">
            Click any reference point below to load it into the converter.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#edf0f3] text-[#64707e] text-xs uppercase">
                <th className="py-2.5 pr-4 font-semibold">Reference Point</th>
                <th className="py-2.5 px-3 font-semibold">Celsius (°C)</th>
                <th className="py-2.5 px-3 font-semibold">Fahrenheit (°F)</th>
                <th className="py-2.5 px-3 font-semibold">Kelvin (K)</th>
                <th className="py-2.5 pl-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {referencePoints.map((point) => {
                const c = convertTemperature(point.value, point.unit, 'celsius');
                const f = convertTemperature(point.value, point.unit, 'fahrenheit');
                const k = convertTemperature(point.value, point.unit, 'kelvin');

                return (
                  <tr key={point.name} className="hover:bg-[#e7eeea]/40 transition-colors">
                    <td className="py-3 pr-4">
                      <p className="font-medium text-[#232a34]">{point.name}</p>
                      <p className="text-xs text-[#64707e]">{point.description}</p>
                    </td>
                    <td className="py-3 px-3 text-[#232a34] font-medium">
                      {formatNumber(c)} °C
                    </td>
                    <td className="py-3 px-3 text-[#232a34] font-medium">
                      {formatNumber(f)} °F
                    </td>
                    <td className="py-3 px-3 text-[#232a34] font-medium">
                      {formatNumber(k)} K
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => applyReferencePoint(point)}
                        className="px-3 py-1.5 text-xs font-semibold text-[#076a50] bg-[#e7eeea] hover:bg-blue-100 rounded-md transition-colors"
                      >
                        Try
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
