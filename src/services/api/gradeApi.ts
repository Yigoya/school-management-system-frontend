import { baseApi } from './baseApi';
import { Grade, GradeType, StudentGradeReport, CourseGradeReport } from '../../types/grade';

// API Request/Response types
export interface CreateGradeRequest {
  value: number;
  outOf: number;
  type: GradeType;
  feedback?: string;
  studentId: string;
  courseId: string;
  examId?: string;
}

export interface BatchGradeEntry {
  studentId: string;
  value: number;
  feedback?: string;
}

export interface BatchCreateGradesRequest {
  courseId: string;
  examId?: string;
  type: GradeType;
  outOf: number;
  grades: BatchGradeEntry[];
}

export interface BatchCreateResponse {
  recorded: number;
  courseId: string;
  examId?: string;
  type: GradeType;
}

export interface UpdateGradeRequest {
  value?: number;
  outOf?: number;
  feedback?: string;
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

export interface GradeListResponse {
  data: Grade[];
  pagination: PaginationMeta;
}

// Define API endpoints
export const gradeApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Create Grade API
    createGrade: builder.mutation<SuccessResponse<Grade>, CreateGradeRequest>({
      query: (gradeData) => ({
        url: '/grades',
        method: 'POST',
        body: gradeData,
      }),
      invalidatesTags: ['Grade'],
    }),

    // 2. Batch Create Grades API
    batchCreateGrades: builder.mutation<SuccessResponse<BatchCreateResponse>, BatchCreateGradesRequest>({
      query: (batchData) => ({
        url: '/grades/batch',
        method: 'POST',
        body: batchData,
      }),
      invalidatesTags: ['Grade'],
    }),

    // 3. Get Grades API
    getGrades: builder.query<GradeListResponse, {
      studentId?: string;
      courseId?: string;
      examId?: string;
      type?: GradeType;
      minValue?: number;
      maxValue?: number;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/grades',
        method: 'GET',
        params,
      }),
      providesTags: ['Grade'],
    }),

    // 4. Get Grade by ID API
    getGradeById: builder.query<SuccessResponse<Grade>, string>({
      query: (id) => ({
        url: `/grades/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Grade', id }],
    }),

    // 5. Update Grade API
    updateGrade: builder.mutation<SuccessResponse<Grade>, { id: string; data: UpdateGradeRequest }>({
      query: ({ id, data }) => ({
        url: `/grades/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Grade', id }],
    }),

    // 6. Delete Grade API
    deleteGrade: builder.mutation<MessageResponse, string>({
      query: (id) => ({
        url: `/grades/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Grade'],
    }),

    // 7. Get Student Grade Report API
    getStudentGradeReport: builder.query<SuccessResponse<StudentGradeReport>, {
      studentId: string;
      courseId?: string;
      semester?: number;
      includeDetails?: boolean;
    }>({
      query: ({ studentId, ...params }) => ({
        url: `/grades/reports/student/${studentId}`,
        method: 'GET',
        params,
      }),
      providesTags: (result, error, { studentId }) => [{ type: 'Grade', id: `student-${studentId}` }],
    }),

    // 8. Get Course Grade Report API
    getCourseGradeReport: builder.query<SuccessResponse<CourseGradeReport>, string>({
      query: (courseId) => ({
        url: `/grades/reports/course/${courseId}`,
        method: 'GET',
      }),
      providesTags: (result, error, courseId) => [{ type: 'Grade', id: `course-${courseId}` }],
    }),
  }),
});

export const {
  useCreateGradeMutation,
  useBatchCreateGradesMutation,
  useGetGradesQuery,
  useGetGradeByIdQuery,
  useUpdateGradeMutation,
  useDeleteGradeMutation,
  useGetStudentGradeReportQuery,
  useGetCourseGradeReportQuery,
} = gradeApi; 