export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER'
}

export enum CrimeType {
  MINOR = 'MINOR',
  MODERATE = 'MODERATE',
  MAJOR = 'MAJOR',
  SEVERE = 'SEVERE'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  STAFF = 'STAFF'
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  gender: Gender;
  phone?: string;
  address?: string;
  photoUrl?: string;
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  preferredLanguage?: string;
  profile: UserProfile;
}

export interface InmateInfo {
  inmateId: string;
  sentenceStart: string;
  sentenceEnd: string;
  crimeType: CrimeType;
  securityLevel: number;
  medicalNotes?: string;
  emergencyContact?: string;
}

export interface Student {
  id: string;
  registrationId: string;
  enrollmentDate: string;
  currentSemester: number;
  userId: string;
  user: User;
  inmateInfo: InmateInfo;
  isActive?: boolean;
  academicInfo?: {
    program: string;
    gpa: number;
    creditsEarned: number;
    creditsRequired: number;
    academicStanding: string;
    scholarships: Array<{
      name: string;
      amount: number;
      startDate: string;
      endDate: string;
    }>;
    awards: string[];
  };
  skills?: string[];
  behavioralRecord?: {
    points: number;
    incidents: Array<{
      date: string;
      description: string;
      severity: string;
      resolution: string;
    }>;
    commendations: number;
  };
  releasePreparation?: {
    completed: string[];
    progress: number;
    counselingHours: number;
    jobProspects: string[];
  };
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface StudentListResponse {
  data: Student[];
  pagination: PaginationMeta;
} 