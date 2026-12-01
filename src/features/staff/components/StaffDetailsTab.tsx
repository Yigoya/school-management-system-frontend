import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { format } from 'date-fns';

interface StaffDetailsTabProps {
  staffId: string;
  staff: any; // Using any for simplicity, would be a Staff type in a real app
}

const StaffDetailsTab: React.FC<StaffDetailsTabProps> = ({ staffId, staff }) => {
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
                  {staff.user.profile.firstName} {staff.user.profile.lastName}
                </p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('email')}
                </h4>
                <p className="text-sm text-gray-900">{staff.user.email}</p>
              </div>
              
              {staff.user.profile.phone && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                    {t('contact.phone')}
                  </h4>
                  <p className="text-sm text-gray-900">{staff.user.profile.phone}</p>
                </div>
              )}
              
              {staff.user.profile.address && (
                <div>
                  <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                    {t('address')}
                  </h4>
                  <div className="text-sm text-gray-900">
                    <p>{staff.user.profile.address.street}</p>
                    <p>
                      {staff.user.profile.address.city}, {staff.user.profile.address.state} {staff.user.profile.address.zipCode}
                    </p>
                    <p>{staff.user.profile.address.country}</p>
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
                <p className="text-sm text-gray-900">{staff.employeeId}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('startDate')}
                </h4>
                <p className="text-sm text-gray-900">{formatDate(staff.startDate)}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('shift')}
                </h4>
                <p className="text-sm text-gray-900">{staff.shift || t('notAssigned')}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('systemInfo')}
                </h4>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-900">
                  <div>
                    <span className="text-gray-500">{t('created')}:</span> {formatDate(staff.createdAt)}
                  </div>
                  <div>
                    <span className="text-gray-500">{t('updated')}:</span> {formatDate(staff.updatedAt)}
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
                  {t('department')}
                </h4>
                <p className="text-sm text-gray-900">{staff.department}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('position')}
                </h4>
                <p className="text-sm text-gray-900">{staff.position}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('supervisor')}
                </h4>
                <p className="text-sm text-gray-900">{staff.supervisor || t('none')}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('certifications')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {staff.certifications && staff.certifications.length > 0 ? (
                    staff.certifications.map((certification: string, index: number) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {certification}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500 italic">{t('noCertifications')}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <h3 className="text-lg font-medium text-gray-900 mb-4">{t('securityInformation')}</h3>
          <div className="bg-gray-50 rounded-lg p-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('securityClearance')}
                </h4>
                <p className="text-sm text-gray-900">{staff.securityClearance}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('badgeId')}
                </h4>
                <p className="text-sm text-gray-900">{staff.badgeId}</p>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('accessAreas')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {staff.accessAreas && staff.accessAreas.length > 0 ? (
                    staff.accessAreas.map((area: string, index: number) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {area}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500 italic">{t('noAccessAreas')}</span>
                  )}
                </div>
              </div>
              
              <div>
                <h4 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">
                  {t('facilityAccess')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {staff.facilities && staff.facilities.length > 0 ? (
                    staff.facilities.map((facility: any, index: number) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
                      >
                        {facility.name}
                      </span>
                    ))
                  ) : (
                    <span className="text-sm text-gray-500 italic">{t('noFacilitiesAssigned')}</span>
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

export default StaffDetailsTab; 