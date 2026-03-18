import api from '../api/axiosInstance';
import { tenantManager } from '../tenant/tenantManager';
import { ROLES } from '../permissions/roles';

// ─── Mock Users for all 10 roles ────────────────────────────────────────────
const MOCK_USERS = [
  { id: 1,  email: 'founder@ivrox.com',     password: 'admin123',  name: 'Sivakrishna G.',     role: ROLES.SUPER_SUPER_ADMIN },
  { id: 2,  email: 'admin@ivrox.com',       password: 'admin123',  name: 'Priya Sharma',       role: ROLES.SUPER_ADMIN },
  { id: 3,  email: 'telecaller@ivrox.com',   password: 'admin123',  name: 'Ravi Kumar',         role: ROLES.TELECALLER },
  { id: 4,  email: 'processing@ivrox.com',   password: 'admin123',  name: 'Neha Patel',         role: ROLES.PROCESSING_TEAM },
  { id: 5,  email: 'university@ivrox.com',   password: 'admin123',  name: 'Arjun Reddy',        role: ROLES.UNIVERSITY_TEAM },
  { id: 6,  email: 'finance@ivrox.com',      password: 'admin123',  name: 'Meena Iyer',         role: ROLES.FINANCE_TEAM },
  { id: 7,  email: 'partner@ivrox.com',      password: 'admin123',  name: 'Karthik Agencies',   role: ROLES.PARTNER },
  { id: 8,  email: 'teacher@ivrox.com',      password: 'admin123',  name: 'Prof. Suresh Babu',  role: ROLES.TEACHER },
  { id: 9,  email: 'student@ivrox.com',      password: 'admin123',  name: 'Ananya Verma',       role: ROLES.STUDENT },
  { id: 10, email: 'consultant@ivrox.com',   password: 'admin123',  name: 'Global Recruit Co.', role: ROLES.CONSULTANT },
];

export const authService = {
  login: async (email, password) => {
    try {
      // PROD:
      // const response = await api.post('/auth/login', { email, password });
      // return response.data;

      // MOCK BACKEND SIMULATION:
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const found = MOCK_USERS.find(u => u.email === email && u.password === password);
          if (found) {
            resolve({
              accessToken: `mock-jwt-${found.role}-${found.id}`,
              refreshToken: 'mock-refresh-token',
              tenant: 'ivrox-main',
              user: {
                id: found.id,
                name: found.name,
                email: found.email,
                role: found.role
              }
            });
          } else {
            reject(new Error('Invalid email or password'));
          }
        }, 800);
      });
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    tenantManager.clearTenantId();
  },

  /** Returns mock user list for User Management module */
  getUsers: async () => {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(MOCK_USERS.map(({ password, ...rest }) => rest));
      }, 500);
    });
  }
};
