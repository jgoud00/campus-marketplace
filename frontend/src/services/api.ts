import axios from 'axios';

// Get base URL from environment variable
export const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || '';

// Create configured Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // increased timeout for image uploads etc
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for API calls
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for API calls
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // If the error is a 401 Unauthorized, clear auth and redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      // Dispatch a custom event to notify the AuthContext
      window.dispatchEvent(new Event('auth:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export default api;
