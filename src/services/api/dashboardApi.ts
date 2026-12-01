import { createApi } from '@reduxjs/toolkit/query/react';
import { apiInterceptor } from './apiInterceptor';
import { shouldUseMockData, mockApi } from '../../utils/mockApi';
import { DashboardStats, Notification } from '../../utils/mockData';
import { UserRole } from '../../types/auth';
import { baseApi } from './baseApi';
import { 
  AdminDashboardData, 
  TeacherDashboardData, 
  StudentDashboardData,
  NotificationsResponse,
  NotificationReadResponse,
  Event,
  ProgramPerformance,
  SecurityDistribution,
  AdminStats,
  TeacherStats,
  StudentStats,
  Submission,
  Assignment,
  Grade,
  ReleaseCountdown,
  Activity
} from '../../types/dashboard';

export interface DashboardResponse {
  status: string;
  data: AdminDashboardData | TeacherDashboardData | StudentDashboardData;
  executionTime: string;
}

// Define the dashboard API endpoints
export const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardData: builder.query<Partial<DashboardStats>, { role: UserRole; userId?: string }>({
      query: (params) => ({
        url: '/dashboard/stats',
        method: 'GET',
        params,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Always use mock data for presentation
        console.log('transformResponse getDashboardData called', { baseQueryReturnValue, shouldUseMock: shouldUseMockData() });
        if (shouldUseMockData()) {
          console.log('Using mock data for dashboard');
          const mockResponse = await mockApi.dashboard.fetchDashboardData(arg.role, arg.userId);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: ['Dashboard'],
    }),
    
    getNotifications: builder.query<
      { notifications: Notification[]; pagination: { total: number; unread: number; totalPages?: number } },
      { isRead?: boolean; limit?: number; page?: number }
    >({
      query: (params) => ({
        url: '/notifications',
        method: 'GET',
        params,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Always use mock data for presentation
        console.log('transformResponse getNotifications called', { baseQueryReturnValue, shouldUseMock: shouldUseMockData() });
        if (shouldUseMockData()) {
          console.log('Using mock data for notifications');
          const mockResponse = await mockApi.dashboard.fetchNotifications(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: ['Notifications'],
    }),
    
    markNotificationAsRead: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/notifications/${id}/read`,
        method: 'PATCH',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Always use mock data for presentation
        console.log('transformResponse markNotificationAsRead called', { baseQueryReturnValue, shouldUseMock: shouldUseMockData() });
        if (shouldUseMockData()) {
          // We don't have a mock for this yet, so just return success
          return { success: true };
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: ['Notifications'],
    }),
    
    markAllNotificationsAsRead: builder.mutation<{ success: boolean }, void>({
      query: () => ({
        url: '/notifications/read-all',
        method: 'PATCH',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Always use mock data for presentation
        console.log('transformResponse markAllNotificationsAsRead called', { baseQueryReturnValue, shouldUseMock: shouldUseMockData() });
        if (shouldUseMockData()) {
          // We don't have a mock for this yet, so just return success
          return { success: true };
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: ['Notifications'],
    }),
    
    // Get role-specific dashboard data
    getAdminDashboardData: builder.query<{ data: AdminDashboardData }, { facilityId?: string }>({
      query: (params) => ({
        url: '/dashboard',
        params: { 
          facilityId: params?.facilityId,
        },
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Always use mock data for presentation
        console.log('transformResponse getAdminDashboardData called', { baseQueryReturnValue, shouldUseMock: shouldUseMockData() });
        if (shouldUseMockData()) {
          console.log('Using mock data for admin dashboard');
          // Create mock admin dashboard data based on the available stats
          const mockStats = await mockApi.dashboard.fetchDashboardData(UserRole.ADMIN);
          
          // Create a mock admin dashboard with the required structure
          const upcomingEvents: Event[] = [
            { 
              id: '1', 
              title: 'School Assembly', 
              startDate: new Date().toISOString(),
              type: 'MEETING'
            },
            { 
              id: '2', 
              title: 'Teacher Meeting', 
              startDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
              type: 'MEETING'
            }
          ];
          
          const programPerformance: ProgramPerformance[] = [
            { 
              programId: '1',
              programName: 'Science',
              enrollmentCount: 150,
              completionRate: 85,
              averageGrade: 78
            },
            { 
              programId: '2',
              programName: 'Arts',
              enrollmentCount: 120,
              completionRate: 78,
              averageGrade: 82
            },
            { 
              programId: '3',
              programName: 'Commerce',
              enrollmentCount: 180,
              completionRate: 92,
              averageGrade: 85
            }
          ];
          
          const securityDistribution: SecurityDistribution = {
            level1: 120,
            level2: 80,
            level3: 30,
            level4: 5
          };
          
          const adminStats: AdminStats = {
            totalStudents: mockStats.students?.total || 0,
            activeStudents: mockStats.students?.active || 0,
            totalTeachers: mockStats.teachers?.total || 0,
            totalCourses: mockStats.courses?.total || 0,
            attendanceRate: mockStats.attendance?.averageRate || 0,
            completionRate: 85,
            newEnrollments: mockStats.students?.newThisMonth || 0
          };
          
          // Convert mock recentActivities to match Activity type
          const recentActivities: Activity[] = mockStats.recentActivities?.map(activity => ({
            id: activity.id,
            type: activity.type.includes('ENROLLMENT') ? 'ENROLLMENT' :
                  activity.type.includes('GRADE') ? 'GRADE' :
                  activity.type.includes('ASSIGNMENT') ? 'ASSIGNMENT' :
                  activity.type.includes('ATTENDANCE') ? 'ATTENDANCE' :
                  activity.type.includes('EXAM') ? 'EXAM' : 'SYSTEM',
            description: activity.description,
            timestamp: new Date(activity.date).toISOString(),
            relatedId: activity.user?.id,
            relatedType: 'USER'
          })) || [];
          
          const adminDashboard: AdminDashboardData = {
            stats: adminStats,
            recentActivities,
            upcomingEvents,
            programPerformance,
            securityDistribution
          };
          
          return { data: adminDashboard };
        }
        return baseQueryReturnValue;
      },
      providesTags: ['Dashboard'],
    }),
    
    getTeacherDashboardData: builder.query<{ data: TeacherDashboardData }, { facilityId?: string }>({
      query: (params) => ({
        url: '/dashboard/teacher',
        params: { 
          facilityId: params?.facilityId,
        },
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Always use mock data for presentation
        console.log('transformResponse getTeacherDashboardData called', { baseQueryReturnValue, shouldUseMock: shouldUseMockData() });
        if (shouldUseMockData()) {
          console.log('Using mock data for teacher dashboard');
          // Create mock teacher dashboard data based on the available stats
          const mockStats = await mockApi.dashboard.fetchDashboardData(UserRole.TEACHER);
          
          // Create a mock teacher dashboard with the required structure
          const teacherStats: TeacherStats = {
            teachingCourses: mockStats.courses?.total || 0,
            totalStudents: mockStats.students?.total || 0,
            averageAttendance: mockStats.attendance?.averageRate || 0,
            upcomingAssignments: 5,
            pendingGrades: 12
          };
          
          const recentSubmissions: Submission[] = [
            { 
              id: '1', 
              studentName: 'Abebe Kebede', 
              courseCode: 'MATH101',
              assignmentTitle: 'Math Homework', 
              submittedAt: new Date().toISOString(),
              status: 'PENDING_REVIEW'
            },
            { 
              id: '2', 
              studentName: 'Tigist Alemu', 
              courseCode: 'HIST202',
              assignmentTitle: 'History Essay', 
              submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
              status: 'PENDING_REVIEW'
            }
          ];
          
          const upcomingEvents: Event[] = [
            { 
              id: '1', 
              title: 'Class Meeting', 
              startDate: new Date().toISOString(),
              type: 'MEETING'
            },
            { 
              id: '2', 
              title: 'Final Exam', 
              startDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
              type: 'EXAM_PERIOD'
            }
          ];
          
          const teacherDashboard: TeacherDashboardData = {
            stats: teacherStats,
            courses: mockStats.courses?.mostPopular?.map((course, index) => ({
              id: course.id,
              code: `COURSE${course.id}`,
              name: course.name,
              studentsCount: course.enrollmentCount,
              attendanceRate: mockStats.attendance?.averageRate || 0,
              averageGrade: 78 + index,
              nextSession: new Date(Date.now() + (index + 1) * 24 * 60 * 60 * 1000).toISOString()
            })) || [],
            recentSubmissions,
            upcomingEvents
          };
          
          return { data: teacherDashboard };
        }
        return baseQueryReturnValue;
      },
      providesTags: ['Dashboard'],
    }),
    
    getStudentDashboardData: builder.query<{ data: StudentDashboardData }, { facilityId?: string }>({
      query: (params) => ({
        url: '/dashboard/student',
        params: { 
          facilityId: params?.facilityId,
        },
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Always use mock data for presentation
        console.log('transformResponse getStudentDashboardData called', { baseQueryReturnValue, shouldUseMock: shouldUseMockData() });
        if (shouldUseMockData()) {
          console.log('Using mock data for student dashboard');
          // Create mock student dashboard data based on the available stats
          const mockStats = await mockApi.dashboard.fetchDashboardData(UserRole.STUDENT);
          
          // Create a mock student dashboard with the required structure
          const studentStats: StudentStats = {
            enrolledCourses: mockStats.courses?.total || 0,
            completedCourses: 2,
            averageGrade: mockStats.exams?.averageScore || 0,
            attendanceRate: mockStats.attendance?.averageRate || 0,
            pendingAssignments: 3
          };
          
          const upcomingAssignments: Assignment[] = [
            { 
              id: '1', 
              courseCode: 'MATH101', 
              title: 'Algebra Assignment', 
              dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
              status: 'IN_PROGRESS'
            },
            { 
              id: '2', 
              courseCode: 'HIST101', 
              title: 'Essay on Axum', 
              dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
              status: 'NOT_STARTED'
            }
          ];
          
          const recentGrades: Grade[] = [
            { 
              id: '1', 
              courseCode: 'AMHR101', 
              title: 'Grammar Test', 
              grade: 85, 
              outOf: 100,
              gradedDate: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
            },
            { 
              id: '2', 
              courseCode: 'PHYS101', 
              title: 'Lab Report', 
              grade: 92, 
              outOf: 100,
              gradedDate: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
            }
          ];
          
          const releaseCountdown: ReleaseCountdown = {
            releaseDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
            daysRemaining: 14,
            educationalGoalsCompleted: 8,
            educationalGoalsTotal: 10
          };
          
          const studentDashboard: StudentDashboardData = {
            stats: studentStats,
            courses: mockStats.courses?.mostPopular?.map((course, index) => ({
              id: course.id,
              code: `COURSE${course.id}`,
              name: course.name,
              progress: 65 + (index * 5),
              grade: 78 + (index * 3),
              nextSession: new Date(Date.now() + (index + 1) * 24 * 60 * 60 * 1000).toISOString()
            })) || [],
            upcomingAssignments,
            recentGrades,
            releaseCountdown
          };
          
          return { data: studentDashboard };
        }
        return baseQueryReturnValue;
      },
      providesTags: ['Dashboard'],
    }),
  }),
});

// Export the generated hooks
export const {
  useGetDashboardDataQuery,
  useGetNotificationsQuery,
  useMarkNotificationAsReadMutation,
  useMarkAllNotificationsAsReadMutation,
  useGetAdminDashboardDataQuery,
  useGetTeacherDashboardDataQuery,
  useGetStudentDashboardDataQuery,
} = dashboardApi; 