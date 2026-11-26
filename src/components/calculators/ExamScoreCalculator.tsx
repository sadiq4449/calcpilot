'use client';

import { useState, type FormEvent } from 'react';
import { RotateCcw, AlertCircle, CheckCircle2, XCircle, Award } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateExamScore } from '@/lib/calculations/education';
import { formatNumber, formatPercent } from '@/lib/utils';

type InputMode = 'points' | 'wrong';

interface ExamScoreResult {
  mode: InputMode;
  pointsEarned: number;
  totalPoints: number;
  wrongPoints: number;
  percentage: number;
  letterGrade: string;
}

interface ExampleCase {
  title: string;
  description: string;
  mode: InputMode;
  primary: string;
  secondary: string;
  preview: string;
}

const EXAMPLES: ExampleCase[] = [
  {
    title: 'Midterm Exam',
    description: '44 points earned out of 50 total points',
    mode: 'points',
    primary: '44',
    secondary: '50',
    preview: '88.00% (B+)',
  },
  {
    title: 'Final Exam',
    description: '95 points earned out of 100 total points',
    mode: 'points',
    primary: '95',
    secondary: '100',
    preview: '95.00% (A)',
  },
  {
    title: 'Multiple-Choice Quiz',
    description: '25 questions with 6 wrong answers',
    mode: 'wrong',
    primary: '25',
    secondary: '6',
    preview: '76.00% (C)',
  },
];

const FAQS = [
  {
    question: 'How to calculate exam percentage?',
    answer:
      'Divide the number of points (or correct answers) you earned by the total possible points, then multiply by 100. Formula: (Points Earned ÷ Total Points) × 100. For example, scoring 44 out of 50 gives (44 ÷ 50) × 100 = 88%. If you only know how many questions you missed, subtract the wrong answers from the total questions first to find your correct answers.',
  },
  {
    question: 'What is the grading scale?',
    answer:
      'This calculator uses the standard 10-point US academic grading scale with plus/minus grades: A+ (97–100%), A (93–96.99%), A- (90–92.99%), B+ (87–89.99%), B (83–86.99%), B- (80–82.99%), C+ (77–79.99%), C (73–76.99%), C- (70–72.99%), D+ (67–69.99%), D (63–66.99%), D- (60–62.99%), and F (below 60%).',
  },
  {
    question: 'How many can I get wrong and still pass?',
    answer:
      'If passing requires 60% (D-), you can miss up to 40% of the total points—for instance, up to 20 wrong on a 50-question exam or 40 wrong on a 100-question exam. If your school or course requires 70% (C-) to pass, you can miss at most 30% of the total points (up to 15 wrong out of 50, or 30 wrong out of 100).',
  },
  {
    question: 'What percentage is an A?',
    answer:
      'On a standard plus/minus grading scale, an A- starts at 90%, a solid A is 93% to 96.99%, and an A+ is 97% or higher. Some schools use a flat 90–100% scale for an A without plus or minus grades, so always check your course syllabus for exact cutoffs.',
  },
];

function getGradeBadgeStyles(letterGrade: string): {
  badge: string;
  card: string;
  accent: string;
} {
  if (letterGrade.startsWith('A')) {
    return {
      badge: 'bg-emerald-600 text-white shadow-emerald-200',
      card: 'bg-emerald-50/70 border-emerald-200',
      accent: 'text-emerald-700',
    };
  }
  if (letterGrade.startsWith('B')) {
    return {
      badge: 'bg-[#076a50] text-white shadow-blue-200',
      card: 'bg-[#e7eeea]/70 border-blue-200',
      accent: 'text-[#076a50]',
    };
  }
  if (letterGrade.startsWith('C')) {
    return {
      badge: 'bg-amber-500 text-white shadow-amber-200',
      card: 'bg-amber-50/70 border-amber-200',
      accent: 'text-amber-700',
    };
  }
  if (letterGrade.startsWith('D')) {
    return {
      badge: 'bg-orange-500 text-white shadow-orange-200',
      card: 'bg-orange-50/70 border-orange-200',
      accent: 'text-orange-700',
    };
  }
  return {
    badge: 'bg-red-600 text-white shadow-red-200',
    card: 'bg-red-50/70 border-red-200',
    accent: 'text-red-700',
  };
}

export default function ExamScoreCalculator() {
  const [mode, setMode] = useState<InputMode>('points');
  const [pointsEarned, setPointsEarned] = useState('');
  const [totalPoints, setTotalPoints] = useState('');
  const [totalQuestions, setTotalQuestions] = useState('');
  const [wrongAnswers, setWrongAnswers] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ExamScoreResult | null>(null);

  const runPointsCalculation = (earnedStr: string, totalStr: string) => {
    const trimmedEarned = earnedStr.trim();
    const trimmedTotal = totalStr.trim();

    if (trimmedEarned === '' || trimmedTotal === '') {
      setError('Please enter both points earned and total points.');
      setResult(null);
      return;
    }

    const earnedNum = Number(trimmedEarned);
    const totalNum = Number(trimmedTotal);

    if (!Number.isFinite(earnedNum) || !Number.isFinite(totalNum)) {
      setError('Please enter valid numeric values.');
      setResult(null);
      return;
    }

    if (totalNum <= 0) {
      setError('Total points must be greater than 0.');
      setResult(null);
      return;
    }

    if (earnedNum < 0) {
      setError('Points earned cannot be negative.');
      setResult(null);
      return;
    }

    const { percentage, letterGrade } = calculateExamScore(earnedNum, totalNum);
    setError(null);
    setResult({
      mode: 'points',
      pointsEarned: earnedNum,
      totalPoints: totalNum,
      wrongPoints: Math.max(0, totalNum - earnedNum),
      percentage,
      letterGrade,
    });
  };

  const runWrongAnswersCalculation = (totalQStr: string, wrongStr: string) => {
    const trimmedTotal = totalQStr.trim();
    const trimmedWrong = wrongStr.trim();

    if (trimmedTotal === '' || trimmedWrong === '') {
      setError('Please enter both total questions and number of wrong answers.');
      setResult(null);
      return;
    }

    const totalNum = Number(trimmedTotal);
    const wrongNum = Number(trimmedWrong);

    if (!Number.isFinite(totalNum) || !Number.isFinite(wrongNum)) {
      setError('Please enter valid numeric values.');
      setResult(null);
      return;
    }

    if (totalNum <= 0) {
      setError('Total questions must be greater than 0.');
      setResult(null);
      return;
    }

    if (wrongNum < 0) {
      setError('Wrong answers cannot be negative.');
      setResult(null);
      return;
    }

    if (wrongNum > totalNum) {
      setError('Wrong answers cannot exceed total questions.');
      setResult(null);
      return;
    }

    const correctNum = totalNum - wrongNum;
    const { percentage, letterGrade } = calculateExamScore(correctNum, totalNum);
    setError(null);
    setResult({
      mode: 'wrong',
      pointsEarned: correctNum,
      totalPoints: totalNum,
      wrongPoints: wrongNum,
      percentage,
      letterGrade,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mode === 'points') {
      runPointsCalculation(pointsEarned, totalPoints);
    } else {
      runWrongAnswersCalculation(totalQuestions, wrongAnswers);
    }
  };

  const handleModeChange = (nextMode: InputMode) => {
    setMode(nextMode);
    setError(null);
    setResult(null);
  };

  const handleReset = () => {
    setPointsEarned('');
    setTotalPoints('');
    setTotalQuestions('');
    setWrongAnswers('');
    setError(null);
    setResult(null);
  };

  const handleExampleClick = (example: ExampleCase) => {
    setMode(example.mode);
    if (example.mode === 'points') {
      setPointsEarned(example.primary);
      setTotalPoints(example.secondary);
      runPointsCalculation(example.primary, example.secondary);
    } else {
      setTotalQuestions(example.primary);
      setWrongAnswers(example.secondary);
      runWrongAnswersCalculation(example.primary, example.secondary);
    }
  };

  const explanationSteps = result
    ? result.mode === 'wrong'
      ? [
          {
            label: 'Find correct answers',
            value: `${formatNumber(result.totalPoints, result.totalPoints % 1 === 0 ? 0 : 2)} total − ${formatNumber(
              result.wrongPoints,
              result.wrongPoints % 1 === 0 ? 0 : 2
            )} wrong = ${formatNumber(
              result.pointsEarned,
              result.pointsEarned % 1 === 0 ? 0 : 2
            )} correct`,
          },
          {
            label: 'Divide correct answers by total questions',
            value: `${formatNumber(
              result.pointsEarned,
              result.pointsEarned % 1 === 0 ? 0 : 2
            )} ÷ ${formatNumber(result.totalPoints, result.totalPoints % 1 === 0 ? 0 : 2)} = ${formatNumber(
              result.pointsEarned / result.totalPoints,
              4
            )}`,
          },
          {
            label: 'Multiply by 100 for percentage',
            value: `${formatNumber(result.pointsEarned / result.totalPoints, 4)} × 100 = ${formatPercent(
              result.percentage
            )}`,
          },
          {
            label: 'Match percentage to letter grade',
            value: `${formatPercent(result.percentage)} corresponds to a letter grade of ${result.letterGrade}`,
          },
        ]
      : [
          {
            label: 'Divide points earned by total points',
            value: `${formatNumber(
              result.pointsEarned,
              result.pointsEarned % 1 === 0 ? 0 : 2
            )} ÷ ${formatNumber(result.totalPoints, result.totalPoints % 1 === 0 ? 0 : 2)} = ${formatNumber(
              result.pointsEarned / result.totalPoints,
              4
            )}`,
          },
          {
            label: 'Multiply by 100 to get percentage',
            value: `${formatNumber(result.pointsEarned / result.totalPoints, 4)} × 100 = ${formatPercent(
              result.percentage
            )}`,
          },
          {
            label: 'Determine letter grade',
            value: `On the standard grading scale, ${formatPercent(
              result.percentage
            )} earns a ${result.letterGrade}`,
          },
        ]
    : [
        {
          label: 'Find points or correct answers',
          value: 'Use points earned directly, or subtract wrong answers from total questions.',
        },
        {
          label: 'Divide by total points',
          value: 'Divide points earned by total possible points to get a decimal score.',
        },
        {
          label: 'Convert to percentage & letter grade',
          value: 'Multiply the decimal by 100 and match it against the standard grading scale.',
        },
      ];

  const badgeStyles = result ? getGradeBadgeStyles(result.letterGrade) : null;
  const isPassing = result ? result.percentage >= 60 : false;

  return (
    <div>
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        {/* Mode Switcher */}
        <div className="mb-5">
          <div className="inline-flex rounded-lg border border-[#edf0f3] bg-[#f8fafb] p-1">
            <button
              type="button"
              onClick={() => handleModeChange('points')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                mode === 'points'
                  ? 'bg-[#076a50] text-white shadow-sm'
                  : 'text-[#455363] hover:text-[#232a34]'
              }`}
            >
              Points Earned
            </button>
            <button
              type="button"
              onClick={() => handleModeChange('wrong')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                mode === 'wrong'
                  ? 'bg-[#076a50] text-white shadow-sm'
                  : 'text-[#455363] hover:text-[#232a34]'
              }`}
            >
              Wrong Answers
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {mode === 'points' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="points-earned"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Points Earned
                </label>
                <input
                  id="points-earned"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 44"
                  value={pointsEarned}
                  onChange={(e) => setPointsEarned(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="total-points"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Total Points
                </label>
                <input
                  id="total-points"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 50"
                  value={totalPoints}
                  onChange={(e) => setTotalPoints(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="total-questions"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Total Questions
                </label>
                <input
                  id="total-questions"
                  type="number"
                  step="any"
                  min="1"
                  placeholder="e.g. 50"
                  value={totalQuestions}
                  onChange={(e) => setTotalQuestions(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="wrong-answers"
                  className="block text-sm font-medium text-[#232a34] mb-1.5"
                >
                  Wrong Answers
                </label>
                <input
                  id="wrong-answers"
                  type="number"
                  step="any"
                  min="0"
                  placeholder="e.g. 6"
                  value={wrongAnswers}
                  onChange={(e) => setWrongAnswers(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
                />
              </div>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
              >
                Calculate Exam Score
              </button>
            </div>
            <div>
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 border border-[#e8ebef] text-[#232a34] font-semibold rounded-lg hover:bg-[#f8fafb] transition-colors flex items-center justify-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                Reset
              </button>
            </div>
          </div>
        </form>

        {result && badgeStyles && (
          <div className="mt-6 pt-6 border-t border-[#edf0f3]">
            <div className={`rounded-xl p-5 border ${badgeStyles.card}`}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64707e] mb-1">
                    Exam Score Result
                  </p>
                  <div className={`text-4xl font-bold ${badgeStyles.accent}`}>
                    {formatPercent(result.percentage)}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-[#232a34]">
                    {isPassing ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <span>Passing score ({formatNumber(result.pointsEarned, result.pointsEarned % 1 === 0 ? 0 : 2)} / {formatNumber(result.totalPoints, result.totalPoints % 1 === 0 ? 0 : 2)})</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                        <span>Below passing threshold ({formatNumber(result.pointsEarned, result.pointsEarned % 1 === 0 ? 0 : 2)} / {formatNumber(result.totalPoints, result.totalPoints % 1 === 0 ? 0 : 2)})</span>
                      </>
                    )}
                  </div>
                </div>

                {/* Large Colored Letter Grade Badge */}
                <div className="flex items-center gap-3 self-start sm:self-center">
                  <div
                    aria-label={`Letter grade ${result.letterGrade}`}
                    className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center shadow-md ${badgeStyles.badge}`}
                  >
                    <span className="text-[10px] uppercase tracking-wider opacity-85 font-semibold">
                      Grade
                    </span>
                    <span className="text-3xl font-extrabold leading-none mt-0.5">
                      {result.letterGrade}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">
                  {result.mode === 'wrong' ? 'Correct Answers' : 'Points Earned'}
                </p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.pointsEarned, result.pointsEarned % 1 === 0 ? 0 : 2)}{' '}
                  <span className="text-sm font-normal text-[#64707e]">
                    / {formatNumber(result.totalPoints, result.totalPoints % 1 === 0 ? 0 : 2)}
                  </span>
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">
                  {result.mode === 'wrong' ? 'Wrong Answers' : 'Points Missed'}
                </p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.wrongPoints, result.wrongPoints % 1 === 0 ? 0 : 2)}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Letter Grade</p>
                <p className="text-lg font-bold text-[#232a34] flex items-center gap-1.5">
                  <Award className={`w-4 h-4 ${badgeStyles.accent}`} />
                  <span>{result.letterGrade}</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Example Calculations */}
      <section className="mt-8">
        <h2 className="text-lg font-semibold text-[#232a34] mb-3">Example Calculations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {EXAMPLES.map((example) => (
            <button
              key={example.title}
              type="button"
              onClick={() => handleExampleClick(example)}
              className="text-left p-4 rounded-lg border border-[#edf0f3] bg-white hover:border-blue-400 hover:bg-[#e7eeea]/40 transition-all"
            >
              <div className="text-sm font-semibold text-[#232a34]">{example.title}</div>
              <div className="text-xs text-[#455363] mt-1">{example.description}</div>
              <div className="text-xs font-medium text-[#076a50] mt-2">{example.preview}</div>
            </button>
          ))}
        </div>
      </section>

      <StepExplanation steps={explanationSteps} />
      <FAQSection faqs={FAQS} />
    </div>
  );
}
