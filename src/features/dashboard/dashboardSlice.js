// src/features/dashboard/dashboardSlice.js

import { create } from "zustand";

const initialState = {
  stats: null,
  resumeAnalytics: null,
  atsAnalytics: null,
  matchAnalytics: null,
  applicationAnalytics: null,
  skillInsights: null,
  aiAnalytics: null,
  activityAnalytics: null,

  dateRange: "30",
  selectedResumeId: null,
  selectedMetric: "overview",

  isLoading: false,
  error: null,
};

const useDashboardSlice = create((set) => ({
  ...initialState,

  /* ==========================
     DATA SETTERS
  ========================== */

  setStats: (stats) => {
    set({ stats });
  },

  setResumeAnalytics: (resumeAnalytics) => {
    set({ resumeAnalytics });
  },

  setATSAnalytics: (atsAnalytics) => {
    set({ atsAnalytics });
  },

  setMatchAnalytics: (matchAnalytics) => {
    set({ matchAnalytics });
  },

  setApplicationAnalytics: (applicationAnalytics) => {
    set({ applicationAnalytics });
  },

  setSkillInsights: (skillInsights) => {
    set({ skillInsights });
  },

  setAIAnalytics: (aiAnalytics) => {
    set({ aiAnalytics });
  },

  setActivityAnalytics: (activityAnalytics) => {
    set({ activityAnalytics });
  },

  setDashboardData: (data = {}) => {
    set({
      stats:
        data.stats ||
        data.dashboardStats ||
        null,

      resumeAnalytics:
        data.resumeAnalytics ||
        null,

      atsAnalytics:
        data.atsAnalytics ||
        data.atsHistory ||
        null,

      matchAnalytics:
        data.matchAnalytics ||
        null,

      applicationAnalytics:
        data.applicationAnalytics ||
        data.applicationHistory ||
        null,

      skillInsights:
        data.skillInsights ||
        null,

      aiAnalytics:
        data.aiAnalytics ||
        data.aiUsage ||
        null,

      activityAnalytics:
        data.activityAnalytics ||
        data.activities ||
        null,
    });
  },

  /* ==========================
     FILTER STATE
  ========================== */

  setDateRange: (dateRange) => {
    set({ dateRange });
  },

  setSelectedResumeId: (selectedResumeId) => {
    set({ selectedResumeId });
  },

  setSelectedMetric: (selectedMetric) => {
    set({ selectedMetric });
  },

  /* ==========================
     LOADING / ERROR
  ========================== */

  setLoading: (isLoading) => {
    set({ isLoading });
  },

  setError: (error) => {
    set({
      error,
      isLoading: false,
    });
  },

  clearError: () => {
    set({ error: null });
  },

  /* ==========================
     RESET
  ========================== */

  resetDashboard: () => {
    set(initialState);
  },
}));

/* ==========================
   SELECTORS
========================== */

export const selectDashboardStats = (state) =>
  state.stats;

export const selectResumeAnalytics = (state) =>
  state.resumeAnalytics;

export const selectATSAnalytics = (state) =>
  state.atsAnalytics;

export const selectMatchAnalytics = (state) =>
  state.matchAnalytics;

export const selectApplicationAnalytics = (state) =>
  state.applicationAnalytics;

export const selectSkillInsights = (state) =>
  state.skillInsights;

export const selectAIAnalytics = (state) =>
  state.aiAnalytics;

export const selectActivityAnalytics = (state) =>
  state.activityAnalytics;

export const selectDashboardLoading = (state) =>
  state.isLoading;

export const selectDashboardError = (state) =>
  state.error;

export const selectDashboardDateRange = (state) =>
  state.dateRange;

export const selectSelectedResumeId = (state) =>
  state.selectedResumeId;

export const selectSelectedMetric = (state) =>
  state.selectedMetric;

export default useDashboardSlice;