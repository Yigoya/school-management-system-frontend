import { createApi } from '@reduxjs/toolkit/query/react';
import { apiInterceptor } from './apiInterceptor';
import { shouldUseMockData, mockApi } from '../../utils/mockApi';
import { Document } from '../../utils/mockData';
import { baseApi } from './baseApi';

export const documentsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDocuments: builder.query<
      { documents: Document[]; pagination: { total: number } },
      { type?: string; ownerId?: string; searchTerm?: string; accessLevel?: 'public' | 'restricted' | 'private' }
    >({
      query: (params) => ({
        url: '/documents',
        method: 'GET',
        params,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for documents');
          const mockResponse = await mockApi.documents.fetchDocuments(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result) => 
        result
          ? [
              ...result.documents.map(doc => ({ type: 'Document' as const, id: doc.id })),
              { type: 'Document', id: 'LIST' }
            ]
          : [{ type: 'Document', id: 'LIST' }],
    }),
    
    getDocumentById: builder.query<Document, string>({
      query: (id) => ({
        url: `/documents/${id}`,
        method: 'GET',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for document by ID');
          const mockResponse = await mockApi.documents.fetchDocumentById(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      providesTags: (result, error, id) => [{ type: 'Document', id }],
    }),
    
    uploadDocument: builder.mutation<Document, Partial<Document>>({
      query: (documentData) => ({
        url: '/documents',
        method: 'POST',
        body: documentData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for uploading document');
          const mockResponse = await mockApi.documents.uploadDocument(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: [{ type: 'Document', id: 'LIST' }],
    }),
    
    updateDocument: builder.mutation<Document, { id: string; documentData: Partial<Document> }>({
      query: ({ id, documentData }) => ({
        url: `/documents/${id}`,
        method: 'PUT',
        body: documentData,
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for updating document');
          const mockResponse = await mockApi.documents.updateDocument(arg.id, arg.documentData);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, { id }) => [
        { type: 'Document', id: 'LIST' },
        { type: 'Document', id }
      ],
    }),
    
    deleteDocument: builder.mutation<{ success: boolean }, string>({
      query: (id) => ({
        url: `/documents/${id}`,
        method: 'DELETE',
      }),
      async transformResponse(baseQueryReturnValue: any, meta, arg) {
        if (shouldUseMockData()) {
          console.log('Using mock data for deleting document');
          const mockResponse = await mockApi.documents.deleteDocument(arg);
          return mockResponse;
        }
        return baseQueryReturnValue;
      },
      invalidatesTags: (result, error, id) => [
        { type: 'Document', id: 'LIST' },
        { type: 'Document', id }
      ],
    }),
  }),
});

export const {
  useGetDocumentsQuery,
  useGetDocumentByIdQuery,
  useUploadDocumentMutation,
  useUpdateDocumentMutation,
  useDeleteDocumentMutation,
} = documentsApi; 