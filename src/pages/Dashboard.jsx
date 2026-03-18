import React from 'react';
import { useSelector } from 'react-redux';
import DashboardRenderer from '../dynamic-engine/dashboard/DashboardRenderer';
import { Activity } from 'lucide-react';
import { ROLE_LABELS } from '../core/permissions/roles';

export default function Dashboard() {
  const { user } = useSelector((state) => state.auth);
  const roleLabel = user?.role ? (ROLE_LABELS[user.role] || user.role) : '';

  return (
    <div className="space-y-4">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-brand-100 rounded-lg text-brand-600">
              <Activity size={20} />
            </div>
            <h1 className="text-3xl font-bold leading-relaxed text-surface-900 font-outfit">Overview</h1>
          </div>
          <p className="mt-1 text-base text-surface-500">
            Welcome back, <span className="font-semibold text-surface-700">{user?.name || 'User'}</span> — <span className="text-brand-600">{roleLabel}</span>
          </p>
        </div>
        
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button className="bg-white px-4 py-2 text-sm font-semibold rounded-lg border border-surface-200 shadow-sm text-surface-700 hover:bg-surface-50 transition-colors">
            Share Report
          </button>
        </div>
      </div>

      <DashboardRenderer userRole={user?.role} />
    </div>
  );
}
