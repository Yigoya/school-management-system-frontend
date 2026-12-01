import { createApi } from '@reduxjs/toolkit/query/react';
import { apiInterceptor } from './apiInterceptor';

// Create the base API with RTK Query
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: apiInterceptor,
  tagTypes: [
    'Auth',
    'User',
    'Student',
    'Course',
    'Attendance',
    'Grade',
    'Exam',
    'Document',
    'Report',
    'Teacher',
    'TeacherSchedule',
    'TeacherMetrics',
    'Staff',
    'StaffMetrics',
    'Dashboard',
    'Notifications'
  ],
  endpoints: () => ({}),
}); 