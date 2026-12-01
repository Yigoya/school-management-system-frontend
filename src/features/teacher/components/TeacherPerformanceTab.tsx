import * as React from 'react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetTeacherMetricsQuery } from '../../../services/api/teacherApi';

// UI Components
import Spinner from '../../../components/ui/Spinner';
import ErrorAlert from '../../../components/ui/ErrorAlert';

interface TeacherPerformanceTabProps {
  teacherId: string;
  name: string;
  specializations: string[];
}

const TeacherPerformanceTab: React.FC<TeacherPerformanceTabProps> = ({ teacherId, name, specializations }) => {
  const { t } = useTranslation();
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: '',
  });
  
  const { data, error, isLoading, refetch } = useGetTeacherMetricsQuery({
    id: teacherId,
    startDate: dateRange.startDate || undefined,
    endDate: dateRange.endDate || undefined,
  });
  
  const handleDateRangeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setDateRange(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSearchMetrics = () => {
    refetch();
  };
  
  const getPerformanceColor = (value: number, type: 'percentage' | 'incidents') => {
    if (type === 'percentage') {
      if (value >= 85) return 'text-green-600';
      if (value >= 70) return 'text-yellow-600';
      return 'text-red-600';
    } else {
      if (value <= 1) return 'text-green-600';
      if (value <= 3) return 'text-yellow-600';
      return 'text-red-600';
    }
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
        onRetry={refetch}
      />
    );
  }
  
  return (
    <div>
      <div className="mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">{t('teacherPerformanceMetrics')}</h3>
        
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
                onClick={handleSearchMetrics}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
              >
                {t('updateMetrics')}
              </button>
            </div>
          </div>
        </div>
        
        {data && data.data && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                <h4 className="text-base font-medium text-gray-900">
                  {t('performanceSummary')}
                </h4>
              </div>
              
              <div className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <h5 className="text-xs font-medium text-blue-800 uppercase mb-1">
                      {t('coursesCompleted')}
                    </h5>
                    <p className="text-2xl font-bold text-blue-700">
                      {data.data.performanceMetrics.coursesCompleted}
                    </p>
                  </div>
                  
                  <div className="bg-green-50 p-3 rounded-lg">
                    <h5 className="text-xs font-medium text-green-800 uppercase mb-1">
                      {t('studentsInstructed')}
                    </h5>
                    <p className="text-2xl font-bold text-green-700">
                      {data.data.performanceMetrics.studentsInstructed}
                    </p>
                  </div>
                  
                  <div className="bg-yellow-50 p-3 rounded-lg">
                    <h5 className="text-xs font-medium text-yellow-800 uppercase mb-1">
                      {t('materialsCreated')}
                    </h5>
                    <p className="text-2xl font-bold text-yellow-700">
                      {data.data.performanceMetrics.materialsCreated}
                    </p>
                  </div>
                  
                  <div className="bg-red-50 p-3 rounded-lg">
                    <h5 className="text-xs font-medium text-red-800 uppercase mb-1">
                      {t('incidentsReported')}
                    </h5>
                    <p className={`text-2xl font-bold ${getPerformanceColor(data.data.performanceMetrics.incidentsReported, 'incidents')}`}>
                      {data.data.performanceMetrics.incidentsReported}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="px-4 py-3 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">
                      {t('completionRate')}
                    </h5>
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                        <div 
                          className="h-2.5 rounded-full bg-blue-600" 
                          style={{ width: `${data.data.performanceMetrics.averageCompletionRate}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${getPerformanceColor(data.data.performanceMetrics.averageCompletionRate, 'percentage')}`}>
                        {data.data.performanceMetrics.averageCompletionRate}%
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">
                      {t('studentScores')}
                    </h5>
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                        <div 
                          className="h-2.5 rounded-full bg-green-600" 
                          style={{ width: `${data.data.performanceMetrics.averageStudentScore}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${getPerformanceColor(data.data.performanceMetrics.averageStudentScore, 'percentage')}`}>
                        {data.data.performanceMetrics.averageStudentScore}%
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-sm font-medium text-gray-700 mb-2">
                      {t('satisfactionRate')}
                    </h5>
                    <div className="flex items-center">
                      <div className="w-full bg-gray-200 rounded-full h-2.5 mr-2">
                        <div 
                          className="h-2.5 rounded-full bg-yellow-500" 
                          style={{ width: `${data.data.performanceMetrics.studentSatisfactionRate}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${getPerformanceColor(data.data.performanceMetrics.studentSatisfactionRate, 'percentage')}`}>
                        {data.data.performanceMetrics.studentSatisfactionRate}%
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
                          style={{ width: `${data.data.performanceMetrics.attendanceRate}%` }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${getPerformanceColor(data.data.performanceMetrics.attendanceRate, 'percentage')}`}>
                        {data.data.performanceMetrics.attendanceRate}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
                <h4 className="text-base font-medium text-gray-900">
                  {t('coursePerformance')}
                </h4>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('course')}
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('completionRate')}
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('averageScore')}
                      </th>
                      <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        {t('satisfactionRate')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {data.data.coursePerformance.map((course, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {course.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {course.code}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${course.completionRate >= 85 ? 'bg-green-500' : course.completionRate >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                style={{ width: `${course.completionRate}%` }}
                              ></div>
                            </div>
                            <span className={`text-sm font-medium ${getPerformanceColor(course.completionRate, 'percentage')}`}>
                              {course.completionRate}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${course.averageScore >= 85 ? 'bg-green-500' : course.averageScore >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                style={{ width: `${course.averageScore}%` }}
                              ></div>
                            </div>
                            <span className={`text-sm font-medium ${getPerformanceColor(course.averageScore, 'percentage')}`}>
                              {course.averageScore}%
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="w-24 bg-gray-200 rounded-full h-2 mr-2">
                              <div 
                                className={`h-2 rounded-full ${course.satisfactionRate >= 85 ? 'bg-green-500' : course.satisfactionRate >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                                style={{ width: `${course.satisfactionRate}%` }}
                              ></div>
                            </div>
                            <span className={`text-sm font-medium ${getPerformanceColor(course.satisfactionRate, 'percentage')}`}>
                              {course.satisfactionRate}%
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
        )}
      </div>
    </div>
  );
};

export default TeacherPerformanceTab; 