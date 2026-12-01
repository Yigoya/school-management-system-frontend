import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useGetCourseGradeReportQuery } from '../../services/api/gradeApi';
import { useGetCourseByIdQuery } from '../../services/api/courseApi';
import GradeDistributionChart from './components/GradeDistributionChart';

const CourseGradeReport = () => {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  
  // State
  const [gradeTypeFilter, setGradeTypeFilter] = useState<string>('');
  
  // Fetch data
  const { data: reportData, isLoading: isLoadingReport } = useGetCourseGradeReportQuery({
    courseId: id || '',
    type: gradeTypeFilter || undefined
  }, { skip: !id });
  
  const { data: courseData, isLoading: isLoadingCourse } = useGetCourseByIdQuery(id || '', { skip: !id });
  
  const isLoading = isLoadingReport || isLoadingCourse;
  
  // Extract data
  const course = courseData?.data;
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
              <p className="text-sm text-red-700">{t('invalidCourseId')}</p>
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
  if (!course || !report) {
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
              <p className="text-sm text-red-700">{t('courseGradeReportNotFound')}</p>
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

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div className="flex items-center mb-4 sm:mb-0">
          <Link to="/courses" className="mr-4">
            <svg className="h-6 w-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{t('courseGradeReport')}</h1>
            <p className="text-gray-600">
              {course.name.en} ({course.code})
            </p>
          </div>
        </div>
        
        <div>
          {/* Grade Type Filter */}
          <select
            value={gradeTypeFilter}
            onChange={(e) => setGradeTypeFilter(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="">{t('allGradeTypes')}</option>
            <option value="ASSIGNMENT">{t('assignment')}</option>
            <option value="QUIZ">{t('quiz')}</option>
            <option value="EXAM">{t('exam')}</option>
            <option value="PROJECT">{t('project')}</option>
            <option value="MIDTERM">{t('midterm')}</option>
            <option value="FINAL">{t('final')}</option>
            <option value="PARTICIPATION">{t('participation')}</option>
            <option value="OTHER">{t('other')}</option>
          </select>
        </div>
      </div>
      
      {/* Overall Stats */}
      <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900">{t('coursePerformance')}</h2>
            <div className="mt-2 flex items-baseline">
              <span className={`text-3xl font-bold ${getGradeColor(report.classAverage)}`}>
                {report.classAverage.toFixed(1)}%
              </span>
              <span className={`ml-2 text-xl ${getGradeColor(report.classAverage)}`}>
                ({getGradeLetter(report.classAverage)})
              </span>
            </div>
          </div>
          
          <div className="mt-4 md:mt-0 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('totalStudents')}</div>
              <div className="mt-1 text-xl font-semibold text-gray-900">{report.studentCount}</div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('passingRate')}</div>
              <div className="mt-1 text-xl font-semibold text-green-600">
                {report.passingRate.toFixed(0)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('highestGrade')}</div>
              <div className="mt-1 text-xl font-semibold text-blue-600">
                {report.highestGrade.toFixed(1)}%
              </div>
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-gray-500">{t('lowestGrade')}</div>
              <div className="mt-1 text-xl font-semibold text-red-600">
                {report.lowestGrade.toFixed(1)}%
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
        
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">{t('assessmentSummary')}</h3>
          </div>
          <div className="p-6">
            {report.assessments.length === 0 ? (
              <div className="text-center text-gray-500 py-4">{t('noAssessmentsFound')}</div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {report.assessments.map((assessment) => (
                  <li key={assessment.id} className="py-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {assessment.title || t(assessment.type.toLowerCase())}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(assessment.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-medium ${getGradeColor(assessment.average)}`}>
                          {assessment.average.toFixed(1)}%
                        </p>
                        <p className="text-xs text-gray-500">
                          {t('outOf')} {assessment.outOf}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      
      {/* Student Grades */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">{t('studentGrades')}</h3>
          <Link
            to={`/grades/batch?courseId=${id}`}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
          >
            <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            {t('addGrades')}
          </Link>
        </div>
        
        {report.studentGrades.length === 0 ? (
          <div className="p-6 text-center text-gray-500">{t('noStudentsFound')}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('student')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('id')}
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('average')}
                  </th>
                  {report.assessments.map((assessment) => (
                    <th 
                      key={assessment.id} 
                      scope="col" 
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {assessment.title || t(assessment.type.toLowerCase())}
                    </th>
                  ))}
                  <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {t('actions')}
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {report.studentGrades.map((student) => (
                  <tr key={student.studentId}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {student.studentName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {student.registrationId}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`font-medium ${getGradeColor(student.average)}`}>
                        {student.average.toFixed(1)}%
                      </span>
                      <span className="ml-1 text-gray-500">
                        ({getGradeLetter(student.average)})
                      </span>
                    </td>
                    {report.assessments.map((assessment) => {
                      // Find the student's grade for this assessment
                      const grade = student.grades.find(g => g.assessmentId === assessment.id);
                      return (
                        <td key={`${student.studentId}-${assessment.id}`} className="px-6 py-4 whitespace-nowrap text-sm">
                          {grade ? (
                            <span className={`font-medium ${getGradeColor(grade.percentage)}`}>
                              {grade.value} / {assessment.outOf}
                            </span>
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </td>
                      );
                    })}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link
                        to={`/students/${student.studentId}/grades`}
                        className="text-primary-600 hover:text-primary-800 mr-4"
                      >
                        {t('viewReport')}
                      </Link>
                      <Link
                        to={`/grades?studentId=${student.studentId}&courseId=${id}`}
                        className="text-primary-600 hover:text-primary-800"
                      >
                        {t('editGrades')}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseGradeReport; 