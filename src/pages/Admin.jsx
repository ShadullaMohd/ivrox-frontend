import React, { useEffect, useState } from 'react';
import { authService } from '../core/services/authService';
import { ROLE_LABELS } from '../core/permissions/roles';
import { Shield, UserPlus, Users } from 'lucide-react';
import Loader from '../shared/components/Loader';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authService.getUsers().then(u => {
      setUsers(u);
      setLoading(false);
    });
  }, []);

  if (loading) return <Loader text="Loading users..." />;

  return (
    <div className="space-y-6">
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="p-2 bg-brand-100 rounded-lg text-brand-600">
              <Shield size={20} />
            </div>
            <h1 className="text-3xl font-bold leading-relaxed text-surface-900 font-outfit">User Management</h1>
          </div>
          <p className="mt-1 text-sm text-surface-500">
            Manage all system users, roles, and access permissions.
          </p>
        </div>
        <button className="mt-4 sm:mt-0 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl bg-brand-600 text-white hover:bg-brand-700 transition shadow-md">
          <UserPlus size={16} /> Add User
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden">
        <table className="min-w-full divide-y divide-surface-200">
          <thead className="bg-surface-50">
            <tr>
              <th className="px-6 py-3.5 text-left text-xs font-bold text-surface-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3.5 text-left text-xs font-bold text-surface-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3.5 text-left text-xs font-bold text-surface-500 uppercase tracking-wider">Role</th>
              <th className="px-6 py-3.5 text-left text-xs font-bold text-surface-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-surface-100">
            {users.map((user) => (
              <tr key={user.id} className="hover:bg-surface-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-400 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                      {user.name.charAt(0)}
                    </div>
                    <span className="text-sm font-semibold text-surface-900">{user.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-surface-600">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200">
                    {ROLE_LABELS[user.role] || user.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
