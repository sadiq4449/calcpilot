// ── GPA helpers ──

export interface CourseGrade {
  courseName: string;
  credits: number;
  grade: string;
}

const gradePoints: Record<string, number> = {
  'A+': 4.0, A: 4.0, 'A-': 3.7,
  'B+': 3.3, B: 3.0, 'B-': 2.7,
  'C+': 2.3, C: 2.0, 'C-': 1.7,
  'D+': 1.3, D: 1.0, 'D-': 0.7,
  F: 0.0,
};

export function getGradePoint(grade: string): number {
  return gradePoints[grade.toUpperCase()] ?? 0;
}

export function calculateGPA(courses: CourseGrade[]): {
  gpa: number;
  totalCredits: number;
  totalGradePoints: number;
} {
  let totalCredits = 0;
  let totalGradePoints = 0;
  for (const c of courses) {
    const pts = getGradePoint(c.grade);
    totalCredits += c.credits;
    totalGradePoints += pts * c.credits;
  }
  return {
    gpa: totalCredits > 0 ? totalGradePoints / totalCredits : 0,
    totalCredits,
    totalGradePoints,
  };
}

// ── Weighted GPA ──

export type CourseType = 'regular' | 'honors' | 'ap' | 'ib';

export interface WeightedCourseGrade extends CourseGrade {
  courseType: CourseType;
}

const courseWeights: Record<CourseType, number> = {
  regular: 0,
  honors: 0.5,
  ap: 1.0,
  ib: 1.0,
};

export function calculateWeightedGPA(courses: WeightedCourseGrade[]): {
  unweightedGPA: number;
  weightedGPA: number;
  totalCredits: number;
} {
  let totalCredits = 0;
  let unweightedPoints = 0;
  let weightedPoints = 0;
  for (const c of courses) {
    const basePts = getGradePoint(c.grade);
    totalCredits += c.credits;
    unweightedPoints += basePts * c.credits;
    weightedPoints += (basePts + courseWeights[c.courseType]) * c.credits;
  }
  return {
    unweightedGPA: totalCredits > 0 ? unweightedPoints / totalCredits : 0,
    weightedGPA: totalCredits > 0 ? weightedPoints / totalCredits : 0,
    totalCredits,
  };
}

// ── College GPA (semester + cumulative) ──

export interface SemesterData {
  courses: CourseGrade[];
}

export function calculateCollegeGPA(
  semesters: SemesterData[],
  priorCredits = 0,
  priorGPA = 0
) {
  let totalCredits = priorCredits;
  let totalPoints = priorGPA * priorCredits;
  const semesterResults: { semesterGPA: number; credits: number }[] = [];

  for (const sem of semesters) {
    const result = calculateGPA(sem.courses);
    semesterResults.push({ semesterGPA: result.gpa, credits: result.totalCredits });
    totalCredits += result.totalCredits;
    totalPoints += result.totalGradePoints;
  }

  return {
    cumulativeGPA: totalCredits > 0 ? totalPoints / totalCredits : 0,
    totalCredits,
    semesterResults,
  };
}

// ── Final Grade Calculator ──

export function calculateFinalGradeNeeded(
  currentGrade: number,
  desiredGrade: number,
  finalWeight: number
): number {
  if (
    !Number.isFinite(currentGrade) ||
    !Number.isFinite(desiredGrade) ||
    !Number.isFinite(finalWeight) ||
    finalWeight <= 0
  ) {
    return 0;
  }
  // desiredGrade = currentGrade * (1 - finalWeight/100) + finalGrade * (finalWeight/100)
  return (desiredGrade - currentGrade * (1 - finalWeight / 100)) / (finalWeight / 100);
}

// ── Exam Score Calculator ──

export function calculateExamScore(
  pointsEarned: number,
  totalPoints: number
): { percentage: number; letterGrade: string } {
  const percentage = totalPoints > 0 ? (pointsEarned / totalPoints) * 100 : 0;
  let letterGrade = 'F';
  if (percentage >= 97) letterGrade = 'A+';
  else if (percentage >= 93) letterGrade = 'A';
  else if (percentage >= 90) letterGrade = 'A-';
  else if (percentage >= 87) letterGrade = 'B+';
  else if (percentage >= 83) letterGrade = 'B';
  else if (percentage >= 80) letterGrade = 'B-';
  else if (percentage >= 77) letterGrade = 'C+';
  else if (percentage >= 73) letterGrade = 'C';
  else if (percentage >= 70) letterGrade = 'C-';
  else if (percentage >= 67) letterGrade = 'D+';
  else if (percentage >= 63) letterGrade = 'D';
  else if (percentage >= 60) letterGrade = 'D-';
  return { percentage, letterGrade };
}

// ── Percentage Calculator ──

export function percentageOf(percent: number, number: number): number {
  return (percent / 100) * number;
}

export function whatPercentage(part: number, whole: number): number {
  return whole !== 0 ? (part / whole) * 100 : 0;
}

export function percentageChange(oldVal: number, newVal: number): number {
  return oldVal !== 0 ? ((newVal - oldVal) / Math.abs(oldVal)) * 100 : 0;
}
