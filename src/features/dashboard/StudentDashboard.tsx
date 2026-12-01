import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetStudentDashboardDataQuery } from '../../services/api/dashboardApi';
import { StudentDashboardData } from '../../types/dashboard';
import StatCard from './components/StatCard';
import DashboardCard from './components/DashboardCard';
import CircularProgress from './components/CircularProgress';
import CourseCard from './components/CourseCard';

// SVG Icons
const CoursesIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const GradeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AttendanceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
  </svg>
);

const AssignmentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
  </svg>
);

const CompletedIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const InProgressIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
  </svg>
);

const NotStartedIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" />
  </svg>
);

const StudentDashboard: FC = () => {
  const { t } = useTranslation();
  const { data, isLoading, error } = useGetStudentDashboardDataQuery({facilityId: '123'});
  
  // Cast to StudentDashboardData
  const dashboardData = data?.data as StudentDashboardData | undefined;
  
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
  
  // Calculate days remaining to release
  const releaseDate = new Date(dashboardData.releaseCountdown.releaseDate);
  const today = new Date();
  const daysRemaining = Math.ceil((releaseDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  
  // Format release date
  const formatReleaseDate = () => {
    return releaseDate.toLocaleDateString(undefined, { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric'
    });
  };
  
  // Get status icon for assignments
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'COMPLETED':
        return <CompletedIcon />;
      case 'IN_PROGRESS':
        return <InProgressIcon />;
      case 'NOT_STARTED':
      default:
        return <NotStartedIcon />;
    }
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{t('studentDashboard')}</h1>
        
        <div className="flex space-x-2">
          <button className="flex items-center px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z" />
            </svg>
            {t('viewCourseMaterials')}
          </button>
          
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            {t('mySchedule')}
          </button>
        </div>
      </div>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title={t('enrolledCourses')} 
          value={dashboardData.stats.enrolledCourses}
          color="blue"
          icon={<CoursesIcon />}
        />
        
        <StatCard 
          title={t('averageGrade')} 
          value={`${dashboardData.stats.averageGrade}`}
          color="green"
          icon={<GradeIcon />}
        />
        
        <StatCard 
          title={t('attendanceRate')} 
          value={`${dashboardData.stats.attendanceRate}%`}
          color="indigo"
          icon={<AttendanceIcon />}
        />
        
        <StatCard 
          title={t('pendingAssignments')} 
          value={dashboardData.stats.pendingAssignments}
          color="amber"
          icon={<AssignmentIcon />}
          trend={dashboardData.stats.pendingAssignments > 0 ? {
            value: dashboardData.stats.pendingAssignments,
            isPositive: false
          } : undefined}
        />
      </div>
      
      {/* Release Countdown */}
      <DashboardCard className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="flex items-center mb-6 lg:mb-0">
            <div className="mr-6">
              <CircularProgress 
                value={dashboardData.releaseCountdown.educationalGoalsCompleted} 
                maxValue={dashboardData.releaseCountdown.educationalGoalsTotal}
                size={120}
                strokeWidth={10}
                color="#ffffff"
                backgroundColor="rgba(255,255,255,0.2)"
                label={
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-bold">{Math.round((dashboardData.releaseCountdown.educationalGoalsCompleted / dashboardData.releaseCountdown.educationalGoalsTotal) * 100)}%</span>
                    <span className="text-xs mt-1">{t('completed')}</span>
                  </div>
                }
              />
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-2">{t('releaseCountdown')}</h2>
              <p className="opacity-80 mb-1">{formatReleaseDate()}</p>
              <div className="text-4xl font-bold">{daysRemaining} {t('dayCount')}</div>
              <p className="mt-2 text-sm opacity-80">
                {dashboardData.releaseCountdown.educationalGoalsCompleted} {t('of')} {dashboardData.releaseCountdown.educationalGoalsTotal} {t('educationalGoalsCompleted')}
              </p>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button className="px-5 py-2.5 bg-white text-blue-800 rounded-lg font-medium hover:bg-blue-50 transition-colors">
              {t('viewProgram')}
            </button>
            <button className="px-5 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors border border-blue-500">
              {t('setGoals')}
            </button>
          </div>
        </div>
      </DashboardCard>
      
      {/* Courses */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">{t('myCourses')}</h2>
          <button className="text-blue-700 hover:text-blue-900 text-sm font-medium">
            {t('viewAll')}
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dashboardData.courses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course}
            />
          ))}
        </div>
      </div>
      
      {/* Assignments and Grades */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardCard title={t('upcomingAssignments')}>
          <div className="divide-y divide-gray-200">
            {dashboardData.upcomingAssignments.map(assignment => (
              <div key={assignment.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between">
                <div className="flex items-start space-x-3">
                  <div className="mt-0.5">
                    {getStatusIcon(assignment.status)}
                  </div>
                  <div>
                    <h4 className="text-base font-medium text-gray-900">{assignment.title}</h4>
                    <p className="text-sm text-gray-600">{assignment.courseCode}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {t('due')} {new Date(assignment.dueDate).toLocaleDateString()} - {new Date(assignment.dueDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
                
                <button className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors">
                  {assignment.status === 'NOT_STARTED' ? t('start') : t('continue')}
                </button>
              </div>
            ))}
          </div>
        </DashboardCard>
        
        <DashboardCard title={t('recentGrades')}>
          <div className="divide-y divide-gray-200">
            {dashboardData.recentGrades.map(grade => (
              <div key={grade.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex justify-between">
                  <div>
                    <h4 className="text-base font-medium text-gray-900">{grade.title}</h4>
                    <p className="text-sm text-gray-600">{grade.courseCode}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-lg font-bold ${
                      (grade.grade / grade.outOf) * 100 >= 70 ? 'text-green-600' : 
                      (grade.grade / grade.outOf) * 100 >= 60 ? 'text-yellow-600' : 
                      'text-red-600'
                    }`}>
                      {grade.grade}/{grade.outOf}
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(grade.gradedDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
      
      {/* Institutional Announcements */}
      <DashboardCard title={t('institutionalAnnouncements')}>
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="text-blue-800 font-medium">{t('upcomingFacilityMaintenance')}</h3>
            <p className="text-blue-700 text-sm mt-1">{t('facilityMaintenanceDescription')}</p>
            <p className="text-xs text-blue-600 mt-2 font-medium">{t('postedOn')} {new Date().toLocaleDateString()}</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg border border-green-200">
            <h3 className="text-green-800 font-medium">{t('newCourseOfferings')}</h3>
            <p className="text-green-700 text-sm mt-1">{t('newCourseOfferingsDescription')}</p>
            <p className="text-xs text-green-600 mt-2 font-medium">{t('postedOn')} {new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
          </div>
        </div>
      </DashboardCard>
    </div>
  );
};

export default StudentDashboard; 