// src/services/subscription.service.js

import paymentApi from "@/api/payment.api";

/* ==========================
   SUBSCRIPTION API
========================== */

/**
 * Get Current Subscription
 */
export const getCurrentSubscription = async () => {
  return await paymentApi.getSubscription();
};

/**
 * Alias: Get Subscription
 */
export const getSubscription = async () => {
  return await getCurrentSubscription();
};

/**
 * Upgrade / Change Paid Plan
 */
export const upgradeSubscription = async (payload) => {
  return await paymentApi.upgradeSubscription(payload);
};

/**
 * Downgrade to Free
 *
 */
export const downgradeSubscription = async (
  payload = {}
) => {
  return await paymentApi.cancelSubscription({
    reason:
      payload.reason ||
      "Downgraded to free plan",

    cancelAtPeriodEnd:
      payload.cancelAtPeriodEnd ?? false,
  });
};

/**
 * Cancel Subscription
 */
export const cancelSubscription = async (
  payload = {}
) => {
  return await paymentApi.cancelSubscription(payload);
};

/**
 * Resume Subscription
 */
export const resumeSubscription = async () => {
  return await paymentApi.resumeSubscription();
};

/**
 * Subscription / Billing History
 */
export const getSubscriptionHistory = async (
  params = {}
) => {
  return await paymentApi.getBillingHistory(params);
};

/* ==========================
   HELPERS
========================== */

/**
 * Check Active Subscription
 */
export const isSubscriptionActive = (subscription) => {
  if (!subscription) return false;

  const isActiveStatus =
    subscription.status === "active";

  const expiryDate =
    subscription.expiresAt ||
    subscription.currentPeriodEnd ||
    subscription.renewalDate;

  if (!expiryDate) {
    return isActiveStatus;
  }

  return (
    isActiveStatus &&
    new Date(expiryDate) > new Date()
  );
};

/**
 * Check Trial Plan
 */
export const isTrialPlan = (subscription) => {
  return (
    subscription?.status === "trialing" ||
    subscription?.status === "trial" ||
    subscription?.planType === "trial"
  );
};

/**
 * Check Cancelled Plan
 */
export const isCancelledPlan = (subscription) => {
  return subscription?.status === "cancelled";
};

/**
 * Check Free Plan
 */
export const isFreePlan = (subscription) => {
  return (
    !subscription ||
    subscription?.plan === "free" ||
    subscription?.planName === "free"
  );
};

/**
 * Days Remaining
 */
export const getRemainingDays = (endDate) => {
  if (!endDate) return 0;

  const today = new Date();
  const expiry = new Date(endDate);

  if (Number.isNaN(expiry.getTime())) {
    return 0;
  }

  const diff = expiry - today;

  return Math.max(
    0,
    Math.ceil(diff / (1000 * 60 * 60 * 24))
  );
};

/**
 * Subscription Badge
 */
export const getSubscriptionBadge = (subscription) => {
  if (!subscription) return "Free";

  if (isTrialPlan(subscription)) return "Trial";

  if (isCancelledPlan(subscription)) return "Cancelled";

  return (
    subscription.planName ||
    subscription.plan ||
    "Free"
  );
};

/**
 * Usage Percentage
 */
export const getUsagePercentage = (
  used = 0,
  limit = 0
) => {
  if (!limit) return 0;

  return Math.min(
    100,
    Math.round((used / limit) * 100)
  );
};

/**
 * Subscription Summary
 */
export const buildSubscriptionSummary = (subscription) => {
  if (!subscription) return null;

  const usedCredits =
    subscription?.usage?.aiCreditsUsed ??
    subscription?.usage?.used ??
    subscription?.usedCredits ??
    0;

  const totalCredits =
    subscription?.limits?.aiCredits ??
    subscription?.usage?.limit ??
    subscription?.totalCredits ??
    0;

  const endDate =
    subscription.currentPeriodEnd ||
    subscription.renewalDate ||
    subscription.expiresAt ||
    subscription.endDate;

  return {
    plan:
      subscription.planName ||
      subscription.plan ||
      "Free",

    status:
      subscription.status ||
      "inactive",

    renewsOn:
      endDate,

    daysRemaining:
      getRemainingDays(endDate),

    usedCredits,
    totalCredits,

    usagePercentage:
      getUsagePercentage(
        usedCredits,
        totalCredits
      ),
  };
};

const subscriptionService = {
  getSubscription,
  getCurrentSubscription,

  upgradeSubscription,
  downgradeSubscription,

  cancelSubscription,
  resumeSubscription,

  getSubscriptionHistory,

  isSubscriptionActive,
  isTrialPlan,
  isCancelledPlan,
  isFreePlan,

  getRemainingDays,
  getSubscriptionBadge,
  getUsagePercentage,
  buildSubscriptionSummary,
};

export default subscriptionService;