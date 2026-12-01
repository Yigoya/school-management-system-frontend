import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { selectUser } from '../auth/authSlice';
import { UserRole } from '../../types/auth';
import AdminDashboard from './AdminDashboard';
import TeacherDashboard from './TeacherDashboard';
import StudentDashboard from './StudentDashboard';
import NotificationCenter from './NotificationCenter';
import { useGetNotificationsQuery } from '../../services/api/dashboardApi';

const Dashboard = () => {
  const { t } = useTranslation();
  const user = useSelector(selectUser);
  const [isNotificationCenterOpen, setIsNotificationCenterOpen] = useState(false);
  
  // Get notification count
  const { data: notificationsData } = useGetNotificationsQuery({
    isRead: false,
    limit: 1,
    page: 1
  });
  
  const unreadCount = notificationsData?.pagination?.unread || 0;

  const handleToggleNotifications = () => {
    setIsNotificationCenterOpen(!isNotificationCenterOpen);
  };

  // Render the appropriate dashboard based on user role
  const renderDashboardByRole = () => {
    if (!user) return null;

    switch (user.role) {
      case UserRole.ADMIN:
        return <AdminDashboard />;
      case UserRole.TEACHER:
        return <TeacherDashboard />;
      case UserRole.STUDENT:
        return <StudentDashboard />;
      case UserRole.STAFF:
        return <AdminDashboard />; // Staff can see admin dashboard or create a specific StaffDashboard
      default:
        return (
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">{t('welcomeToSchoolManagementSystem')}</h2>
            <p className="text-gray-600">{t('unauthorizedRoleDashboard')}</p>
          </div>
        );
    }
  };

  return (
    <div className="relative">
      {/* Notification button in the top right corner */}
      <div className="absolute top-0 right-0 z-10">
        <button
          onClick={handleToggleNotifications}
          className="bg-white p-2 rounded-full shadow-md hover:bg-gray-50 transition-colors"
          aria-label={t('notifications')}
        >
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            )}
          </div>
        </button>
      </div>

      {/* Role-based dashboard */}
      {renderDashboardByRole()}

      {/* Notification center */}
      <NotificationCenter 
        isOpen={isNotificationCenterOpen} 
        onClose={() => setIsNotificationCenterOpen(false)} 
      />
    </div>
  );
};

export default Dashboard; 