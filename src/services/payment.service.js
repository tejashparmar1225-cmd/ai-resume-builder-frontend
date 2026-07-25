// src/services/payment.service.js

import paymentApi from "@/api/payment.api";

/* ==========================
   PLANS
========================== */

/**
 * Get All Plans
 */
export const getPlans = async () => {
  return await paymentApi.getPlans();
};

/**
 * Get Plan By ID
 */
export const getPlanById = (plans = [], planId) => {
  return plans.find(
    (plan) =>
      plan.id === planId ||
      plan._id === planId
  );
};

/* ==========================
   RAZORPAY CHECKOUT
========================== */

/**
 * Create Razorpay Checkout Order
 */
export const createCheckout = async (payload) => {
  return await paymentApi.createCheckoutSession(payload);
};

/**
 * Verify Razorpay Payment
 */
export const verifyPayment = async (paymentData) => {
  return await paymentApi.verifyPayment(paymentData);
};

/* ==========================
   BILLING / INVOICES
========================== */

/**
 * Billing History
 */
export const getBillingHistory = async (params = {}) => {
  return await paymentApi.getBillingHistory(params);
};

/**
 * Download Invoice
 */
export const downloadInvoice = async (invoiceId) => {
  return await paymentApi.downloadInvoice(invoiceId);
};

/* ==========================
   HELPERS
========================== */

/**
 * Monthly Price
 */
export const getMonthlyPrice = (plan) => {
  return (
    plan?.monthlyPrice ??
    plan?.price?.monthly ??
    plan?.prices?.monthly ??
    plan?.price ??
    0
  );
};

/**
 * Yearly Price
 */
export const getYearlyPrice = (plan) => {
  return (
    plan?.yearlyPrice ??
    plan?.annualPrice ??
    plan?.price?.yearly ??
    plan?.prices?.yearly ??
    0
  );
};

/**
 * Discount Percentage
 */
export const calculateDiscount = (
  monthlyPrice,
  yearlyPrice
) => {
  if (!monthlyPrice || !yearlyPrice) {
    return 0;
  }

  const yearlyCost = monthlyPrice * 12;

  return Math.round(
    ((yearlyCost - yearlyPrice) / yearlyCost) * 100
  );
};

/**
 * Format Currency
 */
export const formatCurrency = (
  amount,
  currency = "INR",
  locale = "en-IN"
) => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount || 0);
};

/**
 * Billing Summary
 */
export const buildBillingSummary = (billing = []) => {
  const totalSpent = billing.reduce(
    (sum, item) => sum + (item.amount || 0),
    0
  );

  return {
    totalInvoices: billing.length,
    totalSpent,
    latestInvoice: billing[0] || null,
  };
};

const paymentService = {
  getPlans,
  getPlanById,

  createCheckout,
  verifyPayment,

  getBillingHistory,
  downloadInvoice,

  getMonthlyPrice,
  getYearlyPrice,

  calculateDiscount,
  formatCurrency,
  buildBillingSummary,
};

export default paymentService;