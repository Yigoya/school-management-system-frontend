import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Spinner from '../../../components/ui/Spinner';
import ErrorAlert from '../../../components/ui/ErrorAlert';

interface StaffPerformanceTabProps {
  staffId: string;
  name: string;
  department?: string;
}

const StaffPerformanceTab: React.FC<StaffPerformanceTabProps> = ({ staffId, name, department }) => {
  const { t } = useTranslation();
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: '',
  });
  
  // Mock data for demonstration
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  
  // Mock performance data
  const performanceData = {
    performanceMetrics: {
      tasksCompleted: 125,
      incidentsHandled: 18,
      facilitiesManaged: 3,
      reportsFiled: 42,
      responseRating: 92,
      accuracyRating: 87,
      attendanceRate: 98,
      safetyRating: 95,
    },
    departmentalPerformance: [
      {
        name: 'Security Operations',
        code: 'SEC-101',
        responseRating: 94,
        incidentResolution: 92,
        safetyRating: 96,
      },
      {
        name: 'Facility Maintenance',
        code: 'FAC-203',
        responseRating: 88,
        incidentResolution: 85,
        safetyRating: 90,
      },
      {
        name: 'Administrative Support',
        code: 'ADM-305',
        responseRating: 95,
        incidentResolution: 90,
        safetyRating: 98,
      },
    ],
  };
  
  const handleDateRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDateRange(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSearch = () => {
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };
  
  const getPerformanceColor = (value: number) => {
    if (value >= 90) return 'text-green-600';
    if (value >= 75) return 'text-yellow-600';
    return 'text-red-600';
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
        message={t('errorLoadingPerformance')} 
        onRetry={() => setError(null)}
      />
    );
  }
  
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{t('staffPerformanceMetrics')}</h3>
        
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
                onClick={handleSearch}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                {t('updateMetrics')}
              </button>
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h4 className="text-base font-medium text-gray-900">
                {t('performanceSummary')} - {name}
              </h4>
              {department && (
                <p className="text-sm text-gray-600">{department}</p>
              )}
            </div>
            
            <div className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <h5 className="text-xs font-medium text-blue-800 uppercase mb-1">
                    {t('tasksCompleted')}
                  </h5>
                  <p className="text-2xl font-bold text-blue-700">
                    {performanceData.performanceMetrics.tasksCompleted}
                  </p>
                </div>
                
                <div className="bg-green-50 p-3 rounded-lg">
                  <h5 className="text-xs font-medium text-green-800 uppercase mb-1">
                    {t('incidentsHandled')}
                  </h5>
                  <p className="text-2xl font-bold text-green-700">
                    {performanceData.performanceMetrics.incidentsHandled}
                  </p>
                </div>
                
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <h5 className="text-xs font-medium text-yellow-800 uppercase mb-1">
                    {t('facilitiesManaged')}
                  </h5>
                  <p className="text-2xl font-bold text-yellow-700">
                    {performanceData.performanceMetrics.facilitiesManaged}
                  </p>
                </div>
                
                <div className="bg-indigo-50 p-3 rounded-lg">
                  <h5 className="text-xs font-medium text-indigo-800 uppercase mb-1">
                    {t('reportsFiled')}
                  </h5>
                  <p className="text-2xl font-bold text-indigo-700">
                    {performanceData.performanceMetrics.reportsFiled}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="px-4 py-3 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">
                    {t('responseRating')}
                  </h5>
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                      <div 
                        className="h-2.5 rounded-full bg-blue-600" 
                        style={{ width: `${performanceData.performanceMetrics.responseRating}%` }}
                      ></div>
                    </div>
                    <span className={`text-sm font-medium ${getPerformanceColor(performanceData.performanceMetrics.responseRating)}`}>
                      {performanceData.performanceMetrics.responseRating}%
                    </span>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">
                    {t('accuracyRating')}
                  </h5>
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                      <div 
                        className="h-2.5 rounded-full bg-green-600" 
                        style={{ width: `${performanceData.performanceMetrics.accuracyRating}%` }}
                      ></div>
                    </div>
                    <span className={`text-sm font-medium ${getPerformanceColor(performanceData.performanceMetrics.accuracyRating)}`}>
                      {performanceData.performanceMetrics.accuracyRating}%
                    </span>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">
                    {t('attendanceRate')}
                  </h5>
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                      <div 
                        className="h-2.5 rounded-full bg-purple-600" 
                        style={{ width: `${performanceData.performanceMetrics.attendanceRate}%` }}
                      ></div>
                    </div>
                    <span className={`text-sm font-medium ${getPerformanceColor(performanceData.performanceMetrics.attendanceRate)}`}>
                      {performanceData.performanceMetrics.attendanceRate}%
                    </span>
                  </div>
                </div>
                
                <div>
                  <h5 className="text-sm font-medium text-gray-700 mb-2">
                    {t('safetyRating')}
                  </h5>
                  <div className="flex items-center">
                    <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                      <div 
                        className="h-2.5 rounded-full bg-red-600" 
                        style={{ width: `${performanceData.performanceMetrics.safetyRating}%` }}
                      ></div>
                    </div>
                    <span className={`text-sm font-medium ${getPerformanceColor(performanceData.performanceMetrics.safetyRating)}`}>
                      {performanceData.performanceMetrics.safetyRating}%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h4 className="text-base font-medium text-gray-900">
                {t('departmentalPerformance')}
              </h4>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('department')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('responseRating')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('incidentResolution')}
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      {t('safetyRating')}
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {performanceData.departmentalPerformance.map((dept, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {dept.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {dept.code}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${dept.responseRating >= 90 ? 'bg-green-500' : dept.responseRating >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${dept.responseRating}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm font-medium ${getPerformanceColor(dept.responseRating)}`}>
                            {dept.responseRating}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${dept.incidentResolution >= 90 ? 'bg-green-500' : dept.incidentResolution >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${dept.incidentResolution}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm font-medium ${getPerformanceColor(dept.incidentResolution)}`}>
                            {dept.incidentResolution}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${dept.safetyRating >= 90 ? 'bg-green-500' : dept.safetyRating >= 75 ? 'bg-yellow-500' : 'bg-red-500'}`}
                              style={{ width: `${dept.safetyRating}%` }}
                            ></div>
                          </div>
                          <span className={`text-sm font-medium ${getPerformanceColor(dept.safetyRating)}`}>
                            {dept.safetyRating}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffPerformanceTab; 