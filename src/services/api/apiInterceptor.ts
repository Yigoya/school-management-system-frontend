import { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { shouldUseMockData } from '../../utils/mockApi';

// Create the base query with the real API URL
const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

// Create the original base query using fetchBaseQuery
const originalBaseQuery = fetchBaseQuery({
  baseUrl,
  prepareHeaders: (headers) => {
    // Add authorization token from localStorage if available
    const token = localStorage.getItem('authToken');
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

// Create a wrapper that can intercept API calls
export const apiInterceptor: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  // Check if mock data should be used
  if (shouldUseMockData()) {
    console.log('✅ API call intercepted by mock data handler:', args);
    // Return a mock success response to avoid actual API call
    // This will result in RTK Query calling our transformResponse function
    // but not actually making the network request
    return {
      data: { mockIntercepted: true },
      meta: {
        request: new Request(''),
        response: new Response(),
      },
    };
  }

  console.log('❌ Making real API call (mock data disabled):', args);
  // If not using mock data, proceed with the original query
  return originalBaseQuery(args, api, extraOptions);
}; 