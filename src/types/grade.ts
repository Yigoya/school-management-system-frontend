import { Course, CourseNameTranslation } from './course';

export enum GradeType {
  EXAM = 'EXAM',
  QUIZ = 'QUIZ',
  ASSIGNMENT = 'ASSIGNMENT',
  PROJECT = 'PROJECT',
  PARTICIPATION = 'PARTICIPATION',
  MIDTERM = 'MIDTERM',
  FINAL = 'FINAL',
  OTHER = 'OTHER'
}

export enum ExamType {
  WRITTEN = 'WRITTEN',
  ORAL = 'ORAL',
  PRACTICAL = 'PRACTICAL',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  MIXED = 'MIXED'
}

export interface Exam {
  id: string;
  title: string;
  description?: string;
  type: ExamType;
  date: string;
  duration?: number;
  totalMarks: number;
  courseId: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentSummary {
  registrationId: string;
  user: {
    profile: {
      firstName: string;
      lastName: string;
      photoUrl?: string;
    }
  }
}

export interface ExamSummary {
  id: string;
  title: string;
  type: ExamType;
}

export interface CourseSummary {
  code: string;
  name: CourseNameTranslation;
}

export interface Grade {
  id: string;
  value: number;
  outOf: number;
  percentage: number;
  type: GradeType;
  feedback?: string;
  createdAt: string;
  updatedAt: string;
  studentId: string;
  student?: StudentSummary;
  courseId: string;
  course?: CourseSummary;
  teacherId?: string;
  examId?: string;
  exam?: ExamSummary;
}

export interface GradeDistribution {
  '90-100': number;
  '80-89': number;
  '70-79': number;
  '60-69': number;
  '0-59': number;
}

export interface MonthlyAverage {
  date: string;
  average: number;
}

export interface CourseGradeDetail {
  id: string;
  type: GradeType;
  title?: string;
  value: number;
  outOf: number;
  percentage: number;
  date: string;
}

export interface CourseGradeSummary {
  courseId: string;
  code: string;
  name: string;
  average: number;
  bestGrade: number;
  worstGrade: number;
  grades?: CourseGradeDetail[];
}

export interface StudentGradeReport {
  studentId: string;
  student: StudentSummary;
  semester?: number;
  overallAverage: number;
  courseGrades: CourseGradeSummary[];
  gradeDistribution: GradeDistribution;
  trend: MonthlyAverage[];
}

export interface AssessmentAverage {
  id: string;
  title: string;
  type: GradeType;
  average: number;
  highest: number;
  lowest: number;
}

export interface StudentPerformanceSummary {
  studentId: string;
  name: string;
  average: number;
  attendanceRate?: number;
  trend: number[];
}

export interface CourseGradeReport {
  courseId: string;
  code: string;
  name: string;
  teacherId?: string;
  totalStudents: number;
  classAverage: number;
  highestAverage: number;
  lowestAverage: number;
  gradeDistribution: GradeDistribution;
  assessmentAverages: AssessmentAverage[];
  studentPerformance: StudentPerformanceSummary[];
} 