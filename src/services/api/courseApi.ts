import { baseApi } from './baseApi';
import { Course, CourseNameTranslation } from '../../types/course';
import { Language } from '../../types/auth';

// API Request/Response types
export interface CreateCourseRequest {
  code: string;
  name: CourseNameTranslation;
  level: string;
  department: string;
  description?: string;
  credits: number;
  duration: string;
  language: Language;
  programId: string;
  teacherId?: string;
}

export interface UpdateCourseRequest {
  code?: string;
  name?: CourseNameTranslation;
  level?: string;
  department?: string;
  description?: string;
  credits?: number;
  duration?: string;
  language?: Language;
  programId?: string;
  teacherId?: string;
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

export interface CourseListResponse {
  status: string;
  message: string;
  data: {
    courses: Course[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }
}

// Define API endpoints
export const courseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Create Course API
    createCourse: builder.mutation<SuccessResponse<Course>, CreateCourseRequest>({
      query: (courseData) => ({
        url: '/courses',
        method: 'POST',
        body: courseData,
      }),
      invalidatesTags: ['Course'],
    }),

    // 2. Get All Courses API
    getCourses: builder.query<CourseListResponse, {
      search?: string;
      level?: string;
      department?: string;
      language?: Language;
      programId?: string;
      teacherId?: string;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/courses',
        method: 'GET',
        params,
      }),
      providesTags: ['Course'],
    }),

    // 3. Get Course by ID API
    getCourseById: builder.query<SuccessResponse<Course>, string>({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Course', id }],
    }),

    // 4. Update Course API
    updateCourse: builder.mutation<SuccessResponse<Course>, { id: string; data: UpdateCourseRequest }>({
      query: ({ id, data }) => ({
        url: `/courses/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Course', id }],
    }),

    // 5. Delete Course API
    deleteCourse: builder.mutation<MessageResponse, string>({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Course'],
    }),
  }),
});

export const {
  useCreateCourseMutation,
  useGetCoursesQuery,
  useGetCourseByIdQuery,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
} = courseApi; 