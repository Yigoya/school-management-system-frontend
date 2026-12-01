import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { useGetAdminDashboardDataQuery } from '../../services/api/dashboardApi';
import StatCard from './components/StatCard';
import DashboardCard from './components/DashboardCard';
import DashboardChart from './components/DashboardChart';
import ActivityFeed from './components/ActivityFeed';
import EventCalendar from './components/EventCalendar';

// SVG Icons
const StudentIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
  </svg>
);

const CourseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
  </svg>
);

const StaffIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const CompletionRateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const AttendanceRateIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const AdminDashboard: FC = () => {
  const { t } = useTranslation();
  const { data, isLoading, error } = useGetAdminDashboardDataQuery({
    facilityId: '123'
  });
  
  // Loading state
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-700"></div>
      </div>
    );
  }
  
  // Error state
  if (error || !data) {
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
  
  const dashboardData = data.data;
  
  // Security level distribution chart data
  const securityDistributionData = {
    labels: [t('level1'), t('level2'), t('level3'), t('level4')],
    datasets: [
      {
        label: t('securityDistribution'),
        data: dashboardData.securityDistribution 
          ? [
              dashboardData.securityDistribution.level1 || 0,
              dashboardData.securityDistribution.level2 || 0,
              dashboardData.securityDistribution.level3 || 0,
              dashboardData.securityDistribution.level4 || 0,
            ]
          : [0, 0, 0, 0],
        backgroundColor: ['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe'],
      },
    ],
  };
  
  // Program performance chart data
  const programPerformanceData = {
    labels: dashboardData.programPerformance?.map(program => program.programName) || [],
    datasets: [
      {
        label: t('enrollmentCount'),
        data: dashboardData.programPerformance?.map(program => program.enrollmentCount) || [],
        backgroundColor: '#3b82f6',
      },
      {
        label: t('completionRate'),
        data: dashboardData.programPerformance?.map(program => program.completionRate) || [],
        backgroundColor: '#10b981',
      },
      {
        label: t('averageGrade'),
        data: dashboardData.programPerformance?.map(program => program.averageGrade) || [],
        backgroundColor: '#f59e0b',
      },
    ],
  };
  
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">{t('adminDashboard')}</h1>
        
        <div className="flex space-x-2">
          <button className="flex items-center px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 101.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            {t('exportData')}
          </button>
          
          <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
            {t('settings')}
          </button>
        </div>
      </div>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
        <StatCard 
          title={t('totalStudents')} 
          value={dashboardData.stats?.totalStudents || 0}
          color="blue"
          icon={<StudentIcon />}
          trend={{
            value: dashboardData.stats?.newEnrollments || 0,
            isPositive: true
          }}
        />
        
        <StatCard 
          title={t('activeStudents')} 
          value={dashboardData.stats?.activeStudents || 0}
          color="green"
          icon={<StudentIcon />}
        />
        
        <StatCard 
          title={t('totalTeachers')} 
          value={dashboardData.stats?.totalTeachers || 0}
          color="purple"
          icon={<StaffIcon />}
        />
        
        <StatCard 
          title={t('totalCourses')} 
          value={dashboardData.stats?.totalCourses || 0}
          color="amber"
          icon={<CourseIcon />}
        />
        
        <StatCard 
          title={t('attendanceRate')} 
          value={`${dashboardData.stats?.attendanceRate || 0}%`}
          color="indigo"
          icon={<AttendanceRateIcon />}
        />
      </div>
      
      {/* Middle Row - Security Distribution and Program Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <DashboardChart
          title={t('securityDistribution')}
          type="pie"
          data={securityDistributionData}
          height={300}
        />
        
        <DashboardChart
          title={t('programPerformance')}
          type="bar"
          data={programPerformanceData}
          height={300}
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
      
      {/* Bottom Row - Activities and Events */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ActivityFeed
          activities={dashboardData.recentActivities || []}
          title={t('recentActivity')}
        />
        
        <EventCalendar
          events={dashboardData.upcomingEvents || []}
          title={t('upcomingEvents')}
        />
      </div>
      
      {/* System Alerts */}
      <DashboardCard title={t('systemAlerts')}>
        <div className="space-y-4">
          <div className="bg-red-50 p-4 rounded-lg border border-red-200">
            <h3 className="text-red-800 font-medium">{t('criticalAlert')}</h3>
            <p className="text-red-700 text-sm mt-1">{t('criticalAlertDescription')}</p>
          </div>
          
          <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
            <h3 className="text-amber-800 font-medium">{t('securityNoticeAlert')}</h3>
            <p className="text-amber-700 text-sm mt-1">{t('securityNoticeDescription')}</p>
          </div>
          
          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <h3 className="text-blue-800 font-medium">{t('maintenanceScheduled')}</h3>
            <p className="text-blue-700 text-sm mt-1">{t('maintenanceDescription')}</p>
          </div>
        </div>
      </DashboardCard>
      
      {/* Security Guidance */}
      <DashboardCard title={t('securityGuidance')}>
        <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
          <p className="text-gray-700">{t('securityGuidanceDescription')}</p>
        </div>
      </DashboardCard>
    </div>
  );
};

export default AdminDashboard; 