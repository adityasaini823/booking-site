import React, { createContext, useContext, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCurrentUser } from '../redux/slices/authSlice';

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
      dispatch(getCurrentUser());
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
