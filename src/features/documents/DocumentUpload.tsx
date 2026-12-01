import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import DocumentUploadForm from './components/DocumentUploadForm';

const DocumentUpload: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  // Mock course and student options - in a real app, these would come from API
  const courseOptions = [
    { id: '1', name: 'Introduction to Programming' },
    { id: '2', name: 'Mathematics 101' },
    { id: '3', name: 'English Literature' },
  ];
  
  const studentOptions = [
    { id: '1', name: 'Alex Johnson' },
    { id: '2', name: 'Maria Garcia' },
    { id: '3', name: 'David Lee' },
  ];
  
  const handleSuccess = () => {
    navigate('/documents', { 
      state: { 
        success: true, 
        message: t('documentUploadedSuccessfully') 
      } 
    });
  };
  
  const handleCancel = () => {
    navigate('/documents');
  };
  
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center mb-6">
        <button 
          onClick={handleCancel}
          className="mr-4 text-gray-500 hover:text-gray-700"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-gray-900">{t('uploadDocument')}</h1>
      </div>
      
      <div className="bg-white rounded-lg shadow-sm p-6">
        <DocumentUploadForm 
          courseOptions={courseOptions}
          studentOptions={studentOptions}
          onSuccess={handleSuccess} 
          onCancel={handleCancel}
          showStudentField={true}
        />
      </div>
    </div>
  );
};

export default DocumentUpload; 