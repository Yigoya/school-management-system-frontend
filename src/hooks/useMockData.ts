import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../features/auth/authSlice';
import { mockApi, shouldUseMockData, setUseMockData } from '../utils/mockApi';
import { UserRole } from '../types/auth';

// Hook to initialize mock data for the presentation
export const useMockData = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initializeMockData = async () => {
      try {
        // Always enable mock data for presentation
        setUseMockData(true);
        console.log('Mock data mode enabled for presentation');
        
        setIsLoading(true);
        
        // Auto-login as admin for the presentation if no user is logged in
        const authToken = localStorage.getItem('authToken');
        if (!authToken) {
          const response = await mockApi.auth.login('admin@school.et', 'password');
          
          if (response) {
            // Store authentication data
            localStorage.setItem('authToken', response.token);
            if (response.refreshToken) {
              localStorage.setItem('refreshToken', response.refreshToken);
            }
            
            // Dispatch login action to update Redux state
            dispatch(loginSuccess({
              user: response.user,
              accessToken: response.token,
              refreshToken: response.refreshToken || ''
            }));
          }
        }
        
        setIsLoading(false);
      } catch (err) {
        console.error('Error initializing mock data:', err);
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
        setIsLoading(false);
      }
    };

    initializeMockData();
  }, [dispatch]);

  // Function to log in as different user roles for the presentation
  const loginAs = async (role: UserRole) => {
    try {
      setIsLoading(true);
      let email = '';
      
      switch (role) {
        case UserRole.ADMIN:
          email = 'admin@school.et';
          break;
        case UserRole.TEACHER:
          email = 'teacher@school.et';
          break;
        case UserRole.STUDENT:
          email = 'student@school.et';
          break;
        case UserRole.STAFF:
          email = 'staff@school.et';
          break;
        default:
          throw new Error('Invalid role');
      }
      
      const response = await mockApi.auth.login(email, 'password');
      
      if (response) {
        // Store authentication data
        localStorage.setItem('authToken', response.token);
        if (response.refreshToken) {
          localStorage.setItem('refreshToken', response.refreshToken);
        }
        
        // Dispatch login action to update Redux state
        dispatch(loginSuccess({
          user: response.user,
          accessToken: response.token,
          refreshToken: response.refreshToken || ''
        }));
      }
      
      setIsLoading(false);
      return true;
    } catch (err) {
      console.error(`Error logging in as ${role}:`, err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setIsLoading(false);
      return false;
    }
  };

  return {
    isLoading,
    error,
    loginAs,
    mockApi
  };
};

export default useMockData; 