import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetCourseByIdQuery, useUpdateCourseMutation } from '../../../services/api/courseApi';
import { CourseForm } from '../components/CourseForm';

const CourseEditPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  const [error, setError] = useState<string | null>(null);
  
  // Fetch course details
  const { data: courseData, isLoading: isLoadingCourse, error: fetchError } = useGetCourseByIdQuery(id as string);
  
  // Update mutation
  const [updateCourse, { isLoading: isUpdating }] = useUpdateCourseMutation();
  
  const handleSuccess = () => {
    navigate(`/courses/${id}`, { 
      state: { 
        success: true, 
        message: t('course.courseUpdatedSuccessfully') 
      } 
    });
  };
  
  const handleCancel = () => {
    navigate(`/courses/${id}`);
  };
  
  const handleError = (error: any) => {
    console.error('Error updating course:', error);
    setError(
      error.data?.message || t('course.errorUpdatingCourse')
    );
  };
  
  // Show loading state
  if (isLoadingCourse) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-primary-500 border-primary-200"></div>
        <p className="mt-2 text-gray-600">{t('common.loading')}</p>
      </div>
    );
  }
  
  // Show error state
  if (fetchError || !courseData?.data) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">{t('course.courseNotFound')}</h3>
          <p className="mt-1 text-gray-600">{t('course.courseNotFoundDesc')}</p>
          <div className="mt-6">
            <button
              onClick={() => navigate('/courses')}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('course.backToCourses')}
            </button>
          </div>
        </div>
      </div>
    );
  }
  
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
        <h1 className="text-2xl font-bold text-gray-900">{t('course.editCourse')}</h1>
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
          course={courseData.data}
          isLoading={isUpdating}
          onSubmit={updateCourse}
          onSuccess={handleSuccess} 
          onError={handleError}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
};

export default CourseEditPage; 