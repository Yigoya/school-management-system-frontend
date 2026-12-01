import { createApi } from '@reduxjs/toolkit/query/react';
import { apiInterceptor } from './apiInterceptor';
import { shouldUseMockData, mockApi } from '../../utils/mockApi';
import { Exam } from '../../utils/mockData';
import { baseApi } from './baseApi';

export const examsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getExams: builder.query<
      { exams: Exam[]; pagination: { total: number } },
      { 
        courseId?: string; 
        studentId?: string; 
        teacherId?: string; 
        status?: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
        startDate?: string;
        endDate?: string;
      }
    >({
      query: (params) => ({
        url: '/exams',
        method: 'GET',
        params: {
          ...params,
          startDate: params.startDate ? new Date(params.startDate).toISOString() : undefined,
          endDate: params.endDate ? new Date(params.endDate).toISOString() : undefined,
        },
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for exams');
          const mockParams = {
            ...arg,
            startDate: arg.startDate ? new Date(arg.startDate) : undefined,
            endDate: arg.endDate ? new Date(arg.endDate) : undefined,
          };
          const mockResponse = await mockApi.exams.fetchExams(mockParams);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result) => 
        result
          ? [
              ...result.exams.map(exam => ({ type: 'Exam' as const, id: exam.id })),
              { type: 'Exam', id: 'LIST' }
            ]
          : [{ type: 'Exam', id: 'LIST' }],
    }),
    
    getExamById: builder.query<Exam, string>({
      query: (id) => ({
        url: `/exams/${id}`,
        method: 'GET',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for exam by ID');
          const mockResponse = await mockApi.exams.fetchExamById(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result, error, id) => [{ type: 'Exam', id }],
    }),
    
    createExam: builder.mutation<Exam, Partial<Exam>>({
      query: (examData) => ({
        url: '/exams',
        method: 'POST',
        body: examData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for creating exam');
          const mockResponse = await mockApi.exams.createExam(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: [{ type: 'Exam', id: 'LIST' }],
    }),
    
    updateExam: builder.mutation<Exam, { id: string; examData: Partial<Exam> }>({
      query: ({ id, examData }) => ({
        url: `/exams/${id}`,
        method: 'PUT',
        body: examData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for updating exam');
          const mockResponse = await mockApi.exams.updateExam(arg.id, arg.examData);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, { id }) => [
        { type: 'Exam', id: 'LIST' },
        { type: 'Exam', id }
      ],
    }),
    
    submitExamResults: builder.mutation<Exam, { examId: string; results: Exam['results'] }>({
      query: ({ examId, results }) => ({
        url: `/exams/${examId}/results`,
        method: 'POST',
        body: { results },
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for submitting exam results');
          const mockResponse = await mockApi.exams.submitResults(arg.examId, arg.results);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, { examId }) => [
        { type: 'Exam', id: 'LIST' },
        { type: 'Exam', id: examId }
      ],
    }),
  }),
});

export const {
  useGetExamsQuery,
  useGetExamByIdQuery,
  useCreateExamMutation,
  useUpdateExamMutation,
  useSubmitExamResultsMutation,
} = examsApi; 