'use client';

import { useState } from 'react';
import { Plus, Trash2, RotateCcw } from 'lucide-react';
import FAQSection from '@/components/FAQSection';
import StepExplanation from '@/components/StepExplanation';
import { calculateCollegeGPA, type CourseGrade, type SemesterData } from '@/lib/calculations/education';

const GRADES = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'D-', 'F'];

const faqs = [
  {
    question: 'How to calculate college GPA?',
    answer:
      'Multiply each course’s grade point value (e.g., A = 4.0, B = 3.0) by its credit hours to get quality points. Sum all quality points and divide by the total credit hours attempted.',
  },
  {
    question: 'Can I raise my cumulative GPA?',
    answer:
      'Yes. Earning higher grades in upcoming semesters—especially in higher-credit courses—raises your cumulative GPA. Enter your prior credits and GPA above to see how new semester grades impact your cumulative average.',
  },
  {
    question: 'What GPA do I need for Latin honors?',
    answer:
      'While thresholds vary by university, Cum Laude typically requires 3.5+, Magna Cum Laude 3.7+, and Summa Cum Laude 3.9+ on a 4.0 scale.',
  },
  {
    question: 'How do transfer credits affect GPA?',
    answer:
      'At most colleges, transfer credits count toward your total degree credits earned, but the grades from transfer courses are not factored into your new institution’s GPA.',
  },
];

const initialSemesters = (): SemesterData[] => [
  {
    courses: [
      { courseName: 'English Composition', credits: 3, grade: 'A' },
      { courseName: 'Calculus I', credits: 4, grade: 'B+' },
      { courseName: 'Biology', credits: 3, grade: 'A-' },
    ],
  },
];

export default function CollegeGPACalculator() {
  const [priorCredits, setPriorCredits] = useState<string>('0');
  const [priorGPA, setPriorGPA] = useState<string>('0');
  const [semesters, setSemesters] = useState<SemesterData[]>(initialSemesters);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ReturnType<typeof calculateCollegeGPA> | null>(() =>
    calculateCollegeGPA(initialSemesters(), 0, 0)
  );

  const addSemester = () => {
    setSemesters([...semesters, { courses: [{ courseName: '', credits: 3, grade: 'A' }] }]);
  };

  const removeSemester = (semIndex: number) => {
    if (semesters.length <= 1) return;
    setSemesters(semesters.filter((_, i) => i !== semIndex));
  };

  const addCourse = (semIndex: number) => {
    const updated = [...semesters];
    updated[semIndex] = {
      ...updated[semIndex],
      courses: [...updated[semIndex].courses, { courseName: '', credits: 3, grade: 'A' }],
    };
    setSemesters(updated);
  };

  const removeCourse = (semIndex: number, courseIndex: number) => {
    if (semesters[semIndex].courses.length <= 1) return;
    const updated = [...semesters];
    updated[semIndex] = {
      ...updated[semIndex],
      courses: updated[semIndex].courses.filter((_, i) => i !== courseIndex),
    };
    setSemesters(updated);
  };

  const updateCourse = (
    semIndex: number,
    courseIndex: number,
    field: keyof CourseGrade,
    value: string | number
  ) => {
    const updated = [...semesters];
    const courses = [...updated[semIndex].courses];
    courses[courseIndex] = { ...courses[courseIndex], [field]: value };
    updated[semIndex] = { ...updated[semIndex], courses };
    setSemesters(updated);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const pCredits = parseFloat(priorCredits) || 0;
    const pGPA = parseFloat(priorGPA) || 0;

    if (pCredits < 0 || pGPA < 0 || pGPA > 4.0) {
      setError('Prior credits must be 0 or greater, and prior GPA must be between 0.0 and 4.0.');
      setResult(null);
      return;
    }

    for (const sem of semesters) {
      for (const c of sem.courses) {
        if (isNaN(c.credits) || c.credits <= 0) {
          setError('All courses must have credit hours greater than 0.');
          setResult(null);
          return;
        }
      }
    }

    setResult(calculateCollegeGPA(semesters, pCredits, pGPA));
  };

  const handleReset = () => {
    setPriorCredits('0');
    setPriorGPA('0');
    setSemesters([{ courses: [{ courseName: '', credits: 3, grade: 'A' }] }]);
    setResult(null);
    setError('');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl border border-[#edf0f3] p-6 shadow-sm">
        <form onSubmit={handleCalculate} className="space-y-6">
          {/* Prior Cumulative Info */}
          <div className="bg-[#f8fafb] rounded-lg p-4 border border-[#edf0f3]">
            <h2 className="text-sm font-semibold text-[#232a34] mb-3">
              Prior Cumulative GPA (Optional)
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="priorGPA" className="block text-xs font-medium text-[#455363] mb-1">
                  Prior Cumulative GPA (0.0 – 4.0)
                </label>
                <input
                  id="priorGPA"
                  type="number"
                  step="0.01"
                  min="0"
                  max="4"
                  value={priorGPA}
                  onChange={(e) => setPriorGPA(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
                />
              </div>
              <div>
                <label htmlFor="priorCredits" className="block text-xs font-medium text-[#455363] mb-1">
                  Prior Completed Credits
                </label>
                <input
                  id="priorCredits"
                  type="number"
                  step="0.5"
                  min="0"
                  value={priorCredits}
                  onChange={(e) => setPriorCredits(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-[#e8ebef] bg-white focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
                />
              </div>
            </div>
          </div>

          {/* Semesters */}
          {semesters.map((sem, semIdx) => (
            <div key={semIdx} className="border border-[#edf0f3] rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-[#232a34]">
                  Semester {semIdx + 1}
                </h3>
                {semesters.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeSemester(semIdx)}
                    className="text-xs text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove Semester
                  </button>
                )}
              </div>

              <div className="space-y-2">
                {sem.courses.map((course, cIdx) => (
                  <div key={cIdx} className="grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-12 sm:col-span-5">
                      <input
                        type="text"
                        placeholder={`Course ${cIdx + 1} (optional)`}
                        value={course.courseName}
                        onChange={(e) => updateCourse(semIdx, cIdx, 'courseName', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
                        aria-label={`Semester ${semIdx + 1} Course ${cIdx + 1} name`}
                      />
                    </div>
                    <div className="col-span-5 sm:col-span-3">
                      <input
                        type="number"
                        step="0.5"
                        min="0.5"
                        placeholder="Credits"
                        value={course.credits}
                        onChange={(e) =>
                          updateCourse(semIdx, cIdx, 'credits', parseFloat(e.target.value) || 0)
                        }
                        className="w-full px-3 py-2 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm"
                        aria-label={`Semester ${semIdx + 1} Course ${cIdx + 1} credits`}
                      />
                    </div>
                    <div className="col-span-5 sm:col-span-3">
                      <select
                        value={course.grade}
                        onChange={(e) => updateCourse(semIdx, cIdx, 'grade', e.target.value)}
                        className="w-full px-3 py-2 rounded-lg border border-[#e8ebef] focus:outline-none focus:ring-2 focus:ring-[#076a50] text-sm bg-white"
                        aria-label={`Semester ${semIdx + 1} Course ${cIdx + 1} grade`}
                      >
                        {GRADES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-span-2 sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeCourse(semIdx, cIdx)}
                        disabled={sem.courses.length <= 1}
                        className="p-2 text-gray-400 hover:text-red-600 disabled:opacity-30"
                        aria-label="Remove course"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => addCourse(semIdx)}
                className="text-sm text-[#076a50] hover:text-[#076a50] font-medium flex items-center gap-1"
              >
                <Plus className="w-4 h-4" /> Add Course
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={addSemester}
            className="w-full py-2.5 border border-dashed border-[#076a50]/40 text-[#076a50] font-medium rounded-lg hover:bg-[#e7eeea] transition-colors flex items-center justify-center gap-1.5 text-sm"
          >
            <Plus className="w-4 h-4" /> Add Another Semester
          </button>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700" role="alert">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="submit"
              className="w-full py-3 bg-[#076a50] text-white font-semibold rounded-lg hover:bg-[#055540] transition-colors"
            >
              Calculate College GPA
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
          <div className="mt-6 pt-6 border-t border-[#edf0f3]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div className="bg-[#e7eeea] rounded-xl p-5 text-center">
                <p className="text-sm font-medium text-[#076a50] mb-1">Cumulative GPA</p>
                <p className="text-4xl font-extrabold text-[#232a34]">
                  {result.cumulativeGPA.toFixed(2)}
                </p>
              </div>
              <div className="bg-[#f8fafb] rounded-xl p-5 text-center">
                <p className="text-sm font-medium text-[#455363] mb-1">Total Credits</p>
                <p className="text-4xl font-extrabold text-[#232a34]">{result.totalCredits}</p>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              {result.semesterResults.map((sr, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between px-4 py-2.5 bg-[#f8fafb] rounded-lg text-sm"
                >
                  <span className="font-medium text-[#232a34]">Semester {i + 1}</span>
                  <span className="text-[#232a34] font-semibold">
                    GPA: {sr.semesterGPA.toFixed(2)} ({sr.credits} credits)
                  </span>
                </div>
              ))}
            </div>

            <StepExplanation
              steps={[
                ...(parseFloat(priorCredits) > 0
                  ? [
                      {
                        label: 'Prior Quality Points',
                        value: `${priorGPA} × ${priorCredits} credits = ${(
                          (parseFloat(priorGPA) || 0) * (parseFloat(priorCredits) || 0)
                        ).toFixed(2)}`,
                      },
                    ]
                  : []),
                ...result.semesterResults.map((sr, idx) => ({
                  label: `Semester ${idx + 1}`,
                  value: `${sr.semesterGPA.toFixed(2)} GPA across ${sr.credits} credits`,
                })),
                {
                  label: 'Final Cumulative GPA',
                  value: `Total Quality Points ÷ ${result.totalCredits} Total Credits = ${result.cumulativeGPA.toFixed(
                    2
                  )}`,
                },
              ]}
            />
          </div>
        )}
      </div>

      <section className="bg-white rounded-xl border border-[#edf0f3] p-6">
        <h2 className="text-xl font-bold text-[#232a34] mb-4">Example College GPA Scenarios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Freshman First Semester</h3>
            <p className="text-[#455363]">
              15 credits with 3 A&apos;s (9 cr), 1 B+ (3 cr), and 1 B (3 cr) yields a 3.66 semester GPA.
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#f8fafb] border border-[#edf0f3]">
            <h3 className="font-semibold text-[#232a34] mb-1">Raising a 3.10 Cumulative GPA</h3>
            <p className="text-[#455363]">
              With 45 prior credits at 3.10, earning a 3.80 across 15 new credits raises your cumulative GPA to 3.28.
            </p>
          </div>
        </div>
      </section>

      <FAQSection faqs={faqs} />
    </div>
  );
}
