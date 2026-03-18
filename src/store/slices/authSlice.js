import { createSlice } from '@reduxjs/toolkit';
import { tenantManager } from '../../core/tenant/tenantManager';

// Restore user from localStorage
const savedUser = localStorage.getItem('user');

const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  token: localStorage.getItem('token') || null,
  tenant: tenantManager.getTenantId() || null,
  isAuthenticated: !!localStorage.getItem('token'),
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.accessToken;
      state.tenant = action.payload.tenant;
      state.isAuthenticated = true;
      localStorage.setItem('token', action.payload.accessToken);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
      tenantManager.setTenantId(action.payload.tenant);
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.tenant = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      tenantManager.clearTenantId();
    },
  },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
