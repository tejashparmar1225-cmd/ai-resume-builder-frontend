// src/services/ai.service.js

import aiApi from "@/api/ai.api";

/* ==========================
   AI GENERATION
========================== */

/**
 * Generate Resume Summary
 */
export const generateSummary =
  async (payload) => {
    return await aiApi.generateSummary(
      payload
    );
  };

/**
 * Generate Resume Suggestions
 */
export const generateSuggestions =
  async (payload) => {
    return await aiApi.generateSuggestions(
      payload
    );
  };

/**
 * Optimize Resume Keywords
 */
export const optimizeKeywords =
  async (payload) => {
    return await aiApi.optimizeKeywords(
      payload
    );
  };

/**
 * Generate Cover Letter
 */
export const generateCoverLetter =
  async (payload) => {
    return await aiApi.generateCoverLetter(
      payload
    );
  };

/**
 * Rewrite Resume Section
 */
export const rewriteContent =
  async (payload) => {
    return await aiApi.rewriteContent(
      payload
    );
  };

/**
 * Analyze Job Match
 */
export const analyzeJobMatch =
  async (payload) => {
    return await aiApi.analyzeJobMatch(
      payload
    );
  };

/* ==========================
   AI USAGE
========================== */

/**
 * Get AI Usage Statistics
 */
export const getUsageStats =
  async () => {
    return await aiApi.getAIUsageStats();
  };

/**
 * Get Remaining Credits
 */
export const getRemainingCredits =
  async () => {
    const stats =
      await aiApi.getAIUsageStats();

    return (
      stats.remainingCredits ||
      stats?.data?.remainingCredits ||
      stats?.data?.stats?.remainingCredits ||
      0
    );
  };

/* ==========================
   HELPERS
========================== */

/**
 * Format AI Response
 */
export const formatAIResponse =
  (response) => {
    if (!response) return "";

    return (
      response.content ||
      response.result ||
      response.text ||
      ""
    );
  };

/**
 * Extract Suggestions
 */
export const extractSuggestions =
  (response) => {
    return (
      response?.suggestions ||
      []
    );
  };

/**
 * Extract Keywords
 */
export const extractKeywords =
  (response) => {
    return (
      response?.keywords ||
      []
    );
  };

/**
 * Calculate Usage %
 */
export const calculateUsagePercentage =
  (
    usedCredits = 0,
    totalCredits = 0
  ) => {
    if (!totalCredits)
      return 0;

    return Math.min(
      100,
      Math.round(
        (usedCredits /
          totalCredits) *
          100
      )
    );
  };

/**
 * AI Usage Summary
 */
export const buildUsageSummary =
  (stats = {}) => {
    return {
      usedCredits:
        stats.usedCredits || 0,

      remainingCredits:
        stats.remainingCredits ||
        0,

      totalCredits:
        stats.totalCredits || 0,

      usagePercentage:
        calculateUsagePercentage(
          stats.usedCredits,
          stats.totalCredits
        ),
    };
  };

/**
 * Prompt Builder
 */
export const buildPrompt =
  ({
    role = "",
    skills = [],
    experience = "",
    targetJob = "",
  }) => {
    return `
Role: ${role}

Skills:
${skills.join(", ")}

Experience:
${experience}

Target Job:
${targetJob}
`;
  };

const aiService = {
  generateSummary,
  generateSuggestions,

  optimizeKeywords,

  generateCoverLetter,

  rewriteContent,

  analyzeJobMatch,

  getUsageStats,
  getRemainingCredits,

  formatAIResponse,

  extractSuggestions,
  extractKeywords,

  calculateUsagePercentage,

  buildUsageSummary,

  buildPrompt,
};

export default aiService;