export interface Calculator {
  slug: string;
  name: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  categorySlug: string;
  icon: string;
  featured: boolean;
  keywords: string[];
  relatedSlugs: string[];
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export const categories: Category[] = [
  {
    name: 'Education',
    slug: 'education',
    description: 'Academic calculators for GPA, weighted grades, exam scores, and percentages.',
    icon: 'GraduationCap',
  },
  {
    name: 'Finance',
    slug: 'finance',
    description: 'Financial estimators for mortgages, loans, compound interest, and savings goals.',
    icon: 'DollarSign',
  },
  {
    name: 'Everyday',
    slug: 'everyday',
    description: 'Practical daily tools for exact age, date differences, discounts, tips, and time math.',
    icon: 'Calculator',
  },
  {
    name: 'Conversion',
    slug: 'conversion',
    description: 'Accurate unit converters for length, weight, temperature, and speed.',
    icon: 'ArrowLeftRight',
  },
];

export const calculators: Calculator[] = [
  // ── Education ──
  {
    slug: 'gpa-calculator',
    name: 'GPA Calculator',
    description: 'Calculate your unweighted GPA on a 4.0 scale from course grades and credit hours.',
    metaTitle: 'GPA Calculator — Calculate Your 4.0 Grade Point Average',
    metaDescription:
      'Free online GPA calculator. Enter course letter grades and credit hours to calculate your unweighted GPA on a standard 4.0 scale with step-by-step math.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'GraduationCap',
    featured: true,
    keywords: ['gpa', 'grade point average', '4.0 scale', 'grades'],
    relatedSlugs: ['weighted-gpa-calculator', 'college-gpa-calculator', 'final-grade-calculator', 'exam-score-calculator'],
  },
  {
    slug: 'weighted-gpa-calculator',
    name: 'Weighted GPA Calculator',
    description: 'Calculate your weighted and unweighted GPA with Honors (+0.5) and AP/IB (+1.0) courses.',
    metaTitle: 'Weighted GPA Calculator — Honors, AP & IB Scale',
    metaDescription:
      'Calculate both weighted and unweighted GPA. Factor in standard +0.5 Honors and +1.0 AP/IB course weightings with clear credit-hour breakdowns.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'GraduationCap',
    featured: false,
    keywords: ['weighted gpa', 'honors gpa', 'ap gpa', 'ib gpa'],
    relatedSlugs: ['gpa-calculator', 'college-gpa-calculator', 'final-grade-calculator', 'exam-score-calculator'],
  },
  {
    slug: 'college-gpa-calculator',
    name: 'College GPA Calculator',
    description: 'Calculate semester GPA and updated cumulative GPA by including prior credits.',
    metaTitle: 'College GPA Calculator — Semester & Cumulative GPA',
    metaDescription:
      'Calculate your college semester GPA and combine it with prior credits and GPA to project your updated cumulative GPA.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'GraduationCap',
    featured: false,
    keywords: ['college gpa', 'semester gpa', 'cumulative gpa', 'university gpa'],
    relatedSlugs: ['gpa-calculator', 'weighted-gpa-calculator', 'final-grade-calculator', 'percentage-calculator'],
  },
  {
    slug: 'final-grade-calculator',
    name: 'Final Grade Calculator',
    description: 'Find the minimum score needed on your final exam to reach your target course grade.',
    metaTitle: 'Final Grade Calculator — What Score Do I Need on My Final?',
    metaDescription:
      'Enter your current grade, target course grade, and final exam weight to calculate the exact final exam score you need.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'Target',
    featured: true,
    keywords: ['final grade', 'final exam', 'what grade do i need', 'exam grade'],
    relatedSlugs: ['exam-score-calculator', 'gpa-calculator', 'college-gpa-calculator', 'percentage-calculator'],
  },
  {
    slug: 'exam-score-calculator',
    name: 'Exam Score Calculator',
    description: 'Convert points earned or wrong answers into a percentage score and letter grade.',
    metaTitle: 'Exam Score Calculator — Test Percentage & Letter Grade',
    metaDescription:
      'Calculate your test percentage and letter grade from points earned or wrong answers on an exam, with a full grading scale reference.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'FileCheck',
    featured: false,
    keywords: ['exam score', 'test grade', 'test score', 'grade calculator'],
    relatedSlugs: ['final-grade-calculator', 'percentage-calculator', 'gpa-calculator', 'weighted-gpa-calculator'],
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    description: 'Solve X% of Y, find what percent X is of Y, and calculate percentage change.',
    metaTitle: 'Percentage Calculator — Percent of Number & % Change',
    metaDescription:
      'Free multi-mode percentage calculator. Compute X% of Y, find what percentage one number is of another, and calculate percentage increase or decrease.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'Percent',
    featured: true,
    keywords: ['percentage', 'percent', 'percentage of', 'percent calculator'],
    relatedSlugs: ['percentage-change-calculator', 'discount-calculator', 'exam-score-calculator', 'tip-calculator'],
  },

  // ── Finance ──
  {
    slug: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    description: 'Estimate monthly principal, interest, property tax, and homeowners insurance payments.',
    metaTitle: 'Mortgage Calculator — Monthly P&I, Tax & Insurance Estimator',
    metaDescription:
      'Estimate your monthly mortgage payment with a clear breakdown of principal, interest, property tax, and insurance, plus total loan interest.',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'Home',
    featured: true,
    keywords: ['mortgage', 'home loan', 'monthly payment', 'house payment'],
    relatedSlugs: ['loan-payment-calculator', 'compound-interest-calculator', 'savings-calculator', 'percentage-calculator'],
  },
  {
    slug: 'loan-payment-calculator',
    name: 'Loan Payment Calculator',
    description: 'Calculate fixed monthly payments, total repayment, and total interest for any loan.',
    metaTitle: 'Loan Payment Calculator — Monthly Payment & Interest',
    metaDescription:
      'Calculate monthly loan payments, total interest paid, and total repayment for auto, personal, or student loans based on principal, APR, and term.',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'Banknote',
    featured: false,
    keywords: ['loan payment', 'loan calculator', 'monthly payment', 'amortization'],
    relatedSlugs: ['mortgage-calculator', 'compound-interest-calculator', 'savings-calculator', 'percentage-calculator'],
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    description: 'Project investment growth across daily, monthly, quarterly, or annual compounding.',
    metaTitle: 'Compound Interest Calculator — Investment Growth & Contributions',
    metaDescription:
      'Calculate compound interest growth with optional monthly contributions and selectable compounding frequencies (daily, monthly, quarterly, annually).',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'TrendingUp',
    featured: true,
    keywords: ['compound interest', 'investment calculator', 'interest calculator', 'savings growth'],
    relatedSlugs: ['savings-calculator', 'loan-payment-calculator', 'mortgage-calculator', 'percentage-change-calculator'],
  },
  {
    slug: 'savings-calculator',
    name: 'Savings Calculator',
    description: 'Estimate how an initial deposit and monthly savings grow over time at a given APY.',
    metaTitle: 'Savings Calculator — Monthly Contribution & Interest Planner',
    metaDescription:
      'Plan your savings goal by estimating future balance, total deposits, and compound interest earned from an initial deposit and monthly contributions.',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'PiggyBank',
    featured: false,
    keywords: ['savings calculator', 'savings goal', 'save money', 'savings plan'],
    relatedSlugs: ['compound-interest-calculator', 'mortgage-calculator', 'loan-payment-calculator', 'discount-calculator'],
  },

  // ── Everyday ──
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    description: 'Calculate exact age in years, months, and days, plus days until your next birthday.',
    metaTitle: 'Age Calculator — Exact Age in Years, Months & Days',
    metaDescription:
      'Calculate your exact age in years, months, days, weeks, and total days between your birth date and any target date, including leap years.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'Cake',
    featured: true,
    keywords: ['age calculator', 'how old am i', 'date of birth', 'birthday calculator'],
    relatedSlugs: ['date-difference-calculator', 'time-calculator', 'percentage-calculator', 'tip-calculator'],
  },
  {
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    description: 'Find the exact duration between two calendar dates in years, months, weeks, and days.',
    metaTitle: 'Date Difference Calculator — Exact Days Between Two Dates',
    metaDescription:
      'Calculate the exact number of years, months, weeks, and calendar days between any two dates, accurately accounting for leap years.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'CalendarDays',
    featured: false,
    keywords: ['date difference', 'days between dates', 'date calculator', 'how many days'],
    relatedSlugs: ['age-calculator', 'time-calculator', 'percentage-change-calculator', 'savings-calculator'],
  },
  {
    slug: 'percentage-change-calculator',
    name: 'Percentage Change Calculator',
    description: 'Measure the percentage increase or decrease and absolute difference between two values.',
    metaTitle: 'Percentage Change Calculator — % Increase & Decrease',
    metaDescription:
      'Calculate the exact percentage increase or decrease between an original value and a new value, with step-by-step formula breakdown.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'TrendingUp',
    featured: false,
    keywords: ['percentage change', 'percentage increase', 'percentage decrease', 'percent change'],
    relatedSlugs: ['percentage-calculator', 'discount-calculator', 'compound-interest-calculator', 'tip-calculator'],
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    description: 'Calculate sale price, total savings, stacked discounts, and optional sales tax.',
    metaTitle: 'Discount Calculator — Sale Price, Stacked Discounts & Tax',
    metaDescription:
      'Calculate the final sale price and dollar savings after applying a percentage discount, optional second stacked discount, and sales tax.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'Tag',
    featured: true,
    keywords: ['discount calculator', 'sale price', 'percent off', 'savings calculator'],
    relatedSlugs: ['percentage-calculator', 'percentage-change-calculator', 'tip-calculator', 'savings-calculator'],
  },
  {
    slug: 'tip-calculator',
    name: 'Tip Calculator',
    description: 'Calculate restaurant tip, total bill, and per-person split amounts quickly.',
    metaTitle: 'Tip Calculator — Gratuity & Bill Split Calculator',
    metaDescription:
      'Calculate tip amount, total bill, and per-person cost when splitting a check with quick 10%–25% presets or a custom tip percentage.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'HandCoins',
    featured: true,
    keywords: ['tip calculator', 'restaurant tip', 'bill splitter', 'gratuity calculator'],
    relatedSlugs: ['discount-calculator', 'percentage-calculator', 'time-calculator', 'age-calculator'],
  },
  {
    slug: 'time-calculator',
    name: 'Time Calculator',
    description: 'Add or subtract hours, minutes, and seconds and view total hours, minutes, and seconds.',
    metaTitle: 'Time Calculator — Add & Subtract Hours, Minutes & Seconds',
    metaDescription:
      'Add or subtract durations in hours, minutes, and seconds, and convert the result into total decimal hours, minutes, and seconds.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'Clock',
    featured: false,
    keywords: ['time calculator', 'add time', 'subtract time', 'time conversion'],
    relatedSlugs: ['date-difference-calculator', 'age-calculator', 'speed-converter', 'tip-calculator'],
  },

  // ── Conversion ──
  {
    slug: 'length-converter',
    name: 'Length Converter',
    description: 'Convert meters, kilometers, centimeters, millimeters, miles, yards, feet, and inches.',
    metaTitle: 'Length Converter — Metric & Imperial Distance Units',
    metaDescription:
      'Convert instantly between meters, kilometers, centimeters, millimeters, miles, yards, feet, inches, and nautical miles with exact conversion factors.',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Ruler',
    featured: false,
    keywords: ['length converter', 'unit converter', 'meters to feet', 'inches to cm'],
    relatedSlugs: ['weight-converter', 'speed-converter', 'temperature-converter', 'time-calculator'],
  },
  {
    slug: 'weight-converter',
    name: 'Weight Converter',
    description: 'Convert kilograms, grams, milligrams, metric tons, pounds, ounces, and stones.',
    metaTitle: 'Weight Converter — Kilograms, Pounds, Ounces & Grams',
    metaDescription:
      'Convert between kilograms, grams, milligrams, metric tons, pounds, ounces, and stones using exact international mass conversion factors.',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Weight',
    featured: false,
    keywords: ['weight converter', 'kg to lbs', 'pounds to kg', 'mass converter'],
    relatedSlugs: ['length-converter', 'temperature-converter', 'speed-converter', 'percentage-calculator'],
  },
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    description: 'Convert temperatures accurately between Celsius (°C), Fahrenheit (°F), and Kelvin (K).',
    metaTitle: 'Temperature Converter — Celsius, Fahrenheit & Kelvin',
    metaDescription:
      'Convert temperatures between Celsius (°C), Fahrenheit (°F), and Kelvin (K) with step-by-step formulas and common scientific reference points.',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Thermometer',
    featured: false,
    keywords: ['temperature converter', 'celsius to fahrenheit', 'fahrenheit to celsius', 'kelvin'],
    relatedSlugs: ['length-converter', 'weight-converter', 'speed-converter', 'age-calculator'],
  },
  {
    slug: 'speed-converter',
    name: 'Speed Converter',
    description: 'Convert between mph, km/h, m/s, knots, and feet per second.',
    metaTitle: 'Speed Converter — mph, km/h, m/s & Knots',
    metaDescription:
      'Convert velocities between miles per hour (mph), kilometers per hour (km/h), meters per second (m/s), knots, and feet per second (ft/s).',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Gauge',
    featured: false,
    keywords: ['speed converter', 'mph to km/h', 'velocity converter', 'knots to mph'],
    relatedSlugs: ['length-converter', 'time-calculator', 'weight-converter', 'temperature-converter'],
  },
];

export function getCalculatorBySlug(slug: string): Calculator | undefined {
  return calculators.find((c) => c.slug === slug);
}

export function getCalculatorsByCategory(categorySlug: string): Calculator[] {
  return calculators.filter((c) => c.categorySlug === categorySlug);
}

export function getFeaturedCalculators(): Calculator[] {
  return calculators.filter((c) => c.featured);
}

export function searchCalculators(query: string): Calculator[] {
  const q = query.toLowerCase().trim();
  if (!q) return calculators;
  return calculators.filter(
    (c) =>
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.keywords.some((k) => k.includes(q))
  );
}

export function getRelatedCalculators(slug: string, limit = 4): Calculator[] {
  const calc = getCalculatorBySlug(slug);
  if (!calc) return [];
  const curated = calc.relatedSlugs
    .map((s) => getCalculatorBySlug(s))
    .filter((c): c is Calculator => Boolean(c));
  if (curated.length >= limit) return curated.slice(0, limit);
  const fallback = calculators.filter(
    (c) => c.slug !== slug && !curated.some((cur) => cur.slug === c.slug) && c.categorySlug === calc.categorySlug
  );
  return [...curated, ...fallback].slice(0, limit);
}
