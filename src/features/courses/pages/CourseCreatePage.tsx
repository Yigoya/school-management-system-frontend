import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCreateCourseMutation } from '../../../services/api/courseApi';
import { Language } from '../../../types/auth';
import { CourseForm } from '../components/CourseForm';

const CourseCreatePage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [createCourse, { isLoading }] = useCreateCourseMutation();
  const [error, setError] = useState<string | null>(null);

  const handleSuccess = () => {
    navigate('/courses', { 
      state: { 
        success: true, 
        message: t('course.courseCreatedSuccessfully') 
      } 
    });
  };

  const handleCancel = () => {
    navigate('/courses');
  };

  const handleError = (error: any) => {
    console.error('Error creating course:', error);
    setError(
      error.data?.message || t('course.errorCreatingCourse')
    );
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
        <h1 className="text-2xl font-bold text-gray-900">{t('course.createCourse')}</h1>
      </div>
      
      {error && (
        <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-sm p-6">
        <CourseForm 
          isLoading={isLoading}
          onSubmit={createCourse}
          onSuccess={handleSuccess} 
          onError={handleError}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default CourseCreatePage; 