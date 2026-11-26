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

  const totalDays = Math.floor(
    (today.getTime() - birthDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  // Next birthday
  let nextBirthday = new Date(
    today.getFullYear(),
    birthDate.getMonth(),
    birthDate.getDate()
  );
  if (nextBirthday <= today) {
    nextBirthday = new Date(
      today.getFullYear() + 1,
      birthDate.getMonth(),
      birthDate.getDate()
    );
  }
  const nextBirthdayDays = Math.ceil(
    (nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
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
  let startD = start;
  let endD = end;
  if (start > end) {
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

  const totalDays = Math.floor(
    (endD.getTime() - startD.getTime()) / (1000 * 60 * 60 * 24)
  );
  const totalWeeks = Math.floor(totalDays / 7);
  const totalMonths = years * 12 + months;

  return { years, months, days, totalDays, totalWeeks, totalMonths };
}

// ── Percentage Change ──

export function calculatePercentageChange(
  oldValue: number,
  newValue: number
): { change: number; type: 'increase' | 'decrease' | 'no change'; difference: number } {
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
  const discountAmount = (discountPercent / 100) * originalPrice;
  const finalPrice = originalPrice - discountAmount;
  return { discountAmount, finalPrice, savedPercentage: discountPercent };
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
  const tipAmount = (tipPercent / 100) * billAmount;
  const totalBill = billAmount + tipAmount;
  const people = Math.max(1, splitBetween);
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
  let totalSeconds =
    a.hours * 3600 + a.minutes * 60 + a.seconds +
    b.hours * 3600 + b.minutes * 60 + b.seconds;
  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds %= 3600;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds };
}

export function subtractTime(a: TimeValue, b: TimeValue): TimeValue {
  let totalSeconds =
    a.hours * 3600 + a.minutes * 60 + a.seconds -
    (b.hours * 3600 + b.minutes * 60 + b.seconds);
  if (totalSeconds < 0) totalSeconds = 0;
  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds %= 3600;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return { hours, minutes, seconds };
}

export function timeToSeconds(t: TimeValue): number {
  return t.hours * 3600 + t.minutes * 60 + t.seconds;
}

export function secondsToTime(s: number): TimeValue {
  const hours = Math.floor(s / 3600);
  const minutes = Math.floor((s % 3600) / 60);
  const seconds = s % 60;
  return { hours, minutes, seconds };
}
