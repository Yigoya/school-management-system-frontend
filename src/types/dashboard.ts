export interface AdminStats {
  totalStudents: number;
  activeStudents: number;
  totalTeachers: number;
  totalCourses: number;
  attendanceRate: number;
  completionRate: number;
  newEnrollments: number;
}

export interface TeacherStats {
  teachingCourses: number;
  totalStudents: number;
  averageAttendance: number;
  upcomingAssignments: number;
  pendingGrades: number;
}

export interface StudentStats {
  enrolledCourses: number;
  completedCourses: number;
  averageGrade: number;
  attendanceRate: number;
  pendingAssignments: number;
}

export interface Activity {
  id: string;
  type: 'ENROLLMENT' | 'GRADE' | 'ASSIGNMENT' | 'ATTENDANCE' | 'EXAM' | 'SYSTEM';
  description: string;
  timestamp: string;
  relatedId?: string;
  relatedType?: string;
}

export interface Event {
  id: string;
  title: string;
  startDate: string;
  endDate?: string;
  type: 'EXAM_PERIOD' | 'MEETING' | 'CLASS' | 'ASSIGNMENT_DUE' | 'HOLIDAY';
}

export interface ProgramPerformance {
  programId: string;
  programName: string;
  enrollmentCount: number;
  completionRate: number;
  averageGrade: number;
}

export interface SecurityDistribution {
  level1: number;
  level2: number;
  level3: number;
  level4: number;
}

export interface TeacherCourse {
  id: string;
  code: string;
  name: string;
  studentsCount: number;
  attendanceRate: number;
  averageGrade: number;
  nextSession: string;
}

export interface Submission {
  id: string;
  studentName: string;
  courseCode: string;
  assignmentTitle: string;
  submittedAt: string;
  status: 'PENDING_REVIEW' | 'GRADED' | 'RETURNED';
}

export interface StudentCourse {
  id: string;
  code: string;
  name: string;
  progress: number;
  grade: number;
  nextSession: string;
}

export interface Assignment {
  id: string;
  courseCode: string;
  title: string;
  dueDate: string;
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
}

export interface Grade {
  id: string;
  courseCode: string;
  title: string;
  grade: number;
  outOf: number;
  gradedDate: string;
}

export interface ReleaseCountdown {
  releaseDate: string;
  daysRemaining: number;
  educationalGoalsCompleted: number;
  educationalGoalsTotal: number;
}

export interface AdminDashboardData {
  stats: AdminStats;
  recentActivities: Activity[];
  upcomingEvents: Event[];
  programPerformance: ProgramPerformance[];
  securityDistribution: SecurityDistribution;
}

export interface TeacherDashboardData {
  stats: TeacherStats;
  courses: TeacherCourse[];
  recentSubmissions: Submission[];
  upcomingEvents: Event[];
}

export interface StudentDashboardData {
  stats: StudentStats;
  courses: StudentCourse[];
  upcomingAssignments: Assignment[];
  recentGrades: Grade[];
  releaseCountdown: ReleaseCountdown;
}

export type DashboardData = AdminDashboardData | TeacherDashboardData | StudentDashboardData;

export interface Notification {
  id: string;
  type: 'GRADE' | 'ASSIGNMENT' | 'ATTENDANCE' | 'SYSTEM' | 'COURSE';
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  relatedId?: string;
  relatedType?: string;
}

export interface NotificationsResponse {
  data: Notification[];
  pagination: {
    total: number;
    unread: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface NotificationReadResponse {
  id: string;
  isRead: boolean;
} 