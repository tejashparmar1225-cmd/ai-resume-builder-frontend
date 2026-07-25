// src/features/admin/adminHooks.js

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import useAdminSlice from "./adminSlice";

import {
  showSuccessToast,
  showErrorToast,
} from "@/components/ui/toast";

import { downloadFile } from "@/utils/helpers";

/* ==========================
   QUERY KEYS
========================== */

export const adminQueryKeys = {
  all: ["admin"],

  dashboard: () => [
    ...adminQueryKeys.all,
    "dashboard",
  ],

  users: (params = {}) => [
    ...adminQueryKeys.all,
    "users",
    params,
  ],

  user: (userId) => [
    ...adminQueryKeys.all,
    "user",
    userId,
  ],

  payments: (params = {}) => [
    ...adminQueryKeys.all,
    "payments",
    params,
  ],

  payment: (paymentId) => [
    ...adminQueryKeys.all,
    "payment",
    paymentId,
  ],

  subscriptions: (params = {}) => [
    ...adminQueryKeys.all,
    "subscriptions",
    params,
  ],

  reports: (params = {}) => [
    ...adminQueryKeys.all,
    "reports",
    params,
  ],

  aiUsage: (params = {}) => [
    ...adminQueryKeys.all,
    "ai-usage",
    params,
  ],

  platformAnalytics: () => [
    ...adminQueryKeys.all,
    "platform-analytics",
  ],
};

/* ==========================
   DASHBOARD
========================== */

export const useAdminDashboard = (
  options = {}
) => {
  const fetchAdminDashboard =
    useAdminSlice(
      (state) =>
        state.fetchAdminDashboard
    );

  return useQuery({
    queryKey:
      adminQueryKeys.dashboard(),

    queryFn:
      fetchAdminDashboard,

    staleTime:
      1000 * 60 * 5,

    ...options,
  });
};

/* ==========================
   USERS
========================== */

export const useAdminUsers = (
  params = {},
  options = {}
) => {
  const fetchUsers =
    useAdminSlice(
      (state) => state.fetchUsers
    );

  return useQuery({
    queryKey:
      adminQueryKeys.users(
        params
      ),

    queryFn: () =>
      fetchUsers(params),

    ...options,
  });
};

export const useAdminUser = (
  userId,
  options = {}
) => {
  const fetchUserById =
    useAdminSlice(
      (state) =>
        state.fetchUserById
    );

  return useQuery({
    queryKey:
      adminQueryKeys.user(
        userId
      ),

    queryFn: () =>
      fetchUserById(userId),

    enabled: Boolean(userId),

    ...options,
  });
};

export const useUpdateAdminUser =
  () => {
    const queryClient =
      useQueryClient();

    const updateUser =
      useAdminSlice(
        (state) =>
          state.updateUser
      );

    return useMutation({
      mutationFn: updateUser,

      onSuccess: (
        updatedUser
      ) => {
        queryClient.invalidateQueries({
          queryKey: [
            ...adminQueryKeys.all,
            "users",
          ],
        });

        if (
          updatedUser?._id ||
          updatedUser?.id
        ) {
          queryClient.invalidateQueries({
            queryKey:
              adminQueryKeys.user(
                updatedUser._id ||
                  updatedUser.id
              ),
          });
        }

        showSuccessToast(
          "User updated successfully"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.message ||
            "Failed to update user"
        );
      },
    });
  };

export const useUpdateUserStatus =
  () => {
    const queryClient =
      useQueryClient();

    const updateUserStatus =
      useAdminSlice(
        (state) =>
          state.updateUserStatus
      );

    return useMutation({
      mutationFn:
        updateUserStatus,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            ...adminQueryKeys.all,
            "users",
          ],
        });

        queryClient.invalidateQueries({
          queryKey:
            adminQueryKeys.dashboard(),
        });

        showSuccessToast(
          "User status updated"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.message ||
            "Failed to update user status"
        );
      },
    });
  };

export const useDeleteAdminUser =
  () => {
    const queryClient =
      useQueryClient();

    const deleteUser =
      useAdminSlice(
        (state) =>
          state.deleteUser
      );

    return useMutation({
      mutationFn: deleteUser,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            ...adminQueryKeys.all,
            "users",
          ],
        });

        queryClient.invalidateQueries({
          queryKey:
            adminQueryKeys.dashboard(),
        });

        showSuccessToast(
          "User deleted successfully"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.message ||
            "Failed to delete user"
        );
      },
    });
  };

/* ==========================
   SUBSCRIPTIONS
========================== */

export const useAdminSubscriptions =
  (
    params = {},
    options = {}
  ) => {
    const fetchSubscriptions =
      useAdminSlice(
        (state) =>
          state.fetchSubscriptions
      );

    return useQuery({
      queryKey:
        adminQueryKeys.subscriptions(
          params
        ),

      queryFn: () =>
        fetchSubscriptions(
          params
        ),

      ...options,
    });
  };

export const useUpdateSubscription =
  () => {
    const queryClient =
      useQueryClient();

    const updateSubscription =
      useAdminSlice(
        (state) =>
          state.updateSubscription
      );

    return useMutation({
      mutationFn:
        updateSubscription,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: [
            ...adminQueryKeys.all,
            "subscriptions",
          ],
        });

        queryClient.invalidateQueries({
          queryKey:
            adminQueryKeys.dashboard(),
        });

        showSuccessToast(
          "Subscription updated successfully"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.message ||
            "Failed to update subscription"
        );
      },
    });
  };

/* ==========================
   PAYMENTS
========================== */

export const useAdminPayments = (
  params = {},
  options = {}
) => {
  const fetchPayments =
    useAdminSlice(
      (state) =>
        state.fetchPayments
    );

  return useQuery({
    queryKey:
      adminQueryKeys.payments(
        params
      ),

    queryFn: () =>
      fetchPayments(params),

    ...options,
  });
};

export const useAdminPayment = (
  paymentId,
  options = {}
) => {
  const fetchPaymentById =
    useAdminSlice(
      (state) =>
        state.fetchPaymentById
    );

  return useQuery({
    queryKey:
      adminQueryKeys.payment(
        paymentId
      ),

    queryFn: () =>
      fetchPaymentById(
        paymentId
      ),

    enabled:
      Boolean(paymentId),

    ...options,
  });
};

/* ==========================
   AI USAGE
========================== */

export const useAdminAIUsage = (
  params = {},
  options = {}
) => {
  const fetchAIUsage =
    useAdminSlice(
      (state) =>
        state.fetchAIUsage
    );

  return useQuery({
    queryKey:
      adminQueryKeys.aiUsage(
        params
      ),

    queryFn: () =>
      fetchAIUsage(params),

    ...options,
  });
};

/* ==========================
   REPORTS
========================== */

export const useAdminReports = (
  params = {},
  options = {}
) => {
  const fetchReports =
    useAdminSlice(
      (state) =>
        state.fetchReports
    );

  return useQuery({
    queryKey:
      adminQueryKeys.reports(
        params
      ),

    queryFn: () =>
      fetchReports(params),

    ...options,
  });
};

export const useExportAdminReport =
  () => {
    const exportReport =
      useAdminSlice(
        (state) =>
          state.exportReport
      );

    return useMutation({
      mutationFn: exportReport,

      onSuccess: (
        blob,
        variables
      ) => {
        const type =
          variables?.type ||
          "platform";

        const format =
          variables?.format ||
          "csv";

        downloadFile(
          blob,
          `${type}-report.${format}`
        );

        showSuccessToast(
          "Report exported successfully"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.message ||
            "Failed to export report"
        );
      },
    });
  };

/* ==========================
   PLATFORM ANALYTICS
========================== */

export const usePlatformAnalytics =
  (options = {}) => {
    const fetchPlatformAnalytics =
      useAdminSlice(
        (state) =>
          state.fetchPlatformAnalytics
      );

    return useQuery({
      queryKey:
        adminQueryKeys.platformAnalytics(),

      queryFn:
        fetchPlatformAnalytics,

      staleTime:
        1000 * 60 * 5,

      ...options,
    });
  };

/* ==========================
   ADMIN STATE
========================== */

export const useAdminState = () => {
  return useAdminSlice();
};

/* ==========================
   DASHBOARD STATE
========================== */

export const useAdminDashboardState =
  () => {
    const dashboard =
      useAdminSlice(
        (state) =>
          state.dashboard
      );

    const platformAnalytics =
      useAdminSlice(
        (state) =>
          state.platformAnalytics
      );

    const getAdminSummary =
      useAdminSlice(
        (state) =>
          state.getAdminSummary
      );

    return {
      dashboard,
      platformAnalytics,
      summary:
        getAdminSummary(),
    };
  };

/* ==========================
   USER STATE
========================== */

export const useAdminUserState =
  () => {
    const users =
      useAdminSlice(
        (state) => state.users
      );

    const selectedUser =
      useAdminSlice(
        (state) =>
          state.selectedUser
      );

    const setSelectedUser =
      useAdminSlice(
        (state) =>
          state.setSelectedUser
      );

    return {
      users,
      selectedUser,
      setSelectedUser,
    };
  };

/* ==========================
   PAYMENT STATE
========================== */

export const useAdminPaymentState =
  () => {
    const payments =
      useAdminSlice(
        (state) =>
          state.payments
      );

    const selectedPayment =
      useAdminSlice(
        (state) =>
          state.selectedPayment
      );

    const setSelectedPayment =
      useAdminSlice(
        (state) =>
          state.setSelectedPayment
      );

    return {
      payments,
      selectedPayment,
      setSelectedPayment,
    };
  };

/* ==========================
   SUBSCRIPTION STATE
========================== */

export const useAdminSubscriptionState =
  () => {
    const subscriptions =
      useAdminSlice(
        (state) =>
          state.subscriptions
      );

    return {
      subscriptions,
    };
  };

/* ==========================
   REPORT STATE
========================== */

export const useAdminReportState =
  () => {
    const reports =
      useAdminSlice(
        (state) =>
          state.reports
      );

    const isExporting =
      useAdminSlice(
        (state) =>
          state.isExporting
      );

    return {
      reports,
      isExporting,
    };
  };

/* ==========================
   AI USAGE STATE
========================== */

export const useAdminAIUsageState =
  () => {
    const aiUsage =
      useAdminSlice(
        (state) =>
          state.aiUsage
      );

    const aiUsageSummary =
      useAdminSlice(
        (state) =>
          state.aiUsageSummary
      );

    return {
      aiUsage,
      aiUsageSummary,
    };
  };

/* ==========================
   FILTERS
========================== */

export const useAdminFilters =
  () => {
    const filters =
      useAdminSlice(
        (state) =>
          state.filters
      );

    const pagination =
      useAdminSlice(
        (state) =>
          state.pagination
      );

    const setFilters =
      useAdminSlice(
        (state) =>
          state.setFilters
      );

    const updateFilter =
      useAdminSlice(
        (state) =>
          state.updateFilter
      );

    const clearFilters =
      useAdminSlice(
        (state) =>
          state.clearFilters
      );

    const setPage =
      useAdminSlice(
        (state) =>
          state.setPage
      );

    const setLimit =
      useAdminSlice(
        (state) =>
          state.setLimit
      );

    return {
      filters,
      pagination,

      setFilters,
      updateFilter,
      clearFilters,

      setPage,
      setLimit,
    };
  };

/* ==========================
   STATUS
========================== */

export const useAdminStatus =
  () => {
    const isLoading =
      useAdminSlice(
        (state) =>
          state.isLoading
      );

    const isExporting =
      useAdminSlice(
        (state) =>
          state.isExporting
      );

    const isUpdating =
      useAdminSlice(
        (state) =>
          state.isUpdating
      );

    const error =
      useAdminSlice(
        (state) =>
          state.error
      );

    const clearError =
      useAdminSlice(
        (state) =>
          state.clearError
      );

    return {
      isLoading,
      isExporting,
      isUpdating,
      error,
      clearError,
    };
  };

/* ==========================
   RESET
========================== */

export const useResetAdmin =
  () => {
    return useAdminSlice(
      (state) =>
        state.resetAdmin
    );
  };