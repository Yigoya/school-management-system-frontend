import { useEffect, useState, useRef, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectLastActive, updateLastActive } from '../features/auth/authSlice';
import { useTranslation } from 'react-i18next';

interface UseSessionTimeoutOptions {
  timeoutDuration?: number; // in milliseconds
  warningDuration?: number; // in milliseconds before timeout to show warning
}

// 15 minutes of inactivity before logout
const DEFAULT_TIMEOUT = 15 * 60 * 1000;
// Show warning 1 minute before timeout
const DEFAULT_WARNING = 1 * 60 * 1000;

export const useSessionTimeout = (options?: UseSessionTimeoutOptions) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const lastActive = useSelector(selectLastActive);
  
  const timeoutDuration = options?.timeoutDuration || DEFAULT_TIMEOUT;
  const warningDuration = options?.warningDuration || DEFAULT_WARNING;
  
  const [showWarning, setShowWarning] = useState(false);
  const timeoutRef = useRef<number | null>(null);
  const warningTimeoutRef = useRef<number | null>(null);
  // Add a ref to track the last dispatch time to prevent excessive dispatches
  const lastDispatchRef = useRef<number>(Date.now());

  // Function to reset the timeouts
  const resetTimeouts = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    if (warningTimeoutRef.current) {
      clearTimeout(warningTimeoutRef.current);
    }
    
    // Only update last active timestamp if it's been at least 5 seconds since last update
    // This prevents excessive Redux dispatches
    const now = Date.now();
    if (now - lastDispatchRef.current > 5000) {
      dispatch(updateLastActive());
      lastDispatchRef.current = now;
    }
    
    // Set warning timeout
    warningTimeoutRef.current = window.setTimeout(() => {
      setShowWarning(true);
    }, timeoutDuration - warningDuration);
    
    // Set logout timeout
    timeoutRef.current = window.setTimeout(() => {
      dispatch(logout());
      setShowWarning(false);
    }, timeoutDuration);
  }, [dispatch, timeoutDuration, warningDuration]);

  // Setup the timeouts - only run once on component mount
  useEffect(() => {
    // Initial setup of timeouts
    resetTimeouts();
    
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (warningTimeoutRef.current) {
        clearTimeout(warningTimeoutRef.current);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty dependency array to run only once

  // Track user activity
  useEffect(() => {
    const handleActivity = () => {
      // Only reset timeouts if warning is shown or it's been a while since last reset
      // This prevents excessive updates
      const now = Date.now();
      if (showWarning || now - lastDispatchRef.current > 5000) {
        resetTimeouts();
        if (showWarning) {
          setShowWarning(false);
        }
      }
    };
    
    // Throttled event listeners to prevent excessive updates
    const throttledHandler = () => {
      // Only handle events if it's been at least 500ms since the last one
      const now = Date.now();
      if (now - lastDispatchRef.current > 500) {
        handleActivity();
      }
    };
    
    // Add event listeners for user activity
    window.addEventListener('mousemove', throttledHandler, { passive: true });
    window.addEventListener('mousedown', handleActivity);
    window.addEventListener('keypress', handleActivity);
    window.addEventListener('touchmove', throttledHandler, { passive: true });
    window.addEventListener('scroll', throttledHandler, { passive: true });
    
    return () => {
      // Clean up event listeners
      window.removeEventListener('mousemove', throttledHandler);
      window.removeEventListener('mousedown', handleActivity);
      window.removeEventListener('keypress', handleActivity);
      window.removeEventListener('touchmove', throttledHandler);
      window.removeEventListener('scroll', throttledHandler);
    };
  }, [resetTimeouts, showWarning]);

  // Function to extend the session
  const extendSession = useCallback(() => {
    resetTimeouts();
    setShowWarning(false);
  }, [resetTimeouts]);

  return {
    showWarning,
    extendSession,
    timeLeft: Math.floor(warningDuration / 1000), // in seconds
    warningMessage: t('sessionTimeoutWarning', { 
      minutes: Math.floor(warningDuration / 60000) 
    }),
  };
}; 