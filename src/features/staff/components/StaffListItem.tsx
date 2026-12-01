import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Staff, StaffRole, Department } from '../../../types/staff';
import { SecurityClearance } from '../../../types/teacher';

interface StaffListItemProps {
  staff: Staff;
}

const StaffListItem: React.FC<StaffListItemProps> = ({ staff }) => {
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
  
  // Function to translate department
  const getDepartmentTranslation = (department: Department) => {
    switch (department) {
      case Department.EDUCATION:
        return t('departmentEducation');
      case Department.ADMINISTRATION:
        return t('departmentAdministration');
      case Department.SECURITY:
        return t('departmentSecurity');
      case Department.TECHNOLOGY:
        return t('departmentTechnology');
      case Department.OPERATIONS:
        return t('departmentOperations');
      default:
        return department;
    }
  };
  
  return (
    <tr>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            {staff.user.profile.photoUrl ? (
              <img 
                className="h-10 w-10 rounded-full object-cover" 
                src={staff.user.profile.photoUrl} 
                alt={`${staff.user.profile.firstName} ${staff.user.profile.lastName}`} 
              />
            ) : (
              <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold">
                {staff.user.profile.firstName[0]}{staff.user.profile.lastName[0]}
              </div>
            )}
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900">
              {staff.user.profile.firstName} {staff.user.profile.lastName}
            </div>
            <div className="text-sm text-gray-500">
              {staff.employeeId}
            </div>
            <div className="text-sm text-gray-500">
              {staff.user.email}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">{getDepartmentTranslation(staff.department)}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="text-sm text-gray-900">{staff.position}</div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getSecurityBadgeColor(staff.securityClearance)}`}>
          {getSecurityClearanceTranslation(staff.securityClearance)}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
        <div className="flex justify-end space-x-2">
          <Link 
            to={`/staff/${staff.id}`} 
            className="text-primary-600 hover:text-primary-900"
          >
            {t('view')}
          </Link>
          <Link 
            to={`/staff/${staff.id}/edit`} 
            className="text-gray-600 hover:text-gray-900"
          >
            {t('edit')}
          </Link>
        </div>
      </td>
    </tr>
  );
};

export default StaffListItem; 