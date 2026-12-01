import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Staff, StaffRole, Department } from '../../../types/staff';
import { SecurityClearance } from '../../../types/teacher';

interface StaffCardProps {
  staff: Staff;
}

const StaffCard: React.FC<StaffCardProps> = ({ staff }) => {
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
  
  // Function to get role badge color
  const getRoleBadgeColor = (role: StaffRole) => {
    switch (role) {
      case StaffRole.ADMIN:
        return 'bg-purple-100 text-purple-800';
      case StaffRole.MANAGER:
        return 'bg-blue-100 text-blue-800';
      case StaffRole.COORDINATOR:
        return 'bg-indigo-100 text-indigo-800';
      case StaffRole.SPECIALIST:
        return 'bg-teal-100 text-teal-800';
      case StaffRole.ASSISTANT:
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Function to get department badge color
  const getDepartmentBadgeColor = (department: Department) => {
    switch (department) {
      case Department.EDUCATION:
        return 'bg-blue-100 text-blue-800';
      case Department.ADMINISTRATION:
        return 'bg-green-100 text-green-800';
      case Department.SECURITY:
        return 'bg-red-100 text-red-800';
      case Department.TECHNOLOGY:
        return 'bg-purple-100 text-purple-800';
      case Department.OPERATIONS:
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };
  
  // Function to translate role
  const getRoleTranslation = (role: StaffRole) => {
    switch (role) {
      case StaffRole.ADMIN:
        return t('roleAdmin');
      case StaffRole.MANAGER:
        return t('roleManager');
      case StaffRole.COORDINATOR:
        return t('roleCoordinator');
      case StaffRole.SPECIALIST:
        return t('roleSpecialist');
      case StaffRole.ASSISTANT:
        return t('roleAssistant');
      default:
        return role;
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
            {staff.user.profile.photoUrl ? (
              <img 
                src={staff.user.profile.photoUrl} 
                alt={`${staff.user.profile.firstName} ${staff.user.profile.lastName}`}
                className="w-16 h-16 rounded-full object-cover border-2 border-gray-200"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-xl border-2 border-gray-200">
                {staff.user.profile.firstName[0]}{staff.user.profile.lastName[0]}
              </div>
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{staff.user.profile.firstName} {staff.user.profile.lastName}</h3>
            <p className="text-sm text-gray-600">{staff.employeeId}</p>
          </div>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-gray-700 font-medium">{staff.position}</p>
          <div className="flex flex-wrap gap-1 mt-2">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeColor(staff.role)}`}>
              {getRoleTranslation(staff.role)}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDepartmentBadgeColor(staff.department)}`}>
              {getDepartmentTranslation(staff.department)}
            </span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSecurityBadgeColor(staff.securityClearance)}`}>
              {getSecurityClearanceTranslation(staff.securityClearance)}
            </span>
          </div>
        </div>
        
        {staff.facilities.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">{t('assignedFacilities')}</h4>
            <div className="space-y-1">
              {staff.facilities.map((facility) => (
                <p key={facility.id} className="text-sm text-gray-700 truncate">
                  {facility.name}
                </p>
              )).slice(0, 2)}
              {staff.facilities.length > 2 && (
                <p className="text-xs text-gray-500">+{staff.facilities.length - 2} {t('more')}</p>
              )}
            </div>
          </div>
        )}
        
        <div className="flex justify-between pt-3 border-t border-gray-200">
          <Link
            to={`/staff/${staff.id}`}
            className="text-sm font-medium text-primary-600 hover:text-primary-500"
          >
            {t('viewDetails')}
          </Link>
          <Link
            to={`/staff/${staff.id}/edit`}
            className="text-sm font-medium text-gray-600 hover:text-gray-500"
          >
            {t('edit')}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StaffCard; 