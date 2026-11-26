'use client';

import { useState, type FormEvent } from 'react';
import {
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  AlertCircle,
} from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateFinalGradeNeeded } from '@/lib/calculations/education';
import { formatNumber, formatPercent } from '@/lib/utils';

type DifficultyStatus = 'achievable' | 'hard' | 'impossible';

interface FinalGradeResult {
  currentGrade: number;
  desiredGrade: number;
  finalWeight: number;
  neededScore: number;
  currentContribution: number;
  pointsNeeded: number;
  maxPossibleGrade: number;
  minPossibleGrade: number;
  status: DifficultyStatus;
}

interface ExampleCase {
  title: string;
  description: string;
  currentGrade: string;
  desiredGrade: string;
  finalWeight: string;
  preview: string;
}

const EXAMPLES: ExampleCase[] = [
  {
    title: 'Achievable Goal (A-)',
    description: '88% current grade, aiming for 90% with a 25% final',
    currentGrade: '88',
    desiredGrade: '90',
    finalWeight: '25',
    preview: 'Needs 96.00% on final',
  },
  {
    title: 'Stretch Goal (> 100%)',
    description: '87% current grade, aiming for 90% with a 20% final',
    currentGrade: '87',
    desiredGrade: '90',
    finalWeight: '20',
    preview: 'Needs 102.00% (extra credit)',
  },
  {
    title: 'Impossible Target',
    description: '72% current grade, aiming for 90% with a 20% final',
    currentGrade: '72',
    desiredGrade: '90',
    finalWeight: '20',
    preview: 'Needs 162.00% (unreachable)',
  },
];

const FAQS = [
  {
    question: 'How to calculate final grade needed?',
    answer:
      'Use the weighted grade formula: Final Score Needed = (Desired Grade − Current Grade × (1 − Final Weight / 100)) / (Final Weight / 100). First multiply your current grade by the portion of the course already completed (100% minus the final exam weight), subtract that from your target grade, and divide by the final exam weight as a decimal.',
  },
  {
    question: 'What if I need more than 100%?',
    answer:
      'Needing more than 100% means your target grade cannot be reached through standard exam scoring alone. If the score is just slightly above 100% (for example 101%–110%), check whether your instructor offers extra credit, bonus questions, or a curve. Otherwise, adjust your target grade to see what score is realistically achievable.',
  },
  {
    question: 'How much does the final affect my grade?',
    answer:
      'The impact depends directly on the final exam weight. A final worth 10% can move your course grade by at most a few points from your current average, whereas a final worth 40% or 50% can dramatically raise or lower your overall grade. You can compare the maximum possible grade (scoring 100%) and minimum possible grade (scoring 0%) in the results above.',
  },
  {
    question: 'Should I study or accept my grade?',
    answer:
      'Even if your top target requires an unrealistic score, studying for the final almost always pays off. A stronger final exam performance protects your current letter grade, prevents a steep drop from a heavy exam weight, and can push you over a borderline threshold (such as from a B to a B+ or A-). Focus your effort where the required score is achievable and check the impact of scoring 70%, 85%, or 95%.',
  },
];

function getStatus(neededScore: number): DifficultyStatus {
  if (neededScore <= 100) return 'achievable';
  if (neededScore <= 110) return 'hard';
  return 'impossible';
}

export default function FinalGradeCalculator() {
  const [currentGrade, setCurrentGrade] = useState('');
  const [desiredGrade, setDesiredGrade] = useState('');
  const [finalWeight, setFinalWeight] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<FinalGradeResult | null>(null);

  const runCalculation = (currentStr: string, desiredStr: string, weightStr: string) => {
    const trimmedCurrent = currentStr.trim();
    const trimmedDesired = desiredStr.trim();
    const trimmedWeight = weightStr.trim();

    if (trimmedCurrent === '' || trimmedDesired === '' || trimmedWeight === '') {
      setError('Please enter your current grade, desired grade, and final exam weight.');
      setResult(null);
      return;
    }

    const currentNum = Number(trimmedCurrent);
    const desiredNum = Number(trimmedDesired);
    const weightNum = Number(trimmedWeight);

    if (
      !Number.isFinite(currentNum) ||
      !Number.isFinite(desiredNum) ||
      !Number.isFinite(weightNum)
    ) {
      setError('Please enter valid numeric percentages.');
      setResult(null);
      return;
    }

    if (currentNum < 0 || desiredNum < 0) {
      setError('Grades cannot be negative.');
      setResult(null);
      return;
    }

    if (currentNum > 200 || desiredNum > 200) {
      setError('Please enter realistic grade percentages (0% to 200%).');
      setResult(null);
      return;
    }

    if (weightNum <= 0 || weightNum > 100) {
      setError('Final exam weight must be greater than 0% and at most 100%.');
      setResult(null);
      return;
    }

    const neededScore = calculateFinalGradeNeeded(currentNum, desiredNum, weightNum);
    const weightDecimal = weightNum / 100;
    const currentWeightDecimal = 1 - weightDecimal;
    const currentContribution = currentNum * currentWeightDecimal;
    const pointsNeeded = desiredNum - currentContribution;
    const maxPossibleGrade = currentContribution + 100 * weightDecimal;
    const minPossibleGrade = currentContribution;

    setError(null);
    setResult({
      currentGrade: currentNum,
      desiredGrade: desiredNum,
      finalWeight: weightNum,
      neededScore,
      currentContribution,
      pointsNeeded,
      maxPossibleGrade,
      minPossibleGrade,
      status: getStatus(neededScore),
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation(currentGrade, desiredGrade, finalWeight);
  };

  const handleReset = () => {
    setCurrentGrade('');
    setDesiredGrade('');
    setFinalWeight('');
    setError(null);
    setResult(null);
  };

  const handleExampleClick = (example: ExampleCase) => {
    setCurrentGrade(example.currentGrade);
    setDesiredGrade(example.desiredGrade);
    setFinalWeight(example.finalWeight);
    runCalculation(example.currentGrade, example.desiredGrade, example.finalWeight);
  };

  const explanationSteps = result
    ? [
        {
          label: 'Write the final grade formula',
          value:
            'Final Score Needed = (Desired Grade − Current Grade × (1 − Final Weight / 100)) ÷ (Final Weight / 100)',
        },
        {
          label: 'Substitute your values',
          value: `(${formatNumber(result.desiredGrade)} − ${formatNumber(
            result.currentGrade
          )} × (1 − ${formatNumber(result.finalWeight)} / 100)) ÷ (${formatNumber(
            result.finalWeight
          )} / 100)`,
        },
        {
          label: 'Compute your current weighted contribution',
          value: `${formatNumber(result.currentGrade)} × ${formatNumber(
            1 - result.finalWeight / 100,
            4
          )} = ${formatNumber(result.currentContribution)} points (from ${formatPercent(
            100 - result.finalWeight
          )} of the course)`,
        },
        {
          label: 'Find remaining weighted points needed',
          value: `${formatNumber(result.desiredGrade)} − ${formatNumber(
            result.currentContribution
          )} = ${formatNumber(result.pointsNeeded)} points`,
        },
        {
          label: 'Divide by the final exam weight',
          value: `${formatNumber(result.pointsNeeded)} ÷ ${formatNumber(
            result.finalWeight / 100,
            4
          )} = ${formatPercent(result.neededScore)}`,
        },
      ]
    : [
        {
          label: 'Formula',
          value:
            'Final Score Needed = (Desired Grade − Current Grade × (1 − Final Weight / 100)) ÷ (Final Weight / 100)',
        },
        {
          label: 'Current coursework contribution',
          value:
            'Multiply your current grade by (1 − Final Weight / 100) to find the points already earned toward your final course grade.',
        },
        {
          label: 'Divide by final weight',
          value:
            'Subtract your earned points from your desired grade and divide by (Final Weight / 100) to get the required final exam percentage.',
        },
      ];

  const statusStyles = result
    ? result.status === 'achievable'
      ? {
          container: 'bg-green-50/70 border-green-200',
          text: 'text-green-700',
          badge: 'bg-green-100 text-green-800',
          icon: <CheckCircle2 className="w-7 h-7 text-green-600" />,
          badgeIcon: <CheckCircle2 className="w-3.5 h-3.5" />,
          label: result.neededScore <= 0 ? 'Already Secured' : 'Achievable',
        }
      : result.status === 'hard'
      ? {
          container: 'bg-yellow-50/80 border-yellow-200',
          text: 'text-yellow-700',
          badge: 'bg-yellow-100 text-yellow-800',
          icon: <AlertTriangle className="w-7 h-7 text-yellow-600" />,
          badgeIcon: <AlertTriangle className="w-3.5 h-3.5" />,
          label: 'Hard (> 100%)',
        }
      : {
          container: 'bg-red-50/70 border-red-200',
          text: 'text-red-700',
          badge: 'bg-red-100 text-red-800',
          icon: <XCircle className="w-7 h-7 text-red-600" />,
          badgeIcon: <XCircle className="w-3.5 h-3.5" />,
          label: 'Impossible',
        }
    : null;

  return (
    <div>
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="current-grade"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Current Grade (%)
              </label>
              <input
                id="current-grade"
                type="number"
                step="any"
                min="0"
                placeholder="e.g. 88"
                value={currentGrade}
                onChange={(e) => setCurrentGrade(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="desired-grade"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Desired Grade (%)
              </label>
              <input
                id="desired-grade"
                type="number"
                step="any"
                min="0"
                placeholder="e.g. 90"
                value={desiredGrade}
                onChange={(e) => setDesiredGrade(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>

            <div>
              <label
                htmlFor="final-weight"
                className="block text-sm font-medium text-[#232a34] mb-1.5"
              >
                Final Exam Weight (%)
              </label>
              <input
                id="final-weight"
                type="number"
                step="any"
                min="0"
                max="100"
                placeholder="e.g. 25"
                value={finalWeight}
                onChange={(e) => setFinalWeight(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm"
              />
            </div>
          </div>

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
                Calculate Final Grade Needed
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

        {result && statusStyles && (
          <div className="mt-6 pt-6 border-t border-[#edf0f3]">
            <div className={`rounded-xl p-5 border ${statusStyles.container}`}>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64707e] mb-1">
                    Final Exam Score Needed
                  </p>
                  <div className="flex items-center gap-2.5">
                    {statusStyles.icon}
                    <span className={`text-3xl font-bold ${statusStyles.text}`}>
                      {formatPercent(result.neededScore)}
                    </span>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1.5 rounded-full text-xs font-semibold ${statusStyles.badge}`}
                >
                  {statusStyles.badgeIcon}
                  {statusStyles.label}
                </span>
              </div>

              <p className="mt-3 text-sm text-[#232a34]">
                {result.neededScore <= 0 ? (
                  <>
                    You have already secured at least{' '}
                    <span className="font-semibold">{formatPercent(result.desiredGrade)}</span>{' '}
                    overall — even a <span className="font-semibold">0.00%</span> on the final
                    keeps your grade at{' '}
                    <span className="font-semibold">{formatPercent(result.minPossibleGrade)}</span>.
                  </>
                ) : result.status === 'achievable' ? (
                  <>
                    You need at least{' '}
                    <span className="font-semibold">{formatPercent(result.neededScore)}</span> on
                    your final exam (worth{' '}
                    <span className="font-semibold">{formatPercent(result.finalWeight)}</span>) to
                    finish with <span className="font-semibold">{formatPercent(result.desiredGrade)}</span>.
                  </>
                ) : result.status === 'hard' ? (
                  <>
                    You need{' '}
                    <span className="font-semibold">{formatPercent(result.neededScore)}</span> on
                    your final exam, which is over 100% and requires extra credit or a curve. The
                    maximum possible grade with a 100% final is{' '}
                    <span className="font-semibold">{formatPercent(result.maxPossibleGrade)}</span>.
                  </>
                ) : (
                  <>
                    Reaching{' '}
                    <span className="font-semibold">{formatPercent(result.desiredGrade)}</span>{' '}
                    requires <span className="font-semibold">{formatPercent(result.neededScore)}</span>{' '}
                    on the final exam, which is not possible without major adjustments. Scoring
                    100% on the final would give you{' '}
                    <span className="font-semibold">{formatPercent(result.maxPossibleGrade)}</span>.
                  </>
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Current Contribution</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.currentContribution)} pts
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">
                  {formatPercent(100 - result.finalWeight)} of course grade
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Max Possible Grade</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatPercent(result.maxPossibleGrade)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">With 100% on final</p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Min Possible Grade</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatPercent(result.minPossibleGrade)}
                </p>
                <p className="text-xs text-[#64707e] mt-0.5">With 0% on final</p>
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
