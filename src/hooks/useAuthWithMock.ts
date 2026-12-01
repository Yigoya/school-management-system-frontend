import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  logout, 
  refreshTokenStart,
  refreshTokenSuccess,
  refreshTokenFailure,
  selectIsAuthenticated, 
  selectUser, 
  selectAccessToken,
} from '../features/auth/authSlice';
import { mockApi, shouldUseMockData } from '../utils/mockApi';
import { 
  useLoginMutation, 
  useLogoutMutation, 
  useRefreshTokenMutation,
  useChangePasswordMutation
} from '../services/api/authApi';

export const useAuthWithMock = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Redux state
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const accessToken = useSelector(selectAccessToken);
  
  // Get refresh token from localStorage
  const getRefreshToken = () => localStorage.getItem('refreshToken');
  
  // RTK Query hooks for real API
  const [loginApi] = useLoginMutation();
  const [logoutApi] = useLogoutMutation();
  const [refreshTokenApi] = useRefreshTokenMutation();
  const [changePasswordApi] = useChangePasswordMutation();
  
  // Login function
  const handleLogin = useCallback(async (credentials: { email: string; password: string }) => {
    try {
      dispatch(loginStart());
      
      // Check if we should use mock data
      if (shouldUseMockData()) {
        // Use mock login
        const response = await mockApi.auth.login(credentials.email, credentials.password);
        
        if (response) {
          // Store tokens in localStorage
          localStorage.setItem('authToken', response.token);
          if (response.refreshToken) {
            localStorage.setItem('refreshToken', response.refreshToken);
          }
          
          dispatch(loginSuccess({
            user: response.user,
            accessToken: response.token,
            refreshToken: response.refreshToken || ''
          }));
          
          // Navigate to dashboard or saved location
          navigate('/dashboard');
          return true;
        } else {
          dispatch(loginFailure('Invalid credentials'));
          return false;
        }
      } else {
        // Use real API
        const response = await loginApi(credentials).unwrap();
        
        if (response.data) {
          // Store tokens in localStorage
          localStorage.setItem('authToken', response.data.token);
          if (response.data.refreshToken) {
            localStorage.setItem('refreshToken', response.data.refreshToken);
          }
          
          dispatch(loginSuccess({
            user: response.data.user,
            accessToken: response.data.token,
            refreshToken: response.data.refreshToken || ''
          }));
          
          // Navigate to dashboard or saved location
          navigate('/dashboard');
          return true;
        } else {
          dispatch(loginFailure('Login failed'));
          return false;
        }
      }
    } catch (error: any) {
      dispatch(loginFailure(error.data?.message || 'Login failed'));
      return false;
    }
  }, [dispatch, loginApi, navigate]);
  
  // Logout function
  const handleLogout = useCallback(async () => {
    try {
      const refreshToken = getRefreshToken();
      
      // Check if we should use mock data
      if (shouldUseMockData()) {
        // Use mock logout
        await mockApi.auth.logout();
      } else if (refreshToken) {
        // Use real API
        await logoutApi({ refreshToken }).unwrap();
      }
      
      // Clear local storage and Redux state
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('authToken');
      dispatch(logout());
      
      // Redirect to login page
      navigate('/login');
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      
      // Clear local storage and Redux state even if API call fails
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('authToken');
      dispatch(logout());
      
      // Redirect to login page
      navigate('/login');
      return false;
    }
  }, [dispatch, logoutApi, navigate]);
  
  // Refresh token function
  const refreshUserToken = useCallback(async () => {
    const refreshToken = getRefreshToken();
    if (!refreshToken) return false;
    
    try {
      dispatch(refreshTokenStart());
      
      // Check if we should use mock data
      if (shouldUseMockData()) {
        // Use mock refresh token (not implemented in mockAuth currently)
        // For mock data, we'll just return success without actually refreshing
        dispatch(refreshTokenSuccess({
          accessToken: localStorage.getItem('authToken') || '',
          refreshToken: refreshToken
        }));
        return true;
      } else {
        // Use real API
        const response = await refreshTokenApi({ refreshToken }).unwrap();
        
        if (response.data) {
          const newToken = response.data.token;
          const newRefreshToken = response.data.refreshToken || '';
          
          localStorage.setItem('refreshToken', newRefreshToken);
          localStorage.setItem('authToken', newToken);
          
          dispatch(refreshTokenSuccess({
            accessToken: newToken,
            refreshToken: newRefreshToken
          }));
          return true;
        } else {
          dispatch(refreshTokenFailure('Token refresh failed'));
          return false;
        }
      }
    } catch (error) {
      dispatch(refreshTokenFailure('Token refresh failed'));
      handleLogout();
      return false;
    }
  }, [dispatch, handleLogout, refreshTokenApi]);
  
  // Change password
  const changePassword = useCallback(async (
    currentPassword: string,
    newPassword: string
  ) => {
    try {
      // Check if we should use mock data
      if (shouldUseMockData()) {
        // Use mock change password
        const response = await mockApi.auth.changePassword(currentPassword, newPassword);
        return { 
          success: response.success, 
          message: response.message 
        };
      } else {
        // Use real API
        const response = await changePasswordApi({
          currentPassword,
          newPassword
        }).unwrap();
        
        return { 
          success: response.success, 
          message: response.message 
        };
      }
    } catch (error: any) {
      return { 
        success: false, 
        message: error.data?.message || 'Failed to change password' 
      };
    }
  }, [changePasswordApi]);

  return {
    isAuthenticated,
    user,
    accessToken,
    refreshToken: getRefreshToken(),
    login: handleLogin,
    logout: handleLogout,
    refreshAccessToken: refreshUserToken,
    changePassword,
  };
}; 