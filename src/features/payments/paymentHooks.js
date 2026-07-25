// src/features/payments/paymentHooks.js

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import usePaymentSlice from "./paymentSlice";

import {
  showSuccessToast,
  showErrorToast,
} from "@/components/ui/toast";

import { downloadFile } from "@/utils/helpers";

/* ==========================
   QUERY KEYS
========================== */

export const paymentQueryKeys = {
  all: ["payments"],

  plans: () => [
    ...paymentQueryKeys.all,
    "plans",
  ],

  subscription: () => [
    ...paymentQueryKeys.all,
    "subscription",
  ],

  billingHistoryRoot: () => [
    ...paymentQueryKeys.all,
    "billing-history",
  ],

  billingHistory: (params = {}) => [
    ...paymentQueryKeys.billingHistoryRoot(),
    params,
  ],
};

/* ==========================
   PLANS
========================== */

export const usePlans = (options = {}) => {
  const fetchPlans = usePaymentSlice(
    (state) => state.fetchPlans
  );

  return useQuery({
    queryKey: paymentQueryKeys.plans(),
    queryFn: fetchPlans,
    staleTime: 1000 * 60 * 10,
    ...options,
  });
};

/* ==========================
   CURRENT SUBSCRIPTION
========================== */

export const useCurrentSubscription = (
  options = {}
) => {
  const fetchCurrentSubscription =
    usePaymentSlice(
      (state) =>
        state.fetchCurrentSubscription
    );

  return useQuery({
    queryKey:
      paymentQueryKeys.subscription(),

    queryFn:
      fetchCurrentSubscription,

    staleTime:
      1000 * 60 * 5,

    ...options,
  });
};

/* ==========================
   BILLING HISTORY
========================== */

export const useBillingHistory = (
  params = {},
  options = {}
) => {
  const fetchBillingHistory =
    usePaymentSlice(
      (state) =>
        state.fetchBillingHistory
    );

  return useQuery({
    queryKey:
      paymentQueryKeys.billingHistory(
        params
      ),

    queryFn: () =>
      fetchBillingHistory(params),

    ...options,
  });
};

/* ==========================
   CREATE RAZORPAY ORDER
========================== */

export const useCreateCheckoutSession =
  () => {
    const createCheckoutSession =
      usePaymentSlice(
        (state) =>
          state.createCheckoutSession
      );

    return useMutation({
      mutationFn:
        createCheckoutSession,

      onSuccess: () => {
        showSuccessToast(
          "Razorpay order created"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to start Razorpay checkout"
        );
      },
    });
  };

/* ==========================
   VERIFY RAZORPAY PAYMENT
========================== */

export const useVerifyPayment = () => {
  const queryClient =
    useQueryClient();

  const verifyPayment =
    usePaymentSlice(
      (state) =>
        state.verifyPayment
    );

  return useMutation({
    mutationFn:
      verifyPayment,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:
          paymentQueryKeys.subscription(),
      });

      queryClient.invalidateQueries({
        queryKey:
          paymentQueryKeys.billingHistoryRoot(),
      });

      showSuccessToast(
        "Payment verified successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.response?.data?.message ||
          error?.message ||
          "Payment verification failed"
      );
    },
  });
};

/* ==========================
   UPGRADE SUBSCRIPTION
========================== */

export const useUpgradeSubscription =
  () => {
    const queryClient =
      useQueryClient();

    const upgradeSubscription =
      usePaymentSlice(
        (state) =>
          state.upgradeSubscription
      );

    return useMutation({
      mutationFn:
        upgradeSubscription,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey:
            paymentQueryKeys.subscription(),
        });

        queryClient.invalidateQueries({
          queryKey:
            paymentQueryKeys.billingHistoryRoot(),
        });

        showSuccessToast(
          "Subscription updated successfully"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to update subscription"
        );
      },
    });
  };

/* ==========================
   CANCEL SUBSCRIPTION
========================== */

export const useCancelSubscription =
  () => {
    const queryClient =
      useQueryClient();

    const cancelSubscription =
      usePaymentSlice(
        (state) =>
          state.cancelSubscription
      );

    return useMutation({
      mutationFn:
        cancelSubscription,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey:
            paymentQueryKeys.subscription(),
        });

        showSuccessToast(
          "Subscription cancelled"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to cancel subscription"
        );
      },
    });
  };

/* ==========================
   RESUME SUBSCRIPTION
========================== */

export const useResumeSubscription =
  () => {
    const queryClient =
      useQueryClient();

    const resumeSubscription =
      usePaymentSlice(
        (state) =>
          state.resumeSubscription
      );

    return useMutation({
      mutationFn:
        resumeSubscription,

      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey:
            paymentQueryKeys.subscription(),
        });

        showSuccessToast(
          "Subscription resumed successfully"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to resume subscription"
        );
      },
    });
  };

/* ==========================
   DOWNLOAD INVOICE
========================== */

export const useDownloadInvoice =
  () => {
    const downloadInvoice =
      usePaymentSlice(
        (state) =>
          state.downloadInvoice
      );

    return useMutation({
      mutationFn:
        downloadInvoice,

      onSuccess: (
        blob,
        invoiceId
      ) => {
        downloadFile(
          blob,
          `invoice-${invoiceId}.pdf`
        );

        showSuccessToast(
          "Invoice downloaded"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.response?.data?.message ||
            error?.message ||
            "Failed to download invoice"
        );
      },
    });
  };

/* ==========================
   PAYMENT STATE
========================== */

export const usePaymentState = () => {
  return usePaymentSlice();
};

/* ==========================
   PLAN STATE
========================== */

export const usePlanState = () => {
  const plans =
    usePaymentSlice(
      (state) => state.plans
    );

  const selectedPlan =
    usePaymentSlice(
      (state) => state.selectedPlan
    );

  const billingCycle =
    usePaymentSlice(
      (state) => state.billingCycle
    );

  const setSelectedPlan =
    usePaymentSlice(
      (state) =>
        state.setSelectedPlan
    );

  const selectPlanById =
    usePaymentSlice(
      (state) =>
        state.selectPlanById
    );

  const setBillingCycle =
    usePaymentSlice(
      (state) =>
        state.setBillingCycle
    );

  const getSelectedPlanPrice =
    usePaymentSlice(
      (state) =>
        state.getSelectedPlanPrice
    );

  return {
    plans,
    selectedPlan,
    billingCycle,

    setSelectedPlan,
    selectPlanById,
    setBillingCycle,

    getSelectedPlanPrice,
  };
};

/* ==========================
   SUBSCRIPTION STATE
========================== */

export const useSubscriptionState =
  () => {
    const currentSubscription =
      usePaymentSlice(
        (state) =>
          state.currentSubscription
      );

    const isUpdatingSubscription =
      usePaymentSlice(
        (state) =>
          state.isUpdatingSubscription
      );

    return {
      currentSubscription,
      isUpdatingSubscription,
    };
  };

/* ==========================
   BILLING STATE
========================== */

export const useBillingState = () => {
  const billingHistory =
    usePaymentSlice(
      (state) =>
        state.billingHistory
    );

  const selectedInvoice =
    usePaymentSlice(
      (state) =>
        state.selectedInvoice
    );

  const isDownloadingInvoice =
    usePaymentSlice(
      (state) =>
        state.isDownloadingInvoice
    );

  const getBillingSummary =
    usePaymentSlice(
      (state) =>
        state.getBillingSummary
    );

  return {
    billingHistory,
    selectedInvoice,
    isDownloadingInvoice,
    getBillingSummary,
  };
};

/* ==========================
   CHECKOUT STATE
========================== */

export const useCheckoutState =
  () => {
    const checkoutSession =
      usePaymentSlice(
        (state) =>
          state.checkoutSession
      );

    const paymentStatus =
      usePaymentSlice(
        (state) =>
          state.paymentStatus
      );

    const isCheckingOut =
      usePaymentSlice(
        (state) =>
          state.isCheckingOut
      );

    const isVerifying =
      usePaymentSlice(
        (state) =>
          state.isVerifying
      );

    const clearCheckoutSession =
      usePaymentSlice(
        (state) =>
          state.clearCheckoutSession
      );

    return {
      checkoutSession,
      paymentStatus,

      isCheckingOut,
      isVerifying,

      clearCheckoutSession,
    };
  };

/* ==========================
   PAYMENT STATUS
========================== */

export const usePaymentStatus = () => {
  const isLoading =
    usePaymentSlice(
      (state) =>
        state.isLoading
    );

  const isCheckingOut =
    usePaymentSlice(
      (state) =>
        state.isCheckingOut
    );

  const isVerifying =
    usePaymentSlice(
      (state) =>
        state.isVerifying
    );

  const isUpdatingSubscription =
    usePaymentSlice(
      (state) =>
        state.isUpdatingSubscription
    );

  const isDownloadingInvoice =
    usePaymentSlice(
      (state) =>
        state.isDownloadingInvoice
    );

  const error =
    usePaymentSlice(
      (state) => state.error
    );

  const clearError =
    usePaymentSlice(
      (state) =>
        state.clearError
    );

  return {
    isLoading,
    isCheckingOut,
    isVerifying,
    isUpdatingSubscription,
    isDownloadingInvoice,

    error,
    clearError,
  };
};

/* ==========================
   RESET PAYMENTS
========================== */

export const useResetPayments = () => {
  return usePaymentSlice(
    (state) =>
      state.resetPayments
  );
};