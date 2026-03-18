import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { ROUTES } from '../utils/constants';

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <div className="min-h-screen bg-surface-50 relative selection:bg-brand-500 selection:text-white">
      {/* Background ambient lighting */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-200/20 blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-200/20 blur-[100px]"></div>
      </div>

      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      
      <div className="lg:pl-[280px] flex flex-col min-h-screen relative z-10 transition-all duration-300">
        <Topbar setSidebarOpen={setSidebarOpen} />
        
        <main className="flex-1 overflow-x-hidden">
          <div className="px-4 py-10 sm:px-8 lg:px-12 h-full mx-auto max-w-screen-2xl animate-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
