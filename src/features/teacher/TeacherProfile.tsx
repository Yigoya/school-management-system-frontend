import * as React from 'react';
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetTeacherByIdQuery, useDeleteTeacherMutation } from '../../services/api/teacherApi';
import { SecurityClearance } from '../../types/teacher';

// UI Components
import Spinner from '../../components/ui/Spinner';
import ErrorAlert from '../../components/ui/ErrorAlert';
import Modal from '../../components/ui/Modal';
import Tabs from '../../components/ui/Tabs';
import TeacherDetailsTab from './components/TeacherDetailsTab';
import TeacherScheduleTab from './components/TeacherScheduleTab';
import TeacherFacilitiesTab from './components/TeacherFacilitiesTab';
import TeacherPerformanceTab from './components/TeacherPerformanceTab';

const TeacherProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const navigate = useNavigate();
  
  // State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('details');
  
  // Queries and Mutations
  const { data, error, isLoading, refetch } = useGetTeacherByIdQuery(id as string);
  const [deleteTeacher, { isLoading: isDeleting }] = useDeleteTeacherMutation();
  
  // Handlers
  const handleEdit = () => {
    navigate(`/teachers/${id}/edit`);
  };
  
  const handleDelete = async () => {
    try {
      await deleteTeacher(id as string).unwrap();
      setIsDeleteModalOpen(false);
      navigate('/teachers');
    } catch (error) {
      console.error('Failed to delete teacher:', error);
    }
  };
  
  const tabs = [
    { id: 'details', label: t('teacherDetails') },
    { id: 'schedule', label: t('schedule') },
    { id: 'facilities', label: t('assignedFacilities') },
    { id: 'performance', label: t('teacherPerformance') },
  ];
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" />
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="p-6">
        <ErrorAlert 
          message={t('error')} 
          onRetry={refetch} 
        />
      </div>
    );
  }
  
  if (!data || !data.data) {
    return (
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">{t('notFound')}</h3>
          <p className="mt-1 text-sm text-gray-500">{t('teacherNotFound')}</p>
          <div className="mt-6">
            <Link
              to="/teachers"
              className="px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('backToTeacherList')}
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  const { user, employeeId, qualifications, specializations, securityClearance, startDate, facilities, maxClassLoad, currentClassLoad } = data.data;
  
  return (
    <div className="p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/teachers')}
              className="mr-4 p-2 rounded-full bg-white shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
              </svg>
            </button>
            <h1 className="text-2xl font-bold text-gray-800">
              {user.profile.firstName} {user.profile.lastName}
            </h1>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleEdit}
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              {t('edit')}
            </button>
            <button
              onClick={() => setIsDeleteModalOpen(true)}
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              {t('delete')}
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
        <div className="p-6 flex items-start">
          <div className="mr-6">
            {user.profile.photoUrl ? (
              <img 
                src={user.profile.photoUrl} 
                alt={`${user.profile.firstName} ${user.profile.lastName}`}
                className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-4xl border-4 border-gray-200">
                {user.profile.firstName[0]}{user.profile.lastName[0]}
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
            <div>
              <div className="mb-4">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('employeeId')}
                </h3>
                <p className="text-sm font-medium text-gray-900">{employeeId}</p>
              </div>
              <div className="mb-4">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('specializations')}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {specializations.map((specialization, index) => (
                    <span 
                      key={index} 
                      className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {specialization}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('email')}
                </h3>
                <p className="text-sm font-medium text-gray-900">{user.email}</p>
              </div>
            </div>
            <div>
              <div className="mb-4">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('courseLoad')}
                </h3>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${
                        currentClassLoad / maxClassLoad >= 0.9 ? 'bg-red-500' :
                        currentClassLoad / maxClassLoad >= 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${(currentClassLoad / maxClassLoad) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {currentClassLoad}/{maxClassLoad}
                  </span>
                </div>
              </div>
              <div className="mb-4">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('qualifications')}
                </h3>
                <div>
                  {qualifications.slice(0, 3).map((qualification, index) => (
                    <p key={index} className="text-sm text-gray-900 mb-1">{qualification}</p>
                  ))}
                  {qualifications.length > 3 && (
                    <p className="text-xs text-gray-500">+{qualifications.length - 3} {t('more')}</p>
                  )}
                </div>
              </div>
              <div className="mb-4">
                <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('securityClearance')}
                </h3>
                <div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${securityClearance === SecurityClearance.LOW && 'bg-green-100 text-green-800'}
                    ${securityClearance === SecurityClearance.MEDIUM && 'bg-yellow-100 text-yellow-800'}
                    ${securityClearance === SecurityClearance.HIGH && 'bg-red-100 text-red-800'}
                  `}>
                    {securityClearance === SecurityClearance.LOW && t('securityClearanceLow')}
                    {securityClearance === SecurityClearance.MEDIUM && t('securityClearanceMedium')}
                    {securityClearance === SecurityClearance.HIGH && t('securityClearanceHigh')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        
        <div className="p-6">
          {activeTab === 'details' && (
            <TeacherDetailsTab teacherId={id as string} teacher={data.data} />
          )}
          
          {activeTab === 'schedule' && (
            <TeacherScheduleTab teacherId={id as string} name={`${user.profile.firstName} ${user.profile.lastName}`} />
          )}
          
          {activeTab === 'facilities' && (
            <TeacherFacilitiesTab teacherId={id as string} facilities={facilities} />
          )}
          
          {activeTab === 'performance' && (
            <TeacherPerformanceTab 
              teacherId={id as string} 
              name={`${user.profile.firstName} ${user.profile.lastName}`} 
              specializations={specializations}
            />
          )}
        </div>
      </div>
      
      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        title={t('deleteTeacher')}
        content={
          <p className="text-sm text-gray-500">
            {t('deleteTeacherConfirmation', { name: `${user.profile.firstName} ${user.profile.lastName}` })}
          </p>
        }
        footer={
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              onClick={() => setIsDeleteModalOpen(false)}
            >
              {t('cancel')}
            </button>
            <button
              type="button"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
              onClick={handleDelete}
              disabled={isDeleting}
            >
              {isDeleting ? t('deleting') : t('delete')}
            </button>
          </div>
        }
      />
    </div>
  );
};

export default TeacherProfile; 