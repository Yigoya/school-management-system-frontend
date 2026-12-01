import { Language } from './auth';
import { SecurityClearance, Teacher } from './teacher';

export interface CourseNameTranslation {
  [Language.ENGLISH]?: string;
  [Language.AMHARIC]?: string;
  [Language.AFAN_OROMO]?: string;
}

export interface Program {
  id: string;
  name: string;
  code: string;
}

export interface TeacherSummary {
  id: string;
  employeeId: string;
  user: {
    id: string;
    email: string;
    profile: {
      firstName: string;
      lastName: string;
    }
  }
}

export interface Course {
  id: string;
  code: string;
  name: CourseNameTranslation;
  level: string;
  department: string;
  description?: string;
  credits: number;
  duration: string;
  language: Language;
  createdAt: string;
  updatedAt: string;
  programId: string;
  program?: Program;
  teacherId?: string;
  teacher?: TeacherSummary;
  securityLevel?: SecurityClearance;
  capacity?: number;
  enrolledCount?: number;
  status?: CourseStatus;
  startDate?: string;
  endDate?: string;
}

export enum CourseStatus {
  ACTIVE = 'ACTIVE',
  UPCOMING = 'UPCOMING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface CourseMaterial {
  id: string;
  title: string;
  type: CourseMaterialType;
  fileUrl?: string;
  content?: string;
  securityLevel: SecurityClearance;
  language: Language;
  createdAt: string;
  updatedAt: string;
}

export enum CourseMaterialType {
  DOCUMENT = 'DOCUMENT',
  VIDEO = 'VIDEO',
  AUDIO = 'AUDIO',
  LINK = 'LINK',
  TEXT = 'TEXT',
}

export interface CourseScheduleSlot {
  id: string;
  day: string;
  startTime: string;
  endTime: string;
  location: string;
  facilityId: string;
}

export interface CourseSchedule {
  courseId: string;
  slots: CourseScheduleSlot[];
  startDate: string;
  endDate: string;
} 