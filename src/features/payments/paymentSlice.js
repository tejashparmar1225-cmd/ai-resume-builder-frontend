// src/features/payments/paymentSlice.js

import { create } from "zustand";

import paymentService from "@/services/payment.service";
import paymentApi from "@/api/payment.api";

const initialState = {
  plans: [],
  selectedPlan: null,
  billingCycle: "monthly",

  checkoutSession: null,
  paymentStatus: null,

  currentSubscription: null,
  billingHistory: [],

  selectedInvoice: null,

  isLoading: false,
  isCheckingOut: false,
  isVerifying: false,
  isUpdatingSubscription: false,
  isDownloadingInvoice: false,

  error: null,
};

const extractData = (response) => {
  return (
    response?.data?.data ||
    response?.data ||
    response
  );
};

const getPlanIdentifier = (plan) => {
  return (
    plan?.planId ||
    plan?.id ||
    plan?.slug ||
    plan?.plan ||
    plan?._id
  );
};

const usePaymentSlice = create((set, get) => ({
  ...initialState,

  /* ==========================
     BASIC STATE
  ========================== */

  setSelectedPlan: (selectedPlan) => {
    set({ selectedPlan });
  },

  setBillingCycle: (billingCycle) => {
    set({ billingCycle });
  },

  setPaymentStatus: (paymentStatus) => {
    set({ paymentStatus });
  },

  clearError: () => {
    set({ error: null });
  },

  clearCheckoutSession: () => {
    set({
      checkoutSession: null,
      paymentStatus: null,
    });
  },

  /* ==========================
     PLANS
  ========================== */

  fetchPlans: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response = await paymentService.getPlans();
      const data = extractData(response);

      const plans =
        data?.plans ||
        response?.plans ||
        data ||
        [];

      set({
        plans: Array.isArray(plans) ? plans : [],
        isLoading: false,
      });

      return Array.isArray(plans) ? plans : [];
    } catch (error) {
      set({
        error:
          error?.response?.data?.message ||
          error.message ||
          "Failed to fetch subscription plans",
        isLoading: false,
      });

      throw error;
    }
  },

  selectPlanById: (planId) => {
  const plan = get().plans.find(
    (item) =>
      String(getPlanIdentifier(item)).toLowerCase() ===
      String(planId).toLowerCase()
  );

  set({
    selectedPlan: plan || null,
  });

  return plan;
},

  /* ==========================
     RAZORPAY CHECKOUT
  ========================== */

  createCheckoutSession: async (payload = {}) => {
  try {
    set({
      isCheckingOut: true,
      error: null,
    });

    const response =
      await paymentService.createCheckout({
        ...payload,
        billingCycle:
          payload.billingCycle || get().billingCycle,
      });

    const data = extractData(response);

    const checkoutSession = {
      ...data,
      checkout:
        data?.checkout ||
        data?.order ||
        data?.razorpayOrder ||
        null,
    };

    set({
      checkoutSession,
      isCheckingOut: false,
    });

    return checkoutSession;
  } catch (error) {
    set({
      error:
        error?.response?.data?.message ||
        error.message ||
        "Failed to create Razorpay order",
      isCheckingOut: false,
    });

    throw error;
  }
},

  verifyPayment: async (paymentData) => {
    try {
      set({
        isVerifying: true,
        error: null,
      });

      const response =
        await paymentService.verifyPayment(
          paymentData
        );

      const data = extractData(response);

      const status =
        data?.status ||
        data?.paymentStatus ||
        response?.status ||
        "success";

      set({
        paymentStatus: status,
        isVerifying: false,
      });

      await get().fetchCurrentSubscription();

      return response;
    } catch (error) {
      set({
        paymentStatus: "failed",
        error:
          error?.response?.data?.message ||
          error.message ||
          "Payment verification failed",
        isVerifying: false,
      });

      throw error;
    }
  },

  /* ==========================
     SUBSCRIPTION
  ========================== */

  fetchCurrentSubscription: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await paymentApi.getSubscription();

      const data = extractData(response);

      const subscription =
        data?.subscription ||
        response?.subscription ||
        data ||
        null;

      set({
        currentSubscription: subscription,
        isLoading: false,
      });

      return subscription;
    } catch (error) {
      set({
        error:
          error?.response?.data?.message ||
          error.message ||
          "Failed to fetch subscription",
        isLoading: false,
      });

      throw error;
    }
  },

  upgradeSubscription: async (payload) => {
  try {
    set({
      isUpdatingSubscription: true,
      error: null,
    });

    const response =
      await paymentApi.upgradeSubscription(payload);

    const data = extractData(response);

    const subscription =
      data?.subscription ||
      response?.subscription ||
      data ||
      response;

    set({
      currentSubscription: subscription,
      isUpdatingSubscription: false,
    });

    return subscription;
  } catch (error) {
    set({
      error:
        error?.response?.data?.message ||
        error.message ||
        "Failed to update subscription",
      isUpdatingSubscription: false,
    });

    throw error;
  }
},

  cancelSubscription: async (payload = {}) => {
  try {
    set({
      isUpdatingSubscription: true,
      error: null,
    });

    const response =
      await paymentApi.cancelSubscription(payload);

    const data = extractData(response);

    const subscription =
      data?.subscription ||
      response?.subscription ||
      null;

    set((state) => ({
      currentSubscription:
        subscription ||
        {
          ...state.currentSubscription,
          cancelAtPeriodEnd:
            payload.cancelAtPeriodEnd ?? true,
        },
      isUpdatingSubscription: false,
    }));

    return response;
  } catch (error) {
    set({
      error:
        error?.response?.data?.message ||
        error.message ||
        "Failed to cancel subscription",
      isUpdatingSubscription: false,
    });

    throw error;
  }
},

  resumeSubscription: async () => {
    try {
      set({
        isUpdatingSubscription: true,
        error: null,
      });

      const response =
        await paymentApi.resumeSubscription();

      const data = extractData(response);

      const subscription =
        data?.subscription ||
        response?.subscription ||
        data ||
        response;

      set({
        currentSubscription: subscription,
        isUpdatingSubscription: false,
      });

      return subscription;
    } catch (error) {
      set({
        error:
          error?.response?.data?.message ||
          error.message ||
          "Failed to resume subscription",
        isUpdatingSubscription: false,
      });

      throw error;
    }
  },

  /* ==========================
     BILLING HISTORY
  ========================== */

  fetchBillingHistory: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await paymentService.getBillingHistory(
          params
        );

      const data = extractData(response);

      const billingHistory =
        data?.billingHistory ||
        data?.invoices ||
        data?.payments ||
        response?.billingHistory ||
        response?.invoices ||
        data ||
        [];

      set({
        billingHistory: Array.isArray(billingHistory)
          ? billingHistory
          : [],
        isLoading: false,
      });

      return Array.isArray(billingHistory)
        ? billingHistory
        : [];
    } catch (error) {
      set({
        error:
          error?.response?.data?.message ||
          error.message ||
          "Failed to fetch billing history",
        isLoading: false,
      });

      throw error;
    }
  },

  downloadInvoice: async (invoiceId) => {
    try {
      set({
        isDownloadingInvoice: true,
        error: null,
      });

      const blob =
        await paymentService.downloadInvoice(
          invoiceId
        );

      set({
        selectedInvoice: invoiceId,
        isDownloadingInvoice: false,
      });

      return blob;
    } catch (error) {
      set({
        error:
          error?.response?.data?.message ||
          error.message ||
          "Failed to download invoice",
        isDownloadingInvoice: false,
      });

      throw error;
    }
  },

  /* ==========================
     HELPERS
  ========================== */

  getSelectedPlanPrice: () => {
    const plan = get().selectedPlan;

    if (!plan) return 0;

    return get().billingCycle === "yearly"
      ? paymentService.getYearlyPrice(plan)
      : paymentService.getMonthlyPrice(plan);
  },

  getBillingSummary: () => {
    return paymentService.buildBillingSummary(
      get().billingHistory
    );
  },

  resetPayments: () => {
    set(initialState);
  },
}));

/* ==========================
   SELECTORS
========================== */

export const selectPlans = (state) =>
  state.plans;

export const selectSelectedPlan = (state) =>
  state.selectedPlan;

export const selectBillingCycle = (state) =>
  state.billingCycle;

export const selectCheckoutSession = (state) =>
  state.checkoutSession;

export const selectPaymentStatus = (state) =>
  state.paymentStatus;

export const selectCurrentSubscription = (state) =>
  state.currentSubscription;

export const selectBillingHistory = (state) =>
  state.billingHistory;

export const selectPaymentLoading = (state) =>
  state.isLoading;

export const selectCheckingOut = (state) =>
  state.isCheckingOut;

export const selectVerifyingPayment = (state) =>
  state.isVerifying;

export const selectUpdatingSubscription = (state) =>
  state.isUpdatingSubscription;

export const selectDownloadingInvoice = (state) =>
  state.isDownloadingInvoice;

export const selectPaymentError = (state) =>
  state.error;

export default usePaymentSlice;