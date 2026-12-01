import { useEffect } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAuthenticated, selectUser } from '../../features/auth/authSlice';
import { UserRole } from '../../types/auth';
import { useSessionTimeout } from '../../hooks/useSessionTimeout';
import SessionTimeoutWarning from './SessionTimeoutWarning';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
  redirectPath?: string;
}

const ProtectedRoute = ({
  children,
  allowedRoles = Object.values(UserRole),
  redirectPath = '/login',
}: ProtectedRouteProps) => {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const location = useLocation();
  const navigate = useNavigate();
  
  // Set up session timeout handling
  const { showWarning, extendSession, timeLeft, warningMessage } = useSessionTimeout();
  
  // Use useEffect for navigation to avoid render loops
  useEffect(() => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      // Use navigate instead of Navigate component
      navigate(redirectPath, { 
        state: { from: location },
        replace: true 
      });
      return;
    }
    
    // Check if user has the required role
    if (user && !allowedRoles.includes(user.role)) {
      // Use navigate instead of Navigate component
      navigate('/unauthorized', { replace: true });
      return;
    }
  }, [isAuthenticated, user, navigate, location, redirectPath, allowedRoles]);

  // If not authenticated or wrong role, render nothing while redirecting
  if (!isAuthenticated || (user && !allowedRoles.includes(user.role))) {
    return null;
  }
  
  return (
    <>
      {children}
      {/* Session timeout warning dialog */}
      {showWarning && (
        <SessionTimeoutWarning
          message={warningMessage}
          timeLeft={timeLeft}
          onExtend={extendSession}
        />
      )}
    </>
  );
};

export default ProtectedRoute; 