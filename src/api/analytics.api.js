// src/api/analytics.api.js
/*
import api from "./axios";

/**
 * Dashboard Overview
 
export const getDashboardStats =
  async () => {
    const response =
      await api.get(
        "/analytics/dashboard"
      );

    return response.data;
  };

/**
 * Resume Analytics
 
export const getResumeAnalytics =
  async (resumeId) => {
    const response =
      await api.get(
        `/analytics/resumes/${resumeId}`
      );

    return response.data;
  };

/**
 * ATS Analytics
 
export const getATSAnalytics =
  async (resumeId) => {
    const response =
      await api.get(
        `/analytics/resumes/${resumeId}/ats`
      );

    return response.data;
  };

/**
 * Job Match Analytics
 
export const getMatchAnalytics =
  async (resumeId) => {
    const response =
      await api.get(
        `/analytics/match/${resumeId}`
      );

    return response.data;
  };

/**
 * Application Analytics
 
export const getApplicationAnalytics =
  async (params = {}) => {
    const response =
      await api.get(
        "/analytics/applications",
        {
          params,
        }
      );

    return response.data;
  };

/**
 * Skill Insights
 
export const getSkillInsights =
  async () => {
    const response =
      await api.get(
        "/analytics/skills"
      );

    return response.data;
  };

/**
 * AI Usage Analytics
 
export const getAIAnalytics =
  async () => {
    const response =
      await api.get(
        "/analytics/ai-usage"
      );

    return response.data;
  };

/**
 * User Activity Analytics
 
export const getActivityAnalytics =
  async () => {
    const response =
      await api.get(
        "/analytics/activity"
      );

    return response.data;
  };

const analyticsApi = {
  getDashboardStats,
  getResumeAnalytics,
  getATSAnalytics,
  getMatchAnalytics,
  getApplicationAnalytics,
  getSkillInsights,
  getAIAnalytics,
  getActivityAnalytics,
};

export default analyticsApi; */

// src/api/analytics.api.js

import api from "./axios";

/**
 * User Analytics Dashboard
 */
export const getDashboardStats =
  async (params = {}) => {
    const response =
      await api.get(
        "/analytics/dashboard",
        {
          params,
        }
      );

    return response.data;
  };

/**
 * Alias for user analytics page.
 */
export const getUserAnalytics =
  async (params = {}) => {
    return await getDashboardStats(params);
  };


/**
 * Export User Analytics Report as PDF
 */
export const exportAnalyticsReport =
  async (payload = {}) => {
    const response =
      await api.post(
        "/analytics/export",
        payload,
        {
          responseType: "blob",
        }
      );

    return response.data;
  };


const analyticsApi = {
  getDashboardStats,
  getUserAnalytics,
  exportAnalyticsReport,
};

export default analyticsApi;