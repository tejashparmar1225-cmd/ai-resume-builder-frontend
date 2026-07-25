// src/api/ai.api.js

import api from "./axios";

/**
 * Generate Professional Resume Summary
 */
export const generateSummary = async (data) => {
  const response = await api.post(
    "/ai/summary",
    data
  );

  return response.data;
};

/**
 * Resume Suggestions
 */
export const generateSuggestions = async (
  resumeData
) => {
  const response = await api.post(
    "/ai/suggestions",
    resumeData
  );

  return response.data;
};

/**
 * Optimize Keywords
 */
export const optimizeKeywords = async (
  payload
) => {
  const response = await api.post(
    "/ai/keywords",
    payload
  );

  return response.data;
};

/**
 * Generate Cover Letter
 */
export const generateCoverLetter = async (
  payload
) => {
  const response = await api.post(
    "/ai/cover-letter",
    payload
  );

  return response.data;
};

/**
 * Rewrite Content
 */
export const rewriteContent = async (
  payload
) => {
  const response = await api.post(
    "/ai/rewrite",
    payload
  );

  return response.data;
};

/**
 * ATS Optimization
 */
export const optimizeATS = async (
  payload
) => {
  const response = await api.post(
    "/ai/ats",
    payload
  );

  return response.data;
};

/**
 * Job Match Analysis
 */
export const analyzeJobMatch = async (
  payload
) => {
  const response = await api.post(
    "/ai/job-match",
    payload
  );

  return response.data;
};

/**
 * Skill Gap Analysis
 */
export const analyzeSkillGap = async (
  payload
) => {
  const response = await api.post(
    "/ai/skill-gap",
    payload
  );

  return response.data;
};

/**
 * AI Usage Statistics
 
export const getAIUsageStats =
  async () => {
    const response =
      await api.get(
        "/ai/usage-stats"
      );

    return response.data;
  }; */

  /**
 * AI Usage History
 */
export const getAIUsageHistory = async () => {
  const response = await api.get(
    "/ai/usage"
  );

  return response.data;
};

/**
 * AI Usage Statistics
 */
export const getAIUsageStats = async () => {
  const response = await api.get(
    "/ai/usage/stats"
  );

  return response.data;
};

const aiApi = {
  generateSummary,
  generateSuggestions,
  optimizeKeywords,
  generateCoverLetter,
  rewriteContent,
  optimizeATS,
  analyzeJobMatch,
  analyzeSkillGap,
  getAIUsageStats,
  getAIUsageHistory,
  getAIUsageStats,
};

export default aiApi;