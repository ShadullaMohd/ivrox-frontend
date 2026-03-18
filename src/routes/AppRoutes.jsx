import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { ROUTES } from '../shared/utils/constants';

import PrivateRoute from './PrivateRoute';
import MainLayout from '../shared/layout/MainLayout';

import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import Admin from '../pages/Admin';
import DynamicModulePage from '../modules/dynamic/DynamicModulePage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={<Login />} />
      
      <Route element={<PrivateRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.ADMIN} element={<Admin />} />
          
          {/* All dynamic CRM/Job Portal modules */}
          <Route path={`${ROUTES.MODULE_BASE}/:moduleId`} element={<DynamicModulePage />} />
        </Route>
      </Route>
      
      <Route path="*" element={<Navigate to={ROUTES.DASHBOARD} replace />} />
    </Routes>
  );
}
