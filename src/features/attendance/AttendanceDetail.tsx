import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetAttendanceByIdQuery } from '../../services/api/attendanceApi';
import AttendanceStatusBadge from './components/AttendanceStatusBadge';

// UI Components
import Spinner from '../../components/ui/Spinner';
import ErrorAlert from '../../components/ui/ErrorAlert';
import { AttendanceIcon } from '../../components/ui/StudentIcons';

const AttendanceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // Fetch attendance record
  const { data, error, isLoading } = useGetAttendanceByIdQuery(id || '');
  
  if (isLoading) return <Spinner />;
  if (error || !id) return <ErrorAlert message={t('errorLoadingAttendanceRecord')} />;
  
  const attendance = data?.data;
  
  // Get student display name
  const studentName = attendance?.student?.user?.profile ? 
    `${attendance.student.user.profile.firstName || ''} ${attendance.student.user.profile.lastName || ''}`.trim() : 
    t('unknownStudent');
  
  // Get course display name
  const courseName = typeof attendance?.course?.name === 'string' ? 
    attendance.course.name : 
    t('unknownCourse');
  
  const handleEdit = () => {
    navigate(`/attendance/${id}/edit`);
  };
  
  const handleBack = () => {
    navigate('/attendance');
  };

  if (!attendance) {
    return <ErrorAlert message={t('attendanceRecordNotFound')} />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <button
          onClick={handleBack}
          className="flex items-center text-primary-600 hover:text-primary-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          {t('backToAttendance')}
        </button>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('attendanceDetail')}</h1>
        <button
          onClick={handleEdit}
          className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
        >
          {t('edit')}
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 bg-gray-50 border-b border-gray-200 flex items-center">
          <AttendanceIcon className="w-5 h-5 mr-2 text-primary-600" />
          <h2 className="text-lg font-medium text-gray-900">{t('attendanceInformation')}</h2>
        </div>
        
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">{t('student')}</h3>
                <div className="flex items-center">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center mr-3">
                    <span className="text-lg text-gray-600">
                      {attendance.student?.user?.profile?.firstName?.charAt(0) || 'S'}
                    </span>
                  </div>
                  <div>
                    <p className="text-base font-medium text-gray-900">{studentName}</p>
                    <p className="text-sm text-gray-500">ID: {attendance.studentId}</p>
                  </div>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">{t('status')}</h3>
                <AttendanceStatusBadge status={attendance.status} />
              </div>
            </div>
            
            <div>
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">{t('course')}</h3>
                <p className="text-base font-medium text-gray-900">{courseName}</p>
                <p className="text-sm text-gray-500">{t('courseCode')}: {attendance.course?.code || '-'}</p>
              </div>
              
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-500 mb-1">{t('date')}</h3>
                <p className="text-base text-gray-900">
                  {new Date(attendance.date).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
          
          {attendance.notes && (
            <div className="mt-4">
              <h3 className="text-sm font-medium text-gray-500 mb-1">{t('notes')}</h3>
              <div className="bg-gray-50 rounded-md p-4 text-gray-800">
                {attendance.notes}
              </div>
            </div>
          )}
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center text-sm text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                {t('recorded')}: {new Date(attendance.createdAt).toLocaleString()}
              </span>
            </div>
            
            {attendance.createdAt !== attendance.updatedAt && (
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>
                  {t('lastUpdated')}: {new Date(attendance.updatedAt).toLocaleString()}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceDetail; 