const MS_PER_DAY = 1000 * 60 * 60 * 24;

function toUtcMs(d: Date): number {
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
}

// ── Age Calculator ──

export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
  nextBirthdayDays: number;
}

export function calculateAge(birthDate: Date, today: Date = new Date()): AgeResult {
  if (isNaN(birthDate.getTime()) || isNaN(today.getTime()) || birthDate > today) {
    return {
      years: 0,
      months: 0,
      days: 0,
      totalDays: 0,
      totalWeeks: 0,
      totalMonths: 0,
      nextBirthdayDays: 0,
    };
  }

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.round((toUtcMs(today) - toUtcMs(birthDate)) / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  // Next birthday (handles Feb 29 on non-leap years by using Mar 1 in Date constructor naturally)
  let nextBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );
  if (toUtcMs(nextBirthday) <= toUtcMs(today)) {
    nextBirthday = new Date(
      today.getFullYear() + 1,
      birthDate.getMonth(),
      birthDate.getDate()
    );
  }
  const nextBirthdayDays = Math.round(
    (toUtcMs(nextBirthday) - toUtcMs(today)) / MS_PER_DAY
  );

  return { years, months, days, totalDays, totalWeeks, totalMonths, nextBirthdayDays };
}

// ── Date Difference ──

export interface DateDiffResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalMonths: number;
}

export function calculateDateDifference(start: Date, end: Date): DateDiffResult {
  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    return { years: 0, months: 0, days: 0, totalDays: 0, totalWeeks: 0, totalMonths: 0 };
  }

  let startD = start;
  let endD = end;
  if (toUtcMs(start) > toUtcMs(end)) {
    startD = end;
    endD = start;
  }

  let years = endD.getFullYear() - startD.getFullYear();
  let months = endD.getMonth() - startD.getMonth();
  let days = endD.getDate() - startD.getDate();

  if (days < 0) {
    months--;
    const prevMonth = new Date(endD.getFullYear(), endD.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  const totalDays = Math.round((toUtcMs(endD) - toUtcMs(startD)) / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  return { years, months, days, totalDays, totalWeeks, totalMonths };
}

// ── Percentage Change ──

export function calculatePercentageChange(
  oldValue: number,
  newValue: number
): { change: number; type: 'increase' | 'decrease' | 'no change'; difference: number } {
  if (!Number.isFinite(oldValue) || !Number.isFinite(newValue)) {
    return { change: 0, type: 'no change', difference: 0 };
  }
  const difference = newValue - oldValue;
  const change = oldValue !== 0 ? (difference / Math.abs(oldValue)) * 100 : 0;
  const type = difference > 0 ? 'increase' : difference < 0 ? 'decrease' : 'no change';
  return { change: Math.abs(change), type, difference };
}

// ── Discount Calculator ──

export interface DiscountResult {
  discountAmount: number;
  finalPrice: number;
  savedPercentage: number;
}

export function calculateDiscount(
  originalPrice: number,
  discountPercent: number
): DiscountResult {
  if (!Number.isFinite(originalPrice) || !Number.isFinite(discountPercent) || originalPrice < 0) {
    return { discountAmount: 0, finalPrice: 0, savedPercentage: 0 };
  }
  const clampedPct = Math.max(0, Math.min(100, discountPercent));
  const discountAmount = (clampedPct / 100) * originalPrice;
  const finalPrice = Math.max(0, originalPrice - discountAmount);
  return { discountAmount, finalPrice, savedPercentage: clampedPct };
}

// ── Tip Calculator ──

export interface TipResult {
  tipAmount: number;
  totalBill: number;
  perPersonTip: number;
  perPersonTotal: number;
}

export function calculateTip(
  billAmount: number,
  tipPercent: number,
  splitBetween = 1
): TipResult {
  if (!Number.isFinite(billAmount) || !Number.isFinite(tipPercent) || billAmount < 0 || tipPercent < 0) {
    return { tipAmount: 0, totalBill: 0, perPersonTip: 0, perPersonTotal: 0 };
  }
  const tipAmount = (tipPercent / 100) * billAmount;
  const totalBill = billAmount + tipAmount;
  const people = Number.isFinite(splitBetween) ? Math.max(1, Math.floor(splitBetween)) : 1;
  return {
    tipAmount,
    totalBill,
    perPersonTip: tipAmount / people,
    perPersonTotal: totalBill / people,
  };
}

// ── Time Calculator ──

export interface TimeValue {
  hours: number;
  minutes: number;
  seconds: number;
}

export function addTime(a: TimeValue, b: TimeValue): TimeValue {
  const totalSeconds = Math.max(0, timeToSeconds(a) + timeToSeconds(b));
  return secondsToTime(totalSeconds);
}

export function subtractTime(a: TimeValue, b: TimeValue): TimeValue {
  const totalSeconds = Math.max(0, timeToSeconds(a) - timeToSeconds(b));
  return secondsToTime(totalSeconds);
}

export function timeToSeconds(t: TimeValue): number {
  const h = Number.isFinite(t.hours) ? Math.max(0, t.hours) : 0;
  const m = Number.isFinite(t.minutes) ? Math.max(0, t.minutes) : 0;
  const s = Number.isFinite(t.seconds) ? Math.max(0, t.seconds) : 0;
  return Math.round(h * 3600 + m * 60 + s);
}

export function secondsToTime(s: number): TimeValue {
  const safe = Number.isFinite(s) ? Math.max(0, Math.round(s)) : 0;
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return { hours, minutes, seconds };
}
