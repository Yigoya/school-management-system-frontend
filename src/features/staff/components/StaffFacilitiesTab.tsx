import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Spinner from '../../../components/ui/Spinner';
import ErrorAlert from '../../../components/ui/ErrorAlert';

interface Facility {
  id: string;
  name: string;
  location?: string;
}

interface StaffFacilitiesTabProps {
  staffId: string;
  facilities: Facility[];
}

const StaffFacilitiesTab: React.FC<StaffFacilitiesTabProps> = ({ staffId, facilities }) => {
  const { t } = useTranslation();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  // Mock available facilities for demonstration
  const [availableFacilities, setAvailableFacilities] = useState<Facility[]>([
    { id: 'fac-12345', name: 'Federal Correctional Institution - West' },
    { id: 'fac-67890', name: 'Federal Correctional Institution - East' },
    { id: 'fac-24680', name: 'Metropolitan Detention Center - North' },
    { id: 'fac-13579', name: 'Federal Prison Camp - South' },
  ]);
  
  const [selectedFacilityIds, setSelectedFacilityIds] = useState<string[]>(
    facilities.map(facility => facility.id)
  );
  
  // Filter out already assigned facilities
  const unassignedFacilities = availableFacilities.filter(
    facility => !facilities.some(assigned => assigned.id === facility.id)
  );
  
  const handleFacilityChange = (facilityId: string) => {
    if (selectedFacilityIds.includes(facilityId)) {
      setSelectedFacilityIds(selectedFacilityIds.filter(id => id !== facilityId));
    } else {
      setSelectedFacilityIds([...selectedFacilityIds, facilityId]);
    }
  };
  
  const handleSaveFacilities = async () => {
    setIsLoading(true);
    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      setIsLoading(false);
      // Success handling would go here in a real implementation
    } catch (err) {
      setError(err as Error);
      setIsLoading(false);
    }
  };
  
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-2">{t('assignedFacilities')}</h3>
        <p className="text-sm text-gray-500 mb-4">
          {t('selectFacilitiesToAssign')}
        </p>
        
        {error && (
          <ErrorAlert 
            message={t('errorAssigningFacilities')} 
            onRetry={() => setError(null)}
          />
        )}
        
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          {facilities.length === 0 ? (
            <p className="text-sm text-gray-500 italic">{t('noFacilitiesAssigned')}</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {facilities.map((facility) => (
                <li key={facility.id} className="py-3 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{facility.name}</p>
                    {facility.location && (
                      <p className="text-xs text-gray-500">{facility.location}</p>
                    )}
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      checked={selectedFacilityIds.includes(facility.id)}
                      onChange={() => handleFacilityChange(facility.id)}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        
        <h3 className="text-lg font-medium text-gray-900 mb-2">{t('availableFacilities')}</h3>
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          {unassignedFacilities.length === 0 ? (
            <p className="text-sm text-gray-500 italic">{t('noMoreFacilitiesAvailable')}</p>
          ) : (
            <ul className="divide-y divide-gray-200">
              {unassignedFacilities.map((facility) => (
                <li key={facility.id} className="py-3 flex justify-between items-center">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{facility.name}</p>
                    {facility.location && (
                      <p className="text-xs text-gray-500">{facility.location}</p>
                    )}
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                      checked={selectedFacilityIds.includes(facility.id)}
                      onChange={() => handleFacilityChange(facility.id)}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        
        <div className="flex justify-end">
          <button
            onClick={handleSaveFacilities}
            disabled={isLoading}
            className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <span className="flex items-center">
                <Spinner size="sm" className="mr-2" />
                {t('saving')}
              </span>
            ) : (
              t('saveFacilityAssignments')
            )}
          </button>
        </div>
      </div>
      
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{t('staffFacilityGuidelines')}</h3>
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">{t('staffFacilityInformation')}</h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>{t('staffFacilityDescription')}</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>{t('staffMustHaveValidClearance')}</li>
                  <li>{t('scheduleBasedOnFacilityAssignment')}</li>
                  <li>{t('checkInWithSupervisorBeforeFirstShift')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffFacilitiesTab; 