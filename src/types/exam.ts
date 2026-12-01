import { CourseNameTranslation } from './course';
import { StudentSummary } from './grade';

export enum ExamType {
  WRITTEN = 'WRITTEN',
  ORAL = 'ORAL',
  PRACTICAL = 'PRACTICAL',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  MIXED = 'MIXED'
}

export interface TeacherSummary {
  employeeId: string;
  user: {
    profile: {
      firstName: string;
      lastName: string;
      photoUrl?: string;
    }
  }
}

export interface CourseSummary {
  code: string;
  name: CourseNameTranslation;
}

export interface Exam {
  id: string;
  title: string;
  description?: string;
  type: ExamType;
  totalMarks: number;
  passingMarks: number;
  duration?: number;
  scheduledAt: string;
  instructions?: string;
  createdAt: string;
  updatedAt: string;
  courseId: string;
  course?: CourseSummary;
  invigilatorId?: string;
  invigilator?: TeacherSummary;
}

export enum ExamResultStatus {
  PASS = 'PASS',
  FAIL = 'FAIL',
  ABSENT = 'ABSENT',
  INCOMPLETE = 'INCOMPLETE'
}

export interface ExamResult {
  id: string;
  examId: string;
  studentId: string;
  student?: StudentSummary;
  marks: number;
  status: ExamResultStatus;
  feedback?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExamStatistics {
  totalStudents: number;
  attempted: number;
  passed: number;
  failed: number;
  highest: number;
  lowest: number;
  average: number;
  passingRate: number;
}

export interface ExamResultsReport {
  examId: string;
  title: string;
  courseId: string;
  course: CourseSummary;
  stats: ExamStatistics;
  results: ExamResult[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ExamListResponse {
  data: Exam[];
  pagination: PaginationMeta;
} 