import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { 
  useGetGradeByIdQuery,
  useUpdateGradeMutation,
  useDeleteGradeMutation,
} from '../../services/api/gradeApi';
import { formatDate } from '../../utils/dateUtils';
import GradeForm from './components/GradeForm';
import Modal from '../../components/common/Modal';

const GradeDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // State
  const [isEditing, setIsEditing] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  // API Hooks
  const { data: gradeData, isLoading, error, refetch } = useGetGradeByIdQuery(id || '');
  const [deleteGrade, { isLoading: isDeleting }] = useDeleteGradeMutation();
  
  // Handle edit success
  const handleEditSuccess = () => {
    setIsEditing(false);
    refetch();
  };
  
  // Handle delete
  const handleDelete = async () => {
    if (!id) return;
    
    try {
      await deleteGrade(id).unwrap();
      navigate('/grades');
    } catch (error) {
      console.error('Error deleting grade:', error);
    }
  };
  
  // If the ID is invalid
  if (!id) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{t('invalidGradeId')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // Handle loading state
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }
  
  // Handle error state
  if (error || !gradeData) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{t('gradeNotFound')}</p>
            </div>
          </div>
          <div className="mt-4">
            <Link
              to="/grades"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
            >
              {t('backToGrades')}
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  const grade = gradeData.data;
  
  // Determine the grade color based on percentage
  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    if (percentage >= 60) return 'text-orange-600';
    return 'text-red-600';
  };
  
  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Link to="/grades" className="mr-4">
            <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">{t('gradeDetails')}</h1>
        </div>
        
        {!isEditing && (
          <div className="flex space-x-2">
            <button
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <svg className="h-5 w-5 mr-2 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              {t('edit')}
            </button>
            
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              {t('delete')}
            </button>
          </div>
        )}
      </div>
      
      {/* Grade Details */}
      {isEditing ? (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">{t('editGrade')}</h2>
          <GradeForm
            gradeId={id}
            onSuccess={handleEditSuccess}
            onCancel={() => setIsEditing(false)}
          />
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          {/* Grade Value */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <span className="text-sm font-medium text-gray-500">{t('score')}</span>
                <div className="flex items-baseline mt-1">
                  <span className={`text-4xl font-bold ${getGradeColor(grade.percentage)}`}>
                    {grade.value}
                  </span>
                  <span className="text-xl text-gray-500 ml-1">/ {grade.outOf}</span>
                  <span className={`ml-4 text-lg font-medium ${getGradeColor(grade.percentage)}`}>
                    {grade.percentage.toFixed(1)}%
                  </span>
                </div>
              </div>
              
              <div className="text-right">
                <span className="text-sm font-medium text-gray-500">{t('gradeType')}</span>
                <div className="mt-1 text-lg font-medium text-gray-900">
                  {t(grade.type.toLowerCase())}
                  {grade.exam && ` - ${grade.exam.title}`}
                </div>
              </div>
            </div>
          </div>
          
          {/* Student & Course Info */}
          <div className="p-6 border-b border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500">{t('student')}</h3>
                <div className="mt-1 flex items-center">
                  {grade.student?.user.profile.photoUrl ? (
                    <img
                      src={grade.student.user.profile.photoUrl}
                      alt={`${grade.student?.user.profile.firstName} ${grade.student?.user.profile.lastName}`}
                      className="h-10 w-10 rounded-full mr-3"
                    />
                  ) : (
                    <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                      <span className="text-primary-800 font-medium">
                        {grade.student?.user.profile.firstName.charAt(0)}
                        {grade.student?.user.profile.lastName.charAt(0)}
                      </span>
                    </div>
                  )}
                  <div>
                    <div className="text-lg font-medium text-gray-900">
                      {grade.student?.user.profile.firstName} {grade.student?.user.profile.lastName}
                    </div>
                    <div className="text-sm text-gray-500">
                      {t('id')}: {grade.student?.registrationId}
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">{t('course')}</h3>
                <div className="mt-1">
                  <div className="text-lg font-medium text-gray-900">
                    {grade.course?.name.en}
                  </div>
                  <div className="text-sm text-gray-500">
                    {t('code')}: {grade.course?.code}
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Additional Info */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-500">{t('dateRecorded')}</h3>
              <div className="mt-1 text-base text-gray-900">{formatDate(grade.createdAt)}</div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-500">{t('lastUpdated')}</h3>
              <div className="mt-1 text-base text-gray-900">{formatDate(grade.updatedAt)}</div>
            </div>
            
            <div>
              <h3 className="text-sm font-medium text-gray-500">{t('recordedBy')}</h3>
              <div className="mt-1 text-base text-gray-900">
                {grade.teacherId ? t('teacher') : t('admin')}
              </div>
            </div>
          </div>
          
          {/* Feedback */}
          {grade.feedback && (
            <div className="p-6 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-500 mb-2">{t('feedback')}</h3>
              <div className="p-4 bg-gray-50 rounded-md text-gray-700">
                {grade.feedback}
              </div>
            </div>
          )}
        </div>
      )}
      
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
            onClick={handleDelete}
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

export default GradeDetail; 