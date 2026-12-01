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
import { 
  useLoginMutation, 
  useLogoutMutation, 
  useRefreshTokenMutation,
  useChangePasswordMutation,
  LoginRequest
} from '../services/api/authApi';
import { User, UserRole } from '../types/auth';
import { shouldUseMockData } from '../utils/mockApi';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  // Redux state
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const accessToken = useSelector(selectAccessToken);
  
  // Get refresh token from localStorage (only for demo purposes)
  // In a real app, this might be stored differently
  const getRefreshToken = () => localStorage.getItem('refreshToken');
  
  // RTK Query hooks
  const [loginApi] = useLoginMutation();
  const [logoutApi] = useLogoutMutation();
  const [refreshTokenApi] = useRefreshTokenMutation();
  const [changePasswordApi] = useChangePasswordMutation();
  
  // Login function
  const handleLogin = useCallback(async (credentials: LoginRequest) => {
    try {
      dispatch(loginStart());
      const response = await loginApi(credentials).unwrap();
      
      if (response.status === 'success') {
        const userData = response.data.user;
        const token = response.data.token;
        const refreshToken = response.data.refreshToken || '';
        
        // Store refresh token in localStorage for demo purposes
        // In a production app, you might use HTTP-only cookies
        localStorage.setItem('refreshToken', refreshToken);
        // Store access token as authToken for API requests
        localStorage.setItem('authToken', token);
        
        // Create a user object that matches the expected User type
        let userForStore: User;
        
        if (shouldUseMockData()) {
          // If using mock data, userData should already be in the correct format
          userForStore = userData;
        } else {
          // If using real data, transform to expected User type
          userForStore = {
            id: userData.id,
            email: userData.email,
            username: userData.username || '',
            profile: {
              firstName: userData.profile?.firstName || '',
              lastName: userData.profile?.lastName || '',
              photoUrl: userData.profile?.photoUrl
            },
            role: userData.role,
            status: 'active' // Assuming active since login succeeded
          };
        }
        
        dispatch(loginSuccess({
          user: userForStore,
          accessToken: token,
          refreshToken: refreshToken
        }));
        
        // Navigate to dashboard or saved location
        navigate('/dashboard');
        return true;
      } else {
        dispatch(loginFailure('Login failed'));
        return false;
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
      if (refreshToken) {
        await logoutApi({ refreshToken }).unwrap();
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('authToken');
      }
      dispatch(logout());
      navigate('/login');
      return true;
    } catch (error) {
      console.error('Logout error:', error);
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('authToken');
      dispatch(logout());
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
      const response = await refreshTokenApi({ refreshToken }).unwrap();
      
      if (response.status === 'success') {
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
    } catch (error) {
      dispatch(refreshTokenFailure('Token refresh failed'));
      handleLogout();
      return false;
    }
  }, [dispatch, handleLogout, refreshTokenApi]);
  
  // Change password
  const changePassword = useCallback(async (
    currentPassword: string,
    newPassword: string,
    confirmPassword: string
  ) => {
    if (newPassword !== confirmPassword) {
      return { success: false, message: 'Passwords do not match' };
    }
    
    try {
      const response = await changePasswordApi({
        currentPassword,
        newPassword,
        confirmPassword
      }).unwrap();
      
      return { 
        success: response.success, 
        message: response.message 
      };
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