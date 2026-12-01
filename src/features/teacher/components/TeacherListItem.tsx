import * as React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Teacher, SecurityClearance } from '../../../types/teacher';

interface TeacherListItemProps {
  teacher: Teacher;
}

const TeacherListItem: React.FC<TeacherListItemProps> = ({ teacher }) => {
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
    <tr>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            {teacher.user.profile.photoUrl ? (
              <img 
                className="h-10 w-10 rounded-full object-cover" 
                src={teacher.user.profile.photoUrl} 
                alt={`${teacher.user.profile.firstName} ${teacher.user.profile.lastName}`} 
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold">
                {teacher.user.profile.firstName[0]}{teacher.user.profile.lastName[0]}
              </div>
            )}
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {teacher.user.profile.firstName} {teacher.user.profile.lastName}
            </div>
            <div className="text-sm text-gray-500">
              {teacher.employeeId}
            </div>
            <div className="text-sm text-gray-500">
              {teacher.user.email}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">
          {teacher.specializations.slice(0, 2).join(', ')}
          {teacher.specializations.length > 2 && 
            <span className="text-xs text-gray-500 ml-1">+{teacher.specializations.length - 2} {t('more')}</span>
          }
        </div>
        <div className="text-xs text-gray-500 mt-1">
          {teacher.qualifications.slice(0, 1).join(', ')}
          {teacher.qualifications.length > 1 && 
            <span className="text-xs text-gray-500 ml-1">+{teacher.qualifications.length - 1} {t('more')}</span>
          }
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">
          {teacher.currentClassLoad}/{teacher.maxClassLoad}
        </div>
        <div className="w-24 bg-gray-200 rounded-full h-2 mt-1">
          <div 
            className={`h-2 rounded-full ${
              teacher.currentClassLoad / teacher.maxClassLoad >= 0.9 ? 'bg-red-500' :
              teacher.currentClassLoad / teacher.maxClassLoad >= 0.7 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
            style={{ width: `${(teacher.currentClassLoad / teacher.maxClassLoad) * 100}%` }}
          ></div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getSecurityBadgeColor(teacher.securityClearance)}`}>
          {getSecurityClearanceTranslation(teacher.securityClearance)}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <div className="flex justify-end space-x-2">
          <Link 
            to={`/teachers/${teacher.id}`} 
            className="text-primary-600 hover:text-primary-900"
          >
            {t('view')}
          </Link>
          <Link 
            to={`/teachers/${teacher.id}/schedule`} 
            className="text-blue-600 hover:text-blue-900"
          >
            {t('schedule')}
          </Link>
          <Link 
            to={`/teachers/${teacher.id}/edit`} 
            className="text-gray-600 hover:text-gray-900"
          >
            {t('edit')}
          </Link>
        </div>
      </td>
    </tr>
  );
};

export default TeacherListItem; 