import api from '../api/axiosInstance';
import { ROLES } from '../permissions/roles';

// ─── Role-Specific Dashboard Configurations ─────────────────────────────────

const DASHBOARD_CONFIGS = {
  // Super Super Admin & Super Admin: full system overview
  [ROLES.SUPER_SUPER_ADMIN]: {
    title: 'Founder Dashboard',
    subtitle: 'Complete system performance & control center',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Total Students',       value: '1,847',  trend: '+18%' },
      { id: 'w2', type: 'metric', title: 'Active Applications',   value: '342',    trend: '+12%' },
      { id: 'w3', type: 'metric', title: 'Partner Revenue (₹)',   value: '₹12.4L', trend: '+24%' },
      { id: 'w4', type: 'metric', title: 'Job Placements',        value: '89',     trend: '+8%' },
      { id: 'w5', type: 'bar', title: 'Monthly Applications', data: [
        { name: 'Oct', value: 45 }, { name: 'Nov', value: 62 }, { name: 'Dec', value: 78 },
        { name: 'Jan', value: 95 }, { name: 'Feb', value: 110 }, { name: 'Mar', value: 134 }
      ]},
      { id: 'w6', type: 'pie', title: 'Students by Country', data: [
        { name: 'UK', value: 520 }, { name: 'Canada', value: 380 }, { name: 'USA', value: 290 },
        { name: 'Australia', value: 340 }, { name: 'Germany', value: 180 }, { name: 'Other', value: 137 }
      ]},
    ]
  },
  [ROLES.SUPER_ADMIN]: {
    title: 'Operations Dashboard',
    subtitle: 'Daily operational metrics & team activity',
    widgets: [
      { id: 'w1', type: 'metric', title: 'New Leads Today',       value: '27',    trend: '+5' },
      { id: 'w2', type: 'metric', title: 'Pending Applications',  value: '64',    trend: '-3' },
      { id: 'w3', type: 'metric', title: 'Documents to Verify',   value: '18',    trend: '-7' },
      { id: 'w4', type: 'metric', title: 'Admissions This Month', value: '42',    trend: '+15%' },
      { id: 'w5', type: 'bar', title: 'Weekly Lead Intake', data: [
        { name: 'Mon', value: 12 }, { name: 'Tue', value: 18 }, { name: 'Wed', value: 15 },
        { name: 'Thu', value: 22 }, { name: 'Fri', value: 20 }, { name: 'Sat', value: 8 }
      ]},
      { id: 'w6', type: 'pie', title: 'Lead Sources', data: [
        { name: 'Self Signup', value: 400 }, { name: 'Partner', value: 350 },
        { name: 'Teacher', value: 220 }, { name: 'Refer & Earn', value: 130 }
      ]},
    ]
  },
  [ROLES.TELECALLER]: {
    title: 'Telecaller Dashboard',
    subtitle: 'Your call queue & conversion performance',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Calls Today',           value: '34',    trend: '+8' },
      { id: 'w2', type: 'metric', title: 'Leads Contacted',       value: '28',    trend: '+5' },
      { id: 'w3', type: 'metric', title: 'Interested',            value: '12',    trend: '+3' },
      { id: 'w4', type: 'metric', title: 'Ready for Processing',  value: '6',     trend: '+2' },
      { id: 'w5', type: 'bar', title: 'Weekly Call Volume', data: [
        { name: 'Mon', value: 32 }, { name: 'Tue', value: 28 }, { name: 'Wed', value: 35 },
        { name: 'Thu', value: 40 }, { name: 'Fri', value: 38 }
      ]},
      { id: 'w6', type: 'pie', title: 'Call Outcomes', data: [
        { name: 'Interested', value: 12 }, { name: 'Not Interested', value: 5 },
        { name: 'Call Back', value: 8 }, { name: 'Not Connected', value: 3 }
      ]},
    ]
  },
  [ROLES.PROCESSING_TEAM]: {
    title: 'Processing Dashboard',
    subtitle: 'Application pipeline & document status',
    widgets: [
      { id: 'w1', type: 'metric', title: 'In Pipeline',           value: '64',    trend: '+10' },
      { id: 'w2', type: 'metric', title: 'Docs Pending',          value: '23',    trend: '-4' },
      { id: 'w3', type: 'metric', title: 'Submitted to Uni',      value: '18',    trend: '+6' },
      { id: 'w4', type: 'metric', title: 'Offer Letters',         value: '8',     trend: '+3' },
      { id: 'w5', type: 'bar', title: 'Application Status Breakdown', data: [
        { name: 'Applied', value: 30 }, { name: 'Docs Pending', value: 23 },
        { name: 'Submitted', value: 18 }, { name: 'Offer', value: 8 }, { name: 'Confirmed', value: 5 }
      ]},
      { id: 'w6', type: 'pie', title: 'Applications by Country', data: [
        { name: 'UK', value: 28 }, { name: 'Canada', value: 18 },
        { name: 'Australia', value: 12 }, { name: 'USA', value: 6 }
      ]},
    ]
  },
  [ROLES.UNIVERSITY_TEAM]: {
    title: 'University Dashboard',
    subtitle: 'Master data & course catalog status',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Universities',        value: '156',    trend: '+12' },
      { id: 'w2', type: 'metric', title: 'Active Courses',      value: '892',    trend: '+34' },
      { id: 'w3', type: 'metric', title: 'Countries Covered',   value: '8',      trend: '+0' },
      { id: 'w4', type: 'metric', title: 'Data Updates (7d)',    value: '47',     trend: '+15' },
      { id: 'w5', type: 'bar', title: 'Universities by Country', data: [
        { name: 'UK', value: 45 }, { name: 'Canada', value: 32 }, { name: 'USA', value: 28 },
        { name: 'Australia', value: 22 }, { name: 'Germany', value: 15 }, { name: 'Other', value: 14 }
      ]},
      { id: 'w6', type: 'pie', title: 'Course Types', data: [
        { name: 'Masters', value: 450 }, { name: 'UG', value: 280 },
        { name: 'PhD', value: 100 }, { name: 'Diploma', value: 62 }
      ]},
    ]
  },
  [ROLES.FINANCE_TEAM]: {
    title: 'Finance Dashboard',
    subtitle: 'Payouts, wallet & invoice tracking',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Total Payouts (₹)',    value: '₹18.6L', trend: '+22%' },
      { id: 'w2', type: 'metric', title: 'Pending Payouts',      value: '₹3.2L',  trend: '-8%' },
      { id: 'w3', type: 'metric', title: 'Partner Payouts',      value: '₹12.1L', trend: '+18%' },
      { id: 'w4', type: 'metric', title: 'Job Portal Revenue',   value: '₹6.5L',  trend: '+30%' },
      { id: 'w5', type: 'bar', title: 'Monthly Payouts (₹ Lakhs)', data: [
        { name: 'Oct', value: 2.1 }, { name: 'Nov', value: 2.8 }, { name: 'Dec', value: 3.2 },
        { name: 'Jan', value: 3.8 }, { name: 'Feb', value: 3.5 }, { name: 'Mar', value: 3.2 }
      ]},
      { id: 'w6', type: 'pie', title: 'Payout Distribution', data: [
        { name: 'Partners', value: 12.1 }, { name: 'Teachers', value: 4.2 },
        { name: 'Consultants', value: 2.3 }
      ]},
    ]
  },
  [ROLES.PARTNER]: {
    title: 'Partner Dashboard',
    subtitle: 'Your students, earnings & performance',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Students Added',       value: '45',    trend: '+6' },
      { id: 'w2', type: 'metric', title: 'Applications Active',  value: '18',    trend: '+4' },
      { id: 'w3', type: 'metric', title: 'Total Earnings (₹)',   value: '₹2.5L', trend: '+15%' },
      { id: 'w4', type: 'metric', title: 'Pending Payout (₹)',   value: '₹45K',  trend: '-₹10K' },
      { id: 'w5', type: 'bar', title: 'Monthly Students Added', data: [
        { name: 'Oct', value: 5 }, { name: 'Nov', value: 8 }, { name: 'Dec', value: 6 },
        { name: 'Jan', value: 10 }, { name: 'Feb', value: 9 }, { name: 'Mar', value: 7 }
      ]},
      { id: 'w6', type: 'pie', title: 'Application Outcomes', data: [
        { name: 'Admitted', value: 12 }, { name: 'In Progress', value: 18 },
        { name: 'Rejected', value: 3 }
      ]},
    ]
  },
  [ROLES.TEACHER]: {
    title: 'Teacher Dashboard',
    subtitle: 'Student referrals & earnings overview',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Students Shared',      value: '32',    trend: '+4' },
      { id: 'w2', type: 'metric', title: 'Applications Made',    value: '14',    trend: '+3' },
      { id: 'w3', type: 'metric', title: 'Total Earnings (₹)',   value: '₹1.2L', trend: '+10%' },
      { id: 'w4', type: 'metric', title: 'Pending Payout (₹)',   value: '₹20K',  trend: '-₹5K' },
      { id: 'w5', type: 'bar', title: 'Monthly Referrals', data: [
        { name: 'Oct', value: 4 }, { name: 'Nov', value: 6 }, { name: 'Dec', value: 5 },
        { name: 'Jan', value: 8 }, { name: 'Feb', value: 5 }, { name: 'Mar', value: 4 }
      ]},
      { id: 'w6', type: 'pie', title: 'Student Outcomes', data: [
        { name: 'Admitted', value: 8 }, { name: 'In Progress', value: 14 },
        { name: 'Rejected', value: 2 }
      ]},
    ]
  },
  [ROLES.STUDENT]: {
    title: 'My Dashboard',
    subtitle: 'Your application journey at a glance',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Applications',         value: '3',     trend: '+1' },
      { id: 'w2', type: 'metric', title: 'Offer Letters',        value: '1',     trend: '+1' },
      { id: 'w3', type: 'metric', title: 'Documents Uploaded',   value: '8',     trend: '+2' },
      { id: 'w4', type: 'metric', title: 'Pending Documents',    value: '2',     trend: '-1' },
      { id: 'w5', type: 'bar', title: 'Application Timeline', data: [
        { name: 'Applied', value: 3 }, { name: 'Docs Done', value: 2 },
        { name: 'Submitted', value: 1 }, { name: 'Offer', value: 1 }
      ]},
      { id: 'w6', type: 'pie', title: 'Documents Status', data: [
        { name: 'Verified', value: 6 }, { name: 'Uploaded', value: 2 },
        { name: 'Pending', value: 2 }
      ]},
    ]
  },
  [ROLES.CONSULTANT]: {
    title: 'Consultant Dashboard',
    subtitle: 'Job applications, candidates & invoice status',
    widgets: [
      { id: 'w1', type: 'metric', title: 'Jobs Applied To',      value: '5',     trend: '+2' },
      { id: 'w2', type: 'metric', title: 'Candidates Uploaded',  value: '23',    trend: '+8' },
      { id: 'w3', type: 'metric', title: 'Shortlisted',          value: '12',    trend: '+4' },
      { id: 'w4', type: 'metric', title: 'Invoice Total (₹)',    value: '₹3.5L', trend: '+₹1L' },
      { id: 'w5', type: 'bar', title: 'Candidates per Job', data: [
        { name: 'JOB-001', value: 5 }, { name: 'JOB-002', value: 3 },
        { name: 'JOB-003', value: 8 }, { name: 'JOB-004', value: 4 }, { name: 'JOB-005', value: 3 }
      ]},
      { id: 'w6', type: 'pie', title: 'Invoice Stages', data: [
        { name: 'Stage 1', value: 3 }, { name: 'Stage 2', value: 2 },
        { name: 'Final', value: 1 }, { name: 'Not Started', value: 2 }
      ]},
    ]
  },
};

// Default fallback
const DEFAULT_DASHBOARD = DASHBOARD_CONFIGS[ROLES.SUPER_ADMIN];

export const dashboardService = {
  getDashboardConfig: async (userRole) => {
    // return (await api.get('/dashboard')).data;
    return new Promise(resolve => setTimeout(() => {
      resolve(DASHBOARD_CONFIGS[userRole] || DEFAULT_DASHBOARD);
    }, 500));
  }
};
