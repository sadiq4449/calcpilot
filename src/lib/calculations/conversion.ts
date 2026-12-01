// ── Length Conversion ──

const lengthToMeters: Record<string, number> = {
  meter: 1,
  kilometer: 1000,
  centimeter: 0.01,
  millimeter: 0.001,
  mile: 1609.344,
  yard: 0.9144,
  foot: 0.3048,
  inch: 0.0254,
  nauticalMile: 1852,
};

export const lengthUnits = Object.keys(lengthToMeters);

export const lengthUnitLabels: Record<string, string> = {
  meter: 'Meters (m)',
  kilometer: 'Kilometers (km)',
  centimeter: 'Centimeters (cm)',
  millimeter: 'Millimeters (mm)',
  mile: 'Miles (mi)',
  yard: 'Yards (yd)',
  foot: 'Feet (ft)',
  inch: 'Inches (in)',
  nauticalMile: 'Nautical Miles (nmi)',
};

export function convertLength(value: number, from: string, to: string): number {
  if (!Number.isFinite(value)) return 0;
  const meters = value * (lengthToMeters[from] ?? 1);
  return meters / (lengthToMeters[to] ?? 1);
}

// ── Weight Conversion ──

const weightToKg: Record<string, number> = {
  kilogram: 1,
  gram: 0.001,
  milligram: 0.000001,
  metricTon: 1000,
  pound: 0.453592,
  ounce: 0.0283495,
  stone: 6.35029,
};

export const weightUnits = Object.keys(weightToKg);

export const weightUnitLabels: Record<string, string> = {
  kilogram: 'Kilograms (kg)',
  gram: 'Grams (g)',
  milligram: 'Milligrams (mg)',
  metricTon: 'Metric Tons (t)',
  pound: 'Pounds (lb)',
  ounce: 'Ounces (oz)',
  stone: 'Stone (st)',
};

export function convertWeight(value: number, from: string, to: string): number {
  if (!Number.isFinite(value)) return 0;
  const kg = value * (weightToKg[from] ?? 1);
  return kg / (weightToKg[to] ?? 1);
}

// ── Temperature Conversion ──

export type TempUnit = 'celsius' | 'fahrenheit' | 'kelvin';

export const tempUnits: TempUnit[] = ['celsius', 'fahrenheit', 'kelvin'];

export const tempUnitLabels: Record<TempUnit, string> = {
  celsius: 'Celsius (°C)',
  fahrenheit: 'Fahrenheit (°F)',
  kelvin: 'Kelvin (K)',
};

export function convertTemperature(value: number, from: TempUnit, to: TempUnit): number {
  if (!Number.isFinite(value)) return 0;
  // Convert to Celsius first
  let celsius: number;
  switch (from) {
    case 'celsius':
      celsius = value;
      break;
    case 'fahrenheit':
      celsius = (value - 32) * (5 / 9);
      break;
    case 'kelvin':
      celsius = value - 273.15;
      break;
  }
  // Convert from Celsius
  switch (to) {
    case 'celsius':
      return celsius;
    case 'fahrenheit':
      return celsius * (9 / 5) + 32;
    case 'kelvin':
      return celsius + 273.15;
  }
}

// ── Speed Conversion ──

const speedToMs: Record<string, number> = {
  metersPerSecond: 1,
  kilometersPerHour: 1 / 3.6,
  milesPerHour: 0.44704,
  knots: 0.514444,
  feetPerSecond: 0.3048,
};

export const speedUnits = Object.keys(speedToMs);

export const speedUnitLabels: Record<string, string> = {
  metersPerSecond: 'Meters/second (m/s)',
  kilometersPerHour: 'Kilometers/hour (km/h)',
  milesPerHour: 'Miles/hour (mph)',
  knots: 'Knots (kn)',
  feetPerSecond: 'Feet/second (ft/s)',
};

export function convertSpeed(value: number, from: string, to: string): number {
  if (!Number.isFinite(value)) return 0;
  const ms = value * (speedToMs[from] ?? 1);
  return ms / (speedToMs[to] ?? 1);
}
