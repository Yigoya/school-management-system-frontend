import { SecurityClearance, Facility, Address } from './teacher';

export enum StaffRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  COORDINATOR = 'COORDINATOR',
  SPECIALIST = 'SPECIALIST',
  ASSISTANT = 'ASSISTANT',
}

export enum Department {
  EDUCATION = 'EDUCATION',
  ADMINISTRATION = 'ADMINISTRATION',
  SECURITY = 'SECURITY',
  TECHNOLOGY = 'TECHNOLOGY',
  OPERATIONS = 'OPERATIONS',
}

export interface StaffProfile {
  firstName: string;
  lastName: string;
  phone: string;
  address?: Address;
  photoUrl?: string;
}

export interface Staff {
  id: string;
  employeeId: string;
  role: StaffRole;
  securityClearance: SecurityClearance;
  department: Department;
  position: string;
  startDate: string;
  createdAt: string;
  updatedAt: string;
  userId: string;
  user: {
    email: string;
    profile: StaffProfile;
  };
  facilities: Facility[];
}

export interface ActivityBreakdown {
  programDevelopment: number;
  studentConsultation: number;
  facilityCoordination: number;
  administrativeTasks: number;
  trainingAndDevelopment: number;
}

export interface StaffPerformanceMetrics {
  programsManaged: number;
  studentsSupervised: number;
  courseCompletionRate: number;
  averageStudentSatisfaction: number;
  incidentRate: number;
  documentsProcessed: number;
  trainingHoursCompleted: number;
}

export interface MonthlyPerformanceTrend {
  month: string;
  studentsSupervised: number;
  courseCompletionRate: number;
}

export interface StaffPerformance {
  staffId: string;
  employeeId: string;
  name: string;
  position: string;
  performanceMetrics: StaffPerformanceMetrics;
  activityBreakdown: ActivityBreakdown;
  trend: MonthlyPerformanceTrend[];
} 