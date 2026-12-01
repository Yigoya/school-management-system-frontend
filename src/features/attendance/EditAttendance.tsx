import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetAttendanceByIdQuery, useUpdateAttendanceMutation } from '../../services/api/attendanceApi';
import { AttendanceStatus } from '../../types/attendance';

// UI Components
import Spinner from '../../components/ui/Spinner';
import ErrorAlert from '../../components/ui/ErrorAlert';
import AttendanceStatusBadge from './components/AttendanceStatusBadge';

const EditAttendance: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  // State
  const [status, setStatus] = useState<AttendanceStatus>('PRESENT');
  const [notes, setNotes] = useState('');
  
  // API queries and mutations
  const { data, error, isLoading } = useGetAttendanceByIdQuery(id || '');
  const [updateAttendance, { isLoading: isUpdating }] = useUpdateAttendanceMutation();
  
  // Initialize form with attendance data
  useEffect(() => {
    if (data?.data) {
      setStatus(data.data.status);
      setNotes(data.data.notes || '');
    }
  }, [data]);
  
  // Handlers
  const handleStatusChange = (newStatus: AttendanceStatus) => {
    setStatus(newStatus);
  };
  
  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setNotes(e.target.value);
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!id) return;
    
    try {
      await updateAttendance({
        id,
        data: {
          status,
          notes: notes || undefined,
        },
      }).unwrap();
      
      // Navigate back to attendance detail on success
      navigate(`/attendance/${id}`);
    } catch (error) {
      console.error('Failed to update attendance:', error);
    }
  };
  
  const handleCancel = () => {
    navigate(`/attendance/${id}`);
  };
  
  if (isLoading) return <Spinner />;
  if (error || !id || !data?.data) return <ErrorAlert message={t('errorLoadingAttendanceRecord')} />;
  
  const attendance = data.data;
  
  // Get student display name
  const studentName = attendance.student?.user?.profile ? 
    `${attendance.student.user.profile.firstName || ''} ${attendance.student.user.profile.lastName || ''}`.trim() : 
    t('unknownStudent');
  
  // Get course display name
  const courseName = typeof attendance.course?.name === 'string' ? 
    attendance.course.name : 
    t('unknownCourse');

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <button
          onClick={handleCancel}
          className="flex items-center text-primary-600 hover:text-primary-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          {t('backToDetail')}
        </button>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('editAttendance')}</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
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
                  <h3 className="text-sm font-medium text-gray-500 mb-2">{t('status')}</h3>
                  <div className="flex flex-wrap gap-2">
                    <button 
                      type="button"
                      onClick={() => handleStatusChange('PRESENT')}
                      className={`inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md 
                        ${status === 'PRESENT' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}
                        hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500`}
                    >
                      {t('present')}
                    </button>
                    <button 
                      type="button"
                      onClick={() => handleStatusChange('ABSENT')}
                      className={`inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md 
                        ${status === 'ABSENT' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}
                        hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500`}
                    >
                      {t('absent')}
                    </button>
                    <button 
                      type="button"
                      onClick={() => handleStatusChange('LATE')}
                      className={`inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md 
                        ${status === 'LATE' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}
                        hover:bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500`}
                    >
                      {t('late')}
                    </button>
                    <button 
                      type="button"
                      onClick={() => handleStatusChange('EXCUSED')}
                      className={`inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md 
                        ${status === 'EXCUSED' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}
                        hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
                    >
                      {t('excused')}
                    </button>
                  </div>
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
            
            <div className="mt-4">
              <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                {t('notes')}
              </label>
              <textarea
                id="notes"
                rows={4}
                value={notes}
                onChange={handleNotesChange}
                placeholder={t('optionalNotes')}
                className="w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
              />
            </div>
          </div>
        </div>
        
        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            disabled={isUpdating}
          >
            {t('cancel')}
          </button>
          <button
            type="submit"
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            disabled={isUpdating}
          >
            {isUpdating ? (
              <span className="flex items-center">
                <Spinner size="sm" className="mr-2" />
                {t('saving')}
              </span>
            ) : (
              t('saveChanges')
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditAttendance;