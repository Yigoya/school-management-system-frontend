import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useGetExamsQuery } from '../../services/api/examApi';
import ExamListItem from './components/ExamListItem';
import ExamFilterBar, { ExamFilters } from './components/ExamFilterBar';
import { ExamType } from '../../types/exam';

const ExamList: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [filters, setFilters] = useState<ExamFilters>({});
  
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
  const { data, isLoading, error } = useGetExamsQuery({
    courseId: filters.courseId,
    invigilatorId: filters.teacherId,
    type: filters.type as ExamType,
    scheduledFrom: filters.dateRange?.from,
    scheduledTo: filters.dateRange?.to,
    page: 1,
    limit: 20,
  });
  
  // Handle filter changes
  const handleFilterChange = (newFilters: ExamFilters) => {
    setFilters(newFilters);
  };
  
  // Mock course and teacher options - in a real app, these would come from API
  const courseOptions = [
    { id: '1', name: 'Introduction to Programming' },
    { id: '2', name: 'Mathematics 101' },
    { id: '3', name: 'English Literature' },
  ];
  
  const teacherOptions = [
    { id: '1', name: 'John Smith' },
    { id: '2', name: 'Sarah Johnson' },
    { id: '3', name: 'Michael Brown' },
  ];
  
  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header with Create button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-2 sm:mb-0">{t('exams')}</h1>
        
        <Link 
          to="/exams/create"
          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
        >
          <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          {t('createExam')}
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
      <ExamFilterBar 
        onFilterChange={handleFilterChange}
        courseOptions={courseOptions}
        teacherOptions={teacherOptions}
      />
      
      {/* Exams list */}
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
            <p className="mt-2 text-gray-600">{t('errorFetchingExams')}</p>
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
            <p className="mt-2 text-gray-600">{t('noExamsFound')}</p>
            <Link 
              to="/exams/create"
              className="mt-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              {t('createFirstExam')}
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {data?.data.map((exam) => (
              <ExamListItem key={exam.id} exam={exam} />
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

export default ExamList;