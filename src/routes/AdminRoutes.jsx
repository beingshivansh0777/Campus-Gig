import { Fragment } from "react";
import { Route } from "react-router-dom";

import AdminProtectedRoute from "./AdminProtectedRoutes";
import AdminLayout from "../features/admin/components/AdminLayout";

import AdminLoginPage from "../pages/admin/AdminLoginPage";
import AdminRegisterPage from "../pages/admin/AdminRegisterPage";
import AdminForgotPasswordPage from "../pages/admin/AdminForgotPasswordPage";

import AdminProfilePage from "../pages/admin/AdminProfilePage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";

import AdminClientsPage from "../pages/admin/AdminClientsPage";
import AdminClientDetailPage from "../pages/admin/AdminClientDetailPage";

import AdminGigsPage from "../pages/admin/AdminGigsPage";
import AdminGigDetailPage from "../pages/admin/AdminGigDetailPage";

import AdminJobsPage from "../pages/admin/AdminJobsPage";
import AdminJobDetailPage from "../pages/admin/AdminJobDetailPage";

import AdminJobApplicationsPage from "../pages/admin/AdminJobApplicationsPage";
import AdminJobApplicationDetailPage from "../pages/admin/AdminJobApplicationDetailPage";

import AdminReportsPage from "../pages/admin/AdminReportsPage";
import AdminReportDetailPage from "../pages/admin/AdminReportDetailPage";

import AdminTechnicalSupportPage from "../pages/admin/AdminTechnicalSupportPage";
import AdminTechnicalSupportDetailPage from "../pages/admin/AdminTechnicalSupportDetailPage";

import AdminAccessPage from "../pages/admin/AdminAccessPage";

import AdminSupportPage from "../pages/admin/AdminSupportPage";
import AdminPrivacyPage from "../pages/admin/AdminPrivacyPage";
import AdminTermsPage from "../pages/admin/AdminTermsPage";
import AdminFaqPage from "../pages/admin/AdminFaqPage";

export const adminRoutes = (
  <Fragment>
    {/* Admin Auth */}
    <Route path="/admin/login" element={<AdminLoginPage />} />
    <Route path="/admin/register" element={<AdminRegisterPage />} />
    <Route
      path="/admin/forgot-password"
      element={<AdminForgotPasswordPage />}
    />

    {/* Protected Admin Routes */}
    <Route element={<AdminProtectedRoute />}>
      <Route element={<AdminLayout />}>
        <Route
          path="/admin/dashboard"
          element={<AdminDashboardPage />}
        />

        <Route
          path="/admin/profile"
          element={<AdminProfilePage />}
        />

        {/* Clients */}
        <Route
          path="/admin/clients"
          element={<AdminClientsPage />}
        />
        <Route
          path="/admin/clients/:id"
          element={<AdminClientDetailPage />}
        />

        {/* Gigs */}
        <Route
          path="/admin/gigs"
          element={<AdminGigsPage />}
        />
        <Route
          path="/admin/gigs/:id"
          element={<AdminGigDetailPage />}
        />

        {/* Jobs */}
        <Route
          path="/admin/jobs"
          element={<AdminJobsPage />}
        />
        <Route
          path="/admin/jobs/:id"
          element={<AdminJobDetailPage />}
        />

        {/* Job Applications */}
        <Route
          path="/admin/job-applications"
          element={<AdminJobApplicationsPage />}
        />
        <Route
          path="/admin/job-applications/:id"
          element={<AdminJobApplicationDetailPage />}
        />

        {/* Reports */}
        <Route
          path="/admin/reports"
          element={<AdminReportsPage />}
        />
        <Route
          path="/admin/reports/:id"
          element={<AdminReportDetailPage />}
        />

        {/* Technical Support */}
        <Route
          path="/admin/technical-support"
          element={<AdminTechnicalSupportPage />}
        />
        <Route
          path="/admin/technical-support/:id"
          element={<AdminTechnicalSupportDetailPage />}
        />

        {/* Admin Access */}
        <Route
          path="/admin/access"
          element={<AdminAccessPage />}
        />

        {/* Admin Support Pages */}
        <Route
          path="/admin/support"
          element={<AdminSupportPage />}
        />
        <Route
          path="/admin/privacy"
          element={<AdminPrivacyPage />}
        />
        <Route
          path="/admin/terms"
          element={<AdminTermsPage />}
        />
        <Route
          path="/admin/faqs"
          element={<AdminFaqPage />}
        />
      </Route>
    </Route>
  </Fragment>
);