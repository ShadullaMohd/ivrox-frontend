import api from '../api/axiosInstance';

// ─── IVROX ERP: Study Abroad CRM + Job Portal Module Definitions ────────────

const MOCK_MODULES = [
  { id: 'students',             name: 'Students',             icon: 'Users',     group: 'CRM' },
  { id: 'leads',                name: 'Leads',                icon: 'Activity',  group: 'CRM' },
  { id: 'applications',         name: 'Applications',         icon: 'FileText',  group: 'CRM' },
  { id: 'documents',            name: 'Documents',            icon: 'FolderOpen',group: 'CRM' },
  { id: 'telecaller-workspace', name: 'Telecaller Workspace', icon: 'Phone',     group: 'CRM' },
  { id: 'university-search',    name: 'University Search',    icon: 'Search',    group: 'University' },
  { id: 'university-master',    name: 'University Master',    icon: 'Database',  group: 'University' },
  { id: 'comments',             name: 'Comments & Tracking',  icon: 'MessageSquare', group: 'Communication' },
  { id: 'partners',             name: 'Partners',             icon: 'Handshake', group: 'External' },
  { id: 'teachers',             name: 'Teachers',             icon: 'GraduationCap', group: 'External' },
  { id: 'finance',              name: 'Finance & Wallet',     icon: 'Wallet',    group: 'Finance' },
  { id: 'job-portal',           name: 'Job Portal',           icon: 'Briefcase', group: 'Jobs' },
  { id: 'consultants',          name: 'Consultants',          icon: 'UserCheck', group: 'Jobs' },
  { id: 'user-management',      name: 'User Management',      icon: 'Shield',    group: 'Admin' },
];

// ─── Form Schemas per Module ────────────────────────────────────────────────

const MOCK_FORMS = {
  students: {
    moduleId: 'students',
    fields: [
      { name: 'fullName',           type: 'text',   label: 'Full Name',         required: true },
      { name: 'email',              type: 'email',  label: 'Email Address',     required: true },
      { name: 'phone',              type: 'text',   label: 'Phone Number',      required: true },
      { name: 'country',            type: 'select', label: 'Preferred Country', required: true, options: ['USA', 'UK', 'Canada', 'Australia', 'Italy', 'France', 'Germany', 'Dubai'] },
      { name: 'intake',             type: 'select', label: 'Intake',            required: true, options: ['Jan 2026', 'May 2026', 'Sep 2026', 'Jan 2027'] },
      { name: 'courseInterest',     type: 'text',   label: 'Course Interest',   required: false },
      { name: 'highestQualification', type: 'select', label: 'Highest Qualification', required: true, options: ['10th', '12th', 'Diploma', 'Bachelors', 'Masters'] },
      { name: 'academicGap',        type: 'select', label: 'Academic Gap (Years)', required: false, options: ['0', '1', '2', '3', '4+'] },
      { name: 'passportAvailable',  type: 'select', label: 'Passport Available', required: true, options: ['Yes', 'No'] },
      { name: 'source',             type: 'select', label: 'Lead Source',       required: true, options: ['Self Signup', 'Partner', 'Teacher', 'Refer & Earn'] },
    ]
  },
  leads: {
    moduleId: 'leads',
    fields: [
      { name: 'leadName',      type: 'text',   label: 'Lead Name',         required: true },
      { name: 'email',         type: 'email',  label: 'Email',             required: true },
      { name: 'phone',         type: 'text',   label: 'Phone',             required: true },
      { name: 'interestedCountry', type: 'select', label: 'Interested Country', required: false, options: ['USA', 'UK', 'Canada', 'Australia', 'Italy', 'France', 'Germany', 'Dubai'] },
      { name: 'intake',        type: 'select', label: 'Preferred Intake',  required: false, options: ['Jan 2026', 'May 2026', 'Sep 2026', 'Jan 2027'] },
      { name: 'source',        type: 'select', label: 'Source',            required: true, options: ['Student Signup', 'Partner', 'Teacher', 'Refer & Earn'] },
      { name: 'status',        type: 'select', label: 'Lead Status',       required: true, options: ['New', 'Not Connected', 'Interested', 'Not Interested', 'Call Back Later', 'Documents Pending', 'Ready for Processing'] },
    ]
  },
  applications: {
    moduleId: 'applications',
    fields: [
      { name: 'studentName',   type: 'text',   label: 'Student Name',      required: true },
      { name: 'studentId',     type: 'text',   label: 'Student ID',        required: true },
      { name: 'country',       type: 'select', label: 'Country',           required: true, options: ['USA', 'UK', 'Canada', 'Australia', 'Italy', 'France', 'Germany', 'Dubai'] },
      { name: 'university',    type: 'text',   label: 'University',        required: true },
      { name: 'course',        type: 'text',   label: 'Course',            required: true },
      { name: 'intake',        type: 'select', label: 'Intake',            required: true, options: ['Jan 2026', 'May 2026', 'Sep 2026', 'Jan 2027'] },
      { name: 'status',        type: 'select', label: 'Application Status', required: true, options: ['Applied', 'Documents Pending', 'Submitted to University', 'Offer Letter Received', 'Admission Confirmed', 'Rejected'] },
    ]
  },
  documents: {
    moduleId: 'documents',
    fields: [
      { name: 'studentName',  type: 'text',   label: 'Student Name',   required: true },
      { name: 'docType',      type: 'select', label: 'Document Type',  required: true, options: ['Passport', '10th Marksheet', '12th Marksheet', 'Degree Certificate', 'MOI', 'Resume/CV', 'SOP', 'LOR', 'Other'] },
      { name: 'status',       type: 'select', label: 'Status',         required: true, options: ['Uploaded', 'Verified', 'Rejected', 'Pending'] },
      { name: 'uploadedBy',   type: 'select', label: 'Uploaded By',    required: true, options: ['Student', 'Partner', 'Processing Team'] },
    ]
  },
  'telecaller-workspace': {
    moduleId: 'telecaller-workspace',
    fields: [
      { name: 'leadName',       type: 'text',   label: 'Lead Name',         required: true },
      { name: 'phone',          type: 'text',   label: 'Phone',             required: true },
      { name: 'callStatus',     type: 'select', label: 'Call Status',       required: true, options: ['Not Connected', 'Connected - Interested', 'Connected - Not Interested', 'Call Back Later', 'Documents Pending', 'Ready for Processing'] },
      { name: 'interestedCountry', type: 'select', label: 'Country Interest', required: false, options: ['USA', 'UK', 'Canada', 'Australia', 'Italy', 'France', 'Germany', 'Dubai'] },
      { name: 'qualification',  type: 'select', label: 'Highest Qualification', required: false, options: ['10th', '12th', 'Diploma', 'Bachelors', 'Masters'] },
      { name: 'notes',          type: 'text',   label: 'Call Notes',        required: false },
    ]
  },
  'university-search': {
    moduleId: 'university-search',
    fields: [
      { name: 'universityName', type: 'text',   label: 'University Name',   required: true },
      { name: 'country',        type: 'select', label: 'Country',           required: true, options: ['USA', 'UK', 'Canada', 'Australia', 'Italy', 'France', 'Germany', 'Dubai'] },
      { name: 'courseType',     type: 'select', label: 'Course Type',       required: false, options: ['UG', 'Masters', 'PhD', 'Diploma'] },
      { name: 'intake',         type: 'select', label: 'Intake',            required: false, options: ['Jan 2026', 'May 2026', 'Sep 2026', 'Jan 2027'] },
      { name: 'tuitionFee',     type: 'select', label: 'Tuition Fee',       required: false, options: ['< $10K', '$10K - $20K', '$20K - $30K', '> $30K'] },
      { name: 'moiAccepted',    type: 'select', label: 'MOI Accepted',      required: false, options: ['Yes', 'No'] },
      { name: 'interviewRequired', type: 'select', label: 'Interview Required', required: false, options: ['Yes', 'No'] },
    ]
  },
  'university-master': {
    moduleId: 'university-master',
    fields: [
      { name: 'universityName', type: 'text',   label: 'University Name',   required: true },
      { name: 'country',        type: 'select', label: 'Country',           required: true, options: ['USA', 'UK', 'Canada', 'Australia', 'Italy', 'France', 'Germany', 'Dubai'] },
      { name: 'location',       type: 'text',   label: 'City / Location',   required: false },
      { name: 'courseName',     type: 'text',   label: 'Course Name',       required: true },
      { name: 'courseType',     type: 'select', label: 'Course Type',       required: true, options: ['UG', 'Masters', 'PhD', 'Diploma'] },
      { name: 'intake',         type: 'select', label: 'Available Intake',  required: true, options: ['Jan', 'May', 'Sep'] },
      { name: 'tuitionFeeRange', type: 'text',  label: 'Tuition Fee Range', required: false },
      { name: 'moiAccepted',    type: 'select', label: 'MOI Accepted',      required: true, options: ['Yes', 'No'] },
      { name: 'interviewRequired', type: 'select', label: 'Interview Required', required: true, options: ['Yes', 'No'] },
      { name: 'gapAccepted',    type: 'select', label: 'Gap Accepted (Years)', required: false, options: ['0', '1', '2', '3+'] },
    ]
  },
  comments: {
    moduleId: 'comments',
    fields: [
      { name: 'applicationId', type: 'text',   label: 'Application ID',  required: true },
      { name: 'studentName',   type: 'text',   label: 'Student Name',    required: true },
      { name: 'comment',       type: 'text',   label: 'Comment',         required: true },
      { name: 'addedBy',       type: 'text',   label: 'Added By',        required: true },
    ]
  },
  partners: {
    moduleId: 'partners',
    fields: [
      { name: 'partnerName',  type: 'text',   label: 'Partner / Agency Name', required: true },
      { name: 'contactPerson', type: 'text',  label: 'Contact Person',       required: true },
      { name: 'email',        type: 'email',  label: 'Email',                required: true },
      { name: 'phone',        type: 'text',   label: 'Phone',                required: true },
      { name: 'bankName',     type: 'text',   label: 'Bank Name',            required: false },
      { name: 'accountNo',    type: 'text',   label: 'Account Number',       required: false },
      { name: 'ifsc',         type: 'text',   label: 'IFSC Code',            required: false },
      { name: 'status',       type: 'select', label: 'Status',               required: true, options: ['Active', 'Inactive'] },
    ]
  },
  teachers: {
    moduleId: 'teachers',
    fields: [
      { name: 'teacherName',   type: 'text',   label: 'Teacher Name',        required: true },
      { name: 'collegeName',   type: 'text',   label: 'College Name',        required: true },
      { name: 'email',         type: 'email',  label: 'Email',               required: true },
      { name: 'phone',         type: 'text',   label: 'Phone',               required: true },
      { name: 'bankName',      type: 'text',   label: 'Bank Name',           required: false },
      { name: 'accountNo',     type: 'text',   label: 'Account Number',      required: false },
      { name: 'ifsc',          type: 'text',   label: 'IFSC Code',           required: false },
      { name: 'status',        type: 'select', label: 'Status',              required: true, options: ['Active', 'Inactive'] },
    ]
  },
  finance: {
    moduleId: 'finance',
    fields: [
      { name: 'transactionId', type: 'text',   label: 'Transaction ID',      required: true },
      { name: 'applicationId', type: 'text',   label: 'Application ID',      required: true },
      { name: 'payeeName',     type: 'text',   label: 'Payee Name',          required: true },
      { name: 'payeeType',     type: 'select', label: 'Payee Type',          required: true, options: ['Partner', 'Teacher', 'Consultant'] },
      { name: 'amount',        type: 'number', label: 'Amount (₹)',          required: true },
      { name: 'status',        type: 'select', label: 'Payout Status',       required: true, options: ['Pending', 'Paid', 'On Hold'] },
    ]
  },
  'job-portal': {
    moduleId: 'job-portal',
    fields: [
      { name: 'jobTitle',       type: 'text',   label: 'Job Title',           required: true },
      { name: 'country',        type: 'select', label: 'Country',             required: true, options: ['USA', 'UK', 'Canada', 'Australia', 'Germany', 'Dubai', 'Singapore'] },
      { name: 'skills',         type: 'text',   label: 'Required Skills',     required: true },
      { name: 'experienceYears', type: 'number', label: 'Experience (Years)',  required: true },
      { name: 'salary',         type: 'text',   label: 'Salary Range',        required: false },
      { name: 'status',         type: 'select', label: 'Job Status',          required: true, options: ['Open', 'Closed', 'On Hold'] },
    ]
  },
  consultants: {
    moduleId: 'consultants',
    fields: [
      { name: 'consultantName', type: 'text',   label: 'Consultant / Agency', required: true },
      { name: 'email',          type: 'email',  label: 'Email',               required: true },
      { name: 'phone',          type: 'text',   label: 'Phone',               required: true },
      { name: 'jobId',          type: 'text',   label: 'Job ID',              required: true },
      { name: 'candidatesUploaded', type: 'number', label: 'Candidates Uploaded', required: false },
      { name: 'invoiceStage',   type: 'select', label: 'Invoice Stage',       required: true, options: ['Stage 1 - Resume Shortlist', 'Stage 2 - Offer Letter', 'Final - Visa Completed', 'Not Started'] },
      { name: 'invoiceAmount',  type: 'number', label: 'Invoice Amount (₹)',  required: false },
    ]
  },
  'user-management': {
    moduleId: 'user-management',
    fields: [
      { name: 'userName',  type: 'text',   label: 'User Name',  required: true },
      { name: 'email',     type: 'email',  label: 'Email',      required: true },
      { name: 'role',      type: 'select', label: 'Role',       required: true, options: ['Super Super Admin', 'Super Admin', 'Telecaller', 'Processing Team', 'University Team', 'Finance Team', 'Partner', 'Teacher', 'Student', 'Consultant'] },
      { name: 'status',    type: 'select', label: 'Status',     required: true, options: ['Active', 'Inactive'] },
    ]
  },
};

// ─── Table Column Schemas per Module ────────────────────────────────────────

const MOCK_TABLES = {
  students: {
    columns: [
      { key: 'fullName',      label: 'Full Name' },
      { key: 'email',         label: 'Email' },
      { key: 'phone',         label: 'Phone' },
      { key: 'country',       label: 'Country' },
      { key: 'intake',        label: 'Intake' },
      { key: 'highestQualification', label: 'Qualification' },
      { key: 'source',        label: 'Source' },
    ]
  },
  leads: {
    columns: [
      { key: 'leadName', label: 'Lead Name' },
      { key: 'email',    label: 'Email' },
      { key: 'phone',    label: 'Phone' },
      { key: 'interestedCountry', label: 'Country' },
      { key: 'source',   label: 'Source' },
      { key: 'status',   label: 'Status' },
    ]
  },
  applications: {
    columns: [
      { key: 'applicationId', label: 'App ID' },
      { key: 'studentName',   label: 'Student' },
      { key: 'university',    label: 'University' },
      { key: 'course',        label: 'Course' },
      { key: 'country',       label: 'Country' },
      { key: 'intake',        label: 'Intake' },
      { key: 'status',        label: 'Status' },
    ]
  },
  documents: {
    columns: [
      { key: 'studentName', label: 'Student' },
      { key: 'docType',     label: 'Document Type' },
      { key: 'status',      label: 'Status' },
      { key: 'uploadedBy',  label: 'Uploaded By' },
    ]
  },
  'telecaller-workspace': {
    columns: [
      { key: 'leadName',    label: 'Lead Name' },
      { key: 'phone',       label: 'Phone' },
      { key: 'callStatus',  label: 'Call Status' },
      { key: 'interestedCountry', label: 'Country' },
      { key: 'qualification', label: 'Qualification' },
    ]
  },
  'university-search': {
    columns: [
      { key: 'universityName', label: 'University' },
      { key: 'country',     label: 'Country' },
      { key: 'courseType',   label: 'Type' },
      { key: 'intake',      label: 'Intake' },
      { key: 'tuitionFee',  label: 'Tuition Fee' },
      { key: 'moiAccepted', label: 'MOI' },
      { key: 'interviewRequired', label: 'Interview' },
    ]
  },
  'university-master': {
    columns: [
      { key: 'universityName', label: 'University' },
      { key: 'country',     label: 'Country' },
      { key: 'courseName',  label: 'Course' },
      { key: 'courseType',   label: 'Type' },
      { key: 'intake',      label: 'Intake' },
      { key: 'moiAccepted', label: 'MOI' },
    ]
  },
  comments: {
    columns: [
      { key: 'applicationId', label: 'App ID' },
      { key: 'studentName',   label: 'Student' },
      { key: 'comment',       label: 'Comment' },
      { key: 'addedBy',       label: 'Added By' },
    ]
  },
  partners: {
    columns: [
      { key: 'partnerName', label: 'Partner Name' },
      { key: 'contactPerson', label: 'Contact' },
      { key: 'email',      label: 'Email' },
      { key: 'phone',      label: 'Phone' },
      { key: 'status',     label: 'Status' },
    ]
  },
  teachers: {
    columns: [
      { key: 'teacherName', label: 'Teacher' },
      { key: 'collegeName', label: 'College' },
      { key: 'email',      label: 'Email' },
      { key: 'phone',      label: 'Phone' },
      { key: 'status',     label: 'Status' },
    ]
  },
  finance: {
    columns: [
      { key: 'transactionId', label: 'TXN ID' },
      { key: 'applicationId', label: 'App ID' },
      { key: 'payeeName',     label: 'Payee' },
      { key: 'payeeType',     label: 'Type' },
      { key: 'amount',        label: 'Amount' },
      { key: 'status',        label: 'Status' },
    ]
  },
  'job-portal': {
    columns: [
      { key: 'jobTitle',    label: 'Job Title' },
      { key: 'country',     label: 'Country' },
      { key: 'skills',      label: 'Skills' },
      { key: 'experienceYears', label: 'Exp (Yrs)' },
      { key: 'salary',      label: 'Salary' },
      { key: 'status',      label: 'Status' },
    ]
  },
  consultants: {
    columns: [
      { key: 'consultantName', label: 'Consultant' },
      { key: 'email',          label: 'Email' },
      { key: 'jobId',          label: 'Job ID' },
      { key: 'candidatesUploaded', label: 'Candidates' },
      { key: 'invoiceStage',   label: 'Invoice Stage' },
      { key: 'invoiceAmount',  label: 'Invoice (₹)' },
    ]
  },
  'user-management': {
    columns: [
      { key: 'userName', label: 'Name' },
      { key: 'email',    label: 'Email' },
      { key: 'role',     label: 'Role' },
      { key: 'status',   label: 'Status' },
    ]
  },
};

// ─── Mock Sample Records ────────────────────────────────────────────────────

const MOCK_RECORDS = {
  students: [
    { id: 'STU-001', fullName: 'Ananya Verma', email: 'ananya@gmail.com', phone: '9876543210', country: 'UK', intake: 'Sep 2026', courseInterest: 'Data Science', highestQualification: 'Bachelors', academicGap: '0', passportAvailable: 'Yes', source: 'Self Signup' },
    { id: 'STU-002', fullName: 'Rohit Mehta', email: 'rohit@gmail.com', phone: '9876543211', country: 'Canada', intake: 'Jan 2027', courseInterest: 'MBA', highestQualification: 'Bachelors', academicGap: '1', passportAvailable: 'Yes', source: 'Partner' },
    { id: 'STU-003', fullName: 'Deepika Nair', email: 'deepika@gmail.com', phone: '9876543212', country: 'Australia', intake: 'May 2026', courseInterest: 'Engineering', highestQualification: 'Masters', academicGap: '0', passportAvailable: 'No', source: 'Teacher' },
  ],
  leads: [
    { id: 'LD-001', leadName: 'Suresh Kumar', email: 'suresh@gmail.com', phone: '9988776655', interestedCountry: 'USA', intake: 'Sep 2026', source: 'Student Signup', status: 'New' },
    { id: 'LD-002', leadName: 'Kavitha Rangan', email: 'kavitha@gmail.com', phone: '9988776656', interestedCountry: 'UK', intake: 'Jan 2027', source: 'Partner', status: 'Interested' },
    { id: 'LD-003', leadName: 'Arun Prasad', email: 'arun@gmail.com', phone: '9988776657', interestedCountry: 'Canada', intake: 'May 2026', source: 'Teacher', status: 'Not Connected' },
    { id: 'LD-004', leadName: 'Sneha Thomas', email: 'sneha@gmail.com', phone: '9988776658', interestedCountry: 'Germany', intake: 'Sep 2026', source: 'Refer & Earn', status: 'Call Back Later' },
  ],
  applications: [
    { id: 'APP-001', applicationId: 'APP-001', studentName: 'Ananya Verma', studentId: 'STU-001', country: 'UK', university: 'University of Manchester', course: 'MSc Data Science', intake: 'Sep 2026', status: 'Offer Letter Received' },
    { id: 'APP-002', applicationId: 'APP-002', studentName: 'Rohit Mehta', studentId: 'STU-002', country: 'Canada', university: 'University of Toronto', course: 'MBA Finance', intake: 'Jan 2027', status: 'Applied' },
    { id: 'APP-003', applicationId: 'APP-003', studentName: 'Deepika Nair', studentId: 'STU-003', country: 'Australia', university: 'University of Melbourne', course: 'BEng Mechanical', intake: 'May 2026', status: 'Documents Pending' },
  ],
  documents: [
    { id: 'DOC-001', studentName: 'Ananya Verma', docType: 'Passport', status: 'Verified', uploadedBy: 'Student' },
    { id: 'DOC-002', studentName: 'Ananya Verma', docType: '12th Marksheet', status: 'Verified', uploadedBy: 'Student' },
    { id: 'DOC-003', studentName: 'Rohit Mehta', docType: 'Resume/CV', status: 'Uploaded', uploadedBy: 'Partner' },
    { id: 'DOC-004', studentName: 'Deepika Nair', docType: 'SOP', status: 'Pending', uploadedBy: 'Processing Team' },
  ],
  'telecaller-workspace': [
    { id: 'TC-001', leadName: 'Suresh Kumar', phone: '9988776655', callStatus: 'Not Connected', interestedCountry: 'USA', qualification: 'Bachelors', notes: 'No answer - try again tomorrow' },
    { id: 'TC-002', leadName: 'Kavitha Rangan', phone: '9988776656', callStatus: 'Connected - Interested', interestedCountry: 'UK', qualification: 'Masters', notes: 'Interested in Data Science. Passport ready.' },
    { id: 'TC-003', leadName: 'Arun Prasad', phone: '9988776657', callStatus: 'Ready for Processing', interestedCountry: 'Canada', qualification: 'Bachelors', notes: 'All documents available. Profile complete.' },
  ],
  'university-search': [
    { id: 'US-001', universityName: 'University of Manchester', country: 'UK', courseType: 'Masters', intake: 'Sep 2026', tuitionFee: '$20K - $30K', moiAccepted: 'Yes', interviewRequired: 'No' },
    { id: 'US-002', universityName: 'University of Toronto', country: 'Canada', courseType: 'Masters', intake: 'Jan 2027', tuitionFee: '$20K - $30K', moiAccepted: 'Yes', interviewRequired: 'Yes' },
    { id: 'US-003', universityName: 'MIT', country: 'USA', courseType: 'PhD', intake: 'Sep 2026', tuitionFee: '> $30K', moiAccepted: 'No', interviewRequired: 'Yes' },
    { id: 'US-004', universityName: 'University of Melbourne', country: 'Australia', courseType: 'UG', intake: 'May 2026', tuitionFee: '$10K - $20K', moiAccepted: 'Yes', interviewRequired: 'No' },
  ],
  'university-master': [
    { id: 'UM-001', universityName: 'University of Manchester', country: 'UK', location: 'Manchester', courseName: 'MSc Data Science', courseType: 'Masters', intake: 'Sep', tuitionFeeRange: '£18,000 - £25,000', moiAccepted: 'Yes', interviewRequired: 'No', gapAccepted: '1' },
    { id: 'UM-002', universityName: 'University of Toronto', country: 'Canada', location: 'Toronto', courseName: 'MBA Finance', courseType: 'Masters', intake: 'Jan', tuitionFeeRange: 'CAD 50,000 - 65,000', moiAccepted: 'Yes', interviewRequired: 'Yes', gapAccepted: '2' },
    { id: 'UM-003', universityName: 'University of Melbourne', country: 'Australia', location: 'Melbourne', courseName: 'BEng Mechanical', courseType: 'UG', intake: 'May', tuitionFeeRange: 'AUD 35,000 - 45,000', moiAccepted: 'Yes', interviewRequired: 'No', gapAccepted: '0' },
  ],
  comments: [
    { id: 'CMT-001', applicationId: 'APP-001', studentName: 'Ananya Verma', comment: 'Documents uploaded. Proceeding submission.', addedBy: 'Processing Team', timestamp: '2026-02-10 14:30' },
    { id: 'CMT-002', applicationId: 'APP-001', studentName: 'Ananya Verma', comment: 'Offer letter received from Manchester.', addedBy: 'Super Admin', timestamp: '2026-03-01 10:15' },
    { id: 'CMT-003', applicationId: 'APP-002', studentName: 'Rohit Mehta', comment: 'Application submitted. Awaiting response.', addedBy: 'Processing Team', timestamp: '2026-02-15 09:45' },
  ],
  partners: [
    { id: 'PRT-001', partnerName: 'Karthik Agencies', contactPerson: 'Karthik V.', email: 'karthik@agencies.com', phone: '9871234567', bankName: 'HDFC Bank', accountNo: '1234xxxx5678', ifsc: 'HDFC0001234', status: 'Active' },
    { id: 'PRT-002', partnerName: 'EduReach Pvt Ltd', contactPerson: 'Sneha Desai', email: 'sneha@edureach.com', phone: '9871234568', bankName: 'ICICI Bank', accountNo: '5678xxxx1234', ifsc: 'ICIC0005678', status: 'Active' },
  ],
  teachers: [
    { id: 'TCH-001', teacherName: 'Prof. Suresh Babu', collegeName: 'JNTU Hyderabad', email: 'suresh@jntu.edu', phone: '9861234567', bankName: 'SBI', accountNo: '1111xxxx2222', ifsc: 'SBIN0001111', status: 'Active' },
    { id: 'TCH-002', teacherName: 'Dr. Lakshmi Narayana', collegeName: 'CBIT Hyderabad', email: 'lakshmi@cbit.edu', phone: '9861234568', bankName: 'Canara Bank', accountNo: '3333xxxx4444', ifsc: 'CNRB0003333', status: 'Active' },
  ],
  finance: [
    { id: 'FIN-001', transactionId: 'TXN-001', applicationId: 'APP-001', payeeName: 'Karthik Agencies', payeeType: 'Partner', amount: 25000, status: 'Paid' },
    { id: 'FIN-002', transactionId: 'TXN-002', applicationId: 'APP-002', payeeName: 'Prof. Suresh Babu', payeeType: 'Teacher', amount: 10000, status: 'Pending' },
    { id: 'FIN-003', transactionId: 'TXN-003', applicationId: 'APP-003', payeeName: 'EduReach Pvt Ltd', payeeType: 'Partner', amount: 30000, status: 'On Hold' },
  ],
  'job-portal': [
    { id: 'JOB-001', jobTitle: 'Software Engineer', country: 'USA', skills: 'React, Node.js, AWS', experienceYears: 3, salary: '$80K - $120K', status: 'Open' },
    { id: 'JOB-002', jobTitle: 'Data Analyst', country: 'UK', skills: 'Python, SQL, Tableau', experienceYears: 2, salary: '£40K - £60K', status: 'Open' },
    { id: 'JOB-003', jobTitle: 'Mechanical Engineer', country: 'Dubai', skills: 'AutoCAD, SolidWorks', experienceYears: 5, salary: 'AED 120K - 180K', status: 'Closed' },
  ],
  consultants: [
    { id: 'CON-001', consultantName: 'Global Recruit Co.', email: 'info@globalrecruit.com', phone: '9851234567', jobId: 'JOB-001', candidatesUploaded: 5, invoiceStage: 'Stage 1 - Resume Shortlist', invoiceAmount: 50000 },
    { id: 'CON-002', consultantName: 'TalentBridge LLC', email: 'hr@talentbridge.com', phone: '9851234568', jobId: 'JOB-002', candidatesUploaded: 3, invoiceStage: 'Stage 2 - Offer Letter', invoiceAmount: 100000 },
  ],
  'user-management': [
    { id: 'USR-001', userName: 'Sivakrishna G.', email: 'founder@ivrox.com', role: 'Super Super Admin', status: 'Active' },
    { id: 'USR-002', userName: 'Priya Sharma', email: 'admin@ivrox.com', role: 'Super Admin', status: 'Active' },
    { id: 'USR-003', userName: 'Ravi Kumar', email: 'telecaller@ivrox.com', role: 'Telecaller', status: 'Active' },
    { id: 'USR-004', userName: 'Neha Patel', email: 'processing@ivrox.com', role: 'Processing Team', status: 'Active' },
    { id: 'USR-005', userName: 'Arjun Reddy', email: 'university@ivrox.com', role: 'University Team', status: 'Active' },
    { id: 'USR-006', userName: 'Meena Iyer', email: 'finance@ivrox.com', role: 'Finance Team', status: 'Active' },
  ],
};

// ─── Service API ────────────────────────────────────────────────────────────

export const metadataService = {
  getModules: async () => {
    // return (await api.get('/metadata/modules')).data;
    return new Promise(resolve => setTimeout(() => resolve(MOCK_MODULES), 400));
  },

  getFormConfig: async (moduleId) => {
    // return (await api.get(`/metadata/forms/${moduleId}`)).data;
    return new Promise(resolve => setTimeout(() => resolve(MOCK_FORMS[moduleId] || MOCK_FORMS['students']), 400));
  },

  getTableConfig: async (moduleId) => {
    // return (await api.get(`/metadata/tables/${moduleId}`)).data;
    return new Promise(resolve => setTimeout(() => resolve(MOCK_TABLES[moduleId] || MOCK_TABLES['students']), 400));
  },

  getRecords: async (moduleId) => {
    // return (await api.get(`/metadata/records/${moduleId}`)).data;
    return new Promise(resolve => setTimeout(() => resolve(MOCK_RECORDS[moduleId] || []), 400));
  },

  createRecord: async (moduleId, payload) => {
    // return (await api.post(`/metadata/records/${moduleId}`, payload)).data;
    return new Promise(resolve => {
      setTimeout(() => {
        const prefix = moduleId.toUpperCase().slice(0, 3);
        const newRec = { id: `${prefix}-${Math.random().toString(36).substr(2, 5).toUpperCase()}`, ...payload };
        if (!MOCK_RECORDS[moduleId]) MOCK_RECORDS[moduleId] = [];
        MOCK_RECORDS[moduleId].push(newRec);
        resolve(newRec);
      }, 400);
    });
  }
};
