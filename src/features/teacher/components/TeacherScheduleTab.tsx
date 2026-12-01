import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetTeacherScheduleQuery } from '../../../services/api/teacherApi';
import { format } from 'date-fns';
import { SecurityClearance } from '../../../types/teacher';

// UI Components
import Spinner from '../../../components/ui/Spinner';
import ErrorAlert from '../../../components/ui/ErrorAlert';

interface TeacherScheduleTabProps {
  teacherId: string;
  name: string;
}

const TeacherScheduleTab: React.FC<TeacherScheduleTabProps> = ({ teacherId, name }) => {
  const { t } = useTranslation();
  const [dateRange, setDateRange] = useState({
    startDate: format(new Date(), 'yyyy-MM-dd'),
    endDate: format(new Date(new Date().setDate(new Date().getDate() + 7)), 'yyyy-MM-dd'),
  });
  
  const { data, error, isLoading, refetch } = useGetTeacherScheduleQuery({
    id: teacherId,
    startDate: dateRange.startDate,
    endDate: dateRange.endDate,
  });
  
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
  
  const formatTimeSlot = (startTime: string, endTime: string) => {
    try {
      const start = new Date(startTime);
      const end = new Date(endTime);
      return `${format(start, 'h:mm a')} - ${format(end, 'h:mm a')}`;
    } catch (error) {
      return 'Invalid time';
    }
  };
  
  const handleDateRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDateRange(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSearchSchedule = () => {
    refetch();
  };
  
  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <Spinner size="lg" />
      </div>
    );
  }
  
  if (error) {
    return (
      <ErrorAlert 
        message={t('errorLoadingSchedule')} 
        onRetry={refetch}
      />
    );
  }
  
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{t('teacherSchedule')}</h3>
        
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-1">
                {t('startDate')}
              </label>
              <input
                type="date"
                id="startDate"
                name="startDate"
                value={dateRange.startDate}
                onChange={handleDateRangeChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            
            <div>
              <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-1">
                {t('endDate')}
              </label>
              <input
                type="date"
                id="endDate"
                name="endDate"
                value={dateRange.endDate}
                onChange={handleDateRangeChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
            
            <div className="flex items-end">
              <button
                onClick={handleSearchSchedule}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                {t('updateSchedule')}
              </button>
            </div>
          </div>
        </div>
        
        {data && data.data && (
          <div className="space-y-6">
            {data.data.schedule.length === 0 ? (
              <div className="bg-yellow-50 border border-yellow-100 rounded-lg p-4 text-center">
                <p className="text-yellow-800">
                  {t('noScheduledClassesForPeriod')}
                </p>
              </div>
            ) : (
              data.data.schedule.map((day, index) => (
                <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                    <h4 className="text-base font-medium text-gray-900">
                      {day.dayOfWeek} - {format(new Date(day.date), 'MMMM d, yyyy')}
                    </h4>
                  </div>
                  
                  {day.slots.length === 0 ? (
                    <div className="p-4 text-center text-gray-500 text-sm italic">
                      {t('noClassesScheduled')}
                    </div>
                  ) : (
                    <div className="p-4">
                      <div className="space-y-3">
                        {day.slots.map((slot, slotIndex) => (
                          <div 
                            key={slotIndex} 
                            className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between"
                          >
                            <div>
                              <div className="flex items-center mb-2">
                                <span className="text-sm font-medium text-gray-900 mr-2">
                                  {formatTimeSlot(slot.startTime, slot.endTime)}
                                </span>
                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getSecurityBadgeColor(slot.securityLevel)}`}>
                                  {t(`securityClearance${slot.securityLevel}`)}
                                </span>
                              </div>
                              <p className="text-base font-medium text-gray-900">
                                {slot.course.name.en || Object.values(slot.course.name)[0]} ({slot.course.code})
                              </p>
                              <p className="text-sm text-gray-600">
                                {slot.room ? `${t('room')}: ${slot.room}` : t('roomNotAssigned')}
                              </p>
                            </div>
                            <div className="mt-2 md:mt-0">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-100 text-blue-800">
                                {slot.facilityId ? t('facilityAssigned') : t('facilityNotAssigned')}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
      
      <div className="border-t border-gray-200 pt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{t('scheduleInformation')}</h3>
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">{t('scheduleGuidelines')}</h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>{t('scheduleInformationDescription')}</p>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>{t('arriveEarly')}</li>
                  <li>{t('checkSecurityClearance')}</li>
                  <li>{t('coordinateWithFacilityStaff')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherScheduleTab; 