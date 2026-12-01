import * as React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Teacher, SecurityClearance } from '../../../types/teacher';

interface TeacherCardProps {
  teacher: Teacher;
}

const TeacherCard: React.FC<TeacherCardProps> = ({ teacher }) => {
  const { t } = useTranslation();
  
  // Function to get security clearance badge color
  const getSecurityBadgeColor = (clearance: SecurityClearance) => {
    switch (clearance) {
      case SecurityClearance.LOW:
        return 'bg-green-100 text-green-800';
      case SecurityClearance.MEDIUM:
        return 'bg-yellow-100 text-yellow-800';
      case SecurityClearance.HIGH:
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Function to get class load badge color
  const getClassLoadBadgeColor = (current: number, max: number) => {
    const loadPercentage = (current / max) * 100;
    if (loadPercentage >= 90) {
      return 'bg-red-100 text-red-800';
    } else if (loadPercentage >= 70) {
      return 'bg-yellow-100 text-yellow-800';
    } else {
      return 'bg-green-100 text-green-800';
    }
  };
  
  // Function to translate security clearance
  const getSecurityClearanceTranslation = (clearance: SecurityClearance) => {
    switch (clearance) {
      case SecurityClearance.LOW:
        return t('securityClearanceLow');
      case SecurityClearance.MEDIUM:
        return t('securityClearanceMedium');
      case SecurityClearance.HIGH:
        return t('securityClearanceHigh');
      default:
        return clearance;
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="p-4">
        <div className="flex items-center mb-4">
          <div className="mr-4">
            {teacher.user.profile.photoUrl ? (
              <img 
                src={teacher.user.profile.photoUrl} 
                alt={`${teacher.user.profile.firstName} ${teacher.user.profile.lastName}`}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-xl border-2 border-gray-200">
                {teacher.user.profile.firstName[0]}{teacher.user.profile.lastName[0]}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{teacher.user.profile.firstName} {teacher.user.profile.lastName}</h3>
            <p className="text-sm text-gray-600">{teacher.employeeId}</p>
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex justify-between items-baseline">
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{t('specializations')}</h4>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSecurityBadgeColor(teacher.securityClearance)}`}>
              {getSecurityClearanceTranslation(teacher.securityClearance)}
            </span>
          </div>
          <div className="space-y-1">
            {teacher.specializations.map((specialization, index) => (
              <span key={index} className="inline-block mr-2 mb-1 px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-md">
                {specialization}
              </span>
            )).slice(0, 3)}
            {teacher.specializations.length > 3 && (
              <span className="text-xs text-gray-500">+{teacher.specializations.length - 3} {t('more')}</span>
            )}
          </div>
        </div>
        
        <div className="mb-4">
          <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{t('courseLoad')}</h4>
          <div className="flex items-center space-x-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2.5">
              <div 
                className={`h-2.5 rounded-full ${
                  teacher.currentClassLoad / teacher.maxClassLoad >= 0.9 ? 'bg-red-500' :
                  teacher.currentClassLoad / teacher.maxClassLoad >= 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                style={{ width: `${(teacher.currentClassLoad / teacher.maxClassLoad) * 100}%` }}
              ></div>
            </div>
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
              getClassLoadBadgeColor(teacher.currentClassLoad, teacher.maxClassLoad)
            }`}>
              {teacher.currentClassLoad}/{teacher.maxClassLoad}
            </span>
          </div>
        </div>
        
        {teacher.facilities.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{t('assignedFacilities')}</h4>
            <div className="space-y-1">
              {teacher.facilities.map((facility) => (
                <p key={facility.id} className="text-sm text-gray-700 truncate">
                  {facility.name}
                </p>
              )).slice(0, 2)}
              {teacher.facilities.length > 2 && (
                <p className="text-xs text-gray-500">+{teacher.facilities.length - 2} {t('more')}</p>
              )}
            </div>
          </div>
        )}
        
        <div className="flex justify-between pt-3 border-t border-gray-200">
          <Link
            to={`/teachers/${teacher.id}`}
            className="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            {t('viewDetails')}
          </Link>
          <Link
            to={`/teachers/${teacher.id}/schedule`}
            className="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            {t('viewSchedule')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TeacherCard; 