export interface CalculatorGuide {
  formulaTitle: string;
  formulaExpression: string;
  formulaPlainEnglish: string;
  workedExampleTitle: string;
  workedExampleSteps: string[];
  limitations: string[];
}

export const calculatorGuides: Record<string, CalculatorGuide> = {
  'gpa-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'GPA = Σ(Grade Points × Credit Hours) ÷ Σ(Credit Hours)',
    formulaPlainEnglish:
      'Multiply each course’s grade point value by its credit hours to find quality points, add all quality points together, and divide by the total number of credit hours.',
    workedExampleTitle: 'Worked Example: 3-Course Semester',
    workedExampleSteps: [
      'Calculus I (4 credits, grade A = 4.0): 4 × 4.0 = 16.0 quality points',
      'English Composition (3 credits, grade B+ = 3.3): 3 × 3.3 = 9.9 quality points',
      'World History (3 credits, grade A- = 3.7): 3 × 3.7 = 11.1 quality points',
      'Total: (16.0 + 9.9 + 11.1) ÷ (4 + 3 + 3) = 37.0 ÷ 10 = 3.70 GPA',
    ],
    limitations: [
      'Uses the standard US 4.0 scale (A+/A = 4.0, A- = 3.7, B+ = 3.3, B = 3.0, etc.).',
      'Not all schools use plus/minus grading or assign 4.0 to A+; some institutions award 4.3 or 4.33 for A+.',
      'Pass/Fail, audit, and withdrawn courses are typically excluded from GPA calculations.',
    ],
  },
  'weighted-gpa-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Weighted GPA = Σ((Base Grade Points + Course Weight) × Credits) ÷ Σ(Credits)',
    formulaPlainEnglish:
      'Add a difficulty bonus to each course’s base 4.0 grade point value (+0.5 for Honors, +1.0 for AP or IB), multiply by credit hours, and divide by total credits.',
    workedExampleTitle: 'Worked Example: Honors & AP Mix',
    workedExampleSteps: [
      'AP Biology (4 credits, A = 4.0 + 1.0 AP weight = 5.0): 4 × 5.0 = 20.0 points',
      'Honors English (3 credits, A- = 3.7 + 0.5 Honors weight = 4.2): 3 × 4.2 = 12.6 points',
      'Regular Algebra II (3 credits, B+ = 3.3 + 0.0 = 3.3): 3 × 3.3 = 9.9 points',
      'Weighted GPA: (20.0 + 12.6 + 9.9) ÷ 10 = 4.25 (Unweighted GPA: 3.70)',
    ],
    limitations: [
      'Assumes the common +0.5 Honors and +1.0 AP/IB weighting system; some high schools use +0.25/+0.5 or a 5.0/6.0/100-point scale.',
      'Many universities recalculate applicant GPAs using their own standardized weighting rules.',
    ],
  },
  'college-gpa-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Cumulative GPA = (Prior GPA × Prior Credits + New Quality Points) ÷ (Prior Credits + New Credits)',
    formulaPlainEnglish:
      'Combine the total quality points earned in previous semesters with the quality points from your new semester(s), then divide by your combined total credit hours.',
    workedExampleTitle: 'Worked Example: Updating Cumulative GPA',
    workedExampleSteps: [
      'Prior record: 30 credits with a 3.20 GPA = 96.0 prior quality points',
      'New semester: 15 credits with a 3.80 semester GPA = 57.0 new quality points',
      'Combined total: (96.0 + 57.0) ÷ (30 + 15) = 153.0 ÷ 45 = 3.40 cumulative GPA',
    ],
    limitations: [
      'Assumes all prior and current courses are graded on the same 4.0 scale.',
      'Transfer credits and repeated-course grade forgiveness policies vary by university registrar.',
    ],
  },
  'final-grade-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Needed Final = (Desired Grade − Current Grade × (1 − Weight)) ÷ Weight',
    formulaPlainEnglish:
      'Multiply your current grade by the percentage of the course already completed, subtract that from your target course grade, and divide by the final exam’s weight (as a decimal).',
    workedExampleTitle: 'Worked Example: Aiming for 90% (A-)',
    workedExampleSteps: [
      'Current grade: 88% | Desired grade: 90% | Final exam weight: 25% (0.25)',
      'Coursework already completed: 1 − 0.25 = 0.75 (75%)',
      'Current contribution: 88 × 0.75 = 66.0 points',
      'Needed on final: (90 − 66.0) ÷ 0.25 = 24.0 ÷ 0.25 = 96.0%',
    ],
    limitations: [
      'Requires a final exam weight greater than 0% and up to 100%.',
      'Results above 100% indicate the target grade is mathematically unreachable without extra credit or a curve.',
    ],
  },
  'exam-score-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Percentage = (Points Earned ÷ Total Points) × 100',
    formulaPlainEnglish:
      'Divide the number of points (or correct questions) you earned by the total possible points, then multiply by 100 to convert to a percentage.',
    workedExampleTitle: 'Worked Example: 50-Question Test',
    workedExampleSteps: [
      'Points earned: 44 out of 50 total points',
      'Percentage: (44 ÷ 50) × 100 = 88.00%',
      'Letter grade on standard 10-point plus/minus scale: B+',
    ],
    limitations: [
      'Total points must be greater than zero.',
      'Letter grades follow a standard US plus/minus scale (93+ A, 90–92.9 A-, 87–89.9 B+, etc.); individual instructors may use curved or custom cutoffs.',
    ],
  },
  'percentage-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Part = (Percent ÷ 100) × Whole | Percent = (Part ÷ Whole) × 100',
    formulaPlainEnglish:
      'To find X% of Y, divide X by 100 and multiply by Y. To find what percent X is of Y, divide X by Y and multiply by 100. Percentage change divides the difference by the starting value.',
    workedExampleTitle: 'Worked Example: Three Common Modes',
    workedExampleSteps: [
      'What is 15% of 240? (15 ÷ 100) × 240 = 36',
      '30 is what % of 120? (30 ÷ 120) × 100 = 25%',
      'Change from 80 to 100: ((100 − 80) ÷ 80) × 100 = +25%',
    ],
    limitations: [
      'In "X is what % of Y?" and "% Change", the denominator (Y or starting value X) cannot be zero because division by zero is undefined.',
    ],
  },
  'mortgage-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'M = P × [r(1 + r)^n] ÷ [(1 + r)^n − 1] + Monthly Tax + Monthly Insurance',
    formulaPlainEnglish:
      'Your loan principal (home price minus down payment) is amortized over the total number of monthly payments at the monthly interest rate (annual rate ÷ 12). Annual property tax and homeowners insurance are divided by 12 and added separately.',
    workedExampleTitle: 'Worked Example: $400,000 Home, 20% Down, 6.5% APR',
    workedExampleSteps: [
      'Loan principal (P): $400,000 − $80,000 (20% down) = $320,000',
      'Monthly rate (r): 6.5% ÷ 12 = 0.0054167 | Payments (n): 30 × 12 = 360',
      'Monthly Principal & Interest: $2,022.62',
      'Plus estimated Tax ($400/mo) + Insurance ($125/mo) = $2,547.62 total monthly payment',
    ],
    limitations: [
      'Clearly separates Principal & Interest (P&I) from Property Tax and Homeowners Insurance.',
      'Does NOT include Private Mortgage Insurance (PMI, typically required when down payment < 20%), HOA dues, closing costs, or lender origination fees.',
      'Assumes a fixed-rate mortgage with level monthly payments.',
    ],
  },
  'loan-payment-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'M = P × [r(1 + r)^n] ÷ [(1 + r)^n − 1]',
    formulaPlainEnglish:
      'Each fixed monthly payment covers the interest accrued on the remaining balance for that month plus a portion of the principal, sized so the balance reaches $0 on the final payment.',
    workedExampleTitle: 'Worked Example: $25,000 Auto Loan at 6% for 5 Years',
    workedExampleSteps: [
      'Principal (P) = $25,000 | Monthly rate (r) = 6% ÷ 12 = 0.005 | Months (n) = 60',
      'Monthly payment: $483.32',
      'Total repaid over 60 months: $483.32 × 60 = $28,999.20 ($3,999.20 total interest)',
    ],
    limitations: [
      'Assumes a fixed interest rate and equal monthly payments with no missed or extra principal payments.',
      'Excludes origination fees, late fees, or optional credit insurance.',
    ],
  },
  'compound-interest-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'A = P(1 + r/n)^(nt) + Contributions × [((1 + r/n)^(nt) − 1) ÷ (r/n)]',
    formulaPlainEnglish:
      'Your initial investment grows exponentially as earned interest is added back to the balance `n` times per year (daily, monthly, quarterly, semi-annually, or annually). Regular contributions also compound at the selected frequency.',
    workedExampleTitle: 'Worked Example: $10,000 + $250/mo at 7% for 10 Years (Monthly)',
    workedExampleSteps: [
      'Initial principal ($10,000) compounded monthly at 7% for 10 years grows to $20,096.61',
      'Monthly contributions ($250 × 120 months = $30,000) grow to $43,271.20',
      'Total future value: $63,367.81 ($40,000 contributed + $23,367.81 interest earned)',
    ],
    limitations: [
      'Assumes a constant annual rate of return; real investment returns fluctuate.',
      'When compounding frequency differs from monthly (e.g., quarterly or annually), monthly contributions are converted to an equivalent per-period contribution.',
      'Does not account for inflation, taxes, or fund management fees.',
    ],
  },
  'savings-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'FV = Initial × (1 + r)^m + Monthly × [((1 + r)^m − 1) ÷ r]',
    formulaPlainEnglish:
      'Your starting deposit compounds monthly at the annual rate divided by 12, while each monthly deposit earns compound interest from the month it is added until the end of your time horizon.',
    workedExampleTitle: 'Worked Example: $5,000 Start + $300/mo at 4.5% for 5 Years',
    workedExampleSteps: [
      'Monthly rate (r): 4.5% ÷ 12 = 0.00375 | Months (m): 60',
      'Total principal deposited: $5,000 + ($300 × 60) = $23,000.00',
      'Ending balance: $26,422.49 ($3,422.49 total interest earned)',
    ],
    limitations: [
      'Assumes monthly compounding and end-of-month deposits at a fixed APY.',
      'Does not deduct income taxes on interest or adjust for inflation.',
    ],
  },
  'age-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Age = Completed Years, Completed Months, Remaining Days (Target − Birth Date)',
    formulaPlainEnglish:
      'Counts full calendar years from your birth date to the target date, then counts remaining full months and days while respecting actual month lengths (28–31 days) and leap years.',
    workedExampleTitle: 'Worked Example: Born Feb 29, 2000 to Mar 1, 2026',
    workedExampleSteps: [
      'Completed years: 2000 to 2026 = 26 years (with Feb 29–Mar 1 boundary handled cleanly)',
      'Exact breakdown: 26 years, 0 months, 1 day',
      'Total elapsed days (using exact UTC calendar days): 9,497 days',
    ],
    limitations: [
      'Uses standard Gregorian calendar rules and exact UTC day boundaries to prevent Daylight Saving Time off-by-one errors.',
      'Birth date must not be later than the target date.',
    ],
  },
  'date-difference-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Duration = |End Date − Start Date| in Years, Months, Weeks & Total Days',
    formulaPlainEnglish:
      'Computes the exact calendar difference between two dates in years, months, and days, as well as the total elapsed calendar days using UTC midnight timestamps.',
    workedExampleTitle: 'Worked Example: Jan 15, 2026 to Apr 10, 2026',
    workedExampleSteps: [
      'Full months from Jan 15 to Mar 15: 2 months',
      'Remaining days from Mar 15 to Apr 10: 26 days',
      'Total calendar days: 85 days (12 weeks and 1 day)',
    ],
    limitations: [
      'Counts all calendar days (including weekends and holidays), not business days.',
      'The difference is exclusive of the end date (e.g., Jan 1 to Jan 2 is 1 day).',
    ],
  },
  'percentage-change-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: '% Change = ((New Value − Old Value) ÷ |Old Value|) × 100',
    formulaPlainEnglish:
      'Subtract the original value from the new value, divide by the absolute value of the original number, and multiply by 100. Positive results show an increase; negative results show a decrease.',
    workedExampleTitle: 'Worked Example: Price Drop from $120 to $90',
    workedExampleSteps: [
      'Difference: $90 − $120 = -$30',
      'Divide by |Old Value|: -30 ÷ 120 = -0.25',
      'Multiply by 100: 25.00% decrease',
    ],
    limitations: [
      'Old value cannot be zero because percentage change from a zero baseline is mathematically undefined.',
    ],
  },
  'discount-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Sale Price = Original Price × (1 − Discount₁) × (1 − Discount₂) × (1 + Tax)',
    formulaPlainEnglish:
      'Subtracts the primary discount percentage from the original price. If a second discount is applied, it is calculated sequentially on the already-reduced price, and optional sales tax is applied to the final discounted price.',
    workedExampleTitle: 'Worked Example: $100 Item with 20% Off + Extra 10% Off',
    workedExampleSteps: [
      'After 20% discount: $100 × (1 − 0.20) = $80.00',
      'After extra 10% stacked discount: $80 × (1 − 0.10) = $72.00',
      'Total saved: $28.00 (effective 28% combined discount, not 30%)',
    ],
    limitations: [
      'Stacked discounts apply sequentially rather than adding percentages together.',
      'Sales tax rates vary by jurisdiction and may apply before or after manufacturer coupons depending on local law.',
    ],
  },
  'tip-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Tip = Bill × (Tip % ÷ 100) | Per Person = (Bill + Tip) ÷ People',
    formulaPlainEnglish:
      'Multiplies the bill amount by the tip percentage to find the tip, adds it to the bill for the total, and divides both evenly by the number of people splitting the check.',
    workedExampleTitle: 'Worked Example: $85.00 Dinner, 18% Tip, Split 2 Ways',
    workedExampleSteps: [
      'Tip amount: $85.00 × 0.18 = $15.30',
      'Total bill: $85.00 + $15.30 = $100.30',
      'Per person: $50.15 each ($7.65 tip per person)',
    ],
    limitations: [
      'Divides the bill equally; does not itemize individual dishes or drinks.',
      'Enter the pre-tax subtotal if you prefer tipping before sales tax.',
    ],
  },
  'time-calculator': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Total Seconds = (Hours × 3600) + (Minutes × 60) + Seconds',
    formulaPlainEnglish:
      'Converts both durations into total seconds, adds or subtracts them, and converts the result back into hours, minutes, and seconds using base-60 arithmetic.',
    workedExampleTitle: 'Worked Example: Adding Two Work Sessions',
    workedExampleSteps: [
      'Session 1: 2h 45m 30s = 9,930 seconds',
      'Session 2: 1h 30m 45s = 5,445 seconds',
      'Sum: 15,375 seconds = 04:16:15 (4.27 total hours)',
    ],
    limitations: [
      'Inputs must be non-negative whole numbers.',
      'When subtracting a larger duration from a smaller duration, the result clamps at 00:00:00.',
    ],
  },
  'length-converter': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Target Value = (Input Value × Source Factor in Meters) ÷ Target Factor in Meters',
    formulaPlainEnglish:
      'Converts the input length to the SI base unit (meters) using exact international definitions (such as 1 inch = 0.0254 m and 1 foot = 0.3048 m), then divides by the target unit’s meter equivalent.',
    workedExampleTitle: 'Worked Example: 5 Miles to Kilometers',
    workedExampleSteps: [
      'Convert miles to meters: 5 × 1,609.344 = 8,046.72 meters',
      'Convert meters to kilometers: 8,046.72 ÷ 1,000 = 8.04672 km',
    ],
    limitations: [
      'Uses international standard definitions (1 international mile = 1,609.344 m; 1 nautical mile = 1,852 m), not US Survey feet.',
    ],
  },
  'weight-converter': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Target Value = (Input Value × Source Factor in kg) ÷ Target Factor in kg',
    formulaPlainEnglish:
      'Converts the input mass to kilograms using exact conversion constants (1 pound = 0.453592 kg, 1 ounce = 0.0283495 kg, 1 stone = 6.35029 kg), then converts to the target unit.',
    workedExampleTitle: 'Worked Example: 70 Kilograms to Pounds',
    workedExampleSteps: [
      '1 kilogram = 2.20462262 pounds',
      '70 kg ÷ 0.453592 = 154.3237 lbs',
    ],
    limitations: [
      'Uses avoirdupois pounds and ounces (standard everyday weight), not troy ounces used for precious metals.',
    ],
  },
  'temperature-converter': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: '°F = (°C × 9/5) + 32 | K = °C + 273.15',
    formulaPlainEnglish:
      'Converts the input temperature to Celsius first, then applies the exact linear offset and scaling factor for Fahrenheit or Kelvin.',
    workedExampleTitle: 'Worked Example: 98.6 °F (Body Temp) to Celsius & Kelvin',
    workedExampleSteps: [
      'Convert Fahrenheit to Celsius: (98.6 − 32) × 5/9 = 66.6 × 5/9 = 37.00 °C',
      'Convert Celsius to Kelvin: 37.00 + 273.15 = 310.15 K',
    ],
    limitations: [
      'Physically, temperatures below absolute zero (0 K, -273.15 °C, -459.67 °F) cannot exist in classical thermodynamics.',
    ],
  },
  'speed-converter': {
    formulaTitle: 'Formula in Plain English',
    formulaExpression: 'Target Value = (Input Value × Source Factor in m/s) ÷ Target Factor in m/s',
    formulaPlainEnglish:
      'Converts the input speed to meters per second (1 mph = 0.44704 m/s, 1 km/h = 1/3.6 m/s, 1 knot = 0.514444 m/s), then divides by the target unit’s m/s factor.',
    workedExampleTitle: 'Worked Example: 60 mph to km/h',
    workedExampleSteps: [
      'Convert 60 mph to m/s: 60 × 0.44704 = 26.8224 m/s',
      'Convert m/s to km/h: 26.8224 × 3.6 = 96.56064 km/h',
    ],
    limitations: [
      'Applies to constant linear speed; does not convert rotational speed (RPM) or Mach number (which depends on air temperature and altitude).',
    ],
  },
};
