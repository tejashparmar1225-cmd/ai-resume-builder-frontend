// src/api/axios.js

import axios from "axios";

/**
 * Environment Variable
 *
 * VITE_API_URL=http://localhost:5000/api/v1
 */

const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api/v1";

const LOGIN_PATH = "/login";

const api = axios.create({
  baseURL: API_URL,
  timeout: 300000,

  // If your backend uses cookies, set VITE_WITH_CREDENTIALS=true in .env
  withCredentials:
    import.meta.env.VITE_WITH_CREDENTIALS === "true",

  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Dynamic store import avoids circular dependency:
 * authStore -> auth.api -> axios -> authStore
 */
const getAuthStore = async () => {
  const module = await import("@/store/authStore");
  return module.default;
};

/**
 * Request Interceptor
 */

api.interceptors.request.use(
  async (config) => {
    const useAuthStore = await getAuthStore();

    const accessToken =
      useAuthStore.getState().accessToken;

      //console.log("Access Token:", accessToken);
      
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },

  (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 */

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    const status = error?.response?.status;

    /**
     * Unauthorized
     */

    if (status === 401 && !originalRequest?._retry) {
      originalRequest._retry = true;

      try {
        const useAuthStore = await getAuthStore();

        useAuthStore.getState().clearAuth();

        const currentPath = window.location.pathname;

        const publicPaths = [
          "/login",
          "/register",
          "/forgot-password",
          "/reset-password",
        ];

        const isPublicPath = publicPaths.some((path) =>
          currentPath.startsWith(path)
        );

        if (!isPublicPath) {
          window.location.href = LOGIN_PATH;
        }
      } catch {
        window.location.href = LOGIN_PATH;
      }
    }

    /**
     * Normalize Error
     */

    const errorMessage =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      "Something went wrong";

    return Promise.reject({
      ...error,
      message: errorMessage,
    });
  }
);

export default api;