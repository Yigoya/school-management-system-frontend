import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetTeacherDashboardDataQuery } from '../../services/api/dashboardApi';
import { TeacherDashboardData } from '../../types/dashboard';
import StatCard from './components/StatCard';
import DashboardCard from './components/DashboardCard';
import EventCalendar from './components/EventCalendar';
import DashboardChart from './components/DashboardChart';
import CourseCard from './components/CourseCard';

// SVG Icons
const CoursesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const StudentsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const AttendanceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
  </svg>
);

const GradesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AssignmentsIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
  </svg>
);

const TeacherDashboard: FC = () => {
  const { t } = useTranslation();
  const { data, isLoading, error } = useGetTeacherDashboardDataQuery({facilityId: '123'});
  
  // Cast to TeacherDashboardData
  const dashboardData = data?.data as TeacherDashboardData | undefined;
  
  // Attendance data for chart
  const getAttendanceChartData = () => {
    if (!dashboardData?.courses) return null;
    
    return {
      labels: dashboardData.courses.map(course => course.code),
      datasets: [
        {
          label: t('attendanceRate'),
          data: dashboardData.courses.map(course => course.attendanceRate),
          backgroundColor: 'rgba(59, 130, 246, 0.7)',
          borderColor: 'rgba(59, 130, 246, 1)',
          borderWidth: 1,
        }
      ]
    };
  };
  
  // Grade distribution data for chart
  const getGradeDistributionData = () => {
    if (!dashboardData?.courses) return null;
    
    return {
      labels: dashboardData.courses.map(course => course.code),
      datasets: [
        {
          label: t('averageGrade'),
          data: dashboardData.courses.map(course => course.averageGrade),
          backgroundColor: 'rgba(16, 185, 129, 0.7)',
          borderColor: 'rgba(16, 185, 129, 1)',
          borderWidth: 1,
        }
      ]
    };
  };
  
  // Loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-700"></div>
      </div>
    );
  }
  
  // Error state
  if (error || !dashboardData) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-red-800">
              {t('errorLoadingDashboard')}
            </p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{t('teacherDashboard')}</h1>
        
        <div className="flex space-x-2">
          <button className="flex items-center px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            {t('createAssignment')}
          </button>
          
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            {t('viewSchedule')}
          </button>
        </div>
      </div>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t('teachingCourses')} 
          value={dashboardData.stats.teachingCourses}
          color="blue"
          icon={<CoursesIcon />}
        />
        
        <StatCard 
          title={t('totalStudents')} 
          value={dashboardData.stats.totalStudents}
          color="green"
          icon={<StudentsIcon />}
        />
        
        <StatCard 
          title={t('averageAttendance')} 
          value={`${dashboardData.stats.averageAttendance}%`}
          color="amber"
          icon={<AttendanceIcon />}
        />
        
        <StatCard 
          title={t('pendingGrades')} 
          value={dashboardData.stats.pendingGrades}
          color="red"
          icon={<GradesIcon />}
          trend={dashboardData.stats.pendingGrades > 5 ? {
            value: dashboardData.stats.pendingGrades,
            isPositive: false
          } : undefined}
        />
      </div>
      
      {/* Course Overview */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">{t('myCourses')}</h2>
          <button className="text-blue-700 hover:text-blue-900 text-sm font-medium">
            {t('viewAll')}
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardData.courses.slice(0, 3).map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              isTeacherCourse={true}
            />
          ))}
        </div>
      </div>
      
      {/* Middle Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title={t('recentSubmissions')}>
          <div className="divide-y divide-gray-200">
            {dashboardData.recentSubmissions.slice(0, 5).map(submission => (
              <div key={submission.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex justify-between">
                  <h4 className="text-base font-medium text-gray-900">{submission.studentName}</h4>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    submission.status === 'PENDING_REVIEW' ? 'bg-yellow-100 text-yellow-800' :
                    submission.status === 'GRADED' ? 'bg-green-100 text-green-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {submission.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-1">
                  {submission.courseCode} - {submission.assignmentTitle}
                </p>
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-gray-500">
                    {t('submittedOn')} {new Date(submission.submittedAt).toLocaleDateString()}
                  </p>
                  
                  {submission.status === 'PENDING_REVIEW' && (
                    <button className="text-xs text-blue-700 hover:text-blue-900 font-medium">
                      {t('review')}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          {dashboardData.recentSubmissions.length > 5 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="text-sm text-blue-700 hover:text-blue-900 font-medium">
                {t('viewAllSubmissions')}
              </button>
            </div>
          )}
        </DashboardCard>
        
        <EventCalendar 
          events={dashboardData.upcomingEvents} 
          title={t('upcomingEvents')}
        />
      </div>
      
      {/* Charts and Data Visualization */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardChart
          title={t('courseAttendance')}
          type="bar"
          data={getAttendanceChartData() || { labels: [], datasets: [] }}
          options={{
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
                ticks: {
                  callback: (value: number) => `${value}%`
                }
              }
            }
          }}
        />
        
        <DashboardChart
          title={t('gradeDistribution')}
          type="bar"
          data={getGradeDistributionData() || { labels: [], datasets: [] }}
          options={{
            scales: {
              y: {
                beginAtZero: true,
                max: 100,
              }
            }
          }}
        />
      </div>
      
      {/* Upcoming Assignments */}
      <DashboardCard title={t('upcomingAssignments')}>
        <div className="divide-y divide-gray-200">
          {dashboardData.stats.upcomingAssignments > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex flex-col p-4 border border-gray-200 rounded-lg">
                  <div className="flex items-center mb-2">
                    <div className="bg-blue-100 p-2 rounded-full mr-2">
                      <AssignmentsIcon />
                    </div>
                    <h3 className="font-medium">Assignment #{i + 1}</h3>
                  </div>
                  <p className="text-sm text-gray-600">Course Code: CS-101</p>
                  <p className="text-sm text-gray-600">Due: {new Date(Date.now() + (i + 1) * 86400000).toLocaleDateString()}</p>
                  <div className="mt-auto pt-3">
                    <button className="w-full mt-2 px-3 py-1.5 bg-blue-700 text-white text-sm rounded-md hover:bg-blue-800 transition-colors">
                      {t('view')}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">{t('noUpcomingAssignments')}</p>
            </div>
          )}
        </div>
      </DashboardCard>
      
      {/* Security Notifications */}
      <DashboardCard title={t('securityNotifications')}>
        <div className="space-y-4">
          <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
            <h3 className="text-yellow-800 font-medium">{t('securityReminder')}</h3>
            <p className="text-yellow-700 text-sm mt-1">{t('securityReminderDescription')}</p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="text-blue-800 font-medium">{t('studentSecurityNotes')}</h3>
            <p className="text-blue-700 text-sm mt-1">{t('studentSecurityNotesDescription')}</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
};

export default TeacherDashboard; 