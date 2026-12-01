import { createApi } from '@reduxjs/toolkit/query/react';
import { apiInterceptor } from './apiInterceptor';
import { shouldUseMockData, mockApi } from '../../utils/mockApi';
import { Attendance } from '../../utils/mockData';
import { baseApi } from './baseApi';

// Define the attendance API endpoints by injecting them into the base API
export const attendanceApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAttendance: builder.query<
      { attendanceRecords: Attendance[]; pagination: { total: number } },
      { courseId?: string; studentId?: string; teacherId?: string; startDate?: string; endDate?: string }
    >({
      query: (params) => ({
        url: '/attendance',
        method: 'GET',
        params: {
          ...params,
          startDate: params.startDate ? new Date(params.startDate).toISOString() : undefined,
          endDate: params.endDate ? new Date(params.endDate).toISOString() : undefined,
        },
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for attendance');
          const mockParams = {
            ...arg,
            startDate: arg.startDate ? new Date(arg.startDate) : undefined,
            endDate: arg.endDate ? new Date(arg.endDate) : undefined,
          };
          const mockResponse = await mockApi.attendance.fetchAttendance(mockParams);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result) => 
        result
          ? [
              ...result.attendanceRecords.map(record => ({ type: 'Attendance' as const, id: record.id })),
              { type: 'Attendance', id: 'LIST' }
            ]
          : [{ type: 'Attendance', id: 'LIST' }],
    }),
    
    getAttendanceById: builder.query<Attendance, string>({
      query: (id) => ({
        url: `/attendance/${id}`,
        method: 'GET',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for attendance by ID');
          const mockResponse = await mockApi.attendance.fetchAttendanceById(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result, error, id) => [{ type: 'Attendance', id }],
    }),
    
    recordAttendance: builder.mutation<Attendance, Partial<Attendance>>({
      query: (attendanceData) => ({
        url: '/attendance',
        method: 'POST',
        body: attendanceData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for recording attendance');
          const mockResponse = await mockApi.attendance.recordAttendance(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: [{ type: 'Attendance', id: 'LIST' }],
    }),
    
    batchRecordAttendance: builder.mutation<
      Attendance[],
      {
        date: string;
        courseId: string;
        attendances: {
          studentId: string;
          status: string;
          notes?: string;
        }[];
      }
    >({
      query: (data) => ({
        url: '/attendance/batch',
        method: 'POST',
        body: data,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for batch recording attendance');
          const mockResponse = await mockApi.attendance.batchRecordAttendance(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: [{ type: 'Attendance', id: 'LIST' }],
    }),
    
    updateAttendance: builder.mutation<Attendance, { id: string; attendanceData: Partial<Attendance> }>({
      query: ({ id, attendanceData }) => ({
        url: `/attendance/${id}`,
        method: 'PUT',
        body: attendanceData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for updating attendance');
          const mockResponse = await mockApi.attendance.updateAttendance(arg.id, arg.attendanceData);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, { id }) => [
        { type: 'Attendance', id: 'LIST' },
        { type: 'Attendance', id }
      ],
    }),
    
    generateAttendanceReport: builder.query<
      any,
      { courseId?: string; studentId?: string; startDate?: string; endDate?: string }
    >({
      query: (params) => ({
        url: '/attendance/report',
        method: 'GET',
        params: {
          ...params,
          startDate: params.startDate ? new Date(params.startDate).toISOString() : undefined,
          endDate: params.endDate ? new Date(params.endDate).toISOString() : undefined,
        },
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for attendance report');
          const mockParams = {
            ...arg,
            startDate: arg.startDate ? new Date(arg.startDate) : undefined,
            endDate: arg.endDate ? new Date(arg.endDate) : undefined,
          };
          const mockResponse = await mockApi.attendance.generateReport(mockParams);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: [{ type: 'Report', id: 'ATTENDANCE_REPORT' }],
    }),
  }),
});

export const {
  useGetAttendanceQuery,
  useGetAttendanceByIdQuery,
  useRecordAttendanceMutation,
  useBatchRecordAttendanceMutation,
  useUpdateAttendanceMutation,
  useGenerateAttendanceReportQuery,
} = attendanceApi; 