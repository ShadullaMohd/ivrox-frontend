import React, { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ROUTES } from '../shared/utils/constants';
import { logout } from '../store/slices/authSlice';

export default function PrivateRoute() {
  const { isAuthenticated, token } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    // If we're supposedly authenticated but lose the token in local storage, force logout
    if (isAuthenticated && !localStorage.getItem('token')) {
      dispatch(logout());
    }
  }, [isAuthenticated, dispatch]);

  return isAuthenticated ? <Outlet /> : <Navigate to={ROUTES.LOGIN} replace />;
}
