// src/utils/token.js

import { jwtDecode } from "jwt-decode";
import useAuthStore from "@/store/authStore";

/* ==========================
   ACCESS TOKEN FROM ZUSTAND
========================== */

export const setAccessToken = (token) => {
  useAuthStore.getState().setToken(token);
};

export const getAccessToken = () => {
  return useAuthStore.getState().accessToken;
};

export const removeAccessToken = () => {
  useAuthStore.getState().clearAuth();
};

/* ==========================
   REFRESH TOKEN
========================== */

/**
 * Recommended:
 * Do not store refresh token in localStorage.
 * Use httpOnly cookie from backend if refresh token is needed.
 */

export const setRefreshToken = () => {
  console.warn(
    "setRefreshToken skipped: refresh token should not be stored in localStorage."
  );
};

export const getRefreshToken = () => {
  return null;
};

export const removeRefreshToken = () => {
  // No action needed when refresh token is stored in httpOnly cookie
};

/* ==========================
   REMOVE ALL TOKENS
========================== */

export const clearTokens = () => {
  useAuthStore.getState().clearAuth();
};

/* ==========================
   JWT DECODE
========================== */

export const decodeToken = (token) => {
  try {
    if (!token) return null;

    return jwtDecode(token);
  } catch (error) {
    console.error("Token decode error:", error);
    return null;
  }
};

/* ==========================
   EXPIRATION CHECK
========================== */

export const isTokenExpired = (token) => {
  const decoded = decodeToken(token);

  if (!decoded?.exp) {
    return true;
  }

  const currentTime = Date.now() / 1000;

  return decoded.exp <= currentTime;
};

/* ==========================
   VALID TOKEN CHECK
========================== */

export const isAuthenticated = () => {
  const { accessToken, isAuthenticated } = useAuthStore.getState();

  if (!accessToken || !isAuthenticated) {
    return false;
  }

  return !isTokenExpired(accessToken);
};

/* ==========================
   USER DATA FROM TOKEN
========================== */

export const getUserFromToken = () => {
  const token = getAccessToken();

  if (!token) return null;

  const decoded = decodeToken(token);

  if (!decoded) return null;

  return {
    id: decoded.id || decoded.userId || decoded._id,
    email: decoded.email || "",
    role: decoded.role || "user",
    name: decoded.name || decoded.fullName || "",
  };
};

/* ==========================
   TOKEN PAYLOAD
========================== */

export const getTokenPayload = () => {
  const token = getAccessToken();

  return decodeToken(token);
};