import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { 
  useGetDocumentByIdQuery, 
  useDeleteDocumentMutation,
  useUpdateDocumentMutation,
  getDocumentDownloadUrl
} from '../../services/api/documentApi';
import { Language } from '../../types/auth';
import { DocumentIcon, DownloadIcon, TagIcon } from './components/DocumentIcons';

const DocumentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  // State for managing delete confirmation and editing
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editFormData, setEditFormData] = useState({
    title: '',
    description: '',
    isPublic: false,
    tags: '',
  });
  
  // Fetch document details
  const { data: documentData, isLoading, error } = useGetDocumentByIdQuery(id as string);
  
  // Delete and update mutations
  const [deleteDocument, { isLoading: isDeleting }] = useDeleteDocumentMutation();
  const [updateDocument, { isLoading: isUpdating }] = useUpdateDocumentMutation();
  
  // Format file size in kb/mb
  const formatFileSize = (sizeInBytes: number) => {
    if (sizeInBytes < 1024) {
      return `${sizeInBytes} B`;
    } else if (sizeInBytes < 1024 * 1024) {
      return `${Math.round(sizeInBytes / 1024)} KB`;
    } else {
      return `${Math.round(sizeInBytes / (1024 * 1024) * 10) / 10} MB`;
    }
  };
  
  // Get document from data
  const document = documentData?.data;
  
  // Handle edit initialization
  const handleEditClick = () => {
    if (!document) return;
    
    setEditFormData({
      title: document.title,
      description: document.description || '',
      isPublic: document.isPublic,
      tags: document.tags ? document.tags.join(', ') : '',
    });
    
    setIsEditing(true);
  };
  
  // Handle form changes
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target as HTMLInputElement;
    
    setEditFormData({
      ...editFormData,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    });
  };
  
  // Handle update document
  const handleUpdateDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!id) return;
    
    const updatedData = {
      title: editFormData.title,
      description: editFormData.description || undefined,
      isPublic: editFormData.isPublic,
      tags: editFormData.tags ? editFormData.tags.split(',').map(tag => tag.trim()) : undefined,
    };
    
    try {
      await updateDocument({
        id,
        data: updatedData
      }).unwrap();
      
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating document:', error);
    }
  };
  
  // Handle delete confirmation
  const handleDelete = async () => {
    if (!id) return;
    
    try {
      await deleteDocument(id).unwrap();
      navigate('/documents', { 
        state: { 
          success: true, 
          message: t('documentDeletedSuccessfully') 
        } 
      });
    } catch (error) {
      console.error('Error deleting document:', error);
    }
  };
  
  // Handle back
  const handleBack = () => {
    navigate('/documents');
  };
  
  // Handle download
  const handleDownload = () => {
    if (!id) return;
    window.open(getDocumentDownloadUrl(id), '_blank');
  };
  
  // Loading state
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-primary-500 border-primary-200"></div>
        <p className="mt-2 text-gray-600">{t('loading')}</p>
      </div>
    );
  }
  
  // Error state
  if (error || !document) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">{t('documentNotFound')}</h3>
          <p className="mt-1 text-gray-600">{t('documentMayHaveBeenDeleted')}</p>
          <div className="mt-6">
            <button
              onClick={handleBack}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('backToDocuments')}
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header with back button and title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <button 
            onClick={handleBack}
            className="mr-4 text-gray-500 hover:text-gray-700"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          {isEditing ? (
            <h1 className="text-2xl font-bold text-gray-900">{t('editDocument')}</h1>
          ) : (
            <h1 className="text-2xl font-bold text-gray-900">{document.title}</h1>
          )}
        </div>
        
        {!isEditing && (
          <div className="flex space-x-3">
            <button
              onClick={handleDownload}
              className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <DownloadIcon className="h-5 w-5 mr-2" />
              {t('download')}
            </button>
            
            <button
              onClick={handleEditClick}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              {t('edit')}
            </button>
            
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              {t('delete')}
            </button>
          </div>
        )}
      </div>
      
      {/* Delete confirmation dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('confirmDocumentDeletion')}</h3>
            <p className="text-gray-600 mb-4">{t('documentDeletionWarning')}</p>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(false)}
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
      
      {/* Document Content */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        {isEditing ? (
          <div className="p-6">
            <form onSubmit={handleUpdateDocument} className="space-y-6">
              {/* Title */}
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                  {t('documentTitle')} *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={editFormData.title}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  required
                />
              </div>
              
              {/* Description */}
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700">
                  {t('description')}
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={editFormData.description}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                />
              </div>
              
              {/* Tags */}
              <div>
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
                  {t('tags')} ({t('commaSeparated')})
                </label>
                <input
                  type="text"
                  id="tags"
                  name="tags"
                  value={editFormData.tags}
                  onChange={handleFormChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm"
                  placeholder={t('tagsPlaceholder')}
                />
              </div>
              
              {/* Visibility */}
              <div className="flex items-center">
                <input
                  id="isPublic"
                  name="isPublic"
                  type="checkbox"
                  checked={editFormData.isPublic}
                  onChange={handleFormChange}
                  className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label htmlFor="isPublic" className="ml-2 block text-sm text-gray-700">
                  {t('makeDocumentPublic')}
                </label>
              </div>
              
              {/* Form Actions */}
              <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  disabled={isUpdating}
                >
                  {t('cancel')}
                </button>
                
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
                  disabled={isUpdating}
                >
                  {isUpdating && (
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  )}
                  {t('saveChanges')}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">{t('documentInformation')}</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      <DocumentIcon className="w-4 h-4 mr-2" />
                      {t('fileType')}
                    </div>
                    <p className="text-gray-900">
                      {document.fileType.toUpperCase()}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      {t('fileSize')}
                    </div>
                    <p className="text-gray-900">
                      {formatFileSize(document.fileSize)}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      {t('visibility')}
                    </div>
                    <p className="text-gray-900">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        document.isPublic ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {document.isPublic ? t('public') : t('private')}
                      </span>
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      {t('uploadedOn')}
                    </div>
                    <p className="text-gray-900">
                      {format(new Date(document.createdAt), 'PPpp')}
                    </p>
                  </div>
                  
                  {document.tags && document.tags.length > 0 && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        <TagIcon className="w-4 h-4 mr-2" />
                        {t('tags')}
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {document.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">{t('additionalInformation')}</h3>
                
                <div className="space-y-4">
                  {document.uploader && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        {t('uploadedBy')}
                      </div>
                      <p className="text-gray-900">
                        {document.uploader.user.profile.firstName} {document.uploader.user.profile.lastName}
                        {' '}
                        <span className="text-gray-500">
                          ({t(document.uploader.role.toLowerCase())})
                        </span>
                      </p>
                    </div>
                  )}
                  
                  {document.course && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        {t('course')}
                      </div>
                      <p className="text-gray-900">
                        <Link 
                          to={`/courses/${document.courseId}`}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          {document.course.name[Language.ENGLISH]}
                        </Link>
                      </p>
                    </div>
                  )}
                  
                  {document.studentId && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        {t('relatedToStudent')}
                      </div>
                      <p className="text-gray-900">
                        <Link 
                          to={`/students/${document.studentId}`}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          {t('viewStudentProfile')}
                        </Link>
                      </p>
                    </div>
                  )}
                  
                  {document.description && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        {t('description')}
                      </div>
                      <p className="text-gray-900 whitespace-pre-line">
                        {document.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Preview (simplified for now) */}
            <div className="mt-8 border-t border-gray-200 pt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">{t('preview')}</h3>
              
              <div className="bg-gray-100 rounded-lg p-4 flex flex-col items-center justify-center">
                <DocumentIcon className="w-16 h-16 text-gray-500 mb-2" />
                <p className="text-gray-600">{t('previewNotAvailable')}</p>
                <button
                  onClick={handleDownload}
                  className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                >
                  <DownloadIcon className="w-5 h-5 mr-2" />
                  {t('downloadToView')}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DocumentDetail; 