import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  Teacher,
  SecurityClearance,
  TeacherSchedule,
  TeacherPerformance,
  Address,
} from '../../types/teacher';

// API Request/Response types
export interface UserProfile {
  firstName: string;
  lastName: string;
  phone: string;
  address?: Address;
}

export interface UserCreateRequest {
  email: string;
  password: string;
  profile: UserProfile;
}

export interface CreateTeacherRequest {
  employeeId: string;
  qualifications: string[];
  specializations: string[];
  securityClearance: SecurityClearance;
  startDate: string;
  maxClassLoad: number;
  notes?: string;
  user: UserCreateRequest;
}

export interface UpdateTeacherRequest {
  qualifications?: string[];
  specializations?: string[];
  securityClearance?: SecurityClearance;
  maxClassLoad?: number;
  notes?: string;
  facilities?: string[];
}

export interface SuccessResponse<T> {
  status: string;
  data: T;
}

export interface MessageResponse {
  status: string;
  message: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TeacherListResponse {
  data: Teacher[];
  pagination: PaginationMeta;
}

export interface AssignCourseRequest {
  courseId: string;
}

export interface CourseAssignment {
  teacherId: string;
  courseId: string;
  course: {
    code: string;
    name: {
      [key: string]: string;
    };
  };
  assigned: boolean;
  assignedAt: string;
}

export interface TeacherResponse {
  data: Teacher;
  message: string;
}

export interface TeachersResponse {
  data: Teacher[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  message: string;
}

export interface TeacherScheduleResponse {
  data: {
    schedule: {
      date: string;
      dayOfWeek: string;
      slots: {
        startTime: string;
        endTime: string;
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
        securityLevel: string;
      }[];
    }[];
  };
  message: string;
}

export interface TeacherMetricsResponse {
  data: {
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
  };
  message: string;
}

export const teacherApi = createApi({
  reducerPath: 'teacherApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers) => {
      // Add authorization token from localStorage if available
      const token = localStorage.getItem('token');
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Teacher'],
  endpoints: (builder) => ({
    getTeachers: builder.query<TeachersResponse, {
      page?: number;
      limit?: number;
      specialization?: string;
      securityClearance?: string;
      available?: boolean;
      search?: string;
      facility?: string;
    }>({
      query: (params) => ({
        url: '/teachers',
        params,
      }),
      providesTags: ['Teacher'],
    }),
    
    getTeacherById: builder.query<TeacherResponse, string>({
      query: (id) => `/teachers/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Teacher', id }],
    }),
    
    createTeacher: builder.mutation<TeacherResponse, Partial<Teacher>>({
      query: (teacher) => ({
        url: '/teachers',
        method: 'POST',
        body: teacher,
      }),
      invalidatesTags: ['Teacher'],
    }),
    
    updateTeacher: builder.mutation<TeacherResponse, { id: string; data: Partial<Teacher> }>({
      query: ({ id, data }) => ({
        url: `/teachers/${id}`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Teacher', id }, 'Teacher'],
    }),
    
    deleteTeacher: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/teachers/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Teacher'],
    }),
    
    getTeacherSchedule: builder.query<TeacherScheduleResponse, {
      id: string;
      startDate?: string;
      endDate?: string;
    }>({
      query: ({ id, startDate, endDate }) => ({
        url: `/teachers/${id}/schedule`,
        params: { startDate, endDate },
      }),
    }),
    
    getTeacherMetrics: builder.query<TeacherMetricsResponse, {
      id: string;
      startDate?: string;
      endDate?: string;
    }>({
      query: ({ id, startDate, endDate }) => ({
        url: `/teachers/${id}/metrics`,
        params: { startDate, endDate },
      }),
    }),
  }),
});

export const {
  useGetTeachersQuery,
  useGetTeacherByIdQuery,
  useCreateTeacherMutation,
  useUpdateTeacherMutation,
  useDeleteTeacherMutation,
  useGetTeacherScheduleQuery,
  useGetTeacherMetricsQuery,
} = teacherApi; 