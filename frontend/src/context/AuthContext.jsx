// src/context/AuthContext.jsx
import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { authService } from '../services/api';

// Auth state reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_START':
      return { ...state, loading: true, error: null };
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        loading: false,
        isAuthenticated: true,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        loading: false,
        isAuthenticated: false,
        user: null,
        token: null,
        error: action.payload,
      };
    case 'LOGOUT':
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        token: null,
        error: null,
      };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

const AuthContext = createContext();

const initialState = {
  isAuthenticated: false,
  user: null,
  token: localStorage.getItem('smartspend_token'),
  loading: false,
  error: null,
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state from localStorage with token verification
  useEffect(() => {
    const token = localStorage.getItem('smartspend_token');
    const user = localStorage.getItem('smartspend_user');
    
    const initializeAuth = async () => {
      if (token && user) {
        try {
          // Set loading state
          dispatch({ type: 'LOGIN_START' });
          
          // Verify token is still valid
          const response = await authService.verifyToken({ token });
          if (response?.valid) {
            // Update user data from the verification response if available
            const userData = response.user ? response.user : JSON.parse(user);
            
            // Update local storage with fresh user data
            localStorage.setItem('smartspend_user', JSON.stringify(userData));
            
            dispatch({
              type: 'LOGIN_SUCCESS',
              payload: { 
                token, 
                user: userData
              },
            });
          } else {
            // Clear invalid token
            localStorage.removeItem('smartspend_token');
            localStorage.removeItem('smartspend_user');
            dispatch({ type: 'LOGOUT' });
          }
        } catch (error) {
          console.error('Token verification failed:', error);
          localStorage.removeItem('smartspend_token');
          localStorage.removeItem('smartspend_user');
          dispatch({ type: 'LOGOUT' });
        }
      } else {
        // No token found, ensure we're in a clean state
        dispatch({ type: 'LOGOUT' });
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await authService.login({ email, password });
      if (response?.token) {
        // Store token and user data
        localStorage.setItem('smartspend_token', response.token);
        localStorage.setItem('smartspend_user', JSON.stringify(response.user || {}));
        
        // Update auth state
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { 
            user: response.user || {}, 
            token: response.token 
          },
        });
        return { success: true };
      }
      throw new Error(response?.message || 'Invalid response from server');
    } catch (error) {
      // Clear any partial auth data on error
      localStorage.removeItem('smartspend_token');
      localStorage.removeItem('smartspend_user');
      
      const errorMessage = error.response?.data?.message || error.message || 'Login failed';
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: 'LOGIN_START' });
    try {
      const response = await authService.register({ name, email, password });
      if (response?.token) {
        // Store token and user data
        localStorage.setItem('smartspend_token', response.token);
        localStorage.setItem('smartspend_user', JSON.stringify(response.user || {}));
        
        // Update auth state
        dispatch({
          type: 'LOGIN_SUCCESS',
          payload: { 
            user: response.user || {}, 
            token: response.token 
          },
        });
        return { success: true };
      }
      throw new Error(response?.message || 'Invalid response from server');
    } catch (error) {
      // Clear any partial auth data on error
      localStorage.removeItem('smartspend_token');
      localStorage.removeItem('smartspend_user');
      
      const errorMessage = error.response?.data?.message || error.message || 'Registration failed';
      dispatch({ type: 'LOGIN_FAILURE', payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    try {
      const token = localStorage.getItem('smartspend_token');
      if (token) {
        await authService.logout({ token });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local storage and state, even if server logout fails
      localStorage.removeItem('smartspend_token');
      localStorage.removeItem('smartspend_user');
      dispatch({ type: 'LOGOUT' });
    }
  };

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, []);

  // Add token to all authenticated requests
  const getAuthHeaders = useCallback(() => {
    const token = localStorage.getItem('smartspend_token');
    return token ? { 'Authorization': `Bearer ${token}` } : {};
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        register,
        logout,
        clearError,
        getAuthHeaders,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};