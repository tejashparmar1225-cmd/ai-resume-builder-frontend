// src/components/common/ProtectedRoute.jsx

import PropTypes from "prop-types";
import { Navigate, useLocation } from "react-router-dom";

import PageLoader from "@/components/loaders/PageLoader";
import useAuthStore from "@/store/authStore";

const ProtectedRoute = ({
  children,
  requireAuth = true,
  allowedRoles = [],
}) => {
  const location = useLocation();

  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  /**
   * Wait until Zustand persist loads auth data
   */
  if (!hasHydrated || isLoading) {
    return <PageLoader />;
  }

  /**
   * Protected pages
   */
  if (requireAuth && (!isAuthenticated || !accessToken)) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  /**
   * Guest-only pages
   * Example: login/register pages should not open if user is already logged in
   */
  if (!requireAuth && isAuthenticated && accessToken) {
    return <Navigate to="/dashboard" replace />;
  }

  /**
   * Role-based pages
   */
  if (
    requireAuth &&
    allowedRoles.length > 0 &&
    !allowedRoles.includes(user?.role)
  ) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
  requireAuth: PropTypes.bool,
  allowedRoles: PropTypes.arrayOf(PropTypes.string),
};

export default ProtectedRoute;