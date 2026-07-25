// src/app/router.jsx

import {createBrowserRouter,Navigate,} from "react-router-dom";

/* Layouts */
import MainLayout from "@/layouts/MainLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import AuthLayout from "@/layouts/AuthLayout";
import AdminLayout from "@/layouts/AdminLayout";

/* Route Protection */
import ProtectedRoute from "@/components/common/ProtectedRoute";

/* Public Pages */
import HomePage from "@/pages/HomePage";
import PricingPage from "@/pages/PricingPage";
import FeaturesPage from "@/pages/FeaturesPage";
import ContactPage from "@/pages/ContactPage";

/* Auth Pages */
import LoginPage from "@/pages/LoginPage";
import RegisterPage from "@/pages/RegisterPage";
import ForgotPasswordPage from "@/pages/ForgotPasswordPage";
import ResetPasswordPage from "@/pages/ResetPasswordPage";
import VerifyEmailPage from "@/pages/VerifyEmailPage";

/* User Pages */
import DashboardPage from "@/pages/DashboardPage";
import ResumeBuilderPage from "@/pages/ResumeBuilderPage";
import ResumePreviewPage from "@/pages/ResumePreviewPage";
import ResumeTemplatesPage from "@/pages/ResumeTemplatesPage";
import JobMatcherPage from "@/pages/JobMatcherPage";
import SavedJobsPage from "@/pages/SavedJobsPage";
import AnalyticsPage from "@/pages/AnalyticsPage";
import SettingsPage from "@/pages/SettingsPage";
import NotificationsPage from "@/pages/NotificationsPage";
import ProfilePage from "@/pages/ProfilePage";
import SubscriptionPage from "@/pages/SubscriptionPage";
import AIToolsPage from "@/pages/AIToolsPage";
import PricingCheckoutPage from "@/pages/PricingCheckoutPage";

/* Error Pages */
import NotFoundPage from "@/pages/NotFoundPage";
import UnauthorizedPage from "@/pages/UnauthorizedPage";

/* Admin Pages */
import AdminDashboardPage from "@/pages/admin/AdminDashboardPage";
import UsersPage from "@/pages/admin/UsersPage";
import PaymentsPage from "@/pages/admin/PaymentsPage";
import ReportsPage from "@/pages/admin/ReportsPage";
import AIUsagePage from "@/pages/admin/AIUsagePage";

const router = createBrowserRouter([
  /* ==========================
     PUBLIC ROUTES
  ========================== */

  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },

      {
        path: "templates",
        element: <ResumeTemplatesPage />,
      },

      {
        path: "jobs",
        element: <JobMatcherPage />,
      },

      {
        path: "features",
        element: <FeaturesPage />,
      },
      {
        path: "contact",
        element: <ContactPage />,
      },

      {
        path: "pricing",
        element: <PricingPage />,
      },

      {
        path: "unauthorized",
        element: <UnauthorizedPage />,
      },

      {
        path: "home",
        element: <Navigate to="/" replace />,
      },
    ],
  },


  /* ==========================
     PAYMENT / SUBSCRIPTION REDIRECTS
  ========================== */

  {
    path: "/subscription",
    element: (
      <ProtectedRoute>
        <Navigate to="/dashboard/subscription" replace />
      </ProtectedRoute>
    ),
  },

  /*{
    path: "/dashboard/pricing",
    element: (
      <ProtectedRoute>
        <Navigate to="/pricing" replace />
      </ProtectedRoute>
    ),
  },*/



  /* ==========================
     AUTH ROUTES
  ========================== */

  {
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: (
          <ProtectedRoute requireAuth={false}>
            <LoginPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "register",
        element: (
          <ProtectedRoute requireAuth={false}>
            <RegisterPage />
          </ProtectedRoute>
        ),
      },
      
      {
        path: "verify-email",
        element: (
          <ProtectedRoute requireAuth={false}>
            <VerifyEmailPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "verify-email/:token",
        element: (
          <ProtectedRoute requireAuth={false}>
            <VerifyEmailPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "forgot-password",
        element: (
          <ProtectedRoute requireAuth={false}>
            <ForgotPasswordPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "reset-password",
        element: (
          <ProtectedRoute requireAuth={false}>
            <ResetPasswordPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "reset-password/:token",
        element: (
          <ProtectedRoute requireAuth={false}>
            <ResetPasswordPage />
          </ProtectedRoute>
        ),
      },

    ],
  },

  /* ==========================
     OLD AUTH URL REDIRECTS
  ========================== */

  {
    path: "/auth/login",
    element: <Navigate to="/login" replace />,
  },

  {
    path: "/auth/register",
    element: <Navigate to="/register" replace />,
  },

  {
    path: "/auth/verify-email",
    element: (
      <ProtectedRoute requireAuth={false}>
        <VerifyEmailPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/auth/verify-email/:token",
    element: (
      <ProtectedRoute requireAuth={false}>
        <VerifyEmailPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/auth/forgot-password",
    element: <Navigate to="/forgot-password" replace />,
  },

  {
    path: "/auth/reset-password",
    element: (
      <ProtectedRoute requireAuth={false}>
        <ResetPasswordPage />
      </ProtectedRoute>
    ),
  },

  {
    path: "/auth/reset-password/:token",
    element: (
      <ProtectedRoute requireAuth={false}>
        <ResetPasswordPage />
      </ProtectedRoute>
    ),
  },

  /* ==========================
     USER DASHBOARD
  ========================== */

  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        index: true,
        element: <DashboardPage />,
      },

      {
        path: "resume-builder",
        element: <ResumeBuilderPage />,
      },
      {
        path: "resume-builder/:resumeId",
        element: <ResumeBuilderPage />,
      },
      {
        path: "resume-preview/:id",
        element: <ResumePreviewPage />,
      },

      {
        path: "templates",
        element: <ResumeTemplatesPage />,
      },

      {
        path: "job-matcher",
        element: <JobMatcherPage />,
      },

      {
        path: "saved-jobs",
        element: <SavedJobsPage />,
      },

      {
        path: "analytics",
        element: <AnalyticsPage />,
      },

      {
        path: "ai-tools",
        element: <AIToolsPage />,
      },
      
      {
        path: "notifications",
        element: <NotificationsPage />,
      },

      {
        path: "settings",
        element: <SettingsPage />,
      },

      {
        path: "profile",
        element: <ProfilePage />,
      },

      {
        path: "subscription",
        element: <SubscriptionPage />,
      },

      {
        path: "pricing",
        element: <PricingCheckoutPage />,
      },
    ],
  },

  /* ==========================
     ADMIN ROUTES
  ========================== */

  {
    path: "/admin",

    element: (
      <ProtectedRoute allowedRoles={["admin"]}>
        <AdminLayout />
      </ProtectedRoute>
    ),

    children: [
      {
        index: true,
        element: <AdminDashboardPage />,
      },

      {
        path: "users",
        element: <UsersPage />,
      },

      {
        path: "payments",
        element: <PaymentsPage />,
      },

      {
        path: "reports",
        element: <ReportsPage />,
      },

      {
        path: "ai-usage",
        element: <AIUsagePage />,
      },
    ],
  },

  /* ==========================
     404
  ========================== */

  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export default router;