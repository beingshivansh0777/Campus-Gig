import adminAxiosInstance from "../../api/adminAxiosInstance";

import { ENDPOINTS } from "../../api/endpoints";

export const adminApi = {
  // Register
  register: (payload) =>
    adminAxiosInstance.post(ENDPOINTS.admin.register, payload),

  // Login
  login: (payload) => adminAxiosInstance.post(ENDPOINTS.admin.login, payload),

  // Profile
  profile: () => adminAxiosInstance.get(ENDPOINTS.admin.profile),
  profileById: (id) => adminAxiosInstance.get(ENDPOINTS.admin.profileById(id)),

  // Password

  resetPassword: (payload) =>
    adminAxiosInstance.patch(ENDPOINTS.admin.resetPassword, payload),

  sendForgotPasswordOTP: (email) =>
    adminAxiosInstance.get(ENDPOINTS.admin.forgotPassword, {
      params: { email },
    }),

  forgotPassword: ({ email, otp, newPassword }) =>
    adminAxiosInstance.patch(ENDPOINTS.admin.forgotPassword, null, {
      params: {
        email,
        otp,
        newPassword,
      },
    }),

  // Send Mail
  sendMail: (payload) => adminAxiosInstance.post(ENDPOINTS.admin.mail, payload),

  // Dashboard
  stats: (params) => adminAxiosInstance.get(ENDPOINTS.admin.stats, { params }),

  growthChart: (params) =>
    adminAxiosInstance.get(ENDPOINTS.admin.growthChart, { params }),

  popularJobs: (params) =>
    adminAxiosInstance.get(ENDPOINTS.admin.popularJob, { params }),

  // Reports

  reports: (params) =>
    adminAxiosInstance.get(ENDPOINTS.admin.reports, { params }),

  report: (id) =>
    adminAxiosInstance.get(ENDPOINTS.admin.report, {
      params: { id },
    }),

  updateReport: (id, status) =>
    adminAxiosInstance.patch(ENDPOINTS.admin.updateReport(id), null, {
      params: {
        status,
      },
    }),

  // Jobs
  jobs: (params) => adminAxiosInstance.get(ENDPOINTS.admin.jobs, { params }),

  job: (id) =>
    adminAxiosInstance.get(ENDPOINTS.admin.job, {
      params: { id },
    }),

  // Job Applications
  jobApplications: (params) =>
    adminAxiosInstance.get(ENDPOINTS.admin.jobApplications, { params }),

  jobApplication: (id) =>
    adminAxiosInstance.get(ENDPOINTS.admin.jobApplication, {
      params: { id },
    }),

  // Gigs
  gigs: (params) => adminAxiosInstance.get(ENDPOINTS.admin.gigs, { params }),

  gig: (id) =>
    adminAxiosInstance.get(ENDPOINTS.admin.gig, {
      params: { id },
    }),

  // Clients
  clients: (params) =>
    adminAxiosInstance.get(ENDPOINTS.admin.clients, { params }),

  client: (id) =>
    adminAxiosInstance.get(ENDPOINTS.admin.client, {
      params: { id },
    }),

  // Admin Access
  admins: (params) =>
    adminAxiosInstance.get(ENDPOINTS.admin.admins, {
      params,
    }),

  adminAccess: (id, status) =>
    adminAxiosInstance.patch(ENDPOINTS.admin.adminAccess, null, {
      params: {
        id,
        status,
      },
    }),

  // Technical Support
  technicalSupports: (params) =>
    adminAxiosInstance.get(ENDPOINTS.admin.technicalSupports, {
      params,
    }),

  technicalSupport: (id) =>
    adminAxiosInstance.get(ENDPOINTS.admin.technicalSupport, {
      params: { id },
    }),

  updateTechnicalSupport: (id, status) =>
    adminAxiosInstance.patch(ENDPOINTS.admin.technicalSupport, null, {
      params: {
        id,
        status,
      },
    }),
};
