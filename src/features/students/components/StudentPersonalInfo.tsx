import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Student } from '../../../services/api/studentApi';

interface StudentPersonalInfoProps {
  student: Student;
}

const StudentPersonalInfo: React.FC<StudentPersonalInfoProps> = ({ student }) => {
  const { t } = useTranslation();
  
  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-3">
        <h3 className="text-lg font-medium text-gray-900">
          {t('personalInformation')}
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          {t('personalInformationDescription')}
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Basic Information */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h4 className="text-md font-medium text-gray-900">
              {t('basicInformation')}
            </h4>
          </div>
          
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  {t('firstName')}
                </label>
                <div className="mt-1 text-sm text-gray-900">
                  {student.user.profile.firstName}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-500">
                  {t('lastName')}
                </label>
                <div className="mt-1 text-sm text-gray-900">
                  {student.user.profile.lastName}
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('email')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {student.user.email}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('gender')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {t(student.user.profile.gender.toLowerCase())}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('language')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {t(student.user.preferredLanguage.toLowerCase())}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('status')}
              </label>
              <div className="mt-1">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  student.user.isActive 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {student.user.isActive ? t('active') : t('inactive')}
                </span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact Information */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h4 className="text-md font-medium text-gray-900">
              {t('contactInformation')}
            </h4>
          </div>
          
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('phone')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {student.user.profile.phone || t('notProvided')}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('address')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {student.user.profile.address || t('notProvided')}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('emergencyContact')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {student.inmateInfo.emergencyContact || t('notProvided')}
              </div>
            </div>
          </div>
        </div>
        
        {/* Student Registration */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h4 className="text-md font-medium text-gray-900">
              {t('registrationInformation')}
            </h4>
          </div>
          
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('registrationID')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {student.registrationId}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('enrollmentDate')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {new Date(student.enrollmentDate).toLocaleDateString()}
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-500">
                {t('currentSemester')}
              </label>
              <div className="mt-1 text-sm text-gray-900">
                {student.currentSemester}
              </div>
            </div>
          </div>
        </div>
        
        {/* Photo Information */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <h4 className="text-md font-medium text-gray-900">
              {t('photoInformation')}
            </h4>
          </div>
          
          <div className="p-4 space-y-4">
            <div className="flex justify-center">
              {student.user.profile.photoUrl ? (
                <img 
                  src={student.user.profile.photoUrl} 
                  alt={`${student.user.profile.firstName} ${student.user.profile.lastName}`}
                  className="h-48 w-48 object-cover rounded-md border border-gray-200" 
                />
              ) : (
                <div className="h-48 w-48 bg-gray-200 flex items-center justify-center rounded-md border border-gray-300">
                  <span className="text-gray-500 text-sm">{t('noPhotoAvailable')}</span>
                </div>
              )}
            </div>
            
            <div className="flex justify-center">
              <button 
                type="button"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-[#1a237e] hover:bg-[#0d1860] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#1a237e]"
              >
                {t('printStudentID')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPersonalInfo; 