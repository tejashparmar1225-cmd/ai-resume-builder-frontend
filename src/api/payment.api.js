// src/api/payment.api.js

import api from "./axios";

/* ==========================
   PLANS
========================== */

/**
 * Get Subscription Plans
 */
export const getPlans = async () => {
  const response = await api.get("/payments/plans");
  return response.data;
};

/* ==========================
   RAZORPAY CHECKOUT
========================== */

/**
 * Create Razorpay Checkout Order
 */
export const createCheckoutSession = async (payload) => {
  const response = await api.post("/payments/checkout", payload);
  return response.data;
};

/**
 * Verify Razorpay Payment
 */
export const verifyPayment = async (paymentData) => {
  const response = await api.post("/payments/verify", paymentData);
  return response.data;
};

/* ==========================
   SUBSCRIPTION
========================== */

/**
 * Get Current Subscription
 */
export const getSubscription = async () => {
  const response = await api.get("/payments/subscription");
  return response.data;
};

/**
 * Alias: Get Current Subscription
 */
export const getCurrentSubscription = async () => {
  return await getSubscription();
};

/**
 * Upgrade Subscription
 */
export const upgradeSubscription = async (payload) => {
  const body =
    typeof payload === "string"
      ? { planId: payload }
      : payload;

  const response = await api.post(
    "/payments/subscription/upgrade",
    body
  );

  return response.data;
};

/**
 * Cancel Subscription
 */
export const cancelSubscription = async (payload = {}) => {
  const response = await api.post(
    "/payments/subscription/cancel",
    payload
  );

  return response.data;
};

/**
 * Resume Subscription
 */
export const resumeSubscription = async () => {
  const response = await api.post("/payments/subscription/resume");
  return response.data;
};

/* ==========================
   BILLING / INVOICES
========================== */

/**
 * Billing History
 */
export const getBillingHistory = async (params = {}) => {
  const response = await api.get("/payments/billing-history", {
    params,
  });

  return response.data;
};

/**
 * Download Invoice
 */
export const downloadInvoice = async (invoiceId) => {
  const response = await api.get(`/payments/invoices/${invoiceId}/download`, {
    responseType: "blob",
  });

  return response.data;
};

const paymentApi = {
  getPlans,

  createCheckoutSession,
  verifyPayment,

  getSubscription,
  getCurrentSubscription,

  upgradeSubscription,
  cancelSubscription,
  resumeSubscription,

  getBillingHistory,
  downloadInvoice,
};

export default paymentApi;