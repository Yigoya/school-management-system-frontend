import { UserRole } from './auth';

export interface Report {
  id: string;
  title: string;
  type: 'academic' | 'attendance' | 'exam' | 'financial' | 'administrative';
  description: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: {
    id: string;
    name: string;
    role: UserRole;
  };
  status: 'draft' | 'published' | 'archived';
  startDate?: Date;
  endDate?: Date;
  data: AcademicReportData | AttendanceReportData | ExamReportData | FinancialReportData | AdministrativeReportData;
}

export interface AcademicReportData {
  overallPerformance: {
    averageScore: number;
    passingRate: number;
    topPerformers: number;
    needImprovement: number;
  };
  subjectPerformance: {
    subject: string;
    averageScore: number;
    passingRate: number;
    highestScore: number;
    lowestScore: number;
  }[];
  gradePerformance: {
    grade: string;
    averageScore: number;
    passingRate: number;
    studentCount: number;
  }[];
  trends: {
    improvingSubjects: string[];
    decliningSubjects: string[];
    steadySubjects: string[];
  };
}

export interface AttendanceReportData {
  overallAttendance: {
    averageRate: number;
    totalStudents: number;
    perfectAttendance: number;
    chronicAbsence: number;
  };
  attendanceByGrade: Record<string, number>;
  attendanceByDay: Record<string, number>;
  absenceReasons: Record<string, number>;
}

export interface ExamReportData {
  overallResults: {
    averageScore: number;
    passingRate: number;
    highestScore: number;
    lowestScore: number;
  };
  resultsBySubject: {
    subject: string;
    averageScore: number;
    passingRate: number;
    highestScore: number;
    lowestScore: number;
  }[];
  resultsByGrade: {
    grade: string;
    averageScore: number;
    passingRate: number;
    studentCount: number;
  }[];
  gradeDistribution: {
    'A': number;
    'B': number;
    'C': number;
    'D': number;
    'F': number;
  };
}

export interface FinancialReportData {
  feeCollection: {
    totalCollected: number;
    outstanding: number;
    collectionRate: number;
  };
  scholarships: {
    totalAwarded: number;
    recipientCount: number;
    scholarshipTypes: {
      type: string;
      amount: number;
      recipients: number;
    }[];
  };
  expenditure: {
    totalExpenditure: number;
    categorizedExpenditure: Record<string, number>;
  };
}

export interface AdministrativeReportData {
  staffPerformance: {
    averageRating: number;
    topPerformers: number;
    needsImprovement: number;
  };
  facilityUtilization: {
    classrooms: number;
    laboratories: number;
    libraries: number;
    otherFacilities: number;
  };
  curriculumImplementation: {
    completionRate: number;
    areasCovered: string[];
    areasRemaining: string[];
  };
  resourceAllocation: Record<string, number>;
} 