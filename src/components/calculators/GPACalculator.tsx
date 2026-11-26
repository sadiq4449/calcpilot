'use client';

import { useState } from 'react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import {
  calculateGPA,
  getGradePoint,
  type CourseGrade,
} from '@/lib/calculations/education';
import { formatNumber } from '@/lib/utils';

interface CourseRow {
  id: number;
  courseName: string;
  credits: string;
  grade: string;
}

interface GPAResult {
  gpa: number;
  totalCredits: number;
  totalGradePoints: number;
  courses: CourseGrade[];
}

const GRADE_OPTIONS = [
  { label: 'A+ (4.0)', value: 'A+' },
  { label: 'A (4.0)', value: 'A' },
  { label: 'A- (3.7)', value: 'A-' },
  { label: 'B+ (3.3)', value: 'B+' },
  { label: 'B (3.0)', value: 'B' },
  { label: 'B- (2.7)', value: 'B-' },
  { label: 'C+ (2.3)', value: 'C+' },
  { label: 'C (2.0)', value: 'C' },
  { label: 'C- (1.7)', value: 'C-' },
  { label: 'D+ (1.3)', value: 'D+' },
  { label: 'D (1.0)', value: 'D' },
  { label: 'D- (0.7)', value: 'D-' },
  { label: 'F (0.0)', value: 'F' },
];

const EXAMPLE_SCENARIOS: {
  title: string;
  subtitle: string;
  courses: CourseGrade[];
}[] = [
  {
    title: "Dean's List Semester",
    subtitle: 'Strong STEM & humanities mix',
    courses: [
      { courseName: 'Calculus I', credits: 4, grade: 'A' },
      { courseName: 'English Composition', credits: 3, grade: 'A-' },
      { courseName: 'Intro to Computer Science', credits: 3, grade: 'A' },
      { courseName: 'General Chemistry', credits: 4, grade: 'B+' },
    ],
  },
  {
    title: 'Balanced Full-Time Load',
    subtitle: 'Steady B+ to A performance',
    courses: [
      { courseName: 'World History', credits: 3, grade: 'B+' },
      { courseName: 'Microeconomics', credits: 3, grade: 'B' },
      { courseName: 'Statistics', credits: 4, grade: 'A-' },
      { courseName: 'Public Speaking', credits: 2, grade: 'A' },
    ],
  },
  {
    title: 'Challenging Course Load',
    subtitle: 'Mixed grades across 12 credits',
    courses: [
      { courseName: 'Organic Chemistry', credits: 4, grade: 'C+' },
      { courseName: 'Physics I', credits: 4, grade: 'C' },
      { courseName: 'Academic Writing', credits: 3, grade: 'B' },
      { courseName: 'Physical Education', credits: 1, grade: 'A' },
    ],
  },
];

const FAQS = [
  {
    question: 'What is GPA?',
    answer:
      'GPA (Grade Point Average) is a standardized number on a 4.0 scale that measures your overall academic performance across courses. Each letter grade corresponds to a grade point value (for example, A = 4.0, B = 3.0, C = 2.0), weighted by the credit hours of each class.',
  },
  {
    question: 'How is GPA calculated?',
    answer:
      'First, multiply the grade point value of each course by its credit hours to find the quality (grade) points earned for that course. Next, add up the grade points from all courses and divide by the total number of credit hours attempted.',
  },
  {
    question: 'What is a good GPA?',
    answer:
      'On a 4.0 scale, a GPA of 3.0 (B average) or higher is generally considered good, while 3.5 and above is competitive for honors, scholarships, and graduate programs. A GPA of 3.7 or higher often qualifies students for the Dean’s List.',
  },
  {
    question: 'How to improve GPA?',
    answer:
      'Focus on high-credit courses since they carry more weight in the GPA formula, attend office hours early when a subject feels difficult, retake failed or low-grade courses if your school offers grade replacement, and maintain consistent study habits throughout the semester.',
  },
];

function createEmptyRows(startId: number, count = 4): CourseRow[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: startId + idx,
    courseName: '',
    credits: '',
    grade: '',
  }));
}

function getGPAStanding(gpa: number): string {
  if (gpa >= 3.7) return 'High Honors / Dean’s List Range';
  if (gpa >= 3.3) return 'Strong Academic Standing';
  if (gpa >= 3.0) return 'Good Academic Standing';
  if (gpa >= 2.0) return 'Satisfactory Standing';
  return 'Academic Warning Range';
}

export default function GPACalculator() {
  const [rows, setRows] = useState<CourseRow[]>(() => createEmptyRows(1, 4));
  const [nextId, setNextId] = useState(5);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GPAResult | null>(null);

  const handleRowChange = (
    id: number,
    field: keyof Omit<CourseRow, 'id'>,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
    if (error) setError(null);
  };

  const handleAddCourse = () => {
    setRows((prev) => [
      ...prev,
      { id: nextId, courseName: '', credits: '', grade: '' },
    ]);
    setNextId((prev) => prev + 1);
    if (error) setError(null);
  };

  const handleRemoveCourse = (id: number) => {
    if (rows.length <= 1) return;
    setRows((prev) => prev.filter((row) => row.id !== id));
    if (error) setError(null);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedCourses: CourseGrade[] = [];

    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      const hasName = row.courseName.trim().length > 0;
      const hasCredits = row.credits.trim().length > 0;
      const hasGrade = row.grade.trim().length > 0;

      // Skip completely blank rows as long as at least one course is provided
      if (!hasName && !hasCredits && !hasGrade) {
        continue;
      }

      if (!hasCredits) {
        setError(`Row ${i + 1}: Please enter credit hours.`);
        setResult(null);
        return;
      }

      const creditValue = Number(row.credits);
      if (!Number.isFinite(creditValue) || creditValue <= 0) {
        setError(`Row ${i + 1}: Credit hours must be a number greater than 0.`);
        setResult(null);
        return;
      }

      if (!hasGrade) {
        setError(`Row ${i + 1}: Please select a letter grade.`);
        setResult(null);
        return;
      }

      parsedCourses.push({
        courseName: row.courseName.trim() || `Course ${parsedCourses.length + 1}`,
        credits: creditValue,
        grade: row.grade,
      });
    }

    if (parsedCourses.length === 0) {
      setError('Please enter credit hours and a grade for at least 1 course.');
      setResult(null);
      return;
    }

    const computed = calculateGPA(parsedCourses);
    setError(null);
    setResult({
      ...computed,
      courses: parsedCourses,
    });
  };

  const handleReset = () => {
    setRows(createEmptyRows(nextId, 4));
    setNextId((prev) => prev + 4);
    setError(null);
    setResult(null);
  };

  const handleLoadExample = (courses: CourseGrade[]) => {
    const loadedRows: CourseRow[] = courses.map((course, idx) => ({
      id: nextId + idx,
      courseName: course.courseName,
      credits: String(course.credits),
      grade: course.grade,
    }));
    setRows(loadedRows);
    setNextId((prev) => prev + courses.length);
    setError(null);
    const computed = calculateGPA(courses);
    setResult({
      ...computed,
      courses,
    });
  };

  const stepItems = result
    ? [
        ...result.courses.map((course) => {
          const pts = getGradePoint(course.grade);
          const courseGradePoints = pts * course.credits;
          return {
            label: course.courseName,
            value: `${formatNumber(course.credits, 1)} credits × ${formatNumber(
              pts,
              1
            )} (${course.grade}) = ${formatNumber(courseGradePoints, 2)} grade points`,
          };
        }),
        {
          label: 'Total Grade Points',
          value: `${result.courses
            .map((c) => formatNumber(getGradePoint(c.grade) * c.credits, 2))
            .join(' + ')} = ${formatNumber(result.totalGradePoints, 2)}`,
        },
        {
          label: 'Total Credit Hours',
          value: `${result.courses
            .map((c) => formatNumber(c.credits, 1))
            .join(' + ')} = ${formatNumber(result.totalCredits, 2)}`,
        },
        {
          label: 'GPA Calculation',
          value: `${formatNumber(result.totalGradePoints, 2)} ÷ ${formatNumber(
            result.totalCredits,
            2
          )} = ${formatNumber(result.gpa, 2)} / 4.00`,
        },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <form onSubmit={handleCalculate} noValidate>
          <div className="hidden sm:grid sm:grid-cols-12 gap-3 mb-2 px-1 text-xs font-semibold uppercase tracking-wide text-[#64707e]">
            <div className="sm:col-span-5">Course Name (Optional)</div>
            <div className="sm:col-span-3">Credit Hours</div>
            <div className="sm:col-span-3">Grade</div>
            <div className="sm:col-span-1 text-center">Remove</div>
          </div>

          <div className="space-y-3">
            {rows.map((row, index) => (
              <div
                key={row.id}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center p-3 sm:p-0 bg-[#f8fafb] sm:bg-transparent rounded-lg border border-[#edf0f3] sm:border-0"
              >
                <div className="sm:col-span-5">
                  <label className="block sm:hidden text-xs font-medium text-[#455363] mb-1">
                    Course {index + 1} Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={row.courseName}
                    onChange={(e) =>
                      handleRowChange(row.id, 'courseName', e.target.value)
                    }
                    placeholder={`Course ${index + 1} (e.g. Biology 101)`}
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="block sm:hidden text-xs font-medium text-[#455363] mb-1">
                    Credit Hours
                  </label>
                  <input
                    type="number"
                    min="0.5"
                    step="0.5"
                    value={row.credits}
                    onChange={(e) =>
                      handleRowChange(row.id, 'credits', e.target.value)
                    }
                    placeholder="e.g. 3"
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
                  />
                </div>

                <div className="sm:col-span-3">
                  <label className="block sm:hidden text-xs font-medium text-[#455363] mb-1">
                    Grade
                  </label>
                  <select
                    value={row.grade}
                    onChange={(e) =>
                      handleRowChange(row.id, 'grade', e.target.value)
                    }
                    className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] focus:border-transparent text-sm bg-white"
                  >
                    <option value="">Select grade</option>
                    {GRADE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-1 flex justify-end sm:justify-center">
                  <button
                    type="button"
                    onClick={() => handleRemoveCourse(row.id)}
                    disabled={rows.length <= 1}
                    aria-label={`Remove course ${index + 1}`}
                    className="p-2.5 rounded-lg border border-[#edf0f3] text-[#64707e] hover:text-red-600 hover:border-red-200 hover:bg-red-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={handleAddCourse}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#076a50] hover:text-[#076a50] px-3 py-2 rounded-lg hover:bg-[#e7eeea] transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Another Course
            </button>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-4 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700"
            >
              {error}
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="submit"
              className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
            >
              Calculate GPA
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="w-full py-3 border border-[#e8ebef] text-[#232a34] font-semibold rounded-lg hover:bg-[#f8fafb] transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Reset
            </button>
          </div>
        </form>

        {result && (
          <div className="mt-8 pt-6 border-t border-[#edf0f3]">
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white rounded-xl p-6 text-center">
              <p className="text-xs uppercase tracking-wider text-blue-200 font-semibold">
                Your Cumulative GPA (4.0 Scale)
              </p>
              <div className="mt-2 flex items-baseline justify-center gap-2">
                <span className="text-5xl font-bold tracking-tight">
                  {formatNumber(result.gpa, 2)}
                </span>
                <span className="text-lg text-blue-200 font-medium">/ 4.00</span>
              </div>
              <p className="mt-2 text-sm text-blue-100">
                {getGPAStanding(result.gpa)}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#f8fafb] border border-[#edf0f3] rounded-lg p-4 text-center">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64707e]">
                  Total Credit Hours
                </p>
                <p className="mt-1 text-2xl font-bold text-[#232a34]">
                  {formatNumber(result.totalCredits, 2)}
                </p>
              </div>
              <div className="bg-[#f8fafb] border border-[#edf0f3] rounded-lg p-4 text-center">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64707e]">
                  Total Grade Points
                </p>
                <p className="mt-1 text-2xl font-bold text-[#232a34]">
                  {formatNumber(result.totalGradePoints, 2)}
                </p>
              </div>
            </div>

            <StepExplanation
              steps={stepItems}
              title="Step-by-Step Grade Point Calculation"
            />
          </div>
        )}
      </div>

      <section className="bg-white border border-[#edf0f3] rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-[#232a34] mb-2">
          Example GPA Calculations
        </h2>
        <p className="text-sm text-[#455363] mb-5">
          Click any example below to load its courses into the calculator and see
          how each course contributes to the final GPA.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {EXAMPLE_SCENARIOS.map((example) => {
            const summary = calculateGPA(example.courses);
            return (
              <div
                key={example.title}
                className="border border-[#edf0f3] rounded-lg p-4 flex flex-col justify-between bg-[#f8fafb]/70 hover:border-[#076a50]/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-semibold text-[#232a34] text-sm">
                      {example.title}
                    </h3>
                    <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 text-xs font-bold whitespace-nowrap">
                      {formatNumber(summary.gpa, 2)} GPA
                    </span>
                  </div>
                  <p className="text-xs text-[#64707e] mb-3">
                    {example.subtitle}
                  </p>
                  <ul className="space-y-1.5 text-xs text-[#232a34] mb-4">
                    {example.courses.map((c, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between border-b border-[#edf0f3]/70 pb-1 last:border-b-0"
                      >
                        <span className="truncate pr-2">{c.courseName}</span>
                        <span className="font-medium text-[#232a34] whitespace-nowrap">
                          {c.credits} cr · {c.grade}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[#edf0f3]">
                  <div className="flex justify-between text-xs text-[#455363] mb-3">
                    <span>Credits: {formatNumber(summary.totalCredits, 0)}</span>
                    <span>
                      Points: {formatNumber(summary.totalGradePoints, 2)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleLoadExample(example.courses)}
                    className="w-full py-2 px-3 rounded-lg border border-[#076a50] text-[#076a50] hover:bg-[#076a50] hover:text-white text-xs font-semibold transition-colors"
                  >
                    Load Example
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FAQSection faqs={FAQS} />
    </div>
  );
}
