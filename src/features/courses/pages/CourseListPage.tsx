import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CourseCard } from '../components/CourseCard';
import { CourseListItem } from '../components/CourseListItem';
import { CourseFilterBar, CourseFilters } from '../components/CourseFilterBar';
import { useGetCoursesQuery } from '../../../services/api/courseApi';
import { Language } from '../../../types/auth';
import { CourseBookIcon } from '../../../components/ui/CourseIcons';
import { Course } from '../../../types/course';

const CourseListPage: React.FC = () => {
  const { t } = useTranslation();
  const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
  const [filters, setFilters] = React.useState<Partial<CourseFilters>>({});
  const [page, setPage] = React.useState(1);
  const limit = 12;
  
  // Sample data for filters - in a real app, these would be fetched from the API
  const departments = ['Mathematics', 'Language Arts', 'Sciences', 'Social Studies', 'Vocational Skills'];
  const levels = ['1', '2', '3', '4', '5'];
  const languages = [Language.ENGLISH, Language.AMHARIC, Language.AFAN_OROMO];
  
  // Convert string language to Language enum if needed
  const apiFilters = React.useMemo(() => {
    const result: any = { ...filters };
    if (filters.language) {
      result.language = filters.language as Language;
    }
    return result;
  }, [filters]);
  
  // Fetch courses with pagination and filters
  const { data: coursesData, isLoading, isFetching, error } = useGetCoursesQuery({
    ...apiFilters,
    page,
    limit,
  });

  // Debug the response structure
  React.useEffect(() => {
    if (coursesData) {
      console.log('Course API Response:', coursesData);
    }
  }, [coursesData]);

  const handleFilterChange = (newFilters: CourseFilters) => {
    setFilters(newFilters);
    setPage(1); // Reset to first page when filters change
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    // Scroll to top when changing pages
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Render pagination controls
  const renderPagination = () => {
    if (!coursesData?.data) return null;
    
    const { totalPages, page: currentPage } = coursesData.data;
    
    // Don't show pagination if there's only one page
    if (totalPages <= 1) return null;
    
    return (
      <div className="flex justify-center mt-8">
        <nav className="flex items-center space-x-1">
          {/* Previous button */}
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-2 rounded-md ${
              currentPage === 1 ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </button>
          
          {/* Page numbers */}
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            // Logic to show pages around the current page
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }
            
            return (
              <button
                key={pageNum}
                onClick={() => handlePageChange(pageNum)}
                className={`px-4 py-2 rounded-md ${
                  currentPage === pageNum ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
          
          {/* Next button */}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-3 py-2 rounded-md ${
              currentPage === totalPages ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700 hover:bg-gray-100'
            }`}
          >
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </button>
        </nav>
      </div>
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div className="flex items-center mb-4 md:mb-0">
          <CourseBookIcon className="w-8 h-8 text-blue-600 mr-3" />
          <h1 className="text-2xl font-bold text-gray-800">{t('course.courseManagement')}</h1>
        </div>
        
        <Link
          to="/courses/create"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
        >
          <svg className="h-5 w-5 mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          {t('course.createCourse')}
        </Link>
      </div>
      
      <CourseFilterBar
        onFilterChange={handleFilterChange}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        departments={departments}
        levels={levels}
        languages={languages}
      />
      
      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p>{t('common.error')}: {error.toString()}</p>
          <button 
            className="mt-2 text-sm font-medium text-red-600 underline"
            onClick={() => window.location.reload()}
          >
            {t('common.tryAgain')}
          </button>
        </div>
      ) : coursesData?.data?.courses?.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <svg className="h-16 w-16 text-gray-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">{t('course.noCourses')}</h3>
          <p className="text-gray-600">{t('course.tryDifferentFilters')}</p>
        </div>
      ) : (
        <>
          {/* Grid or List View Based on viewMode */}
          {viewMode === 'grid' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {coursesData?.data?.courses?.map((course: Course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {coursesData?.data?.courses?.map((course: Course) => (
                <CourseListItem key={course.id} course={course} />
              ))}
            </div>
          )}
          
          {/* Pagination */}
          {renderPagination()}
        </>
      )}
      
      {/* Loading indicator for subsequent page fetches */}
      {!isLoading && isFetching && (
        <div className="flex justify-center mt-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}
    </div>
  );
};

export default CourseListPage; 