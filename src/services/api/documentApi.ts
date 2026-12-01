import { baseApi } from './baseApi';
import { Document, DocumentListResponse } from '../../types/document';

// API Request/Response types
export interface UploadDocumentRequest {
  title: string;
  description?: string;
  file: File;
  isPublic: boolean;
  tags?: string[];
  courseId?: string;
  studentId?: string;
}

export interface UpdateDocumentRequest {
  title?: string;
  description?: string;
  isPublic?: boolean;
  tags?: string[];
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
export const documentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Upload Document API
    uploadDocument: builder.mutation<SuccessResponse<Document>, FormData>({
      query: (formData) => ({
        url: '/documents',
        method: 'POST',
        body: formData,
        formData: true,
      }),
      invalidatesTags: ['Document'],
    }),

    // 2. Get Documents API
    getDocuments: builder.query<DocumentListResponse, {
      search?: string;
      uploadedById?: string;
      courseId?: string;
      studentId?: string;
      fileType?: string;
      isPublic?: boolean;
      tags?: string;
      page?: number;
      limit?: number;
    }>({
      query: (params) => ({
        url: '/documents',
        method: 'GET',
        params,
      }),
      providesTags: ['Document'],
    }),

    // 3. Get Document by ID API
    getDocumentById: builder.query<SuccessResponse<Document>, string>({
      query: (id) => ({
        url: `/documents/${id}`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Document', id }],
    }),

    // 4. Update Document API
    updateDocument: builder.mutation<SuccessResponse<Document>, { id: string; data: UpdateDocumentRequest }>({
      query: ({ id, data }) => ({
        url: `/documents/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Document', id }],
    }),

    // 5. Delete Document API
    deleteDocument: builder.mutation<MessageResponse, string>({
      query: (id) => ({
        url: `/documents/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Document'],
    }),

    // 6. Download Document API - This is a special case, handled differently
    // We don't use RTK Query for file downloads as they typically open in a new window
    // or are handled with a direct link. The URL would be:
    // `/api/v1/documents/${id}/download`
  }),
});

// Helper function to create document download URL
export const getDocumentDownloadUrl = (id: string) => `/api/v1/documents/${id}/download`;

// Create a helper function to simplify the document upload process
export const createDocumentFormData = (documentData: UploadDocumentRequest): FormData => {
  const formData = new FormData();
  formData.append('title', documentData.title);
  
  if (documentData.description) {
    formData.append('description', documentData.description);
  }
  
  formData.append('file', documentData.file);
  formData.append('isPublic', String(documentData.isPublic));
  
  if (documentData.tags && documentData.tags.length > 0) {
    formData.append('tags', documentData.tags.join(','));
  }
  
  if (documentData.courseId) {
    formData.append('courseId', documentData.courseId);
  }
  
  if (documentData.studentId) {
    formData.append('studentId', documentData.studentId);
  }
  
  return formData;
};

export const {
  useUploadDocumentMutation,
  useGetDocumentsQuery,
  useGetDocumentByIdQuery,
  useUpdateDocumentMutation,
  useDeleteDocumentMutation,
} = documentApi; 