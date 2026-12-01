import { baseApi } from './baseApi';
import {
  Staff,
  StaffRole,
  Department,
  StaffPerformance
} from '../../types/staff';
import { SecurityClearance, Address, Facility } from '../../types/teacher';

// API Request/Response types
export interface UserProfile {
  firstName: string;
  lastName: string;
  phone: string;
  address?: Address;
}

export interface UserCreateRequest {
  email: string;
  password: string;
  profile: UserProfile;
}

export interface CreateStaffRequest {
  employeeId: string;
  role: StaffRole;
  securityClearance: SecurityClearance;
  department: Department;
  position: string;
  startDate: string;
  user: UserCreateRequest;
}

export interface UpdateStaffRequest {
  role?: StaffRole;
  securityClearance?: SecurityClearance;
  department?: Department;
  position?: string;
  facilities?: string[];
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

export interface StaffListResponse {
  data: Staff[];
  pagination: PaginationMeta;
}

export interface AssignFacilityRequest {
  facilityIds: string[];
}

export interface FacilityAssignment {
  staffId: string;
  facilities: Facility[];
}

// Define API endpoints
export const staffApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Create Staff API
    createStaff: builder.mutation<SuccessResponse<Staff>, CreateStaffRequest>({
      query: (staffData) => ({
        url: '/staff',
        method: 'POST',
        body: staffData,
      }),
      invalidatesTags: ['Staff'],
    }),

    // 2. Get Staff Members API
    getStaffMembers: builder.query<StaffListResponse, {
      role?: StaffRole;
      department?: Department;
      securityClearance?: SecurityClearance;
      search?: string;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/staff',
        method: 'GET',
        params,
      }),
      providesTags: ['Staff'],
    }),

    // 3. Get Staff Member by ID API
    getStaffById: builder.query<SuccessResponse<Staff>, string>({
      query: (id) => ({
        url: `/staff/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Staff', id }],
    }),

    // 4. Update Staff Member API
    updateStaff: builder.mutation<SuccessResponse<Staff>, { id: string; data: UpdateStaffRequest }>({
      query: ({ id, data }) => ({
        url: `/staff/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Staff', id }],
    }),

    // 5. Delete Staff Member API
    deleteStaff: builder.mutation<MessageResponse, string>({
      query: (id) => ({
        url: `/staff/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Staff'],
    }),

    // 6. Assign Facility API
    assignFacility: builder.mutation<SuccessResponse<FacilityAssignment>, {
      id: string;
      data: AssignFacilityRequest;
    }>({
      query: ({ id, data }) => ({
        url: `/staff/${id}/facilities`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Staff', id }],
    }),

    // 7. Get Staff Performance Metrics API
    getStaffMetrics: builder.query<SuccessResponse<StaffPerformance>, {
      id: string;
      startDate?: string;
      endDate?: string;
    }>({
      query: ({ id, ...params }) => ({
        url: `/staff/${id}/metrics`,
        method: 'GET',
        params,
      }),
      providesTags: (result, error, { id }) => [{ type: 'StaffMetrics', id }],
    }),
  }),
});

export const {
  useCreateStaffMutation,
  useGetStaffMembersQuery,
  useGetStaffByIdQuery,
  useUpdateStaffMutation,
  useDeleteStaffMutation,
  useAssignFacilityMutation,
  useGetStaffMetricsQuery,
} = staffApi; 