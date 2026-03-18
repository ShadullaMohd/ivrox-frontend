// ─── IVROX ERP: Role-Based Access Control (RBAC) ───────────────────────────

export const ROLES = {
  SUPER_SUPER_ADMIN: 'super_super_admin',
  SUPER_ADMIN: 'super_admin',
  TELECALLER: 'telecaller',
  PROCESSING_TEAM: 'processing_team',
  UNIVERSITY_TEAM: 'university_team',
  FINANCE_TEAM: 'finance_team',
  PARTNER: 'partner',
  TEACHER: 'teacher',
  STUDENT: 'student',
  CONSULTANT: 'consultant',
};

export const ROLE_LABELS = {
  [ROLES.SUPER_SUPER_ADMIN]: 'Super Super Admin (Founder)',
  [ROLES.SUPER_ADMIN]: 'Super Admin (Operations Head)',
  [ROLES.TELECALLER]: 'Telecaller',
  [ROLES.PROCESSING_TEAM]: 'Processing Team',
  [ROLES.UNIVERSITY_TEAM]: 'University Team',
  [ROLES.FINANCE_TEAM]: 'Finance Team',
  [ROLES.PARTNER]: 'Partner',
  [ROLES.TEACHER]: 'Teacher',
  [ROLES.STUDENT]: 'Student',
  [ROLES.CONSULTANT]: 'Consultant',
};

// Module IDs
export const MODULES = {
  DASHBOARD: 'dashboard',
  USER_MANAGEMENT: 'user-management',
  UNIVERSITY_SEARCH: 'university-search',
  STUDENTS: 'students',
  APPLICATIONS: 'applications',
  DOCUMENTS: 'documents',
  LEADS: 'leads',
  TELECALLER_WORKSPACE: 'telecaller-workspace',
  UNIVERSITY_MASTER: 'university-master',
  COMMENTS: 'comments',
  PARTNERS: 'partners',
  TEACHERS: 'teachers',
  FINANCE: 'finance',
  JOB_PORTAL: 'job-portal',
  CONSULTANTS: 'consultants',
};

// ─── Access Matrix: which roles can see which sidebar modules ───────────────
// The dashboard is visible to ALL roles, so it's handled as a core link.
export const ROLE_MODULE_ACCESS = {
  [ROLES.SUPER_SUPER_ADMIN]: [
    MODULES.USER_MANAGEMENT,
    MODULES.UNIVERSITY_SEARCH,
    MODULES.STUDENTS,
    MODULES.APPLICATIONS,
    MODULES.DOCUMENTS,
    MODULES.LEADS,
    MODULES.TELECALLER_WORKSPACE,
    MODULES.UNIVERSITY_MASTER,
    MODULES.COMMENTS,
    MODULES.PARTNERS,
    MODULES.TEACHERS,
    MODULES.FINANCE,
    MODULES.JOB_PORTAL,
    MODULES.CONSULTANTS,
  ],
  [ROLES.SUPER_ADMIN]: [
    MODULES.UNIVERSITY_SEARCH,
    MODULES.STUDENTS,
    MODULES.APPLICATIONS,
    MODULES.DOCUMENTS,
    MODULES.LEADS,
    MODULES.TELECALLER_WORKSPACE,
    MODULES.UNIVERSITY_MASTER,
    MODULES.COMMENTS,
    MODULES.PARTNERS,
    MODULES.TEACHERS,
    MODULES.FINANCE,
    MODULES.JOB_PORTAL,
    MODULES.CONSULTANTS,
  ],
  [ROLES.TELECALLER]: [
    MODULES.LEADS,
    MODULES.TELECALLER_WORKSPACE,
    MODULES.COMMENTS,
  ],
  [ROLES.PROCESSING_TEAM]: [
    MODULES.STUDENTS,
    MODULES.APPLICATIONS,
    MODULES.DOCUMENTS,
    MODULES.UNIVERSITY_SEARCH,
    MODULES.COMMENTS,
  ],
  [ROLES.UNIVERSITY_TEAM]: [
    MODULES.UNIVERSITY_MASTER,
    MODULES.UNIVERSITY_SEARCH,
  ],
  [ROLES.FINANCE_TEAM]: [
    MODULES.FINANCE,
    MODULES.JOB_PORTAL,
  ],
  [ROLES.PARTNER]: [
    MODULES.STUDENTS,
    MODULES.LEADS,
    MODULES.FINANCE,
    MODULES.DOCUMENTS,
  ],
  [ROLES.TEACHER]: [
    MODULES.STUDENTS,
    MODULES.LEADS,
    MODULES.FINANCE,
  ],
  [ROLES.STUDENT]: [
    MODULES.UNIVERSITY_SEARCH,
    MODULES.APPLICATIONS,
    MODULES.DOCUMENTS,
    MODULES.COMMENTS,
  ],
  [ROLES.CONSULTANT]: [
    MODULES.JOB_PORTAL,
    MODULES.CONSULTANTS,
  ],
};

/**
 * Check if a role has access to a specific module.
 */
export function hasModuleAccess(role, moduleId) {
  const access = ROLE_MODULE_ACCESS[role];
  if (!access) return false;
  return access.includes(moduleId);
}
