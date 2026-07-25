// src/hooks/useAuth.js

import { useNavigate } from "react-router-dom";

import useAuthStore from "@/store/authStore";

export const useAuth = () => {
  const navigate = useNavigate();

  const user = useAuthStore((state) => state.user);
  const accessToken = useAuthStore((state) => state.accessToken);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const hasHydrated = useAuthStore((state) => state.hasHydrated);

  const loginAction = useAuthStore((state) => state.login);
  const registerAction = useAuthStore((state) => state.register);
  const logoutAction = useAuthStore((state) => state.logout);
  const fetchCurrentUser = useAuthStore((state) => state.fetchCurrentUser);
  const updateUser = useAuthStore((state) => state.updateUser);
  const setToken = useAuthStore((state) => state.setToken);
  const clearAuth = useAuthStore((state) => state.clearAuth);
  const clearError = useAuthStore((state) => state.clearError);

  const login = async (credentials) => {
    const data = await loginAction(credentials);
    navigate("/dashboard", { replace: true });
    return data;
  };

  const register = async (userData) => {
    const data = await registerAction(userData);

    const token = data?.accessToken || data?.token;

    if (token) {
      navigate("/dashboard", { replace: true });
    } else {
      navigate("/login", { replace: true });
    }

    return data;
  };

  const logout = async () => {
    await logoutAction();
    navigate("/login", { replace: true });
  };

  const refreshProfile = async () => {
    return await fetchCurrentUser();
  };

  return {
    user,

    // Main token name
    accessToken,

    // Backward compatibility if old files use "token"
    token: accessToken,

    isAuthenticated,
    isLoading,
    error,
    hasHydrated,

    login,
    register,
    logout,

    refreshProfile,
    fetchCurrentUser,
    updateUser,
    setToken,
    clearAuth,
    clearError,

    // Backward compatibility for old UI files
    loginLoading: isLoading,
    registerLoading: isLoading,
    loginError: error,
    registerError: error,
  };
};

export default useAuth;