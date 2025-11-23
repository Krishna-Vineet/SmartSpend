// src/services/api.js
import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
  withCredentials: true, // Important for cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Skip adding auth header for auth endpoints
    const isAuthEndpoint = ['/auth/login', '/auth/register', '/auth/verify-token'].some(path => 
      config.url.endsWith(path)
    );

    if (!isAuthEndpoint) {
      const token = localStorage.getItem('smartspend_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Handle network errors
    if (!error.response) {
      console.error('Network error:', error.message);
      return Promise.reject({ message: 'Network error. Please check your connection.' });
    }

    const { status, data } = error.response;
    const originalRequest = error.config;

    // Handle 401 Unauthorized
    if (status === 401) {
      // Don't redirect if we're already on the auth page
      if (window.location.pathname !== '/auth') {
        localStorage.removeItem('smartspend_token');
        localStorage.removeItem('smartspend_user');
        
        // Only redirect if not already on the login page
        if (!window.location.pathname.startsWith('/auth')) {
          window.location.href = '/auth';
        }
      }
      return Promise.reject({ message: data?.message || 'Session expired. Please log in again.' });
    }

    // Handle other errors
    const errorMessage = data?.message || error.message || 'An error occurred';
    return Promise.reject({ message: errorMessage, status });
  }
);

// Auth services
export const authService = {
  login: async (credentials) => {
    try {
      const response = await api.post('/auth/login', credentials);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response;
    } catch (error) {
      throw error.response?.data || error;
    }
  },
  
  logout: async () => {
    try {
      const token = localStorage.getItem('smartspend_token');
      if (token) {
        await api.post('/auth/logout', {}, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  },
  
  verifyToken: async (data) => {
    try {
      const response = await api.post('/auth/verify-token', data);
      return response;
    } catch (error) {
      console.error('Token verification failed:', error);
      throw error.response?.data || error;
    }
  },
};

// Transaction services
export const transactionService = {
  getAllTransactions: () => api.get('/transactions/all'),
  uploadFile: (formData) => api.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  }),
};

export default api;