import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./ProtectedRoute";
import { adminRoutes } from "./AdminRoutes";

import AppLayout from "../components/layout/AppLayout";

import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import ForgotPasswordPage from "../pages/ForgotPasswordPage";
import DashboardPage from "../pages/DashboardPage";
import ProfilePage from "../pages/ProfilePage";
import JobListingPage from "../pages/JobListingPage";
import CreateJobPage from "../pages/CreateJobPage";
import MyProposalsPage from "../pages/MyProposalsPage";
import NotFoundPage from "../pages/NotFoundPage";
import VerifyEmailPage from "../pages/VerifyEmailPage";
import MyJobsPage from "../pages/MyJobsPage";
import DraftsPage from "../pages/Draftspage";
import EditDraftPage from "../pages/EditDraftsPage";
import EditJobPage from "../pages/EditJobPage";
import ManageJobPage from "../pages/ManageJobPage";
import JobDetailPage from "../pages/JobDetailPage";
import SavedJobsPage from "../pages/SavedJobsPage";
import ReceivedProposalsPage from "../pages/ReceivedProposalsPage";
import MyContractsPage from "../pages/MyContractsPage";
import ContractDetailPage from "../pages/ContractDetailPage";
import GigProfileViewPage from "../pages/GigProfileViewPage";
import CategoryDetailsPage from "../pages/CategoryDetailsPage";

import AboutPage from "../pages/AboutPage";
import ContactPage from "../pages/ContactPage";
import FAQPage from "../pages/FAQPage";
import HowItWorksPage from "../pages/HowItWorksPage";
import TermsPage from "../pages/TermsPage";
import PrivacyPage from "../pages/PrivacyPage";
import TechnicalIssuePage from "../pages/TechnicalIssuePage";
import GetSupportPage from "../pages/GetSupportPage";

function AppRoutes() {
  return (
    <Routes>
      {/* ==================== ADMIN ROUTES ==================== */}
      {adminRoutes}

      {/* ==================== AUTH PAGES ==================== */}
      <Route path="/login" element={<LoginPage />} />

      <Route path="/signup" element={<SignupPage />} />

      <Route path="/forgot-password" element={<ForgotPasswordPage />} />

      {/* ==================== APP LAYOUT ==================== */}
      <Route element={<AppLayout />}>
        {/* Public Pages */}
        <Route path="/" element={<HomePage />} />

        <Route path="/categories/:slug" element={<CategoryDetailsPage />} />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="/faq" element={<FAQPage />} />

        <Route path="/how-it-works" element={<HowItWorksPage />} />

        <Route path="/termsof-service" element={<TermsPage />} />

        <Route path="/privacy-policy" element={<PrivacyPage />} />

        {/* ==================== PROTECTED USER ROUTES ==================== */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardPage />} />

          <Route path="/profile" element={<ProfilePage />} />

          <Route path="/verify-email" element={<VerifyEmailPage />} />

          <Route
            path="/contact/technical-issue"
            element={<TechnicalIssuePage />}
          />

          <Route path="/get-support" element={<GetSupportPage />} />

          {/* Jobs */}
          <Route path="/jobs" element={<JobListingPage />} />

          <Route path="/jobs/create" element={<CreateJobPage />} />

          <Route path="/jobs/my-jobs" element={<MyJobsPage />} />

          <Route path="/jobs/drafts" element={<DraftsPage />} />

          <Route path="/jobs/drafts/:draftId" element={<EditDraftPage />} />

          <Route path="/jobs/edit/:jobId" element={<EditJobPage />} />

          <Route path="/jobs/manage/:jobId" element={<ManageJobPage />} />

          <Route path="/jobs/:jobId" element={<JobDetailPage />} />

          <Route path="/saved-jobs" element={<SavedJobsPage />} />

          {/* Proposals */}
          <Route path="/proposals" element={<MyProposalsPage />} />

          <Route
            path="/proposals-received"
            element={<ReceivedProposalsPage />}
          />

          {/* Contracts */}
          <Route path="/contracts" element={<MyContractsPage />} />

          <Route
            path="/contracts/:contractId"
            element={<ContractDetailPage />}
          />

          {/* Gig Profile */}
          <Route path="/gigs/:gigId" element={<GigProfileViewPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
