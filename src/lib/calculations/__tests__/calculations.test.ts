import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import {
  calculateGPA,
  calculateWeightedGPA,
  calculateCollegeGPA,
  calculateFinalGradeNeeded,
  calculateExamScore,
  percentageOf,
  whatPercentage,
  percentageChange,
} from '../education.ts';

import {
  calculateMortgage,
  calculateLoanPayment,
  calculateCompoundInterest,
  calculateSavings,
} from '../finance.ts';

import {
  calculateAge,
  calculateDateDifference,
  calculatePercentageChange,
  calculateDiscount,
  calculateTip,
  addTime,
  subtractTime,
} from '../everyday.ts';

import {
  convertLength,
  convertWeight,
  convertTemperature,
  convertSpeed,
} from '../conversion.ts';

describe('Education Calculations', () => {
  it('calculates unweighted GPA accurately', () => {
    const res = calculateGPA([
      { courseName: 'Math', credits: 4, grade: 'A' },
      { courseName: 'History', credits: 3, grade: 'B' },
    ]);
    assert.equal(res.totalCredits, 7);
    assert.ok(Math.abs(res.gpa - 25 / 7) < 1e-6);
  });

  it('calculates weighted GPA for honors and AP', () => {
    const res = calculateWeightedGPA([
      { courseName: 'AP Calc', credits: 4, grade: 'A', courseType: 'ap' },
      { courseName: 'Honors Eng', credits: 4, grade: 'A', courseType: 'honors' },
    ]);
    assert.equal(res.unweightedGPA, 4.0);
    assert.equal(res.weightedGPA, 4.75);
  });

  it('calculates college cumulative GPA with prior credits', () => {
    const res = calculateCollegeGPA(
      [{ courses: [{ courseName: 'CS', credits: 3, grade: 'A' }] }],
      3,
      3.0
    );
    assert.equal(res.totalCredits, 6);
    assert.equal(res.cumulativeGPA, 3.5);
  });

  it('calculates final grade needed', () => {
    const needed = calculateFinalGradeNeeded(85, 90, 20);
    assert.ok(Math.abs(needed - 110) < 1e-6);
  });

  it('calculates exam score and letter grade', () => {
    const res = calculateExamScore(45, 50);
    assert.equal(res.percentage, 90);
    assert.equal(res.letterGrade, 'A-');
  });

  it('calculates percentages', () => {
    assert.equal(percentageOf(25, 200), 50);
    assert.equal(whatPercentage(45, 60), 75);
    assert.equal(percentageChange(80, 100), 25);
  });
});

describe('Finance Calculations', () => {
  it('calculates mortgage monthly payment', () => {
    const res = calculateMortgage(300000, 60000, 6, 30, 3600, 1200);
    // Principal 240,000 at 6%/12 for 360 months -> P&I ≈ 1438.92
    assert.ok(Math.abs(res.monthlyPrincipalAndInterest - 1438.92) < 0.05);
    assert.equal(res.monthlyTax, 300);
    assert.equal(res.monthlyInsurance, 100);
    assert.ok(Math.abs(res.monthlyPayment - 1838.92) < 0.05);
  });

  it('calculates loan payment with 0% interest', () => {
    const res = calculateLoanPayment(12000, 0, 2);
    assert.equal(res.monthlyPayment, 500);
    assert.equal(res.totalInterest, 0);
  });

  it('calculates compound interest', () => {
    const res = calculateCompoundInterest(1000, 10, 2, 1, 0);
    assert.ok(Math.abs(res.futureValue - 1210) < 1e-6);
    assert.ok(Math.abs(res.totalInterestEarned - 210) < 1e-6);
  });

  it('calculates savings growth', () => {
    const res = calculateSavings(1000, 100, 0, 1);
    assert.equal(res.totalDeposited, 2200);
    assert.equal(res.futureValue, 2200);
    assert.equal(res.interestEarned, 0);
  });
});

describe('Everyday Calculations', () => {
  it('calculates exact age', () => {
    const res = calculateAge(new Date(2000, 0, 1), new Date(2026, 0, 1));
    assert.equal(res.years, 26);
    assert.equal(res.months, 0);
    assert.equal(res.days, 0);
  });

  it('calculates date difference', () => {
    const res = calculateDateDifference(new Date(2026, 0, 1), new Date(2026, 0, 15));
    assert.equal(res.totalDays, 14);
    assert.equal(res.totalWeeks, 2);
  });

  it('calculates percentage change', () => {
    const res = calculatePercentageChange(100, 75);
    assert.equal(res.change, 25);
    assert.equal(res.type, 'decrease');
    assert.equal(res.difference, -25);
  });

  it('calculates discount', () => {
    const res = calculateDiscount(200, 25);
    assert.equal(res.discountAmount, 50);
    assert.equal(res.finalPrice, 150);
  });

  it('calculates tip and split', () => {
    const res = calculateTip(100, 20, 4);
    assert.equal(res.tipAmount, 20);
    assert.equal(res.totalBill, 120);
    assert.equal(res.perPersonTip, 5);
    assert.equal(res.perPersonTotal, 30);
  });

  it('adds and subtracts time', () => {
    const sum = addTime({ hours: 1, minutes: 45, seconds: 50 }, { hours: 0, minutes: 20, seconds: 20 });
    assert.deepEqual(sum, { hours: 2, minutes: 6, seconds: 10 });

    const diff = subtractTime({ hours: 2, minutes: 0, seconds: 0 }, { hours: 0, minutes: 30, seconds: 0 });
    assert.deepEqual(diff, { hours: 1, minutes: 30, seconds: 0 });
  });
});

describe('Conversion Calculations', () => {
  it('converts length accurately', () => {
    assert.ok(Math.abs(convertLength(1, 'mile', 'kilometer') - 1.609344) < 1e-6);
    assert.ok(Math.abs(convertLength(1, 'foot', 'inch') - 12) < 1e-6);
  });

  it('converts weight accurately', () => {
    assert.ok(Math.abs(convertWeight(1, 'kilogram', 'gram') - 1000) < 1e-6);
    assert.ok(Math.abs(convertWeight(1, 'stone', 'pound') - 14) < 1e-3);
  });

  it('converts temperature accurately', () => {
    assert.equal(convertTemperature(0, 'celsius', 'fahrenheit'), 32);
    assert.equal(convertTemperature(212, 'fahrenheit', 'celsius'), 100);
    assert.equal(convertTemperature(0, 'celsius', 'kelvin'), 273.15);
  });

  it('converts speed accurately', () => {
    assert.ok(Math.abs(convertSpeed(36, 'kilometersPerHour', 'metersPerSecond') - 10) < 1e-6);
  });
});
