import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  useGetGradesQuery, 
  useDeleteGradeMutation 
} from '../../services/api/gradeApi';
import { GradeType } from '../../types/grade';
import GradeListItem from './components/GradeListItem';
import GradeFilterBar from './components/GradeFilterBar';
import Modal from '../../components/common/Modal';
import Pagination from '../../components/common/Pagination';

const GradeList = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  
  // State
  const [filters, setFilters] = useState<Record<string, string | number>>({});
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // Fetch data
  const { data: gradesData, isLoading, isFetching, refetch } = useGetGradesQuery({
    page,
    limit,
    ...filters
  });
  
  const [deleteGrade, { isLoading: isDeleting }] = useDeleteGradeMutation();
  
  // Update filters from URL params on mount
  useEffect(() => {
    const newFilters: Record<string, string | number> = {};
    
    const studentId = searchParams.get('studentId');
    const courseId = searchParams.get('courseId');
    const type = searchParams.get('type');
    const minValue = searchParams.get('minValue');
    const maxValue = searchParams.get('maxValue');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    
    if (studentId) newFilters.studentId = studentId;
    if (courseId) newFilters.courseId = courseId;
    if (type) newFilters.type = type as GradeType;
    if (minValue) newFilters.minValue = parseFloat(minValue);
    if (maxValue) newFilters.maxValue = parseFloat(maxValue);
    if (dateFrom) newFilters.dateFrom = dateFrom;
    if (dateTo) newFilters.dateTo = dateTo;
    
    setFilters(newFilters);
  }, [searchParams]);
  
  // Handle filter changes
  const handleFilterChange = (newFilters: Record<string, string | number>) => {
    const updatedParams = new URLSearchParams();
    
    // Reset to page 1 when filters change
    updatedParams.set('page', '1');
    updatedParams.set('limit', limit.toString());
    
    // Add filters to URL params
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        updatedParams.set(key, value.toString());
      }
    });
    
    setSearchParams(updatedParams);
    setFilters(newFilters);
  };
  
  // Pagination handler
  const handlePageChange = (newPage: number) => {
    const updatedParams = new URLSearchParams(searchParams);
    updatedParams.set('page', newPage.toString());
    setSearchParams(updatedParams);
  };
  
  // Edit grade handler
  const handleEditGrade = (id: string) => {
    navigate(`/grades/${id}/edit`);
  };
  
  // Delete grade handlers
  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setIsDeleteModalOpen(true);
  };
  
  const confirmDelete = async () => {
    if (deleteId) {
      try {
        await deleteGrade(deleteId).unwrap();
        refetch();
      } catch (error) {
        console.error('Error deleting grade:', error);
      } finally {
        setIsDeleteModalOpen(false);
        setDeleteId(null);
      }
    }
  };
  
  // Create grades batch handler
  const handleCreateBatch = () => {
    navigate('/grades/batch');
  };
  
  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('grades')}</h1>
        
        <div className="flex space-x-2">
          <button
            onClick={handleCreateBatch}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <svg className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            {t('batchCreate')}
          </button>
          
          <Link
            to="/grades/create"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            {t('addGrade')}
          </Link>
        </div>
      </div>
      
      {/* Filter Bar */}
      <GradeFilterBar onFilterChange={handleFilterChange} />
      
      {/* Grades List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">{t('gradesList')}</h2>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          </div>
        ) : gradesData?.data.length === 0 ? (
          <div className="text-center p-8 text-gray-500">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="mt-2">{t('noGradesFound')}</p>
            <Link to="/grades/create" className="mt-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700">
              {t('addGrade')}
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {gradesData?.data.map((grade) => (
              <div key={grade.id} className="p-2">
                <GradeListItem 
                  grade={grade} 
                  onEdit={handleEditGrade} 
                  onDelete={handleDeleteClick} 
                />
              </div>
            ))}
          </div>
        )}
        
        {/* Pagination */}
        {gradesData && gradesData.pagination.totalPages > 1 && (
          <div className="p-4 border-t border-gray-200">
            <Pagination
              currentPage={page}
              totalPages={gradesData.pagination.totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </div>
      
      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        title={t('deleteGrade')}
        onClose={() => setIsDeleteModalOpen(false)}
      >
        <div className="mt-2">
          <p className="text-sm text-gray-500">
            {t('deleteGradeConfirmation')}
          </p>
        </div>

        <div className="mt-4 flex justify-end space-x-3">
          <button
            type="button"
            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            onClick={() => setIsDeleteModalOpen(false)}
          >
            {t('cancel')}
          </button>
          <button
            type="button"
            className="inline-flex justify-center px-4 py-2 text-sm font-medium text-white bg-red-600 border border-transparent rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            onClick={confirmDelete}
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
              t('delete')
            )}
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default GradeList; 