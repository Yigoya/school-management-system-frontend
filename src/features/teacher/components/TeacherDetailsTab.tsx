import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Teacher, SecurityClearance } from '../../../types/teacher';
import { format } from 'date-fns';

interface TeacherDetailsTabProps {
  teacherId: string;
  teacher: Teacher;
}

const TeacherDetailsTab: React.FC<TeacherDetailsTabProps> = ({ teacherId, teacher }) => {
  const { t } = useTranslation();
  
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMMM d, yyyy');
    } catch (error) {
      return dateString;
    }
  };
  
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">{t('personalInformation')}</h3>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('fullName')}
                </h4>
                <p className="text-sm text-gray-900">
                  {teacher.user.profile.firstName} {teacher.user.profile.lastName}
                </p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('email')}
                </h4>
                <p className="text-sm text-gray-900">{teacher.user.email}</p>
              </div>
              
              {teacher.user.profile.phone && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                    {t('contact.phone')}
                  </h4>
                  <p className="text-sm text-gray-900">{teacher.user.profile.phone}</p>
                </div>
              )}
              
              {teacher.user.profile.address && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                    {t('address')}
                  </h4>
                  <div className="text-sm text-gray-900">
                    <p>{teacher.user.profile.address.street}</p>
                    <p>
                      {teacher.user.profile.address.city}, {teacher.user.profile.address.state} {teacher.user.profile.address.zipCode}
                    </p>
                    <p>{teacher.user.profile.address.country}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <h3 className="text-lg font-medium text-gray-900 mb-4">{t('employmentDetails')}</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('employeeId')}
                </h4>
                <p className="text-sm text-gray-900">{teacher.employeeId}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('startDate')}
                </h4>
                <p className="text-sm text-gray-900">{formatDate(teacher.startDate)}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('courseLoad')}
                </h4>
                <div className="flex items-center space-x-2">
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className={`h-2.5 rounded-full ${
                        teacher.currentClassLoad / teacher.maxClassLoad >= 0.9 ? 'bg-red-500' :
                        teacher.currentClassLoad / teacher.maxClassLoad >= 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${(teacher.currentClassLoad / teacher.maxClassLoad) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-700">
                    {teacher.currentClassLoad}/{teacher.maxClassLoad}
                  </span>
                </div>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('systemInfo')}
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-900">
                  <div>
                    <span className="text-gray-500">{t('created')}:</span> {formatDate(teacher.createdAt)}
                  </div>
                  <div>
                    <span className="text-gray-500">{t('updated')}:</span> {formatDate(teacher.updatedAt)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-lg font-medium text-gray-900 mb-4">{t('professionalDetails')}</h3>
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('qualifications')}
                </h4>
                <div className="space-y-1">
                  {teacher.qualifications.map((qualification, index) => (
                    <p key={index} className="text-sm text-gray-900">{qualification}</p>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('specializations')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {teacher.specializations.map((specialization, index) => (
                    <span 
                      key={index} 
                      className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-100 text-blue-800"
                    >
                      {specialization}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('securityClearance')}
                </h4>
                <div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${teacher.securityClearance === SecurityClearance.LOW && 'bg-green-100 text-green-800'}
                    ${teacher.securityClearance === SecurityClearance.MEDIUM && 'bg-yellow-100 text-yellow-800'}
                    ${teacher.securityClearance === SecurityClearance.HIGH && 'bg-red-100 text-red-800'}
                  `}>
                    {teacher.securityClearance === SecurityClearance.LOW && t('securityClearanceLow')}
                    {teacher.securityClearance === SecurityClearance.MEDIUM && t('securityClearanceMedium')}
                    {teacher.securityClearance === SecurityClearance.HIGH && t('securityClearanceHigh')}
                  </span>
                </div>
              </div>
            </div>
          </div>
          
          <h3 className="text-lg font-medium text-gray-900 mb-4">{t('teachingNotes')}</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 gap-4">
              {teacher.notes ? (
                <div className="text-sm text-gray-900 whitespace-pre-line">
                  {teacher.notes}
                </div>
              ) : (
                <div className="text-sm text-gray-500 italic">
                  {t('noTeachingNotes')}
                </div>
              )}
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('activeCourses')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {teacher.activeCourses ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {teacher.activeCourses}
                    </span>
                  ) : (
                    <span className="text-sm text-gray-500 italic">
                      {t('noActiveCourses')}
                    </span>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('facilityAccess')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {teacher.facilities.length > 0 ? (
                    teacher.facilities.map((facility, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {facility.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500 italic">
                      {t('noFacilitiesAssigned')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDetailsTab; 