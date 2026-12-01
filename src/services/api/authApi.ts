import { createApi } from '@reduxjs/toolkit/query/react';
import { Auth } from '../../types/auth';
import { apiInterceptor } from './apiInterceptor';
import { shouldUseMockData, mockApi } from '../../utils/mockApi';

// Define the base URL for API requests
const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  status: string;
  data: Auth;
  message: string;
}

export interface LogoutRequest {
  refreshToken: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword?: string;
}

export interface ChangePasswordResponse {
  status: string;
  success: boolean;
  message: string;
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: apiInterceptor,
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      // Add transformResponse to handle mock data
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        // Check if we're in mock mode and if the response is from our interceptor
        if (shouldUseMockData() && baseQueryReturnValue?.mockIntercepted) {
          // Use the mock login API
          const mockResponse = await mockApi.auth.login(arg.email, arg.password);
          
          if (mockResponse) {
            // Transform to match expected API response format
            return {
              status: 'success',
              data: {
                user: mockResponse.user,
                token: mockResponse.token,
                refreshToken: mockResponse.refreshToken,
                expiresAt: mockResponse.expiresAt,
              },
              message: 'Login successful',
            };
          } else {
            throw new Error('Invalid credentials');
          }
        }
        
        // Return the original response if not using mock data
        return baseQueryReturnValue;
      },
    }),
    
    logout: builder.mutation<{ success: boolean; message: string }, LogoutRequest>({
      query: (data) => ({
        url: '/auth/logout',
        method: 'POST',
        body: data,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData() && baseQueryReturnValue?.mockIntercepted) {
          const success = await mockApi.auth.logout();
          return {
            success,
            message: success ? 'Logout successful' : 'Logout failed',
          };
        }
        return baseQueryReturnValue;
      },
    }),
    
    refreshToken: builder.mutation<AuthResponse, { refreshToken: string }>({
      query: (data) => ({
        url: '/auth/refresh-token',
        method: 'POST',
        body: data,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData() && baseQueryReturnValue?.mockIntercepted) {
          // Note: We don't have a true refresh token implementation in mock
          // Just return a successful response with the current token
          return {
            status: 'success',
            data: {
              user: null, // We don't have user info here
              token: localStorage.getItem('authToken') || '',
              refreshToken: arg.refreshToken,
              expiresAt: Date.now() + 3600000, // 1 hour from now
            },
            message: 'Token refreshed successfully',
          };
        }
        return baseQueryReturnValue;
      },
    }),
    
    changePassword: builder.mutation<ChangePasswordResponse, ChangePasswordRequest>({
      query: (credentials) => ({
        url: '/users/change-password',
        method: 'POST',
        body: credentials,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData() && baseQueryReturnValue?.mockIntercepted) {
          const result = await mockApi.auth.changePassword(
            arg.currentPassword,
            arg.newPassword
          );
          return {
            status: result.success ? 'success' : 'error',
            success: result.success,
            message: result.message,
          };
        }
        return baseQueryReturnValue;
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useChangePasswordMutation,
} = authApi;
