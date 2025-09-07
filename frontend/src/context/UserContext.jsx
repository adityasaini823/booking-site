import React, { createContext, useContext, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCurrentUser } from '../redux/slices/authSlice';
import { userApi } from '../api/userApi';

const UserContext = createContext();

/**
 * Secure User Context Provider
 * Manages user data persistence using useRef without localStorage
 * Provides user data to all child components
 */
export const UserProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, loading, error } = useSelector(state => state.auth);
  
  // useRef to persist user data across re-renders
  const userDataRef = useRef(null);
  const hasInitializedRef = useRef(false);

  // Update ref when user data changes
  useEffect(() => {
    if (user) {
      userDataRef.current = user;
    }
  }, [user]);

  // Initialize user data on app start
  useEffect(() => {
    if (token && !user && !hasInitializedRef.current && !loading) {
      hasInitializedRef.current = true;
      // Try to get detailed profile data first, fallback to basic user data
      const loadUserData = async () => {
        try {
          const profileResponse = await userApi.getUserProfile();
          if (profileResponse.success && profileResponse.user) {
            // Update Redux with detailed profile data
            dispatch({ type: 'auth/getCurrentUser/fulfilled', payload: profileResponse.user });
          }
        } catch (error) {
          console.log("Profile API failed, using basic user data:", error.message);
          // Fallback to basic user data
          dispatch(getCurrentUser());
        }
      };
      loadUserData();
    }
  }, [dispatch, token, user, loading]);

  // Get current user data (from Redux or ref)
  const getCurrentUserData = () => {
    return user || userDataRef.current;
  };

  const contextValue = {
    user: getCurrentUserData(),
    token,
    isAuthenticated,
    loading,
    error,
    refreshUser: () => dispatch(getCurrentUser())
  };

  return (
    <UserContext.Provider value={contextValue}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook to use user context
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
