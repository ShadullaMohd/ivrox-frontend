import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LogOut, User, Menu, Building, Bell } from 'lucide-react';
import { logout } from '../../store/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../utils/constants';
import { ROLE_LABELS } from '../../core/permissions/roles';

export default function Topbar({ setSidebarOpen }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, tenant } = useSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate(ROUTES.LOGIN);
  };

  const roleLabel = user?.role ? (ROLE_LABELS[user.role] || user.role) : 'User';

  return (
    <header className="sticky top-0 z-40 flex h-20 shrink-0 items-center gap-x-6 border-b border-surface-200/50 bg-white/60 backdrop-blur-xl px-4 shadow-sm sm:px-6 lg:px-10 transition-all">
      <button 
        type="button" 
        className="-m-2.5 p-2.5 text-surface-700 hover:text-brand-600 transition-colors lg:hidden"
        onClick={() => setSidebarOpen(true)}
      >
        <span className="sr-only">Open sidebar</span>
        <Menu className="h-6 w-6" aria-hidden="true" />
      </button>

      {/* Global Search */}
      <div className="hidden lg:flex flex-1 max-w-md">
        <div className="relative w-full">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <svg className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
            </svg>
          </div>
          <input
            id="search"
            className="block w-full rounded-full border-0 py-2.5 pl-10 pr-3 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-brand-500 sm:text-sm sm:leading-6 bg-surface-50/50 backdrop-blur-xs transition-all outline-none"
            placeholder="Search students, applications, universities..."
            type="search"
          />
        </div>
      </div>

      <div className="flex flex-1 gap-x-4 self-stretch justify-end lg:gap-x-8">
        <div className="flex items-center gap-x-4 lg:gap-x-6">
          
          <button className="text-surface-500 hover:text-brand-500 transition relative p-2">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          </button>
          
          {tenant && (
            <div className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-brand-50 to-blue-50 text-brand-700 font-semibold px-4 py-1.5 rounded-full text-xs border border-brand-200 uppercase tracking-widest shadow-sm">
              <Building size={14} className="text-brand-500" />
              {tenant}
            </div>
          )}
          
          <div className="h-6 w-px bg-surface-200 hidden lg:block" aria-hidden="true" />
          
          <div className="flex items-center gap-x-4 group cursor-pointer">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-400 to-blue-500 p-[2px] shadow-md group-hover:shadow-neon transition-all">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-white text-brand-600">
                <User size={18} />
              </div>
            </div>
            <span className="hidden lg:flex lg:flex-col">
              <span className="text-sm font-bold leading-5 tracking-tight text-surface-900 group-hover:text-brand-600 transition" aria-hidden="true">
                {user?.name || 'User'}
              </span>
              <span className="text-xs font-medium text-surface-500">{roleLabel}</span>
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="ml-2 flex items-center justify-center h-10 w-10 rounded-full bg-surface-100 text-surface-600 hover:text-red-500 hover:bg-red-50 transition-all group"
            title="Logout"
          >
            <LogOut size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
}
