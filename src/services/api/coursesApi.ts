import { createApi } from '@reduxjs/toolkit/query/react';
import { apiInterceptor } from './apiInterceptor';
import { shouldUseMockData, mockApi } from '../../utils/mockApi';
import { Course } from '../../utils/mockData';
import { baseApi } from './baseApi';

export const coursesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCourses: builder.query<
      { courses: Course[]; pagination: { total: number } },
      { teacherId?: string; studentId?: string; active?: boolean; searchTerm?: string }
    >({
      query: (params) => ({
        url: '/courses',
        method: 'GET',
        params,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for courses');
          const mockResponse = await mockApi.courses.fetchCourses(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result) => 
        result 
          ? [
              ...result.courses.map(course => ({ type: 'Course' as const, id: course.id })),
              { type: 'Course', id: 'LIST' }
            ]
          : [{ type: 'Course', id: 'LIST' }],
    }),
    
    getCourseById: builder.query<Course, string>({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'GET',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for course by ID');
          const mockResponse = await mockApi.courses.fetchCourseById(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result, error, id) => [{ type: 'Course', id }],
    }),
    
    createCourse: builder.mutation<Course, Partial<Course>>({
      query: (courseData) => ({
        url: '/courses',
        method: 'POST',
        body: courseData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for creating course');
          const mockResponse = await mockApi.courses.createCourse(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: [{ type: 'Course', id: 'LIST' }],
    }),
    
    updateCourse: builder.mutation<Course, { id: string; courseData: Partial<Course> }>({
      query: ({ id, courseData }) => ({
        url: `/courses/${id}`,
        method: 'PUT',
        body: courseData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for updating course');
          const mockResponse = await mockApi.courses.updateCourse(arg.id, arg.courseData);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, { id }) => [
        { type: 'Course', id: 'LIST' },
        { type: 'Course', id }
      ],
    }),
    
    deleteCourse: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/courses/${id}`,
        method: 'DELETE',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for deleting course');
          // We don't have a mock for this yet, so just return success
          return { success: true };
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, id) => [
        { type: 'Course', id: 'LIST' },
        { type: 'Course', id }
      ],
    }),
  }),
});

export const {
  useGetCoursesQuery,
  useGetCourseByIdQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
} = coursesApi; 