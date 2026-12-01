import { CourseNameTranslation } from './course';
import { StudentSummary } from './grade';

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  EXCUSED = 'EXCUSED',
  SECURITY_RESTRICTION = 'SECURITY_RESTRICTION'
}

export interface CourseSummary {
  code: string;
  name: CourseNameTranslation;
}

export interface Attendance {
  id: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  studentId: string;
  student?: StudentSummary;
  courseId: string;
  course?: CourseSummary;
  teacherId?: string;
}

export interface AttendanceStatistics {
  total: number;
  present: number;
  absent: number;
  late: number;
  attendanceRate: number;
  presentRate: number;
  absentRate: number;
  lateRate: number;
  trend: {
    date: string;
    present: number;
    absent: number;
    late: number;
    total: number;
  }[];
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AttendanceListResponse {
  data: Attendance[];
  pagination: PaginationMeta;
} 