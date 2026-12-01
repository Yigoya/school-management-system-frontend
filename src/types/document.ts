import { CourseSummary } from './exam';

export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  STAFF = 'STAFF'
}

export interface UploaderSummary {
  role: UserRole;
  user: {
    profile: {
      firstName: string;
      lastName: string;
      photoUrl?: string;
    }
  }
}

export interface Document {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  fileType: string;
  fileSize: number;
  isPublic: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
  uploadedById: string;
  uploader?: UploaderSummary;
  courseId?: string;
  course?: CourseSummary;
  studentId?: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DocumentListResponse {
  data: Document[];
  pagination: PaginationMeta;
}