// src/api/admin.api.js

import api from "./axios";

/* ==========================
   DASHBOARD
========================== */

export const getAdminDashboard = async (params = {}) => {
  const response = await api.get("/admin/dashboard", {
    params,
  });

  return response.data;
};

/* ==========================
   USERS
========================== */

export const getUsers = async (params = {}) => {
  const response = await api.get("/admin/users", {
    params,
  });

  return response.data;
};

export const getUserById = async (userId) => {
  const response = await api.get(
    `/admin/users/${userId}`
  );

  return response.data;
};

export const updateUser = async (
  userId,
  payload
) => {
  const response = await api.patch(
    `/admin/users/${userId}`,
    payload
  );

  return response.data;
};

export const updateUserStatus = async (
  userId,
  payload
) => {
  const body =
    typeof payload === "string"
      ? { status: payload }
      : payload;

  const response = await api.patch(
    `/admin/users/${userId}/status`,
    body
  );

  return response.data;
};

export const deleteUser = async (
  userId,
  payload = {}
) => {
  const response = await api.delete(
    `/admin/users/${userId}`,
    {
      data: payload,
    }
  );

  return response.data;
};

/* ==========================
   SUBSCRIPTIONS
========================== */

export const getSubscriptions = async (
  params = {}
) => {
  const response = await api.get(
    "/admin/subscriptions",
    {
      params,
    }
  );

  return response.data;
};

export const getSubscriptionStats = async () => {
  const response = await api.get(
    "/admin/subscriptions/stats"
  );

  return response.data;
};

export const getSubscriptionById = async (
  subscriptionId
) => {
  const response = await api.get(
    `/admin/subscriptions/${subscriptionId}`
  );

  return response.data;
};

export const updateSubscription = async (
  subscriptionId,
  payload
) => {
  const response = await api.patch(
    `/admin/subscriptions/${subscriptionId}`,
    payload
  );

  return response.data;
};

/* ==========================
   PAYMENTS
========================== */

export const getPayments = async (params = {}) => {
  const response = await api.get("/admin/payments", {
    params,
  });

  return response.data;
};

export const getPaymentsSummary = async (
  params = {}
) => {
  const response = await api.get(
    "/admin/payments/summary",
    {
      params,
    }
  );

  return response.data;
};

export const getPaymentById = async (
  paymentId
) => {
  const response = await api.get(
    `/admin/payments/${paymentId}`
  );

  return response.data;
};

export const updatePaymentStatus = async (
  paymentId,
  payload
) => {
  const response = await api.patch(
    `/admin/payments/${paymentId}/status`,
    payload
  );

  return response.data;
};

export const refundPayment = async (
  paymentId,
  payload = {}
) => {
  const response = await api.post(
    `/admin/payments/${paymentId}/refund`,
    payload
  );

  return response.data;
};

/* ==========================
   AI USAGE
========================== */

export const getAIUsage = async (params = {}) => {
  const response = await api.get("/admin/ai/usage", {
    params,
  });

  return response.data;
};

/* ==========================
   REPORTS
========================== */

export const getReports = async (params = {}) => {
  const response = await api.get("/admin/reports", {
    params,
  });

  return response.data;
};

export const getReportById = async (reportId) => {
  const response = await api.get(
    `/admin/reports/${reportId}`
  );

  return response.data;
};

export const exportReport = async (
  payload = {}
) => {
  const response = await api.post(
    "/admin/reports/export",
    {
      type: payload.type,
      reportType: payload.reportType,
      title: payload.title,
      format: payload.format || "csv",
      startDate: payload.startDate,
      endDate: payload.endDate,
      filters: payload.filters || {},
      sendEmail: payload.sendEmail || false,
    },
    {
      responseType: "blob",
    }
  );

  return response.data;
};

/* ==========================
   ANALYTICS
========================== */

export const getPlatformAnalytics = async (
  params = {}
) => {
  const response = await api.get(
    "/admin/analytics",
    {
      params,
    }
  );

  return response.data;
};

/* ==========================
   ACTIVITY LOGS
========================== */

export const getActivityLogs = async (
  params = {}
) => {
  const response = await api.get(
    "/admin/activity-logs",
    {
      params,
    }
  );

  return response.data;
};

/* ==========================
   SETTINGS
========================== */

export const getPlatformSettings = async () => {
  const response = await api.get("/admin/settings");

  return response.data;
};

export const updatePlatformSettings = async (
  payload
) => {
  const response = await api.patch(
    "/admin/settings",
    payload
  );

  return response.data;
};

const adminApi = {
  getAdminDashboard,

  getUsers,
  getUserById,
  updateUser,
  updateUserStatus,
  deleteUser,

  getSubscriptions,
  getSubscriptionStats,
  getSubscriptionById,
  updateSubscription,

  getPayments,
  getPaymentsSummary,
  getPaymentById,
  updatePaymentStatus,
  refundPayment,

  getAIUsage,

  getReports,
  getReportById,
  exportReport,

  getPlatformAnalytics,

  getActivityLogs,

  getPlatformSettings,
  updatePlatformSettings,
};

export default adminApi;