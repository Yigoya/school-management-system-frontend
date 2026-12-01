import { createApi } from '@reduxjs/toolkit/query/react';
import { apiInterceptor } from './apiInterceptor';
import { shouldUseMockData, mockApi } from '../../utils/mockApi';
import { Report } from '../../types/reports';
import { baseApi } from './baseApi';

export interface FetchReportsParams {
  type?: 'academic' | 'attendance' | 'exam' | 'financial' | 'administrative';
  status?: 'draft' | 'published' | 'archived';
  createdBy?: string;
  startDate?: Date;
  endDate?: Date;
  page?: number;
  limit?: number;
}

export interface ReportsResponse {
  status: string;
  data: {
    reports: Report[];
    pagination: {
      total: number;
      page?: number;
      limit?: number;
    };
  };
  message: string;
}

export interface ReportResponse {
  status: string;
  data: {
    report: Report;
  };
  message: string;
}

export const reportsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    fetchReports: builder.query<ReportsResponse, FetchReportsParams>({
      query: (params) => ({
        url: '/reports',
        method: 'GET',
        params,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for reports');
          const mockResponse = await mockApi.reports.fetchReports(arg);
          
          return {
            status: 'success',
            data: {
              reports: mockResponse.reports,
              pagination: mockResponse.pagination,
            },
            message: 'Reports fetched successfully',
          };
        }
        return baseQueryReturnValue;
      },
      providesTags: (result) => 
        result?.data?.reports
          ? [
              ...result.data.reports.map(report => ({ type: 'Report' as const, id: report.id })),
              { type: 'Report' as const, id: 'LIST' },
            ]
          : [{ type: 'Report' as const, id: 'LIST' }],
    }),
    
    fetchReportById: builder.query<ReportResponse, string>({
      query: (id) => ({
        url: `/reports/${id}`,
        method: 'GET',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for report by ID');
          const report = await mockApi.reports.fetchReportById(arg);
          
          if (!report) {
            throw new Error('Report not found');
          }
          
          return {
            status: 'success',
            data: {
              report,
            },
            message: 'Report fetched successfully',
          };
        }
        return baseQueryReturnValue;
      },
      providesTags: (result, error, id) => [{ type: 'Report' as const, id }],
    }),
    
    createReport: builder.mutation<ReportResponse, Partial<Report>>({
      query: (data) => ({
        url: '/reports',
        method: 'POST',
        body: data,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for create report');
          const report = await mockApi.reports.createReport(arg);
          
          return {
            status: 'success',
            data: {
              report,
            },
            message: 'Report created successfully',
          };
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: [{ type: 'Report', id: 'LIST' }],
    }),
    
    updateReport: builder.mutation<ReportResponse, { id: string; data: Partial<Report> }>({
      query: ({ id, data }) => ({
        url: `/reports/${id}`,
        method: 'PATCH',
        body: data,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for update report');
          const report = await mockApi.reports.updateReport(arg.id, arg.data);
          
          return {
            status: 'success',
            data: {
              report,
            },
            message: 'Report updated successfully',
          };
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, { id }) => [
        { type: 'Report', id },
        { type: 'Report', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useFetchReportsQuery,
  useFetchReportByIdQuery,
  useCreateReportMutation,
  useUpdateReportMutation,
} = reportsApi; 