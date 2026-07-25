// src/features/ai-tools/aiSlice.js

import { create } from "zustand";

import aiApi from "@/api/ai.api";
import AI_PROMPTS from "@/utils/aiPrompts";

const initialState = {
  selectedTool: "summary",

  summary: "",
  suggestions: [],
  optimizedKeywords: [],
  coverLetter: "",
  rewrittenContent: "",
  atsOptimization: null,
  jobMatchResult: null,
  skillGapResult: null,
  usageStats: null,

  promptHistory: [],
  responseHistory: [],

  isLoading: false,
  isGenerating: false,
  error: null,
};

const useAISlice = create((set, get) => ({
  ...initialState,

  /* ==========================
     BASIC STATE
  ========================== */

  setSelectedTool: (selectedTool) => {
    set({ selectedTool });
  },

  clearError: () => {
    set({ error: null });
  },

  clearAIResults: () => {
    set({
      summary: "",
      suggestions: [],
      optimizedKeywords: [],
      coverLetter: "",
      rewrittenContent: "",
      atsOptimization: null,
      jobMatchResult: null,
      skillGapResult: null,
      error: null,
    });
  },

  addPromptHistory: (item) => {
    set((state) => ({
      promptHistory: [
        {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...item,
        },
        ...state.promptHistory,
      ],
    }));
  },

  addResponseHistory: (item) => {
    set((state) => ({
      responseHistory: [
        {
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          ...item,
        },
        ...state.responseHistory,
      ],
    }));
  },

  clearHistory: () => {
    set({
      promptHistory: [],
      responseHistory: [],
    });
  },

  /* ==========================
     RESUME SUMMARY
  ========================== */

  generateSummary: async (payload) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      get().addPromptHistory({
        tool: "summary",
        prompt: AI_PROMPTS.resumeSummary,
        payload,
      });

      const response =
        await aiApi.generateSummary(payload);

      const summary =
        response?.summary ||
        response?.data?.summary ||
        response?.content ||
        "";

      set({
        summary,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "summary",
        response: summary,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to generate summary",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     RESUME SUGGESTIONS
  ========================== */

  generateSuggestions: async (resumeData) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      get().addPromptHistory({
        tool: "suggestions",
        prompt: AI_PROMPTS.resumeFeedback,
        payload: resumeData,
      });

      const response =
        await aiApi.generateSuggestions(
          resumeData
        );

      const suggestions =
        response?.suggestions ||
        response?.data?.suggestions ||
        response?.data ||
        [];

      set({
        suggestions,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "suggestions",
        response: suggestions,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to generate suggestions",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     KEYWORD OPTIMIZATION
  ========================== */

  optimizeKeywords: async (payload) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      get().addPromptHistory({
        tool: "keyword-optimizer",
        prompt: AI_PROMPTS.skillsOptimizer,
        payload,
      });

      const response =
        await aiApi.optimizeKeywords(payload);

      const optimizedKeywords =
        response?.keywords ||
        response?.optimizedKeywords ||
        response?.recommendedSkills ||
        response?.data?.keywords ||
        [];

      set({
        optimizedKeywords,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "keyword-optimizer",
        response: optimizedKeywords,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to optimize keywords",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     COVER LETTER
  ========================== */

  generateCoverLetter: async (payload) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      get().addPromptHistory({
        tool: "cover-letter",
        prompt: AI_PROMPTS.coverLetter,
        payload,
      });

      const response =
        await aiApi.generateCoverLetter(
          payload
        );

      const coverLetter =
        response?.coverLetter ||
        response?.data?.coverLetter ||
        response?.content ||
        "";

      set({
        coverLetter,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "cover-letter",
        response: coverLetter,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to generate cover letter",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     REWRITE CONTENT
  ========================== */

  rewriteContent: async (payload) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      get().addPromptHistory({
        tool: "rewrite",
        prompt:
          payload?.type === "experience"
            ? AI_PROMPTS.experienceRewrite
            : AI_PROMPTS.projectRewrite,
        payload,
      });

      const response =
        await aiApi.rewriteContent(payload);

      const rewrittenContent =
        response?.content ||
        response?.rewrittenText ||
        response?.data?.content ||
        "";

      set({
        rewrittenContent,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "rewrite",
        response: rewrittenContent,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to rewrite content",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     ATS OPTIMIZATION
  ========================== */

  optimizeATS: async (payload) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      get().addPromptHistory({
        tool: "ats-optimizer",
        prompt: AI_PROMPTS.atsOptimizer,
        payload,
      });

      const response =
        await aiApi.optimizeATS(payload);

      const atsOptimization =
        response?.data || response;

      set({
        atsOptimization,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "ats-optimizer",
        response: atsOptimization,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to optimize ATS score",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     JOB MATCH ANALYSIS
  ========================== */

  analyzeJobMatch: async (payload) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      get().addPromptHistory({
        tool: "job-match",
        prompt: AI_PROMPTS.jobMatcher,
        payload,
      });

      const response =
        await aiApi.analyzeJobMatch(payload);

      const jobMatchResult =
        response?.match ||
        response?.data ||
        response;

      set({
        jobMatchResult,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "job-match",
        response: jobMatchResult,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to analyze job match",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     SKILL GAP ANALYSIS
  ========================== */

  analyzeSkillGap: async (payload) => {
    try {
      set({
        isGenerating: true,
        error: null,
      });

      const response =
        await aiApi.analyzeSkillGap(payload);

      const skillGapResult =
        response?.skillGap ||
        response?.data ||
        response;

      set({
        skillGapResult,
        isGenerating: false,
      });

      get().addResponseHistory({
        tool: "skill-gap",
        response: skillGapResult,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to analyze skill gap",
        isGenerating: false,
      });

      throw error;
    }
  },

  /* ==========================
     AI USAGE STATS
  ========================== */

  fetchUsageStats: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await aiApi.getAIUsageStats();

      const usageStats =
        response?.usageStats ||
        response?.data ||
        response;

      set({
        usageStats,
        isLoading: false,
      });

      return usageStats;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch AI usage stats",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     RESET
  ========================== */

  resetAI: () => {
    set(initialState);
  },
}));

/* ==========================
   SELECTORS
========================== */

export const selectSelectedAITool = (state) =>
  state.selectedTool;

export const selectAISummary = (state) =>
  state.summary;

export const selectAISuggestions = (state) =>
  state.suggestions;

export const selectOptimizedKeywords = (state) =>
  state.optimizedKeywords;

export const selectCoverLetter = (state) =>
  state.coverLetter;

export const selectRewrittenContent = (state) =>
  state.rewrittenContent;

export const selectATSOptimization = (state) =>
  state.atsOptimization;

export const selectJobMatchResult = (state) =>
  state.jobMatchResult;

export const selectSkillGapResult = (state) =>
  state.skillGapResult;

export const selectAIUsageStats = (state) =>
  state.usageStats;

export const selectPromptHistory = (state) =>
  state.promptHistory;

export const selectResponseHistory = (state) =>
  state.responseHistory;

export const selectAILoading = (state) =>
  state.isLoading;

export const selectAIGenerating = (state) =>
  state.isGenerating;

export const selectAIError = (state) =>
  state.error;

export default useAISlice;