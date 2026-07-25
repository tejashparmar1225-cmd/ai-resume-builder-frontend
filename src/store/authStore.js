// src/store/authStore.js

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import { useResumeStore } from "@/store/resumeStore";
import { queryClient } from "@/app/queryClient";
//import queryClient from "@/app/queryClient";

import authApi from "@/api/auth.api";

const getErrorMessage = (error, fallbackMessage) => {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallbackMessage
  );
};

const normalizeAuthResponse = (response) => {
  const data = response?.data || response;

  return {
    data,
    user: data?.user || null,
    accessToken: data?.accessToken || data?.token || null,
  };
};

const useAuthStore = create(
  persist(
    (set, get) => ({
      // =====================
      // STATE
      // =====================

      user: null,
      accessToken: null,

      isAuthenticated: false,
      isLoading: false,
      error: null,
      hasHydrated: false,

      // =====================
      // ACTIONS
      // =====================

      login: async (credentials) => {
        try {
          set({
            isLoading: true,
            error: null,
          });

          const response = await authApi.login(credentials);

          const { data, user, accessToken } = normalizeAuthResponse(response);

          if (!accessToken) {
            throw new Error("Access token not found in login response");
          }

          set({
            user,
            accessToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return data;
        } catch (error) {
          set({
            error: getErrorMessage(error, "Login failed"),
            isLoading: false,
          });

          throw error;
        }
      },

      register: async (userData) => {
        try {
          set({
            isLoading: true,
            error: null,
          });

          const response = await authApi.register(userData);

          const { data, user, accessToken } = normalizeAuthResponse(response);

          if (accessToken) {
            set({
              user,
              accessToken,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } else {
            set({
              isLoading: false,
              error: null,
            });
          }

          return data;
        } catch (error) {
          set({
            error: getErrorMessage(error, "Registration failed"),
            isLoading: false,
          });

          throw error;
        }
      },

      verifyEmail: async (payload) => {
        try {
          set({
            isLoading: true,
            error: null,
          });

          const response = await authApi.verifyEmail(payload);

          const { data, user, accessToken } =
            normalizeAuthResponse(response);

          if (!accessToken) {
            throw new Error(
              "Access token not found in verification response"
            );
          }

          set({
            user,
            accessToken,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return data;
        } catch (error) {
          set({
            error: getErrorMessage(
              error,
              "Email verification failed"
            ),
            isLoading: false,
          });

          throw error;
        }
      },


      resendVerificationCode: async (payload) => {
        try {
          set({
            isLoading: true,
            error: null,
          });

          const response =
            await authApi.resendVerificationCode(payload);

          const data = response?.data || response;

          set({
            isLoading: false,
            error: null,
          });

          return data;
        } catch (error) {
          set({
            error: getErrorMessage(
              error,
              "Failed to resend verification code"
            ),
            isLoading: false,
          });

          throw error;
        }
      },




      logout: async () => {
        try {
          await authApi.logout();
        } catch (error) {
          console.error(error);
        } finally {
          get().clearAuth();
        }
      },

      fetchCurrentUser: async () => {
        try {
          const accessToken = get().accessToken;

          if (!accessToken) {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            });

            return null;
          }

          set({
            isLoading: true,
            error: null,
          });

          const response = await authApi.getCurrentUser();

          const data = response?.data || response;
          const user = data?.user || data;

          set({
            user,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });

          return user;
        } catch (error) {
          set({
            user: null,
            accessToken: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });

          return null;
        }
      },

      updateUser: (updatedUser) => {
        set((state) => ({
          user: {
            ...state.user,
            ...updatedUser,
          },
        }));
      },

      setAuth: ({ user, accessToken }) => {
        set({
          user,
          accessToken,
          isAuthenticated: Boolean(accessToken),
          isLoading: false,
          error: null,
        });
      },

      setToken: (accessToken) => {
        set({
          accessToken,
          isAuthenticated: Boolean(accessToken),
        });
      },

      clearAuth: () => {
        /*set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });*/

        try {

          localStorage.removeItem("accessToken");
          
          // Clear persisted auth
          localStorage.removeItem("auth-storage");

          // Clear persisted resume builder data
          localStorage.removeItem("resume-builder-storage");

          // Clear resume Zustand store
          useResumeStore.getState().resetResumeStore();

          // Clear React Query cache
          queryClient.clear();

        } catch (error) {
          console.error("Client session cleanup failed:", error);
        }

        set({
          user: null,
          accessToken: null,
          isAuthenticated: false,
          isLoading: false,
          error: null,
        });
      },

      clearError: () => {
        set({
          error: null,
        });
      },

      setHasHydrated: (hasHydrated) => {
        set({
          hasHydrated,
        });
      },

      initializeAuth: async () => {
        const accessToken = get().accessToken;

        if (!accessToken) {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });

          return null;
        }

        return await get().fetchCurrentUser();
      },
    }),

    {
      name: "auth-storage",

      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        isAuthenticated: state.isAuthenticated,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export default useAuthStore;