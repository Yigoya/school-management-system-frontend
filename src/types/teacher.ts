export enum SecurityClearance {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

export interface Facility {
  id: string;
  name: string;
  location?: string;
  securityLevel?: SecurityClearance;
}

export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Profile {
  firstName: string;
  lastName: string;
  phone?: string;
  address?: Address;
  photoUrl?: string;
}

export interface User {
  id: string;
  email: string;
  username?: string;
  profile: Profile;
  role: string;
  status: 'active' | 'inactive';
}

export interface Teacher {
  id: string;
  employeeId: string;
  user: User;
  qualifications: string[];
  specializations: string[];
  securityClearance: SecurityClearance;
  startDate: string;
  facilities: Facility[];
  currentClassLoad: number;
  maxClassLoad: number;
  notes?: string;
  activeCourses?: number;
  createdAt: string;
  updatedAt: string;
}

export interface TeacherSchedule {
  id: string;
  teacherId: string;
  date: string;
  dayOfWeek: string;
  slots: TeacherScheduleSlot[];
}

export interface TeacherScheduleSlot {
  id: string;
  startTime: string;
  endTime: string;
  courseId: string;
  course: {
    id: string;
    code: string;
    name: {
      en: string;
      [key: string]: string;
    };
  };
  room?: string;
  facilityId?: string;
  securityLevel: SecurityClearance;
}

export interface TeacherPerformance {
  teacherId: string;
  name?: string;
  performanceMetrics: {
    coursesCompleted: number;
    studentsInstructed: number;
    materialsCreated: number;
    incidentsReported: number;
    averageCompletionRate: number;
    averageStudentScore: number;
    studentSatisfactionRate: number;
    attendanceRate: number;
  };
  coursePerformance: {
    name: string;
    code: string;
    completionRate: number;
    averageScore: number;
    satisfactionRate: number;
  }[];
  trend?: MonthlyTrend[];
}

export interface CoursePerformance {
  courseId: string;
  code: string;
  name: string;
  completionRate: number;
  averageScore: number;
  satisfactionRate: number;
}

export interface MonthlyTrend {
  month: string;
  studentsInstructed: number;
  averageCompletionRate: number;
  averageStudentScore: number;
}

export interface PerformanceMetrics {
  coursesCompleted: number;
  studentsInstructed: number;
  averageCompletionRate: number;
  averageStudentScore: number;
  studentSatisfactionRate: number;
  incidentsReported: number;
  attendanceRate: number;
  materialsCreated: number;
} 