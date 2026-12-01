import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetStudentGradeReportQuery } from '../../services/api/gradeApi';
import { useGetStudentByIdQuery } from '../../services/api/studentApi';
import GradeDistributionChart from './components/GradeDistributionChart';

const StudentGradeReport = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  
  // State
  const [semester, setSemester] = useState<number | undefined>(undefined);
  const [showDetails, setShowDetails] = useState(true);
  
  // Fetch data
  const { data: reportData, isLoading: isLoadingReport } = useGetStudentGradeReportQuery({
    studentId: id || '',
    semester,
    includeDetails: showDetails
  }, { skip: !id });
  
  const { data: studentData, isLoading: isLoadingStudent } = useGetStudentByIdQuery(id || '', { skip: !id });
  
  const isLoading = isLoadingReport || isLoadingStudent;
  
  // Extract data
  const student = studentData?.data;
  const report = reportData?.data;
  
  // Helper function to get grade color based on value
  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 80) return 'text-blue-600';
    if (percentage >= 70) return 'text-yellow-600';
    if (percentage >= 60) return 'text-orange-600';
    return 'text-red-600';
  };
  
  // Helper function to get grade letter based on percentage
  const getGradeLetter = (percentage: number) => {
    if (percentage >= 90) return 'A';
    if (percentage >= 80) return 'B';
    if (percentage >= 70) return 'C';
    if (percentage >= 60) return 'D';
    return 'F';
  };
  
  // If there's no ID
  if (!id) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{t('invalidStudentId')}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  
  // Loading state
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-center p-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      </div>
    );
  }
  
  // Error state - no data found
  if (!student || !report) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="bg-red-50 border-l-4 border-red-500 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{t('studentGradeReportNotFound')}</p>
            </div>
          </div>
          <div className="mt-4">
            <Link
              to="/grades"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700"
            >
              {t('backToGrades')}
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  // Generate semesters array for dropdown
  const semesters = [];
  for (let i = 1; i <= student.currentSemester; i++) {
    semesters.push(i);
  }
  
  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <Link to="/students" className="mr-4">
            <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('studentGradeReport')}</h1>
            <p className="text-gray-600">
              {student.user.profile.firstName} {student.user.profile.lastName} ({student.registrationId})
            </p>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          {/* Semester Selector */}
          <div>
            <select
              value={semester || ''}
              onChange={(e) => setSemester(e.target.value ? Number(e.target.value) : undefined)}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">{t('allSemesters')}</option>
              {semesters.map((sem) => (
                <option key={sem} value={sem}>
                  {t('semester')} {sem}
                </option>
              ))}
            </select>
          </div>
          
          {/* Details Toggle */}
          <div className="inline-flex items-center">
            <input
              id="details-toggle"
              type="checkbox"
              checked={showDetails}
              onChange={() => setShowDetails(!showDetails)}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label htmlFor="details-toggle" className="ml-2 block text-sm text-gray-700">
              {t('showDetails')}
            </label>
          </div>
        </div>
      </div>
      
      {/* Overall Stats */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">{t('overallPerformance')}</h2>
            <div className="mt-2 flex items-baseline">
              <span className={`text-3xl font-bold ${getGradeColor(report.overallAverage)}`}>
                {report.overallAverage.toFixed(1)}%
              </span>
              <span className={`ml-2 text-xl ${getGradeColor(report.overallAverage)}`}>
                ({getGradeLetter(report.overallAverage)})
              </span>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('totalCourses')}</div>
              <div className="mt-1 text-xl font-semibold text-gray-900">{report.courseGrades.length}</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('passedCourses')}</div>
              <div className="mt-1 text-xl font-semibold text-green-600">
                {report.courseGrades.filter(course => course.average >= 60).length}
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('bestGrade')}</div>
              <div className="mt-1 text-xl font-semibold text-blue-600">
                {Math.max(...report.courseGrades.map(course => course.average), 0).toFixed(1)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('worstGrade')}</div>
              <div className="mt-1 text-xl font-semibold text-red-600">
                {report.courseGrades.length > 0 
                  ? Math.min(...report.courseGrades.map(course => course.average)).toFixed(1)
                  : '0.0'
                }%
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Grade Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2">
          <GradeDistributionChart 
            distribution={report.gradeDistribution} 
            title={t('gradeDistribution')}
          />
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">{t('monthlyTrend')}</h3>
          {report.trend.length === 0 ? (
            <div className="py-6 text-center text-gray-500">{t('noTrendDataAvailable')}</div>
          ) : (
            <div className="space-y-4">
              {report.trend.map((monthData, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-24 text-sm text-gray-500">{new Date(monthData.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}</div>
                  <div className="flex-1">
                    <div className="relative pt-1">
                      <div className="overflow-hidden h-2 text-xs flex rounded bg-gray-200">
                        <div
                          style={{ width: `${monthData.average}%` }}
                          className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                            monthData.average >= 90 ? 'bg-green-500' :
                            monthData.average >= 80 ? 'bg-blue-500' :
                            monthData.average >= 70 ? 'bg-yellow-500' :
                            monthData.average >= 60 ? 'bg-orange-500' :
                            'bg-red-500'
                          }`}
                        ></div>
                      </div>
                    </div>
                  </div>
                  <div className="w-16 text-right text-sm font-medium text-gray-900">
                    {monthData.average.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      
      {/* Course Grades */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-6">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">{t('courseGrades')}</h3>
        </div>
        
        {report.courseGrades.length === 0 ? (
          <div className="p-6 text-center text-gray-500">{t('noCoursesFound')}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('course')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('code')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('average')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('bestGrade')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('worstGrade')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('details')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {report.courseGrades.map((course) => (
                  <tr key={course.courseId}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {course.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {course.code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`font-medium ${getGradeColor(course.average)}`}>
                        {course.average.toFixed(1)}%
                      </span>
                      <span className="ml-1 text-gray-500">
                        ({getGradeLetter(course.average)})
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">
                      {course.bestGrade.toFixed(1)}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600">
                      {course.worstGrade.toFixed(1)}%
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link
                        to={`/grades?courseId=${course.courseId}&studentId=${id}`}
                        className="text-primary-600 hover:text-primary-800"
                      >
                        {t('viewAll')}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      
      {/* Detailed Grade List */}
      {showDetails && report.courseGrades.some(course => course.grades && course.grades.length > 0) && (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">{t('detailedGrades')}</h3>
          </div>
          
          <div className="divide-y divide-gray-200">
            {report.courseGrades.map(course => (
              course.grades && course.grades.length > 0 && (
                <div key={course.courseId} className="p-6">
                  <h4 className="text-md font-medium text-gray-900 mb-4">
                    {course.code}: {course.name}
                  </h4>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('type')}
                          </th>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('title')}
                          </th>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('score')}
                          </th>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('percentage')}
                          </th>
                          <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            {t('date')}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {course.grades.map((grade) => (
                          <tr key={grade.id}>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                              {t(grade.type.toLowerCase())}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {grade.title || '-'}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                              {grade.value} / {grade.outOf}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm">
                              <span className={`font-medium ${getGradeColor(grade.percentage)}`}>
                                {grade.percentage.toFixed(1)}%
                              </span>
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-500">
                              {new Date(grade.date).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentGradeReport; 