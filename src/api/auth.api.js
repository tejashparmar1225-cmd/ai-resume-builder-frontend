// src/api/auth.api.js

import api from "./axios";

/**
 * Login User
 */
export const login = async (credentials) => {
  const response = await api.post(
    "/auth/login",
    credentials
  );

  return response.data;
};

/**
 * Register User
 */
export const register = async (userData) => {
  try {
    const response = await api.post(
      "/auth/register",
      userData
    );

    console.log("REGISTER RESPONSE:", response.data);

    return response.data;
  } catch (error) {
    console.log("FULL ERROR:", error);
    console.log("STATUS:", error.response?.status);
    console.log(
      "DATA:",
      JSON.stringify(error.response?.data, null, 2)
    );
    console.log("REQUEST BODY:", userData);

    throw error;
  }
};

/**
 * Logout User
 */
export const logout = async () => {
  const response = await api.post("/auth/logout");

  return response.data;
};

/**
 * Forgot Password
 */
export const forgotPassword = async (payload) => {
  const response = await api.post(
    "/auth/forgot-password",
    payload
  );

  return response.data;
};

/**
 * Reset Password with 4-digit code
 */
export const resetPassword = async (payload) => {
  const response = await api.patch(
    "/auth/reset-password",
    payload
  );

  return response.data;
};

/**
 * Verify Email Code
 */
export const verifyEmail = async (payload) => {
  const response = await api.post(
    "/auth/verify-email",
    payload
  );

  return response.data;
};

/**
 * Resend Email Verification Code
 */
export const resendVerificationCode = async (payload) => {
  const response = await api.post(
    "/auth/resend-verification-code",
    payload
  );

  return response.data;
};

/**
 * Refresh Access Token
 */
export const refreshToken = async () => {
  const response = await api.post(
    "/auth/refresh-token"
  );

  return response.data;
};

/**
 * Get Logged In User
 */
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data;
};

/**
 * Change Password
 */
export const changePassword = async (passwords) => {
  const response = await api.patch(
    "/auth/change-password",
    passwords
  );

  return response.data;
};

/**
 * Update Account Details
 */
export const updateAccount = async (data) => {
  const response = await api.patch(
    "/auth/me",
    data
  );

  return response.data;
};

/**
 * Upload Avatar
 */
export const uploadAvatar = async (formData) => {
  const response = await api.patch(
    "/auth/avatar",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data;
};

/**
 * Remove Avatar
 */
export const removeAvatar = async () => {
  const response = await api.delete(
    "/auth/avatar"
  );

  return response.data;
};


const authApi = {
  login,
  register,
  logout,
  forgotPassword,
  resetPassword,
  verifyEmail,
  resendVerificationCode,
  refreshToken,
  getCurrentUser,
  changePassword,
  updateAccount,
  uploadAvatar,
  removeAvatar,
};

export default authApi;