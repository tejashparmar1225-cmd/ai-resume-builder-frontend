// src/store/aiStore.js

import { create } from "zustand";
import aiApi from "@/api/ai.api";

const useAIStore = create((set) => ({
  // =========================
  // STATE
  // =========================

  summary: "",
  suggestions: [],
  optimizedKeywords: [],
  coverLetter: "",
  rewrittenContent: "",
  atsOptimization: null,
  jobMatch: null,
  skillGap: null,
  usageStats: null,

  isLoading: false,
  error: null,

  // =========================
  // SUMMARY GENERATOR
  // =========================

  generateSummary: async (
    payload
  ) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await aiApi.generateSummary(
          payload
        );

      set({
        summary:
          response.summary || "",
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to generate summary",
        isLoading: false,
      });

      throw error;
    }
  },

  // =========================
  // RESUME SUGGESTIONS
  // =========================

  generateSuggestions:
    async (resumeData) => {
      try {
        set({
          isLoading: true,
          error: null,
        });

        const response =
          await aiApi.generateSuggestions(
            resumeData
          );

        set({
          suggestions:
            response.suggestions ||
            [],
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to generate suggestions",
          isLoading: false,
        });

        throw error;
      }
    },

  // =========================
  // KEYWORD OPTIMIZER
  // =========================

  optimizeKeywords:
    async (payload) => {
      try {
        set({
          isLoading: true,
          error: null,
        });

        const response =
          await aiApi.optimizeKeywords(
            payload
          );

        set({
          optimizedKeywords:
            response.keywords ||
            [],
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Keyword optimization failed",
          isLoading: false,
        });

        throw error;
      }
    },

  // =========================
  // COVER LETTER
  // =========================

  generateCoverLetter:
    async (payload) => {
      try {
        set({
          isLoading: true,
          error: null,
        });

        const response =
          await aiApi.generateCoverLetter(
            payload
          );

        set({
          coverLetter:
            response.coverLetter ||
            "",
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to generate cover letter",
          isLoading: false,
        });

        throw error;
      }
    },

  // =========================
  // REWRITE CONTENT
  // =========================

  rewriteContent: async (
    payload
  ) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await aiApi.rewriteContent(
          payload
        );

      set({
        rewrittenContent:
          response.content ||
          response.rewrittenText ||
          "",
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Rewrite failed",
        isLoading: false,
      });

      throw error;
    }
  },

  // =========================
  // ATS OPTIMIZATION
  // =========================

  optimizeATS: async (
    payload
  ) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await aiApi.optimizeATS(
          payload
        );

      set({
        atsOptimization:
          response,
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "ATS optimization failed",
        isLoading: false,
      });

      throw error;
    }
  },

  // =========================
  // JOB MATCH ANALYSIS
  // =========================

  analyzeJobMatch:
    async (payload) => {
      try {
        set({
          isLoading: true,
          error: null,
        });

        const response =
          await aiApi.analyzeJobMatch(
            payload
          );

        set({
          jobMatch:
            response,
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Job analysis failed",
          isLoading: false,
        });

        throw error;
      }
    },

  // =========================
  // SKILL GAP ANALYSIS
  // =========================

  analyzeSkillGap:
    async (payload) => {
      try {
        set({
          isLoading: true,
          error: null,
        });

        const response =
          await aiApi.analyzeSkillGap(
            payload
          );

        set({
          skillGap:
            response,
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Skill gap analysis failed",
          isLoading: false,
        });

        throw error;
      }
    },

  // =========================
  // AI USAGE STATS
  // =========================

  fetchUsageStats:
    async () => {
      try {
        set({
          isLoading: true,
          error: null,
        });

        const response =
          await aiApi.getAIUsageStats();

        set({
          usageStats:
            response,
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to fetch usage stats",
          isLoading: false,
        });

        throw error;
      }
    },

  // =========================
  // HELPERS
  // =========================

  clearError: () => {
    set({
      error: null,
    });
  },

  resetAIState: () => {
    set({
      summary: "",
      suggestions: [],
      optimizedKeywords: [],
      coverLetter: "",
      rewrittenContent: "",
      atsOptimization: null,
      jobMatch: null,
      skillGap: null,
      usageStats: null,
      error: null,
    });
  },
}));

export default useAIStore;