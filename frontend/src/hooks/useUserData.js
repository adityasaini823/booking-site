import { useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCurrentUser } from '../redux/slices/authSlice';

/**
 * Secure hook for managing user data persistence
 * Uses useRef to maintain user data across component re-renders
 * without storing sensitive data in localStorage
 */
export const useUserData = () => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, loading, error } = useSelector(state => state.auth);
  
  // useRef to persist user data across re-renders without localStorage
  const userDataRef = useRef(null);
  const hasLoadedUserRef = useRef(false);

  // Update ref when user data changes
  useEffect(() => {
    if (user) {
      userDataRef.current = user;
      hasLoadedUserRef.current = true;
    }
  }, [user]);

  // Load user data if token exists but user data is missing
  useEffect(() => {
    if (token && !user && !hasLoadedUserRef.current && !loading) {
      dispatch(getCurrentUser());
    }
  }, [dispatch, token, user, loading]);

  // Get current user data (from Redux or ref)
  const getCurrentUserData = () => {
    return user || userDataRef.current;
  };

  // Check if user data is available
  const hasUserData = () => {
    return !!(user || userDataRef.current);
  };

  return {
    user: getCurrentUserData(),
    token,
    isAuthenticated,
    loading,
    error,
    hasUserData: hasUserData(),
    refreshUser: () => dispatch(getCurrentUser())
  };
};
