import { baseApi } from './baseApi';
import { 
  Exam, 
  ExamType, 
  ExamResult, 
  ExamResultsReport, 
  ExamListResponse 
} from '../../types/exam';

// API Request/Response types
export interface CreateExamRequest {
  title: string;
  description?: string;
  type: ExamType;
  totalMarks: number;
  passingMarks: number;
  duration?: number;
  scheduledAt: string;
  instructions?: string;
  courseId: string;
  invigilatorId?: string;
}

export interface UpdateExamRequest {
  title?: string;
  description?: string;
  type?: ExamType;
  totalMarks?: number;
  passingMarks?: number;
  duration?: number;
  scheduledAt?: string;
  instructions?: string;
  invigilatorId?: string;
}

export interface CreateExamResultRequest {
  studentId: string;
  marks: number;
  feedback?: string;
}

export interface UpdateExamResultRequest {
  marks?: number;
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

// Define API endpoints
export const examApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Create Exam API
    createExam: builder.mutation<SuccessResponse<Exam>, CreateExamRequest>({
      query: (examData) => ({
        url: '/exams',
        method: 'POST',
        body: examData,
      }),
      invalidatesTags: ['Exam'],
    }),

    // 2. Get Exams API
    getExams: builder.query<ExamListResponse, {
      courseId?: string;
      invigilatorId?: string;
      type?: ExamType;
      scheduledFrom?: string;
      scheduledTo?: string;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/exams',
        method: 'GET',
        params,
      }),
      providesTags: ['Exam'],
    }),

    // 3. Get Exam by ID API
    getExamById: builder.query<SuccessResponse<Exam>, string>({
      query: (id) => ({
        url: `/exams/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Exam', id }],
    }),

    // 4. Update Exam API
    updateExam: builder.mutation<SuccessResponse<Exam>, { id: string; data: UpdateExamRequest }>({
      query: ({ id, data }) => ({
        url: `/exams/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Exam', id }],
    }),

    // 5. Delete Exam API
    deleteExam: builder.mutation<MessageResponse, string>({
      query: (id) => ({
        url: `/exams/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Exam'],
    }),

    // 6. Get Exam Results API
    getExamResults: builder.query<SuccessResponse<ExamResultsReport>, string>({
      query: (examId) => ({
        url: `/exams/${examId}/results`,
        method: 'GET',
      }),
      providesTags: (result, error, examId) => [{ type: 'ExamResult', id: examId }],
    }),

    // 7. Create Exam Result API
    createExamResult: builder.mutation<SuccessResponse<ExamResult>, { examId: string; data: CreateExamResultRequest }>({
      query: ({ examId, data }) => ({
        url: `/exams/${examId}/results`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, { examId }) => [
        { type: 'ExamResult', id: examId },
        'Exam'
      ],
    }),

    // 8. Update Exam Result API
    updateExamResult: builder.mutation<SuccessResponse<ExamResult>, { 
      examId: string; 
      resultId: string; 
      data: UpdateExamResultRequest 
    }>({
      query: ({ examId, resultId, data }) => ({
        url: `/exams/${examId}/results/${resultId}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { examId, resultId }) => [
        { type: 'ExamResult', id: examId },
        { type: 'ExamResult', id: resultId }
      ],
    }),

    // 9. Delete Exam Result API
    deleteExamResult: builder.mutation<MessageResponse, { examId: string; resultId: string }>({
      query: ({ examId, resultId }) => ({
        url: `/exams/${examId}/results/${resultId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, { examId }) => [
        { type: 'ExamResult', id: examId },
        'Exam'
      ],
    }),

    // 10. Batch Create Exam Results API
    batchCreateExamResults: builder.mutation<SuccessResponse<{ recorded: number }>, { 
      examId: string; 
      results: CreateExamResultRequest[] 
    }>({
      query: ({ examId, results }) => ({
        url: `/exams/${examId}/results/batch`,
        method: 'POST',
        body: { results },
      }),
      invalidatesTags: (result, error, { examId }) => [
        { type: 'ExamResult', id: examId },
        'Exam'
      ],
    }),
  }),
});

export const {
  useCreateExamMutation,
  useGetExamsQuery,
  useGetExamByIdQuery,
  useUpdateExamMutation,
  useDeleteExamMutation,
  useGetExamResultsQuery,
  useCreateExamResultMutation,
  useUpdateExamResultMutation,
  useDeleteExamResultMutation,
  useBatchCreateExamResultsMutation,
} = examApi; 