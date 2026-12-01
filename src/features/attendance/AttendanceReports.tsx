import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

// UI Components
import Spinner from '../../components/ui/Spinner';
import ErrorAlert from '../../components/ui/ErrorAlert';
import { AttendanceIcon } from '../../components/ui/StudentIcons';

// Mock data for demonstration - in a real app, you'd fetch this from the API
const mockAttendanceData = {
  overview: {
    totalStudents: 450,
    averageAttendance: 87.5,
    attendanceByStatus: {
      PRESENT: 84.2,
      ABSENT: 8.3,
      LATE: 4.5,
      EXCUSED: 3.0,
    }
  },
  trendsData: [
    { month: 'Jan', rate: 92.1 },
    { month: 'Feb', rate: 90.5 },
    { month: 'Mar', rate: 88.2 },
    { month: 'Apr', rate: 85.8 },
    { month: 'May', rate: 87.4 },
    { month: 'Jun', rate: 86.9 },
  ],
  courseAttendance: [
    { id: 'course1', name: 'Mathematics', code: 'MATH101', rate: 89.5 },
    { id: 'course2', name: 'Physics', code: 'PHYS101', rate: 84.2 },
    { id: 'course3', name: 'Computer Science', code: 'CS101', rate: 91.3 },
    { id: 'course4', name: 'English', code: 'ENG101', rate: 86.7 },
    { id: 'course5', name: 'History', code: 'HIST101', rate: 82.1 },
  ],
  studentAttendance: [
    { id: 'student1', name: 'John Doe', attendance: 95.2, trend: 'up' },
    { id: 'student2', name: 'Jane Smith', attendance: 87.3, trend: 'stable' },
    { id: 'student3', name: 'Michael Johnson', attendance: 78.9, trend: 'down' },
    { id: 'student4', name: 'Sarah Williams', attendance: 92.4, trend: 'up' },
    { id: 'student5', name: 'Robert Brown', attendance: 68.5, trend: 'down' },
  ],
};

const AttendanceReports: React.FC = () => {
  const { t } = useTranslation();
  const [selectedTimeframe, setSelectedTimeframe] = useState('semester');
  const [selectedCourse, setSelectedCourse] = useState('all');
  
  // Simulate loading state
  const isLoading = false;
  const error = null;

  if (isLoading) return <Spinner />;
  if (error) return <ErrorAlert message={t('errorLoadingAttendanceReports')} />;

  const { overview, trendsData, courseAttendance, studentAttendance } = mockAttendanceData;

  const handleTimeframeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedTimeframe(e.target.value);
  };

  const handleCourseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCourse(e.target.value);
  };

  // Helper function to get appropriate color class based on attendance rate
  const getAttendanceColorClass = (rate: number) => {
    if (rate >= 90) return 'text-green-600';
    if (rate >= 80) return 'text-blue-600';
    if (rate >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Helper function to get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return (
          <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
          </svg>
        );
      case 'down':
        return (
          <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14" />
          </svg>
        );
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">{t('attendanceReports')}</h1>
        
        <div className="flex space-x-4">
          <div>
            <select
              value={selectedTimeframe}
              onChange={handleTimeframeChange}
              className="rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            >
              <option value="week">{t('lastWeek')}</option>
              <option value="month">{t('lastMonth')}</option>
              <option value="semester">{t('thisSemester')}</option>
              <option value="year">{t('thisYear')}</option>
            </select>
          </div>
          
          <div>
            <select
              value={selectedCourse}
              onChange={handleCourseChange}
              className="rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"
            >
              <option value="all">{t('allCourses')}</option>
              {courseAttendance.map(course => (
                <option key={course.id} value={course.id}>
                  {course.code}: {course.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{t('totalStudents')}</p>
              <p className="text-2xl font-semibold">{overview.totalStudents}</p>
            </div>
            <div className="h-12 w-12 bg-primary-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{t('averageAttendance')}</p>
              <p className={`text-2xl font-semibold ${getAttendanceColorClass(overview.averageAttendance)}`}>
                {overview.averageAttendance}%
              </p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <AttendanceIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{t('presentRate')}</p>
              <p className="text-2xl font-semibold text-green-600">{overview.attendanceByStatus.PRESENT}%</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">{t('absentRate')}</p>
              <p className="text-2xl font-semibold text-red-600">{overview.attendanceByStatus.ABSENT}%</p>
            </div>
            <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center">
              <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Attendance Trends Chart (Simplified without actual chart library) */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-lg font-medium text-gray-900 mb-4">{t('attendanceTrends')}</h2>
        <div className="h-64 bg-gray-50 rounded-md flex items-end justify-between p-4">
          {trendsData.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <div 
                className="w-12 bg-primary-600 rounded-t-md" 
                style={{ height: `${item.rate}px` }}
              ></div>
              <p className="text-xs mt-2">{item.month}</p>
              <p className="text-xs font-medium">{item.rate}%</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-2">{t('attendanceTrendsDescription')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Course Attendance */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">{t('courseAttendance')}</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {courseAttendance.map(course => (
                <div key={course.id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{course.name}</p>
                    <p className="text-xs text-gray-500">{course.code}</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-32 h-2 bg-gray-200 rounded-full mr-3">
                      <div 
                        className={`h-full rounded-full ${course.rate >= 90 ? 'bg-green-500' : course.rate >= 80 ? 'bg-blue-500' : course.rate >= 70 ? 'bg-yellow-500' : 'bg-red-500'}`}
                        style={{ width: `${course.rate}%` }}
                      ></div>
                    </div>
                    <span className={`text-sm font-medium ${getAttendanceColorClass(course.rate)}`}>
                      {course.rate}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Student Attendance */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg font-medium text-gray-900">{t('studentAttendance')}</h2>
          </div>
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('student')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('attendanceRate')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('trend')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {studentAttendance.map(student => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
                          <span className="text-sm text-gray-600">{student.name.charAt(0)}</span>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-gray-900">{student.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${getAttendanceColorClass(student.attendance)}`}>
                        {student.attendance}%
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getTrendIcon(student.trend)}
                        <span className="text-sm text-gray-500 ml-1">
                          {student.trend === 'up' ? t('improving') : 
                           student.trend === 'down' ? t('declining') : t('stable')}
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

      {/* Export Options */}
      <div className="flex justify-end space-x-4 mt-8">
        <button className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
          {t('exportCSV')}
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
          {t('printReport')}
        </button>
        <button className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
          {t('detailedReport')}
        </button>
      </div>
    </div>
  );
};

export default AttendanceReports; 