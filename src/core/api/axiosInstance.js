import axios from 'axios';
import { tenantManager } from '../tenant/tenantManager';

// Ideally from env variable (e.g., import.meta.env.VITE_API_BASE_URL)
export const API_BASE_URL = 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach token & tenant
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    const tenantId = tenantManager.getTenantId();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    if (tenantId) {
      config.headers['X-Tenant-Id'] = tenantId;
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for global error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear storage and enforce relogin
      localStorage.removeItem('token');
      localStorage.removeItem('tenantId');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
