export interface Calculator {
  slug: string;
  name: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  categorySlug: string;
  icon: string; // Lucide icon name
  featured: boolean;
  keywords: string[];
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
    description: 'Academic calculators for GPA, grades, exams and percentages.',
    icon: 'GraduationCap',
  },
  {
    name: 'Finance',
    slug: 'finance',
    description: 'Financial calculators for mortgages, loans, interest and savings.',
    icon: 'DollarSign',
  },
  {
    name: 'Everyday',
    slug: 'everyday',
    description: 'Useful everyday calculators for dates, percentages, tips and more.',
    icon: 'Calculator',
  },
  {
    name: 'Conversion',
    slug: 'conversion',
    description: 'Unit conversion tools for length, weight, temperature and speed.',
    icon: 'ArrowLeftRight',
  },
];

export const calculators: Calculator[] = [
  // ── Education ──
  {
    slug: 'gpa-calculator',
    name: 'GPA Calculator',
    description: 'Calculate your grade point average based on your course grades and credit hours.',
    metaTitle: 'GPA Calculator — Calculate Your Grade Point Average | CalcPilot',
    metaDescription: 'Free online GPA calculator. Enter your course grades and credit hours to instantly calculate your cumulative GPA on a 4.0 scale.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'GraduationCap',
    featured: true,
    keywords: ['gpa', 'grade point average', 'college gpa', 'grades'],
  },
  {
    slug: 'weighted-gpa-calculator',
    name: 'Weighted GPA Calculator',
    description: 'Calculate your weighted GPA accounting for honors, AP and IB courses.',
    metaTitle: 'Weighted GPA Calculator — Honors & AP GPA | CalcPilot',
    metaDescription: 'Free weighted GPA calculator. Factor in honors, AP and IB course weights to find your true weighted grade point average.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'GraduationCap',
    featured: false,
    keywords: ['weighted gpa', 'honors gpa', 'ap gpa', 'ib gpa'],
  },
  {
    slug: 'college-gpa-calculator',
    name: 'College GPA Calculator',
    description: 'Calculate your college semester and cumulative GPA with ease.',
    metaTitle: 'College GPA Calculator — Semester & Cumulative GPA | CalcPilot',
    metaDescription: 'Free college GPA calculator. Enter your semester courses to calculate both semester and cumulative GPA instantly.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'GraduationCap',
    featured: false,
    keywords: ['college gpa', 'semester gpa', 'cumulative gpa', 'university gpa'],
  },
  {
    slug: 'final-grade-calculator',
    name: 'Final Grade Calculator',
    description: 'Find out what grade you need on your final exam to get your desired course grade.',
    metaTitle: 'Final Grade Calculator — What Do I Need on My Final? | CalcPilot',
    metaDescription: 'Free final grade calculator. Enter your current grade and desired grade to find out the minimum score you need on your final exam.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'Target',
    featured: true,
    keywords: ['final grade', 'final exam', 'what grade do i need', 'exam grade'],
  },
  {
    slug: 'exam-score-calculator',
    name: 'Exam Score Calculator',
    description: 'Calculate your exam score percentage and letter grade from points earned.',
    metaTitle: 'Exam Score Calculator — Test Grade Calculator | CalcPilot',
    metaDescription: 'Free exam score calculator. Enter points earned and total points to instantly see your percentage score and letter grade.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'FileCheck',
    featured: false,
    keywords: ['exam score', 'test grade', 'test score', 'grade calculator'],
  },
  {
    slug: 'percentage-calculator',
    name: 'Percentage Calculator',
    description: 'Calculate percentages, percentage of a number, and percentage increase or decrease.',
    metaTitle: 'Percentage Calculator — Calculate Any Percentage | CalcPilot',
    metaDescription: 'Free percentage calculator. Find what percent of a number is, calculate percentage change, and solve percentage problems instantly.',
    category: 'Education',
    categorySlug: 'education',
    icon: 'Percent',
    featured: true,
    keywords: ['percentage', 'percent', 'percentage of', 'percent calculator'],
  },

  // ── Finance ──
  {
    slug: 'mortgage-calculator',
    name: 'Mortgage Calculator',
    description: 'Estimate your monthly mortgage payment including principal, interest, taxes and insurance.',
    metaTitle: 'Mortgage Calculator — Monthly Payment Estimator | CalcPilot',
    metaDescription: 'Free mortgage calculator. Enter your home price, down payment, interest rate and loan term to estimate your monthly mortgage payment.',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'Home',
    featured: true,
    keywords: ['mortgage', 'home loan', 'monthly payment', 'house payment'],
  },
  {
    slug: 'loan-payment-calculator',
    name: 'Loan Payment Calculator',
    description: 'Calculate monthly loan payments, total interest, and amortization for any loan.',
    metaTitle: 'Loan Payment Calculator — Monthly Loan Payment | CalcPilot',
    metaDescription: 'Free loan payment calculator. Enter your loan amount, interest rate and term to calculate monthly payments and total interest paid.',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'Banknote',
    featured: false,
    keywords: ['loan payment', 'loan calculator', 'monthly payment', 'amortization'],
  },
  {
    slug: 'compound-interest-calculator',
    name: 'Compound Interest Calculator',
    description: 'Calculate compound interest on your investments or savings over time.',
    metaTitle: 'Compound Interest Calculator — Investment Growth | CalcPilot',
    metaDescription: 'Free compound interest calculator. See how your money grows over time with daily, monthly, quarterly or annual compounding.',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'TrendingUp',
    featured: true,
    keywords: ['compound interest', 'investment calculator', 'interest calculator', 'savings growth'],
  },
  {
    slug: 'savings-calculator',
    name: 'Savings Calculator',
    description: 'Plan your savings goals by calculating how much you need to save each month.',
    metaTitle: 'Savings Calculator — Savings Goal Planner | CalcPilot',
    metaDescription: 'Free savings calculator. Set your savings goal and find out how much to save monthly, or see how much your savings will grow over time.',
    category: 'Finance',
    categorySlug: 'finance',
    icon: 'PiggyBank',
    featured: false,
    keywords: ['savings calculator', 'savings goal', 'save money', 'savings plan'],
  },

  // ── Everyday ──
  {
    slug: 'age-calculator',
    name: 'Age Calculator',
    description: 'Calculate your exact age in years, months and days from your date of birth.',
    metaTitle: 'Age Calculator — How Old Am I? | CalcPilot',
    metaDescription: 'Free age calculator. Enter your date of birth to find your exact age in years, months, days, hours, minutes and seconds.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'Cake',
    featured: true,
    keywords: ['age calculator', 'how old am i', 'date of birth', 'birthday calculator'],
  },
  {
    slug: 'date-difference-calculator',
    name: 'Date Difference Calculator',
    description: 'Calculate the number of days, weeks, months and years between two dates.',
    metaTitle: 'Date Difference Calculator — Days Between Dates | CalcPilot',
    metaDescription: 'Free date difference calculator. Find the exact duration between any two dates in days, weeks, months and years.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'CalendarDays',
    featured: false,
    keywords: ['date difference', 'days between dates', 'date calculator', 'how many days'],
  },
  {
    slug: 'percentage-change-calculator',
    name: 'Percentage Change Calculator',
    description: 'Calculate the percentage increase or decrease between two values.',
    metaTitle: 'Percentage Change Calculator — Increase & Decrease | CalcPilot',
    metaDescription: 'Free percentage change calculator. Find the percentage increase or decrease from one value to another instantly.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'TrendingUp',
    featured: false,
    keywords: ['percentage change', 'percentage increase', 'percentage decrease', 'percent change'],
  },
  {
    slug: 'discount-calculator',
    name: 'Discount Calculator',
    description: 'Calculate the sale price and savings amount after applying a discount percentage.',
    metaTitle: 'Discount Calculator — Sale Price Calculator | CalcPilot',
    metaDescription: 'Free discount calculator. Enter the original price and discount percentage to instantly see the sale price and how much you save.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'Tag',
    featured: true,
    keywords: ['discount calculator', 'sale price', 'percent off', 'savings calculator'],
  },
  {
    slug: 'tip-calculator',
    name: 'Tip Calculator',
    description: 'Calculate the tip amount and total bill, with options to split between people.',
    metaTitle: 'Tip Calculator — Restaurant Tip & Bill Splitter | CalcPilot',
    metaDescription: 'Free tip calculator. Calculate the tip amount, total bill, and per-person share when splitting the check at a restaurant.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'HandCoins',
    featured: true,
    keywords: ['tip calculator', 'restaurant tip', 'bill splitter', 'gratuity calculator'],
  },
  {
    slug: 'time-calculator',
    name: 'Time Calculator',
    description: 'Add or subtract hours, minutes and seconds. Convert between time units.',
    metaTitle: 'Time Calculator — Add & Subtract Time | CalcPilot',
    metaDescription: 'Free time calculator. Add or subtract hours, minutes and seconds. Convert time between different units easily.',
    category: 'Everyday',
    categorySlug: 'everyday',
    icon: 'Clock',
    featured: false,
    keywords: ['time calculator', 'add time', 'subtract time', 'time conversion'],
  },

  // ── Conversion ──
  {
    slug: 'length-converter',
    name: 'Length Converter',
    description: 'Convert between length units including meters, feet, inches, kilometers and miles.',
    metaTitle: 'Length Converter — Unit Conversion Tool | CalcPilot',
    metaDescription: 'Free length converter. Instantly convert between meters, feet, inches, centimeters, kilometers, miles and more.',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Ruler',
    featured: false,
    keywords: ['length converter', 'unit converter', 'meters to feet', 'inches to cm'],
  },
  {
    slug: 'weight-converter',
    name: 'Weight Converter',
    description: 'Convert between weight units including kilograms, pounds, ounces and grams.',
    metaTitle: 'Weight Converter — Mass Conversion Tool | CalcPilot',
    metaDescription: 'Free weight converter. Instantly convert between kilograms, pounds, ounces, grams, stones and more.',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Weight',
    featured: false,
    keywords: ['weight converter', 'kg to lbs', 'pounds to kg', 'mass converter'],
  },
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    description: 'Convert between Celsius, Fahrenheit and Kelvin temperature scales.',
    metaTitle: 'Temperature Converter — °C, °F & K Conversion | CalcPilot',
    metaDescription: 'Free temperature converter. Instantly convert between Celsius, Fahrenheit and Kelvin temperature scales.',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Thermometer',
    featured: false,
    keywords: ['temperature converter', 'celsius to fahrenheit', 'fahrenheit to celsius', 'kelvin'],
  },
  {
    slug: 'speed-converter',
    name: 'Speed Converter',
    description: 'Convert between speed units including mph, km/h, m/s and knots.',
    metaTitle: 'Speed Converter — Velocity Conversion Tool | CalcPilot',
    metaDescription: 'Free speed converter. Instantly convert between miles per hour, kilometers per hour, meters per second and knots.',
    category: 'Conversion',
    categorySlug: 'conversion',
    icon: 'Gauge',
    featured: false,
    keywords: ['speed converter', 'mph to km/h', 'velocity converter', 'knots to mph'],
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
  return calculators
    .filter((c) => c.slug !== slug && c.categorySlug === calc.categorySlug)
    .slice(0, limit);
}
