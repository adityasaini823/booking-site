import React, { createContext, useContext, useRef, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getCurrentUser } from '../redux/slices/authSlice';
import { userApi } from '../api/userApi';

const UserContext = createContext();


export const UserProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { user, token, isAuthenticated, loading, error } = useSelector(state => state.auth);
  
 
  const userDataRef = useRef(null);
  const hasInitializedRef = useRef(false);

 
  useEffect(() => {
    if (user) {
      userDataRef.current = user;
    }
  }, [user]);

  useEffect(() => {
    if (token && !user && !hasInitializedRef.current && !loading) {
      hasInitializedRef.current = true;
      
      const loadUserData = async () => {
        try {
          const profileResponse = await userApi.getUserProfile();
          if (profileResponse.success && profileResponse.user) {
          
            dispatch({ type: 'auth/getCurrentUser/fulfilled', payload: profileResponse.user });
          }
        } catch (error) {
          console.log("Profile API failed, using basic user data:", error.message);
         
          dispatch(getCurrentUser());
        }
      };
      loadUserData();
    }
  }, [dispatch, token, user, loading]);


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


export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
