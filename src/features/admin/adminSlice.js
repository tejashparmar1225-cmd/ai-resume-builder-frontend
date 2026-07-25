// src/features/admin/adminSlice.js

import { create } from "zustand";

import adminApi from "@/api/admin.api";

const initialState = {
  dashboard: null,

  users: [],
  selectedUser: null,

  payments: [],
  selectedPayment: null,

  subscriptions: [],

  reports: [],

  aiUsage: [],
  aiUsageSummary: null,

  platformAnalytics: null,

  filters: {
    search: "",
    role: "all",
    status: "all",
    plan: "all",
    paymentStatus: "all",
    reportType: "all",
    dateRange: "30",
  },

  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },

  isLoading: false,
  isExporting: false,
  isUpdating: false,

  error: null,
};

const useAdminSlice = create((set, get) => ({
  ...initialState,

  /* ==========================
     BASIC STATE
  ========================== */

  setSelectedUser: (selectedUser) => {
    set({ selectedUser });
  },

  setSelectedPayment: (selectedPayment) => {
    set({ selectedPayment });
  },

  setFilters: (filters = {}) => {
    set((state) => ({
      filters: {
        ...state.filters,
        ...filters,
      },
      pagination: {
        ...state.pagination,
        page: 1,
      },
    }));
  },

  updateFilter: (field, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [field]: value,
      },
      pagination: {
        ...state.pagination,
        page: 1,
      },
    }));
  },

  clearFilters: () => {
    set({
      filters: initialState.filters,
      pagination: initialState.pagination,
    });
  },

  setPage: (page) => {
    set((state) => ({
      pagination: {
        ...state.pagination,
        page,
      },
    }));
  },

  setLimit: (limit) => {
    set((state) => ({
      pagination: {
        ...state.pagination,
        limit,
        page: 1,
      },
    }));
  },

  clearError: () => {
    set({ error: null });
  },

  /* ==========================
     ADMIN DASHBOARD
  ========================== */

  fetchAdminDashboard: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await adminApi.getAdminDashboard();

      const dashboard =
        response?.dashboard ||
        response?.data ||
        response;

      set({
        dashboard,
        isLoading: false,
      });

      return dashboard;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch admin dashboard",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     USERS
  ========================== */

  fetchUsers: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const state = get();

      const queryParams = {
        page: state.pagination.page,
        limit: state.pagination.limit,
        search: state.filters.search,
        role: state.filters.role,
        status: state.filters.status,
        plan: state.filters.plan,
        ...params,
      };

      const response =
        await adminApi.getUsers(queryParams);

      const users =
        response?.users ||
        response?.data ||
        response ||
        [];

      set({
        users,

        pagination: {
          ...state.pagination,
          ...(response?.pagination || {}),
        },

        isLoading: false,
      });

      return users;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch users",
        isLoading: false,
      });

      throw error;
    }
  },

  fetchUserById: async (userId) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await adminApi.getUserById(userId);

      const user =
        response?.user ||
        response?.data ||
        response;

      set({
        selectedUser: user,
        isLoading: false,
      });

      return user;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch user details",
        isLoading: false,
      });

      throw error;
    }
  },

  updateUser: async ({
    userId,
    payload,
  }) => {
    try {
      set({
        isUpdating: true,
        error: null,
      });

      const response =
        await adminApi.updateUser(
          userId,
          payload
        );

      const updatedUser =
        response?.user ||
        response?.data ||
        response;

      set((state) => ({
        users: state.users.map((user) =>
          user._id === userId ||
          user.id === userId
            ? {
                ...user,
                ...updatedUser,
              }
            : user
        ),

        selectedUser:
          state.selectedUser?._id === userId ||
          state.selectedUser?.id === userId
            ? {
                ...state.selectedUser,
                ...updatedUser,
              }
            : state.selectedUser,

        isUpdating: false,
      }));

      return updatedUser;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to update user",
        isUpdating: false,
      });

      throw error;
    }
  },

  updateUserStatus: async ({
    userId,
    status,
  }) => {
    try {
      set({
        isUpdating: true,
        error: null,
      });

      const response =
        await adminApi.updateUserStatus(
          userId,
          status
        );

      set((state) => ({
        users: state.users.map((user) =>
          user._id === userId ||
          user.id === userId
            ? {
                ...user,
                status,
              }
            : user
        ),

        selectedUser:
          state.selectedUser?._id === userId ||
          state.selectedUser?.id === userId
            ? {
                ...state.selectedUser,
                status,
              }
            : state.selectedUser,

        isUpdating: false,
      }));

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to update user status",
        isUpdating: false,
      });

      throw error;
    }
  },

  deleteUser: async (userId) => {
    try {
      set({
        isUpdating: true,
        error: null,
      });

      const response =
        await adminApi.deleteUser(userId);

      set((state) => ({
        users: state.users.filter(
          (user) =>
            user._id !== userId &&
            user.id !== userId
        ),

        selectedUser:
          state.selectedUser?._id === userId ||
          state.selectedUser?.id === userId
            ? null
            : state.selectedUser,

        isUpdating: false,
      }));

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to delete user",
        isUpdating: false,
      });

      throw error;
    }
  },

  /* ==========================
     SUBSCRIPTIONS
  ========================== */

  fetchSubscriptions: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await adminApi.getSubscriptions(params);

      const subscriptions =
        response?.subscriptions ||
        response?.data ||
        response ||
        [];

      set({
        subscriptions,
        isLoading: false,
      });

      return subscriptions;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch subscriptions",
        isLoading: false,
      });

      throw error;
    }
  },

  updateSubscription: async ({
    subscriptionId,
    payload,
  }) => {
    try {
      set({
        isUpdating: true,
        error: null,
      });

      const response =
        await adminApi.updateSubscription(
          subscriptionId,
          payload
        );

      const updatedSubscription =
        response?.subscription ||
        response?.data ||
        response;

      set((state) => ({
        subscriptions:
          state.subscriptions.map(
            (subscription) =>
              subscription._id ===
                subscriptionId ||
              subscription.id ===
                subscriptionId
                ? {
                    ...subscription,
                    ...updatedSubscription,
                  }
                : subscription
          ),

        isUpdating: false,
      }));

      return updatedSubscription;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to update subscription",
        isUpdating: false,
      });

      throw error;
    }
  },

  /* ==========================
     PAYMENTS
  ========================== */

  fetchPayments: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const state = get();

      const queryParams = {
        page: state.pagination.page,
        limit: state.pagination.limit,
        search: state.filters.search,
        status: state.filters.paymentStatus,
        plan: state.filters.plan,
        ...params,
      };

      const response =
        await adminApi.getPayments(queryParams);

      const payments =
        response?.payments ||
        response?.data ||
        response ||
        [];

      set({
        payments,

        pagination: {
          ...state.pagination,
          ...(response?.pagination || {}),
        },

        isLoading: false,
      });

      return payments;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch payments",
        isLoading: false,
      });

      throw error;
    }
  },

  fetchPaymentById: async (paymentId) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await adminApi.getPaymentById(paymentId);

      const payment =
        response?.payment ||
        response?.data ||
        response;

      set({
        selectedPayment: payment,
        isLoading: false,
      });

      return payment;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch payment details",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     AI USAGE
  ========================== */

  fetchAIUsage: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await adminApi.getAIUsage(params);

      const aiUsage =
        response?.usage ||
        response?.aiUsage ||
        response?.data ||
        response ||
        [];

      set({
        aiUsage,

        aiUsageSummary:
          response?.summary ||
          response?.stats ||
          null,

        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch AI usage",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     REPORTS
  ========================== */

  fetchReports: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await adminApi.getReports(params);

      const reports =
        response?.reports ||
        response?.data ||
        response ||
        [];

      set({
        reports,
        isLoading: false,
      });

      return reports;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch reports",
        isLoading: false,
      });

      throw error;
    }
  },

  exportReport: async ({
    type = "platform",
    format = "csv",
    startDate,
    endDate,
  } = {}) => {
    try {
      set({
        isExporting: true,
        error: null,
      });

      const response =
        await adminApi.exportReport({
          type,
          format,
          startDate,
          endDate,
        });

      set({
        isExporting: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to export report",
        isExporting: false,
      });

      throw error;
    }
  },

  /* ==========================
     PLATFORM ANALYTICS
  ========================== */

  fetchPlatformAnalytics: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await adminApi.getPlatformAnalytics();

      const platformAnalytics =
        response?.analytics ||
        response?.data ||
        response;

      set({
        platformAnalytics,
        isLoading: false,
      });

      return platformAnalytics;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch platform analytics",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     SUMMARY HELPERS
  ========================== */

  getAdminSummary: () => {
    const state = get();

    return {
      totalUsers:
        state.dashboard?.stats?.totalUsers ||
        state.users.length,

      totalPayments:
        state.dashboard?.stats?.totalPayments ||
        state.payments.length,

      totalRevenue:
        state.payments
          .filter(
            (payment) =>
              payment.status === "paid" ||
              payment.status === "success"
          )
          .reduce(
            (sum, payment) =>
              sum + Number(payment.amount || 0),
            0
          ),

      aiRequests:
        state.aiUsageSummary?.totalRequests ||
        state.aiUsage.length,

      totalReports:
        state.reports.length,
    };
  },

  resetAdmin: () => {
    set(initialState);
  },
}));

/* ==========================
   SELECTORS
========================== */

export const selectAdminDashboard = (state) =>
  state.dashboard;

export const selectAdminUsers = (state) =>
  state.users;

export const selectSelectedUser = (state) =>
  state.selectedUser;

export const selectAdminPayments = (state) =>
  state.payments;

export const selectSelectedPayment = (state) =>
  state.selectedPayment;

export const selectAdminSubscriptions = (state) =>
  state.subscriptions;

export const selectAdminReports = (state) =>
  state.reports;

export const selectAdminAIUsage = (state) =>
  state.aiUsage;

export const selectAdminAIUsageSummary = (state) =>
  state.aiUsageSummary;

export const selectPlatformAnalytics = (state) =>
  state.platformAnalytics;

export const selectAdminFilters = (state) =>
  state.filters;

export const selectAdminPagination = (state) =>
  state.pagination;

export const selectAdminLoading = (state) =>
  state.isLoading;

export const selectAdminExporting = (state) =>
  state.isExporting;

export const selectAdminUpdating = (state) =>
  state.isUpdating;

export const selectAdminError = (state) =>
  state.error;

export default useAdminSlice;