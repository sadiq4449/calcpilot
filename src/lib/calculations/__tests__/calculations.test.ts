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
  it('calculates unweighted GPA accurately and handles empty courses', () => {
    const res = calculateGPA([
      { courseName: 'Math', credits: 4, grade: 'A' },
      { courseName: 'History', credits: 3, grade: 'B' },
    ]);
    assert.equal(res.totalCredits, 7);
    assert.ok(Math.abs(res.gpa - 25 / 7) < 1e-6);

    const empty = calculateGPA([]);
    assert.equal(empty.gpa, 0);
    assert.equal(empty.totalCredits, 0);
  });

  it('calculates weighted GPA for regular, honors, AP, and IB', () => {
    const res = calculateWeightedGPA([
      { courseName: 'AP Calc', credits: 4, grade: 'A', courseType: 'ap' },
      { courseName: 'Honors Eng', credits: 4, grade: 'A', courseType: 'honors' },
      { courseName: 'IB Bio', credits: 2, grade: 'B', courseType: 'ib' },
    ]);
    assert.ok(Math.abs(res.unweightedGPA - 3.8) < 1e-6);
    assert.ok(Math.abs(res.weightedGPA - 4.6) < 1e-6);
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

  it('calculates final grade needed and guards zero weight', () => {
    const needed = calculateFinalGradeNeeded(85, 90, 20);
    assert.ok(Math.abs(needed - 110) < 1e-6);
    assert.equal(calculateFinalGradeNeeded(85, 90, 0), 0);
    assert.equal(calculateFinalGradeNeeded(NaN, 90, 20), 0);
  });

  it('calculates exam score and letter grade with zero total guard', () => {
    const res = calculateExamScore(45, 50);
    assert.equal(res.percentage, 90);
    assert.equal(res.letterGrade, 'A-');

    const zero = calculateExamScore(10, 0);
    assert.equal(zero.percentage, 0);
    assert.equal(zero.letterGrade, 'F');
  });

  it('calculates percentages and handles zero denominators safely', () => {
    assert.equal(percentageOf(25, 200), 50);
    assert.equal(whatPercentage(45, 60), 75);
    assert.equal(whatPercentage(45, 0), 0);
    assert.equal(percentageChange(80, 100), 25);
    assert.equal(percentageChange(0, 100), 0);
  });
});

describe('Finance Calculations', () => {
  it('calculates mortgage monthly payment and guards invalid inputs', () => {
    const res = calculateMortgage(300000, 60000, 6, 30, 3600, 1200);
    assert.ok(Math.abs(res.monthlyPrincipalAndInterest - 1438.92) < 0.05);
    assert.equal(res.monthlyTax, 300);
    assert.equal(res.monthlyInsurance, 100);
    assert.ok(Math.abs(res.monthlyPayment - 1838.92) < 0.05);

    const invalid = calculateMortgage(0, 0, 6, 30);
    assert.equal(invalid.monthlyPayment, 0);
    assert.equal(calculateMortgage(300000, 60000, 6, 0).monthlyPayment, 0);
  });

  it('calculates loan payment with 0% interest and normal APR', () => {
    const zeroRate = calculateLoanPayment(12000, 0, 2);
    assert.equal(zeroRate.monthlyPayment, 500);
    assert.equal(zeroRate.totalInterest, 0);

    const normal = calculateLoanPayment(25000, 6, 5);
    assert.ok(Math.abs(normal.monthlyPayment - 483.32) < 0.05);
  });

  it('calculates compound interest across frequencies and guards invalid inputs', () => {
    const annual = calculateCompoundInterest(1000, 10, 2, 1, 0);
    assert.ok(Math.abs(annual.futureValue - 1210) < 1e-6);
    assert.ok(Math.abs(annual.totalInterestEarned - 210) < 1e-6);

    const daily = calculateCompoundInterest(10000, 5, 10, 365, 100);
    assert.ok(daily.futureValue > 28000);
    assert.equal(calculateCompoundInterest(-100, 5, 10, 12, 0).futureValue, 0);
  });

  it('calculates savings growth accurately', () => {
    const zeroRate = calculateSavings(1000, 100, 0, 1);
    assert.equal(zeroRate.totalDeposited, 2200);
    assert.equal(zeroRate.futureValue, 2200);
    assert.equal(zeroRate.interestEarned, 0);

    const withRate = calculateSavings(5000, 300, 4.5, 5);
    assert.equal(withRate.totalDeposited, 23000);
    assert.ok(withRate.futureValue > 26000);
  });
});

describe('Everyday Calculations', () => {
  it('calculates exact age including leap-year boundaries', () => {
    const res = calculateAge(new Date(2000, 0, 1), new Date(2026, 0, 1));
    assert.equal(res.years, 26);
    assert.equal(res.months, 0);
    assert.equal(res.days, 0);
    assert.equal(res.totalDays, 9497);

    // Future birth date returns safe zeros
    const future = calculateAge(new Date(2030, 0, 1), new Date(2026, 0, 1));
    assert.equal(future.totalDays, 0);
  });

  it('calculates date difference across leap years and reversed dates', () => {
    const res = calculateDateDifference(new Date(2024, 1, 28), new Date(2024, 2, 1));
    assert.equal(res.totalDays, 2); // 2024 is a leap year (Feb 28 -> Feb 29 -> Mar 1)

    const reversed = calculateDateDifference(new Date(2026, 0, 15), new Date(2026, 0, 1));
    assert.equal(reversed.totalDays, 14);
    assert.equal(reversed.totalWeeks, 2);
  });

  it('calculates percentage change and handles zero baseline', () => {
    const res = calculatePercentageChange(100, 75);
    assert.equal(res.change, 25);
    assert.equal(res.type, 'decrease');
    assert.equal(res.difference, -25);

    const zeroBase = calculatePercentageChange(0, 50);
    assert.equal(zeroBase.change, 0);
    assert.equal(zeroBase.type, 'increase');
  });

  it('calculates discount and clamps out-of-range percentages', () => {
    const res = calculateDiscount(200, 25);
    assert.equal(res.discountAmount, 50);
    assert.equal(res.finalPrice, 150);

    const clamped = calculateDiscount(100, 150);
    assert.equal(clamped.finalPrice, 0);
    assert.equal(clamped.savedPercentage, 100);
  });

  it('calculates tip and split with fractional people clamped to integer >= 1', () => {
    const res = calculateTip(100, 20, 4);
    assert.equal(res.tipAmount, 20);
    assert.equal(res.totalBill, 120);
    assert.equal(res.perPersonTip, 5);
    assert.equal(res.perPersonTotal, 30);

    const single = calculateTip(50, 15, 0);
    assert.equal(single.perPersonTotal, 57.5);
  });

  it('adds and subtracts time with carry/borrow and clamping', () => {
    const sum = addTime({ hours: 1, minutes: 45, seconds: 50 }, { hours: 0, minutes: 20, seconds: 20 });
    assert.deepEqual(sum, { hours: 2, minutes: 6, seconds: 10 });

    const diff = subtractTime({ hours: 0, minutes: 10, seconds: 0 }, { hours: 0, minutes: 30, seconds: 0 });
    assert.deepEqual(diff, { hours: 0, minutes: 0, seconds: 0 });
  });
});

describe('Conversion Calculations', () => {
  it('converts length accurately and handles NaN', () => {
    assert.ok(Math.abs(convertLength(1, 'mile', 'kilometer') - 1.609344) < 1e-6);
    assert.ok(Math.abs(convertLength(1, 'foot', 'inch') - 12) < 1e-6);
    assert.equal(convertLength(NaN, 'meter', 'foot'), 0);
  });

  it('converts weight accurately', () => {
    assert.ok(Math.abs(convertWeight(1, 'kilogram', 'gram') - 1000) < 1e-6);
    assert.ok(Math.abs(convertWeight(1, 'stone', 'pound') - 14) < 1e-3);
  });

  it('converts temperature accurately including negative values', () => {
    assert.equal(convertTemperature(0, 'celsius', 'fahrenheit'), 32);
    assert.equal(convertTemperature(-40, 'celsius', 'fahrenheit'), -40);
    assert.equal(convertTemperature(212, 'fahrenheit', 'celsius'), 100);
    assert.equal(convertTemperature(0, 'celsius', 'kelvin'), 273.15);
  });

  it('converts speed accurately', () => {
    assert.ok(Math.abs(convertSpeed(36, 'kilometersPerHour', 'metersPerSecond') - 10) < 1e-6);
    assert.ok(Math.abs(convertSpeed(60, 'milesPerHour', 'kilometersPerHour') - 96.56064) < 1e-4);
  });
});
