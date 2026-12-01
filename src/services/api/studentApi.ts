import { baseApi } from './baseApi';
import { Student as StudentType, Gender, CrimeType, StudentListResponse } from '../../types/student';
import { mockApi } from '../../utils/mockApi';
import { shouldUseMockData } from '../../utils/mockApi';

// Types
export interface StudentProfile {
  firstName: string;
  lastName: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phone: string;
  address: string;
  photoUrl?: string;
}

export interface InmateInfo {
  inmateId: string;
  sentenceStart: string;
  sentenceEnd: string;
  crimeType: 'MINOR' | 'MODERATE' | 'SERIOUS' | 'SEVERE';
  securityLevel: number;
  medicalNotes?: string;
  emergencyContact?: string;
}

export interface Student {
  id: string;
  registrationId: string;
  enrollmentDate: string;
  currentSemester: number;
  userId: string;
  user: {
    id: string;
    email: string;
    role: string;
    isActive: boolean;
    preferredLanguage: string;
    profile: StudentProfile;
  };
  inmateInfo: InmateInfo;
}

export interface StudentQueryParams {
  search?: string;
  gender?: Gender;
  crimeType?: CrimeType;
  securityLevel?: number;
  currentSemester?: number;
  isActive?: boolean;
  enrollmentDateFrom?: string;
  enrollmentDateTo?: string;
  page?: number;
  limit?: number;
}

// API Request/Response types
export interface CreateStudentRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  gender: Gender;
  phone?: string;
  address?: string;
  photo?: File;
  inmateInfo: {
    inmateId: string;
    sentenceStart: string;
    sentenceEnd: string;
    crimeType: CrimeType;
    securityLevel: number;
    medicalNotes?: string;
    emergencyContact?: string;
  };
}

export interface UpdateStudentRequest {
  firstName?: string;
  lastName?: string;
  gender?: Gender;
  phone?: string;
  address?: string;
  photo?: File;
  isActive?: boolean;
  inmateInfo?: {
    inmateId?: string;
    securityLevel?: number;
    medicalNotes?: string;
    emergencyContact?: string;
  };
}

export interface SuccessResponse<T> {
  status: string;
  data: T;
}

export interface MessageResponse {
  status: string;
  message: string;
}

export interface PhotoUploadResponse {
  photoUrl: string;
}

// Define API endpoints
export const studentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Create Student API
    createStudent: builder.mutation<SuccessResponse<Student>, FormData>({
      queryFn: async (formData) => {
        if (shouldUseMockData()) {
          try {
            const response = await mockApi.students.createStudent(formData);
            return { data: response };
          } catch (error: any) {
            return { error: { status: 'CUSTOM_ERROR', error: error.message } };
          }
        }
        return { error: { status: 'CUSTOM_ERROR', error: 'Real API not implemented' } };
      },
      invalidatesTags: ['Student'],
    }),

    // 2. Get All Students API
    getStudents: builder.query<StudentListResponse, StudentQueryParams>({
      queryFn: async (params) => {
        if (shouldUseMockData()) {
          try {
            const response = await mockApi.students.fetchStudents(params);
            return { data: response };
          } catch (error: any) {
            return { error: { status: 'CUSTOM_ERROR', error: error.message } };
          }
        }
        return { error: { status: 'CUSTOM_ERROR', error: 'Real API not implemented' } };
      },
      providesTags: ['Student'],
    }),

    // 3. Get Student by ID API
    getStudent: builder.query<SuccessResponse<Student>, string>({
      queryFn: async (id) => {
        if (shouldUseMockData()) {
          try {
            const response = await mockApi.students.fetchStudentById(id);
            return { data: response };
          } catch (error: any) {
            return { error: { status: 'CUSTOM_ERROR', error: error.message } };
          }
        }
        return { error: { status: 'CUSTOM_ERROR', error: 'Real API not implemented' } };
      },
      providesTags: (result, error, id) => [{ type: 'Student', id }],
    }),

    // 4. Update Student API
    updateStudent: builder.mutation<SuccessResponse<Student>, { id: string; data: FormData }>({
      queryFn: async ({ id, data }) => {
        if (shouldUseMockData()) {
          try {
            const response = await mockApi.students.updateStudent({ id, data });
            return { data: response };
          } catch (error: any) {
            return { error: { status: 'CUSTOM_ERROR', error: error.message } };
          }
        }
        return { error: { status: 'CUSTOM_ERROR', error: 'Real API not implemented' } };
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Student', id }, 'Student'],
    }),

    // 5. Delete Student API
    deleteStudent: builder.mutation<MessageResponse, string>({
      queryFn: async (id) => {
        if (shouldUseMockData()) {
          try {
            const response = await mockApi.students.deleteStudent(id);
            return { data: response };
          } catch (error: any) {
            return { error: { status: 'CUSTOM_ERROR', error: error.message } };
          }
        }
        return { error: { status: 'CUSTOM_ERROR', error: 'Real API not implemented' } };
      },
      invalidatesTags: ['Student'],
    }),

    // 6. Upload Student Photo API
    uploadStudentPhoto: builder.mutation<SuccessResponse<PhotoUploadResponse>, { id: string; photo: FormData }>({
      queryFn: async ({ id, photo }) => {
        if (shouldUseMockData()) {
          try {
            const response = await mockApi.students.uploadPhoto({ id, photo });
            return { data: response };
          } catch (error: any) {
            return { error: { status: 'CUSTOM_ERROR', error: error.message } };
          }
        }
        return { error: { status: 'CUSTOM_ERROR', error: 'Real API not implemented' } };
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Student', id }],
    }),
    
    // 7. Generate Student Report
    generateStudentReport: builder.query<any, { studentId?: string; reportType?: string }>({
      queryFn: async (params) => {
        if (shouldUseMockData()) {
          try {
            const response = await mockApi.students.generateReport(params);
            return { data: response };
          } catch (error: any) {
            return { error: { status: 'CUSTOM_ERROR', error: error.message } };
          }
        }
        return { error: { status: 'CUSTOM_ERROR', error: 'Real API not implemented' } };
      },
      providesTags: (result, error, params) => 
        params.studentId ? [{ type: 'Student', id: params.studentId }] : ['Student'],
    }),
  }),
});

// Helper function to create student form data
export const createStudentFormData = (studentData: CreateStudentRequest): FormData => {
  const formData = new FormData();
  
  // Basic user info
  formData.append('email', studentData.email);
  formData.append('password', studentData.password);
  formData.append('firstName', studentData.firstName);
  formData.append('lastName', studentData.lastName);
  formData.append('gender', studentData.gender);
  
  if (studentData.phone) {
    formData.append('phone', studentData.phone);
  }
  
  if (studentData.address) {
    formData.append('address', studentData.address);
  }
  
  if (studentData.photo) {
    formData.append('photo', studentData.photo);
  }
  
  // Inmate info
  formData.append('inmateInfo[inmateId]', studentData.inmateInfo.inmateId);
  formData.append('inmateInfo[sentenceStart]', studentData.inmateInfo.sentenceStart);
  formData.append('inmateInfo[sentenceEnd]', studentData.inmateInfo.sentenceEnd);
  formData.append('inmateInfo[crimeType]', studentData.inmateInfo.crimeType);
  formData.append('inmateInfo[securityLevel]', studentData.inmateInfo.securityLevel.toString());
  
  if (studentData.inmateInfo.medicalNotes) {
    formData.append('inmateInfo[medicalNotes]', studentData.inmateInfo.medicalNotes);
  }
  
  if (studentData.inmateInfo.emergencyContact) {
    formData.append('inmateInfo[emergencyContact]', studentData.inmateInfo.emergencyContact);
  }
  
  return formData;
};

// Helper function to create student update form data
export const updateStudentFormData = (updateData: UpdateStudentRequest): FormData => {
  const formData = new FormData();
  
  if (updateData.firstName) {
    formData.append('firstName', updateData.firstName);
  }
  
  if (updateData.lastName) {
    formData.append('lastName', updateData.lastName);
  }
  
  if (updateData.gender) {
    formData.append('gender', updateData.gender);
  }
  
  if (updateData.phone) {
    formData.append('phone', updateData.phone);
  }
  
  if (updateData.address) {
    formData.append('address', updateData.address);
  }
  
  if (updateData.photo) {
    formData.append('photo', updateData.photo);
  }
  
  if (updateData.isActive !== undefined) {
    formData.append('isActive', updateData.isActive.toString());
  }
  
  if (updateData.inmateInfo) {
    if (updateData.inmateInfo.inmateId) {
      formData.append('inmateInfo[inmateId]', updateData.inmateInfo.inmateId);
    }
    
    if (updateData.inmateInfo.securityLevel !== undefined) {
      formData.append('inmateInfo[securityLevel]', updateData.inmateInfo.securityLevel.toString());
    }
    
    if (updateData.inmateInfo.medicalNotes) {
      formData.append('inmateInfo[medicalNotes]', updateData.inmateInfo.medicalNotes);
    }
    
    if (updateData.inmateInfo.emergencyContact) {
      formData.append('inmateInfo[emergencyContact]', updateData.inmateInfo.emergencyContact);
    }
  }
  
  return formData;
};

export const {
  useCreateStudentMutation,
  useGetStudentsQuery,
  useGetStudentQuery,
  useUpdateStudentMutation,
  useDeleteStudentMutation,
  useUploadStudentPhotoMutation,
  useGenerateStudentReportQuery,
} = studentApi; 