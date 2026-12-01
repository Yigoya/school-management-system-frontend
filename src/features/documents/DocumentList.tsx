import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  useGetDocumentsQuery, 
  useDeleteDocumentMutation 
} from '../../services/api/documentApi';
import DocumentListItem from './components/DocumentListItem';
import DocumentFilterBar, { DocumentFilters } from './components/DocumentFilterBar';
import { UploadIcon } from './components/DocumentIcons';

const DocumentList: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [filters, setFilters] = useState<DocumentFilters>({});
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  
  // Check for success message from navigation state
  const state = location.state as { success?: boolean; message?: string } | null;
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  // Set up success message from navigation if present
  useEffect(() => {
    if (state?.success && state?.message) {
      setShowSuccess(true);
      setSuccessMessage(state.message);
      
      // Clear the navigation state
      navigate(location.pathname, { replace: true });
      
      // Hide success message after 5 seconds
      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
      
      return () => clearTimeout(timer);
    }
  }, [state, navigate, location.pathname]);
  
  // Apply filters to query
  const { data, isLoading, error } = useGetDocumentsQuery({
    search: filters.search,
    courseId: filters.courseId,
    uploadedById: filters.uploadedById,
    fileType: filters.fileType,
    isPublic: filters.isPublic,
    tags: filters.tags?.join(','),
    page: 1,
    limit: 20,
  });
  
  // Delete document mutation
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();
  
  // Handle filter changes
  const handleFilterChange = (newFilters: DocumentFilters) => {
    setFilters(newFilters);
  };
  
  // Handle delete document
  const handleDeleteConfirm = (id: string) => {
    setConfirmDelete(id);
  };
  
  const handleDelete = async () => {
    if (confirmDelete) {
      try {
        await deleteDocument(confirmDelete).unwrap();
        setShowSuccess(true);
        setSuccessMessage(t('documentDeletedSuccessfully'));
        
        // Hide success message after 5 seconds
        setTimeout(() => {
          setShowSuccess(false);
        }, 5000);
      } catch (error) {
        console.error('Error deleting document:', error);
      } finally {
        setConfirmDelete(null);
      }
    }
  };
  
  // Mock data that would come from API
  const courseOptions = [
    { id: '1', name: 'Introduction to Programming' },
    { id: '2', name: 'Mathematics 101' },
    { id: '3', name: 'English Literature' },
  ];
  
  const userOptions = [
    { id: '1', name: 'John Smith', role: 'TEACHER' },
    { id: '2', name: 'Sarah Johnson', role: 'ADMIN' },
    { id: '3', name: 'Michael Brown', role: 'STAFF' },
  ];
  
  const availableTags = [
    'Assignments', 'Syllabus', 'Reading', 'Notes', 'Exams',
    'Projects', 'Reference', 'Solutions', 'Guidelines'
  ];
  
  const fileTypes = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'txt', 'jpg', 'png'];
  
  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header with Upload button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2 sm:mb-0">{t('documents')}</h1>
        
        <Link 
          to="/documents/upload"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <UploadIcon className="h-5 w-5 mr-2" />
          {t('uploadDocument')}
        </Link>
      </div>
      
      {/* Success message */}
      {showSuccess && (
        <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-green-700">{successMessage}</p>
            </div>
            <div className="ml-auto pl-3">
              <div className="-mx-1.5 -my-1.5">
                <button
                  onClick={() => setShowSuccess(false)}
                  className="inline-flex bg-green-50 rounded-md p-1.5 text-green-500 hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600"
                >
                  <span className="sr-only">{t('dismiss')}</span>
                  <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Filter bar */}
      <DocumentFilterBar 
        onFilterChange={handleFilterChange}
        courseOptions={courseOptions}
        userOptions={userOptions}
        tags={availableTags}
        fileTypes={fileTypes}
      />
      
      {/* Delete confirmation dialog */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('confirmDocumentDeletion')}</h3>
            <p className="text-gray-600 mb-4">{t('documentDeletionWarning')}</p>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setConfirmDelete(null)}
                className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                disabled={isDeleting}
              >
                {t('cancel')}
              </button>
              
              <button
                onClick={handleDelete}
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
                disabled={isDeleting}
              >
                {isDeleting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {t('deleting')}
                  </>
                ) : (
                  t('confirmDelete')
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Documents list */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {isLoading ? (
          <div className="p-8 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-primary-500 border-primary-200"></div>
            <p className="mt-2 text-gray-600">{t('loading')}</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="mt-2 text-gray-600">{t('errorFetchingDocuments')}</p>
            <button 
              onClick={() => window.location.reload()}
              className="mt-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              {t('tryAgain')}
            </button>
          </div>
        ) : data?.data.length === 0 ? (
          <div className="p-8 text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="mt-2 text-gray-600">{t('noDocumentsFound')}</p>
            <Link 
              to="/documents/upload"
              className="mt-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              {t('uploadFirstDocument')}
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {data?.data.map((document) => (
              <DocumentListItem 
                key={document.id} 
                document={document} 
                onDelete={handleDeleteConfirm}
              />
            ))}
          </div>
        )}
      </div>
      
      {/* Pagination */}
      {data && data.pagination && data.pagination.totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
            {/* Pagination controls would go here */}
            <div className="bg-white border-gray-300 text-gray-500 hover:bg-gray-50 relative inline-flex items-center px-4 py-2 border text-sm font-medium">
              {t('page')} {data.pagination.page} {t('of')} {data.pagination.totalPages}
            </div>
          </nav>
        </div>
      )}
    </div>
  );
};

export default DocumentList;