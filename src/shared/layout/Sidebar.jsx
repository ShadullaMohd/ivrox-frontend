import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, Settings, X, Database, Workflow, ShoppingBag,
  Phone, FileText, FolderOpen, Search, MessageSquare, Handshake,
  GraduationCap, Wallet, Briefcase, UserCheck, Shield
} from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { metadataService } from '../../core/services/metadataService';
import { setModules } from '../../store/slices/metadataSlice';
import { ROLE_MODULE_ACCESS } from '../../core/permissions/roles';
import clsx from 'clsx';
import { ROUTES } from '../utils/constants';

const IconMap = {
  Activity:       <Workflow className="h-5 w-5 shrink-0" />,
  Users:          <Users className="h-5 w-5 shrink-0" />,
  Database:       <Database className="h-5 w-5 shrink-0" />,
  Phone:          <Phone className="h-5 w-5 shrink-0" />,
  FileText:       <FileText className="h-5 w-5 shrink-0" />,
  FolderOpen:     <FolderOpen className="h-5 w-5 shrink-0" />,
  Search:         <Search className="h-5 w-5 shrink-0" />,
  MessageSquare:  <MessageSquare className="h-5 w-5 shrink-0" />,
  Handshake:      <Handshake className="h-5 w-5 shrink-0" />,
  GraduationCap:  <GraduationCap className="h-5 w-5 shrink-0" />,
  Wallet:         <Wallet className="h-5 w-5 shrink-0" />,
  Briefcase:      <Briefcase className="h-5 w-5 shrink-0" />,
  UserCheck:      <UserCheck className="h-5 w-5 shrink-0" />,
  Shield:         <Shield className="h-5 w-5 shrink-0" />,
  default:        <ShoppingBag className="h-5 w-5 shrink-0" />
};

// Group labels for sidebar sections
const GROUP_ORDER = ['CRM', 'University', 'Communication', 'External', 'Finance', 'Jobs', 'Admin'];
const GROUP_LABELS = {
  CRM: 'Study Abroad CRM',
  University: 'University Hub',
  Communication: 'Communication',
  External: 'External Users',
  Finance: 'Finance & Payouts',
  Jobs: 'Job Portal',
  Admin: 'Administration',
};

export default function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const dispatch = useDispatch();
  const { modules } = useSelector((state) => state.metadata);
  const { user } = useSelector((state) => state.auth);

  const userRole = user?.role || '';

  useEffect(() => {
    metadataService.getModules().then(res => dispatch(setModules(res)));
  }, [dispatch]);

  // Filter modules based on RBAC
  const allowedModuleIds = ROLE_MODULE_ACCESS[userRole] || [];
  const filteredModules = modules.filter(m => allowedModuleIds.includes(m.id));

  // Group filtered modules
  const groupedModules = {};
  filteredModules.forEach(m => {
    const group = m.group || 'Other';
    if (!groupedModules[group]) groupedModules[group] = [];
    groupedModules[group].push(m);
  });

  const coreLinks = [
    { name: 'Dashboard', href: ROUTES.DASHBOARD, icon: <LayoutDashboard className="h-5 w-5 shrink-0" /> },
  ];

  const renderNavList = (links, isDynamic = false) => (
    <ul role="list" className="-mx-2 space-y-1 mt-2">
      {links.map((item) => (
        <li key={item.name || item.id}>
          <NavLink
            to={item.href || `${ROUTES.MODULE_BASE}/${item.id}`}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) => clsx(
              isActive 
                ? 'bg-brand-500/10 text-brand-400 border-l-4 border-brand-400 shadow-[inset_0_0_15px_rgba(20,184,166,0.1)]' 
                : 'text-surface-400 hover:text-white hover:bg-surface-800/50 hover:pl-4 border-l-4 border-transparent',
              'group flex gap-x-3 p-2.5 text-sm leading-6 font-medium transition-all duration-300 rounded-r-xl'
            )}
          >
            <span className={clsx("transition-transform duration-300 group-hover:scale-110", "group-hover:text-brand-300")}>
              {isDynamic ? (IconMap[item.icon] || IconMap.default) : item.icon}
            </span>
            {item.name}
          </NavLink>
        </li>
      ))}
    </ul>
  );

  const renderGroupedModules = () => (
    GROUP_ORDER
      .filter(g => groupedModules[g]?.length > 0)
      .map((group, idx) => (
        <div key={group} className={idx > 0 ? 'mt-5' : ''}>
          <div className="text-[10px] font-bold text-surface-600 uppercase tracking-[0.15em] ml-2 mb-1">
            {GROUP_LABELS[group] || group}
          </div>
          {renderNavList(groupedModules[group], true)}
        </div>
      ))
  );

  const sidebarContent = (
    <nav className="flex flex-1 flex-col px-4 mt-4 overflow-y-auto scrollbar-thin">
      <div className="text-[10px] font-bold text-surface-600 uppercase tracking-[0.15em] ml-2 mb-1">Core</div>
      {renderNavList(coreLinks)}
      
      <div className="mt-5 mb-3 border-t border-surface-800/50 mx-2"></div>
      
      {renderGroupedModules()}
    </nav>
  );

  return (
    <>
      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="relative z-50 lg:hidden">
          <div className="fixed inset-0 bg-surface-950/80 backdrop-blur-sm transition-opacity" onClick={() => setSidebarOpen(false)} />
          <div className="fixed inset-0 flex">
            <div className="relative flex w-full max-w-xs flex-1 transform transition duration-500 ease-in-out">
              <div className="flex grow flex-col overflow-y-auto bg-surface-900 border-r border-surface-800 pb-4 shadow-2xl">
                <div className="flex h-20 items-center justify-between px-6 border-b border-surface-800">
                  <h1 className="text-2xl font-bold text-gradient tracking-widest font-outfit uppercase">IVROX</h1>
                  <button type="button" className="-m-2.5 p-2.5 text-surface-400 hover:text-white" onClick={() => setSidebarOpen(false)}>
                    <X className="h-6 w-6" aria-hidden="true" />
                  </button>
                </div>
                {sidebarContent}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:fixed lg:inset-y-0 lg:z-50 lg:flex lg:w-[280px] lg:flex-col">
        <div className="flex grow flex-col overflow-y-auto bg-surface-950 text-white border-r border-surface-800 shadow-2xl z-10">
          <div className="flex h-24 items-center shrink-0 px-8">
            <div className="flex items-center gap-3 w-full">
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-blue-600 shadow-neon">
                <span className="text-white font-bold text-xl drop-shadow-md">I</span>
              </div>
              <h1 className="text-2xl font-bold text-white tracking-widest font-outfit">
                IVROX<span className="text-brand-400 bg-clip-text">OS</span>
              </h1>
            </div>
          </div>
          
          {sidebarContent}

          <div className="p-6 mt-auto shrink-0">
            <div className="bg-surface-800/50 rounded-2xl p-4 border border-surface-700/50 text-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-brand-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <p className="text-sm font-medium text-surface-300 relative z-10">IVROX ERP v2.0</p>
              <p className="text-xs text-surface-500 mt-1 relative z-10">Study Abroad + Jobs</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
