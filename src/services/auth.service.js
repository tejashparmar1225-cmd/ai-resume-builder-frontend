// src/services/auth.service.js

import authApi from "@/api/auth.api";

/**
 * ==========================
 * AUTH SERVICES
 * ==========================
 */

/**
 * Login
 *
 * Do not store token here.
 * Zustand authStore will store user/accessToken.
 */
export const login = async (credentials) => {
  return await authApi.login(credentials);
};

/**
 * Register
 *
 * Do not store token here.
 * Zustand authStore will store user/accessToken.
 */
export const register = async (userData) => {
  return await authApi.register(userData);
};

/**
 * Logout
 *
 * Do not remove localStorage here.
 * Zustand authStore clearAuth() will handle auth state.
 */
export const logout = async () => {
  return await authApi.logout();
};

/**
 * Forgot Password
 */
export const forgotPassword = async (payload) => {
  return await authApi.forgotPassword(payload);
};

/**
 * Reset Password
 */
export const resetPassword = async (payload) => {
  return await authApi.resetPassword(payload);
};

/**
 * Current User
 */
export const getCurrentUser = async () => {
  return await authApi.getCurrentUser();
};

/**
 * Change Password
 */
export const changePassword = async (passwords) => {
  return await authApi.changePassword(passwords);
};

/**
 * Update Account
 */
export const updateAccount = async (data) => {
  return await authApi.updateAccount(data);
};

/**
 * Verify Email
 */
/*
export const verifyEmail = async (token) => {
  return await authApi.verifyEmail(token);
}; */

/**
 * Verify Email Code
 */
export const verifyEmail = async (payload) => {
  return await authApi.verifyEmail(payload);
};

/**
 * Resend Email Verification Code
 */
export const resendVerificationCode = async (payload) => {
  return await authApi.resendVerificationCode(payload);
};

/**
 * Refresh Token
 *
 * If backend returns new accessToken, update it inside authStore,
 * not inside this service.
 */
export const refreshToken = async () => {
  return await authApi.refreshToken();
};

/**
 * ==========================
 * EXPORT OBJECT
 * ==========================
 */

const authService = {
  login,
  register,
  logout,

  forgotPassword,
  resetPassword,

  verifyEmail,
  resendVerificationCode,

  getCurrentUser,

  changePassword,
  updateAccount,

  refreshToken,
};

export default authService;