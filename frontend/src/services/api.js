// src/services/api.js
import axios from 'axios';

// const API_URL = process.env.NODE_ENV === 'production' 
//   ? '/api'
//   : 'http://localhost:5000/api';
const API_URL = '/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors (401, 403, 500, etc.)
    if (error.response) {
      if (error.response.status === 401) {
        // Handle unauthorized - redirect to login
        window.location.href = '/login';
      } else if (error.response.status === 503) {
        // Handle maintenance mode
        window.location.href = '/maintenance';
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;