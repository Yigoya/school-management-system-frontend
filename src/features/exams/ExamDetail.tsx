import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';
import { 
  useGetExamByIdQuery, 
  useDeleteExamMutation,
  useGetExamResultsQuery
} from '../../services/api/examApi';
import { Language } from '../../types/auth';
import { ExamIcon, ScheduleIcon, TypeIcon, TimerIcon, GradeIcon, InstructionsIcon, PrintIcon } from './components/ExamIcons';
import { ExamType, ExamResultStatus } from '../../types/exam';

const ExamDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  // State for managing tab and delete confirmation
  const [activeTab, setActiveTab] = useState<'details' | 'results'>('details');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Fetch exam details and results
  const { data: examData, isLoading: isLoadingExam, error: examError } = useGetExamByIdQuery(id as string);
  const { data: resultsData, isLoading: isLoadingResults } = useGetExamResultsQuery(id as string, {
    skip: activeTab !== 'results'
  });
  
  // Delete mutation
  const [deleteExam, { isLoading: isDeleting }] = useDeleteExamMutation();
  
  // Get exam from data
  const exam = examData?.data;
  const examResults = resultsData?.data;
  
  // Format exam duration in hours and minutes
  const formatDuration = (minutes?: number) => {
    if (!minutes) return t('notSpecified');
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 
      ? `${hours} ${t('hours')} ${mins > 0 ? `${mins} ${t('minutes')}` : ''}`
      : `${mins} ${t('minutes')}`;
  };
  
  // Get exam type label
  const getExamTypeLabel = (type: ExamType) => {
    switch (type) {
      case ExamType.WRITTEN:
        return t('examTypeWritten');
      case ExamType.ORAL:
        return t('examTypeOral');
      case ExamType.PRACTICAL:
        return t('examTypePractical');
      case ExamType.MULTIPLE_CHOICE:
        return t('examTypeMultipleChoice');
      case ExamType.MIXED:
        return t('examTypeMixed');
      default:
        return type;
    }
  };
  
  // Get status color class
  const getStatusClass = (status: ExamResultStatus) => {
    switch (status) {
      case ExamResultStatus.PASS:
        return 'bg-green-100 text-green-800';
      case ExamResultStatus.FAIL:
        return 'bg-red-100 text-red-800';
      case ExamResultStatus.ABSENT:
        return 'bg-gray-100 text-gray-800';
      case ExamResultStatus.INCOMPLETE:
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Handle delete confirmation
  const handleDelete = async () => {
    if (!id) return;
    
    try {
      await deleteExam(id).unwrap();
      navigate('/exams', { 
        state: { 
          success: true, 
          message: t('examDeletedSuccessfully') 
        } 
      });
    } catch (error) {
      console.error('Error deleting exam:', error);
    }
  };
  
  // Handle edit
  const handleEdit = () => {
    navigate(`/exams/${id}/edit`);
  };
  
  // Handle back
  const handleBack = () => {
    navigate('/exams');
  };
  
  // Handle print
  const handlePrint = () => {
    window.print();
  };
  
  // Loading state
  if (isLoadingExam) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-primary-500 border-primary-200"></div>
        <p className="mt-2 text-gray-600">{t('loading')}</p>
      </div>
    );
  }
  
  // Error state
  if (examError || !exam) {
    return (
      <div className="container mx-auto px-4 py-6 text-center">
        <div className="bg-white rounded-lg shadow-sm p-8">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">{t('examNotFound')}</h3>
          <p className="mt-1 text-gray-600">{t('examMayHaveBeenDeleted')}</p>
          <div className="mt-6">
            <button
              onClick={handleBack}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('backToExams')}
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
          <h1 className="text-2xl font-bold text-gray-900">{exam.title}</h1>
        </div>
        
        <div className="flex space-x-3 print:hidden">
          <button
            onClick={handlePrint}
            className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <PrintIcon className="h-5 w-5 mr-2" />
            {t('print')}
          </button>
          
          {exam.scheduledAt && new Date(exam.scheduledAt) > new Date() && (
            <button
              onClick={handleEdit}
              className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              {t('edit')}
            </button>
          )}
          
          {exam.scheduledAt && new Date(exam.scheduledAt) > new Date() && (
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="inline-flex items-center px-3 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              {t('delete')}
            </button>
          )}
        </div>
      </div>
      
      {/* Delete confirmation dialog */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 max-w-md w-full">
            <h3 className="text-lg font-medium text-gray-900 mb-2">{t('confirmExamDeletion')}</h3>
            <p className="text-gray-600 mb-4">{t('examDeletionWarning')}</p>
            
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
      
      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="border-b border-gray-200 print:hidden">
          <nav className="flex -mb-px">
            <button
              className={`px-6 py-3 border-b-2 font-medium text-sm ${
                activeTab === 'details'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('details')}
            >
              {t('examDetails')}
            </button>
            
            <button
              className={`px-6 py-3 border-b-2 font-medium text-sm ${
                activeTab === 'results'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
              onClick={() => setActiveTab('results')}
            >
              {t('examResults')}
            </button>
          </nav>
        </div>
        
        {/* Exam Details Tab */}
        {activeTab === 'details' && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">{t('basicInformation')}</h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      <ExamIcon className="w-4 h-4 mr-2" />
                      {t('course')}
                    </div>
                    <p className="text-gray-900">
                      {exam.course ? (
                        <Link 
                          to={`/courses/${exam.courseId}`}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          {exam.course?.name[Language.ENGLISH]}
                        </Link>
                      ) : (
                        t('noCourse')
                      )}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      <ScheduleIcon className="w-4 h-4 mr-2" />
                      {t('scheduledDate')}
                    </div>
                    <p className="text-gray-900">
                      {format(new Date(exam.scheduledAt), 'PPpp')}
                    </p>
                  </div>
                  
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      <TypeIcon className="w-4 h-4 mr-2" />
                      {t('examType')}
                    </div>
                    <p className="text-gray-900">
                      {getExamTypeLabel(exam.type)}
                    </p>
                  </div>
                  
                  {exam.duration && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        <TimerIcon className="w-4 h-4 mr-2" />
                        {t('duration')}
                      </div>
                      <p className="text-gray-900">
                        {formatDuration(exam.duration)}
                      </p>
                    </div>
                  )}
                  
                  <div>
                    <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                      <GradeIcon className="w-4 h-4 mr-2" />
                      {t('marks')}
                    </div>
                    <p className="text-gray-900">
                      {t('totalMarks')}: {exam.totalMarks}, {t('passingMarks')}: {exam.passingMarks}
                    </p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">{t('additionalInformation')}</h3>
                
                <div className="space-y-4">
                  {exam.invigilator && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        {t('invigilator')}
                      </div>
                      <p className="text-gray-900">
                        <Link 
                          to={`/teachers/${exam.invigilatorId}`}
                          className="text-primary-600 hover:text-primary-700"
                        >
                          {exam.invigilator.user.profile.firstName} {exam.invigilator.user.profile.lastName}
                        </Link>
                      </p>
                    </div>
                  )}
                  
                  {exam.description && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        {t('description')}
                      </div>
                      <p className="text-gray-900 whitespace-pre-line">
                        {exam.description}
                      </p>
                    </div>
                  )}
                  
                  {exam.instructions && (
                    <div>
                      <div className="flex items-center text-sm font-medium text-gray-600 mb-1">
                        <InstructionsIcon className="w-4 h-4 mr-2" />
                        {t('instructions')}
                      </div>
                      <div className="bg-yellow-50 p-4 rounded-md border border-yellow-100">
                        <p className="text-gray-900 whitespace-pre-line">
                          {exam.instructions}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Exam Results Tab */}
        {activeTab === 'results' && (
          <div className="p-6">
            {isLoadingResults ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-t-primary-500 border-primary-200"></div>
                <p className="mt-2 text-gray-600">{t('loadingResults')}</p>
              </div>
            ) : !examResults ? (
              <div className="text-center py-8">
                <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="mt-2 text-gray-600">{t('noResultsAvailable')}</p>
              </div>
            ) : (
              <div>
                {/* Results Summary */}
                <div className="bg-gray-50 p-4 rounded-md mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">{t('resultsSummary')}</h3>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('totalStudents')}</p>
                      <p className="text-xl font-semibold">{examResults.stats.totalStudents}</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('attempted')}</p>
                      <p className="text-xl font-semibold">{examResults.stats.attempted}</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('passed')}</p>
                      <p className="text-xl font-semibold text-green-600">{examResults.stats.passed}</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('failed')}</p>
                      <p className="text-xl font-semibold text-red-600">{examResults.stats.failed}</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('highest')}</p>
                      <p className="text-xl font-semibold">{examResults.stats.highest}</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('lowest')}</p>
                      <p className="text-xl font-semibold">{examResults.stats.lowest}</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('average')}</p>
                      <p className="text-xl font-semibold">{examResults.stats.average.toFixed(1)}</p>
                    </div>
                    
                    <div className="bg-white p-4 rounded-md shadow-sm">
                      <p className="text-sm text-gray-600">{t('passingRate')}</p>
                      <p className="text-xl font-semibold">{(examResults.stats.passingRate * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
                
                {/* Results List */}
                <h3 className="text-lg font-medium text-gray-900 mb-4">{t('studentResults')}</h3>
                
                {examResults.results.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600">{t('noResultsRecorded')}</p>
                    
                    <Link 
                      to={`/exams/${id}/results/record`}
                      className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                    >
                      {t('recordResults')}
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('student')}
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('marks')}
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('status')}
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('feedback')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {examResults.results.map((result) => (
                          <tr key={result.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              {result.student ? (
                                <Link 
                                  to={`/students/${result.studentId}`}
                                  className="text-primary-600 hover:text-primary-700"
                                >
                                  {result.student?.user.profile.firstName} {result.student?.user.profile.lastName}
                                </Link>
                              ) : (
                                <span className="text-gray-500">{result.studentId}</span>
                              )}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className="font-medium">{result.marks}</span>
                              <span className="text-gray-500 ml-1">/ {exam.totalMarks}</span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusClass(result.status)}`}>
                                {t(result.status.toLowerCase())}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="text-sm text-gray-900 line-clamp-2">
                                {result.feedback || t('noFeedback')}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                
                {/* Record Results Button */}
                <div className="mt-6 flex justify-end">
                  <Link 
                    to={`/exams/${id}/results/record`}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    {examResults.results.length > 0 ? t('manageResults') : t('recordResults')}
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExamDetail; 