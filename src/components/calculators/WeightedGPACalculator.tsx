'use client';

import { useState, type FormEvent } from 'react';
import {
  RotateCcw,
  Plus,
  Trash2,
  GraduationCap,
  Award,
  BookOpen,
  AlertCircle,
} from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import {
  calculateWeightedGPA,
  getGradePoint,
  type CourseType,
  type WeightedCourseGrade,
} from '@/lib/calculations/education';
import { formatNumber } from '@/lib/utils';

interface CourseRow {
  id: number;
  courseName: string;
  credits: string;
  grade: string;
  courseType: CourseType;
}

interface CourseBreakdown {
  courseName: string;
  credits: number;
  grade: string;
  courseType: CourseType;
  basePoints: number;
  weight: number;
  weightedPoints: number;
  unweightedQualityPoints: number;
  weightedQualityPoints: number;
}

interface WeightedGPAResult {
  unweightedGPA: number;
  weightedGPA: number;
  totalCredits: number;
  totalUnweightedPoints: number;
  totalWeightedPoints: number;
  gpaBoost: number;
  breakdown: CourseBreakdown[];
}

interface ExampleCase {
  title: string;
  description: string;
  preview: string;
  courses: Omit<CourseRow, 'id'>[];
}

const GRADE_OPTIONS = [
  'A+',
  'A',
  'A-',
  'B+',
  'B',
  'B-',
  'C+',
  'C',
  'C-',
  'D+',
  'D',
  'D-',
  'F',
] as const;

const COURSE_TYPE_META: Record<
  CourseType,
  { label: string; weight: number; badgeClass: string }
> = {
  regular: {
    label: 'Regular',
    weight: 0,
    badgeClass: 'bg-gray-100 text-[#232a34]',
  },
  honors: {
    label: 'Honors',
    weight: 0.5,
    badgeClass: 'bg-blue-100 text-blue-800',
  },
  ap: {
    label: 'AP',
    weight: 1.0,
    badgeClass: 'bg-indigo-100 text-indigo-800',
  },
  ib: {
    label: 'IB',
    weight: 1.0,
    badgeClass: 'bg-indigo-100 text-indigo-800',
  },
};

const DEFAULT_ROWS: Omit<CourseRow, 'id'>[] = [
  { courseName: '', credits: '1', grade: 'A', courseType: 'ap' },
  { courseName: '', credits: '1', grade: 'A-', courseType: 'honors' },
  { courseName: '', credits: '1', grade: 'B+', courseType: 'honors' },
  { courseName: '', credits: '1', grade: 'A', courseType: 'regular' },
];

const EXAMPLES: ExampleCase[] = [
  {
    title: 'Honors & AP Mix',
    description: '2 AP, 1 Honors, and 1 Regular course',
    preview: 'Weighted: 4.38 · Unweighted: 3.75',
    courses: [
      { courseName: 'AP Calculus AB', credits: '1', grade: 'A', courseType: 'ap' },
      { courseName: 'AP US History', credits: '1', grade: 'A-', courseType: 'ap' },
      { courseName: 'Honors Chemistry', credits: '1', grade: 'B+', courseType: 'honors' },
      { courseName: 'English 11', credits: '1', grade: 'A', courseType: 'regular' },
    ],
  },
  {
    title: 'IB Diploma Load',
    description: '3 IB courses plus Honors seminar',
    preview: 'Weighted: 4.64 · Unweighted: 3.71',
    courses: [
      { courseName: 'IB Math HL', credits: '1', grade: 'A', courseType: 'ib' },
      { courseName: 'IB Biology HL', credits: '1', grade: 'A-', courseType: 'ib' },
      { courseName: 'IB Spanish SL', credits: '1', grade: 'B+', courseType: 'ib' },
      { courseName: 'Theory of Knowledge', credits: '0.5', grade: 'A', courseType: 'honors' },
    ],
  },
  {
    title: 'Credit-Weighted Semester',
    description: 'Mixed 1–4 credit college-prep load',
    preview: 'Weighted: 4.17 · Unweighted: 3.72',
    courses: [
      { courseName: 'Honors Physics', credits: '4', grade: 'B+', courseType: 'honors' },
      { courseName: 'World Literature', credits: '3', grade: 'A', courseType: 'regular' },
      { courseName: 'AP Computer Science', credits: '3', grade: 'A', courseType: 'ap' },
      { courseName: 'Physical Education', credits: '1', grade: 'A-', courseType: 'regular' },
    ],
  },
];

const FAQS = [
  {
    question: 'What is weighted GPA?',
    answer:
      'A weighted GPA measures your academic performance while accounting for course difficulty. Unlike a standard 4.0 scale, weighted GPA awards extra grade points for advanced classes—typically +0.5 points for Honors courses and +1.0 point for AP (Advanced Placement) or IB (International Baccalaureate) courses—allowing GPAs to exceed 4.0.',
  },
  {
    question: 'What is the difference between weighted and unweighted GPA?',
    answer:
      'An unweighted GPA treats every class equally on a 0.0 to 4.0 scale regardless of rigor, so an A in a Regular class and an A in an AP class both earn 4.0 points. A weighted GPA adds difficulty bonuses (+0.5 for Honors, +1.0 for AP/IB) on top of the base grade points, rewarding students who take more challenging coursework.',
  },
  {
    question: 'Do colleges prefer weighted GPA?',
    answer:
      'Colleges review both your weighted and unweighted GPAs alongside your high school transcript. Admissions officers use unweighted GPA to compare grades on a uniform 4.0 scale, while weighted GPA and course rigor show whether you challenged yourself with Honors, AP, or IB classes. Many colleges also recalculate your GPA using their own weighting rules.',
  },
  {
    question: 'What is the max weighted GPA?',
    answer:
      'On the standard 5.0 weighted scale used by this calculator (Regular +0.0, Honors +0.5, AP/IB +1.0), the maximum weighted GPA is 5.00 if you earn an A or A+ (4.0 base + 1.0 weight) in every AP or IB class. Taking a mix of Honors and Regular courses lowers the maximum achievable weighted GPA to between 4.00 and 5.00.',
  },
];

export default function WeightedGPACalculator() {
  const [nextId, setNextId] = useState(DEFAULT_ROWS.length + 1);
  const [courses, setCourses] = useState<CourseRow[]>(() =>
    DEFAULT_ROWS.map((row, idx) => ({ id: idx + 1, ...row }))
  );
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<WeightedGPAResult | null>(null);

  const runCalculation = (rows: CourseRow[]) => {
    if (rows.length === 0) {
      setError('Please add at least one course to calculate your weighted GPA.');
      setResult(null);
      return;
    }

    const parsedCourses: WeightedCourseGrade[] = [];
    const breakdown: CourseBreakdown[] = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const label = row.courseName.trim() || `Course ${i + 1}`;
      const creditsStr = row.credits.trim();

      if (creditsStr === '') {
        setError(`Please enter credit hours for ${label}.`);
        setResult(null);
        return;
      }

      const creditsNum = Number(creditsStr);
      if (!Number.isFinite(creditsNum) || creditsNum <= 0) {
        setError(`Credit hours for ${label} must be a positive number greater than 0.`);
        setResult(null);
        return;
      }

      if (creditsNum > 100) {
        setError(`Credit hours for ${label} must be 100 or less.`);
        setResult(null);
        return;
      }

      const basePoints = getGradePoint(row.grade);
      const weight = COURSE_TYPE_META[row.courseType].weight;
      const weightedPoints = basePoints + weight;

      parsedCourses.push({
        courseName: label,
        credits: creditsNum,
        grade: row.grade,
        courseType: row.courseType,
      });

      breakdown.push({
        courseName: label,
        credits: creditsNum,
        grade: row.grade,
        courseType: row.courseType,
        basePoints,
        weight,
        weightedPoints,
        unweightedQualityPoints: basePoints * creditsNum,
        weightedQualityPoints: weightedPoints * creditsNum,
      });
    }

    const gpaResult = calculateWeightedGPA(parsedCourses);
    const totalUnweightedPoints = breakdown.reduce(
      (sum, item) => sum + item.unweightedQualityPoints,
      0
    );
    const totalWeightedPoints = breakdown.reduce(
      (sum, item) => sum + item.weightedQualityPoints,
      0
    );

    setError(null);
    setResult({
      unweightedGPA: gpaResult.unweightedGPA,
      weightedGPA: gpaResult.weightedGPA,
      totalCredits: gpaResult.totalCredits,
      totalUnweightedPoints,
      totalWeightedPoints,
      gpaBoost: gpaResult.weightedGPA - gpaResult.unweightedGPA,
      breakdown,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCalculation(courses);
  };

  const handleReset = () => {
    const freshRows = DEFAULT_ROWS.map((row, idx) => ({ id: idx + 1, ...row }));
    setCourses(freshRows);
    setNextId(DEFAULT_ROWS.length + 1);
    setError(null);
    setResult(null);
  };

  const handleAddCourse = () => {
    setCourses((prev) => [
      ...prev,
      { id: nextId, courseName: '', credits: '1', grade: 'A', courseType: 'regular' },
    ]);
    setNextId((id) => id + 1);
  };

  const handleRemoveCourse = (id: number) => {
    if (courses.length <= 1) return;
    setCourses((prev) => prev.filter((c) => c.id !== id));
  };

  const updateCourse = <K extends keyof Omit<CourseRow, 'id'>>(
    id: number,
    field: K,
    value: CourseRow[K]
  ) => {
    setCourses((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const handleExampleClick = (example: ExampleCase) => {
    let idCounter = nextId;
    const loadedRows = example.courses.map((c) => ({
      id: idCounter++,
      ...c,
    }));
    setNextId(idCounter);
    setCourses(loadedRows);
    runCalculation(loadedRows);
  };

  const explanationSteps = result
    ? [
        ...result.breakdown.map((item) => {
          const typeLabel = COURSE_TYPE_META[item.courseType].label;
          return {
            label: `${item.courseName} (${typeLabel}, ${formatNumber(item.credits, item.credits % 1 === 0 ? 0 : 1)} cr)`,
            value: `Base ${item.grade} (${formatNumber(item.basePoints)}) + ${formatNumber(item.weight, 1)} weight = ${formatNumber(item.weightedPoints)} pts × ${formatNumber(item.credits, item.credits % 1 === 0 ? 0 : 1)} = ${formatNumber(item.weightedQualityPoints)} weighted pts (unweighted: ${formatNumber(item.unweightedQualityPoints)})`,
          };
        }),
        {
          label: 'Sum quality points and credit hours',
          value: `Total Weighted Points = ${formatNumber(result.totalWeightedPoints)}, Total Unweighted Points = ${formatNumber(result.totalUnweightedPoints)}, Total Credits = ${formatNumber(result.totalCredits, result.totalCredits % 1 === 0 ? 0 : 1)}`,
        },
        {
          label: 'Divide by total credit hours',
          value: `Weighted GPA = ${formatNumber(result.totalWeightedPoints)} ÷ ${formatNumber(result.totalCredits, result.totalCredits % 1 === 0 ? 0 : 1)} = ${formatNumber(result.weightedGPA)} | Unweighted GPA = ${formatNumber(result.totalUnweightedPoints)} ÷ ${formatNumber(result.totalCredits, result.totalCredits % 1 === 0 ? 0 : 1)} = ${formatNumber(result.unweightedGPA)}`,
        },
      ]
    : [
        {
          label: 'Convert each letter grade to base points',
          value: 'Map each grade on the 4.0 scale (A+/A = 4.0, A- = 3.7, B+ = 3.3, down to F = 0.0).',
        },
        {
          label: 'Add course difficulty weight',
          value: 'Add +0.0 for Regular, +0.5 for Honors, or +1.0 for AP and IB courses to each base grade point.',
        },
        {
          label: 'Multiply by credits and divide by total credits',
          value: 'Weighted GPA = Σ((Base Grade Points + Course Weight) × Credits) ÷ Total Credits.',
        },
      ];

  return (
    <div>
      {/* Weight Scale Reference Banner */}
      <div className="mb-5 bg-[#e7eeea]/70 border border-blue-200 rounded-xl p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-950">
            <Award className="w-4 h-4 text-[#076a50] flex-shrink-0" />
            <span>Course Weighting Scale</span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-white border border-[#edf0f3] text-[#232a34] font-medium">
              Regular: +0.0
            </span>
            <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-medium">
              Honors: +0.5
            </span>
            <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 font-medium">
              AP: +1.0
            </span>
            <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 font-medium">
              IB: +1.0
            </span>
          </div>
        </div>
      </div>

      {/* Main Calculator Card */}
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Desktop Column Headers */}
          <div className="hidden md:grid md:grid-cols-12 gap-3 text-xs font-semibold uppercase tracking-wider text-[#64707e] px-1">
            <div className="md:col-span-4">Course Name</div>
            <div className="md:col-span-2">Credits</div>
            <div className="md:col-span-2">Grade</div>
            <div className="md:col-span-3">Course Type</div>
            <div className="md:col-span-1 text-right">Remove</div>
          </div>

          {/* Dynamic Course Rows */}
          <div className="space-y-3">
            {courses.map((course, index) => {
              const typeMeta = COURSE_TYPE_META[course.courseType];
              return (
                <div
                  key={course.id}
                  className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3.5 md:p-0 rounded-lg border border-[#edf0f3] md:border-0 bg-[#f8fafb]/50 md:bg-transparent items-center"
                >
                  <div className="md:col-span-4">
                    <label
                      htmlFor={`course-name-${course.id}`}
                      className="block md:hidden text-xs font-medium text-[#455363] mb-1"
                    >
                      Course Name
                    </label>
                    <input
                      id={`course-name-${course.id}`}
                      type="text"
                      placeholder={`Course ${index + 1} (e.g. AP Biology)`}
                      value={course.courseName}
                      onChange={(e) => updateCourse(course.id, 'courseName', e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 md:contents">
                    <div className="md:col-span-2">
                      <label
                        htmlFor={`course-credits-${course.id}`}
                        className="block md:hidden text-xs font-medium text-[#455363] mb-1"
                      >
                        Credits
                      </label>
                      <input
                        id={`course-credits-${course.id}`}
                        type="number"
                        step="0.5"
                        min="0.5"
                        max="100"
                        placeholder="1"
                        value={course.credits}
                        onChange={(e) => updateCourse(course.id, 'credits', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label
                        htmlFor={`course-grade-${course.id}`}
                        className="block md:hidden text-xs font-medium text-[#455363] mb-1"
                      >
                        Grade
                      </label>
                      <select
                        id={`course-grade-${course.id}`}
                        value={course.grade}
                        onChange={(e) => updateCourse(course.id, 'grade', e.target.value)}
                        className="w-full px-3 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
                      >
                        {GRADE_OPTIONS.map((g) => (
                          <option key={g} value={g}>
                            {g} ({formatNumber(getGradePoint(g), 1)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <label
                      htmlFor={`course-type-${course.id}`}
                      className="block md:hidden text-xs font-medium text-[#455363] mb-1"
                    >
                      Course Type
                    </label>
                    <select
                      id={`course-type-${course.id}`}
                      value={course.courseType}
                      onChange={(e) =>
                        updateCourse(course.id, 'courseType', e.target.value as CourseType)
                      }
                      className="w-full px-3 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
                    >
                      <option value="regular">Regular (+0.0)</option>
                      <option value="honors">Honors (+0.5)</option>
                      <option value="ap">AP (+1.0)</option>
                      <option value="ib">IB (+1.0)</option>
                    </select>
                  </div>

                  <div className="md:col-span-1 flex items-center justify-between md:justify-end pt-1 md:pt-0">
                    <span
                      className={`md:hidden inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${typeMeta.badgeClass}`}
                    >
                      {typeMeta.label} (+{formatNumber(typeMeta.weight, 1)})
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveCourse(course.id)}
                      disabled={courses.length <= 1}
                      aria-label={`Remove ${course.courseName || `Course ${index + 1}`}`}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleAddCourse}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#076a50] hover:text-[#076a50] px-3 py-2 rounded-lg hover:bg-[#e7eeea] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Another Course
          </button>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="sm:col-span-2">
              <button
                type="submit"
                className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
              >
                Calculate Weighted GPA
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

        {/* Results Display */}
        {result && (
          <div className="mt-6 pt-6 border-t border-[#edf0f3] space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl p-5 bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-sm">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-100">
                    Weighted GPA
                  </p>
                  <GraduationCap className="w-5 h-5 text-blue-200" />
                </div>
                <p className="text-4xl font-extrabold tracking-tight">
                  {formatNumber(result.weightedGPA)}
                </p>
                <p className="mt-1.5 text-xs text-blue-100">
                  Includes Honors (+0.5) &amp; AP/IB (+1.0) weights
                </p>
              </div>

              <div className="rounded-xl p-5 bg-[#e7eeea]/70 border border-blue-200">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64707e]">
                    Unweighted GPA
                  </p>
                  <BookOpen className="w-5 h-5 text-[#076a50]" />
                </div>
                <p className="text-4xl font-extrabold tracking-tight text-[#232a34]">
                  {formatNumber(result.unweightedGPA)}
                </p>
                <p className="mt-1.5 text-xs text-[#455363]">
                  Standard 4.00 scale (without course weights)
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Weight Boost</p>
                <p className="text-lg font-bold text-[#076a50]">
                  +{formatNumber(result.gpaBoost)}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Total Credits</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.totalCredits, result.totalCredits % 1 === 0 ? 0 : 1)}
                </p>
              </div>

              <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
                <p className="text-xs font-medium text-[#64707e] mb-1">Weighted Quality Points</p>
                <p className="text-lg font-bold text-[#232a34]">
                  {formatNumber(result.totalWeightedPoints)}
                </p>
              </div>
            </div>

            {/* Per-course breakdown table */}
            <div className="overflow-x-auto rounded-lg border border-[#edf0f3]">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#f8fafb] text-xs uppercase text-[#64707e] border-b border-[#edf0f3]">
                  <tr>
                    <th className="px-4 py-2.5 font-semibold">Course</th>
                    <th className="px-4 py-2.5 font-semibold">Type &amp; Weight</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Credits</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Base Grade</th>
                    <th className="px-4 py-2.5 font-semibold text-right">Weighted Pts</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 bg-white">
                  {result.breakdown.map((item, idx) => {
                    const meta = COURSE_TYPE_META[item.courseType];
                    return (
                      <tr key={idx}>
                        <td className="px-4 py-2.5 font-medium text-[#232a34]">
                          {item.courseName}
                        </td>
                        <td className="px-4 py-2.5">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${meta.badgeClass}`}
                          >
                            {meta.label} (+{formatNumber(item.weight, 1)})
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-right text-[#232a34]">
                          {formatNumber(item.credits, item.credits % 1 === 0 ? 0 : 1)}
                        </td>
                        <td className="px-4 py-2.5 text-right text-[#232a34]">
                          {item.grade} ({formatNumber(item.basePoints, 1)})
                        </td>
                        <td className="px-4 py-2.5 text-right font-semibold text-[#232a34]">
                          {formatNumber(item.weightedPoints)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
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
