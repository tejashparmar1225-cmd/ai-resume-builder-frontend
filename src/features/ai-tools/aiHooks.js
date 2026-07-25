// src/features/ai-tools/aiHooks.js

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import useAISlice from "./aiSlice";

import {
  showSuccessToast,
  showErrorToast,
} from "@/components/ui/toast";

/* ==========================
   QUERY KEYS
========================== */

export const aiQueryKeys = {
  all: ["ai-tools"],

  usageStats: () => [
    ...aiQueryKeys.all,
    "usage-stats",
  ],

  history: () => [
    ...aiQueryKeys.all,
    "history",
  ],
};

/* ==========================
   GENERATE SUMMARY
========================== */

export const useGenerateSummary = () => {
  const generateSummary = useAISlice(
    (state) => state.generateSummary
  );

  return useMutation({
    mutationFn: generateSummary,

    onSuccess: () => {
      showSuccessToast(
        "AI summary generated successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to generate summary"
      );
    },
  });
};

/* ==========================
   RESUME SUGGESTIONS
========================== */

export const useGenerateSuggestions = () => {
  const generateSuggestions = useAISlice(
    (state) => state.generateSuggestions
  );

  return useMutation({
    mutationFn: generateSuggestions,

    onSuccess: () => {
      showSuccessToast(
        "AI suggestions generated"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to generate suggestions"
      );
    },
  });
};

/* ==========================
   KEYWORD OPTIMIZER
========================== */

export const useOptimizeKeywords = () => {
  const optimizeKeywords = useAISlice(
    (state) => state.optimizeKeywords
  );

  return useMutation({
    mutationFn: optimizeKeywords,

    onSuccess: () => {
      showSuccessToast(
        "Keywords optimized successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to optimize keywords"
      );
    },
  });
};

/* ==========================
   COVER LETTER
========================== */

export const useGenerateCoverLetter = () => {
  const generateCoverLetter = useAISlice(
    (state) => state.generateCoverLetter
  );

  return useMutation({
    mutationFn: generateCoverLetter,

    onSuccess: () => {
      showSuccessToast(
        "Cover letter generated successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to generate cover letter"
      );
    },
  });
};

/* ==========================
   REWRITE CONTENT
========================== */

export const useRewriteContent = () => {
  const rewriteContent = useAISlice(
    (state) => state.rewriteContent
  );

  return useMutation({
    mutationFn: rewriteContent,

    onSuccess: () => {
      showSuccessToast(
        "Content rewritten successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to rewrite content"
      );
    },
  });
};

/* ==========================
   ATS OPTIMIZATION
========================== */

export const useOptimizeATS = () => {
  const optimizeATS = useAISlice(
    (state) => state.optimizeATS
  );

  return useMutation({
    mutationFn: optimizeATS,

    onSuccess: () => {
      showSuccessToast(
        "ATS optimization completed"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to optimize ATS"
      );
    },
  });
};

/* ==========================
   JOB MATCH ANALYSIS
========================== */

export const useAnalyzeJobMatchAI = () => {
  const analyzeJobMatch = useAISlice(
    (state) => state.analyzeJobMatch
  );

  return useMutation({
    mutationFn: analyzeJobMatch,

    onSuccess: () => {
      showSuccessToast(
        "AI job match analysis completed"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to analyze job match"
      );
    },
  });
};

/* ==========================
   SKILL GAP ANALYSIS
========================== */

export const useAnalyzeSkillGap = () => {
  const analyzeSkillGap = useAISlice(
    (state) => state.analyzeSkillGap
  );

  return useMutation({
    mutationFn: analyzeSkillGap,

    onSuccess: () => {
      showSuccessToast(
        "Skill gap analysis completed"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to analyze skill gap"
      );
    },
  });
};

/* ==========================
   AI USAGE STATS
========================== */

export const useAIUsageStats = (
  options = {}
) => {
  const fetchUsageStats = useAISlice(
    (state) => state.fetchUsageStats
  );

  return useQuery({
    queryKey: aiQueryKeys.usageStats(),

    queryFn: fetchUsageStats,

    staleTime: 1000 * 60 * 5,

    ...options,
  });
};

/* ==========================
   REFRESH USAGE STATS
========================== */

export const useRefreshAIUsageStats = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({
      queryKey: aiQueryKeys.usageStats(),
    });
  };
};

/* ==========================
   AI TOOL STATE
========================== */

export const useAIToolState = () => {
  return useAISlice();
};

/* ==========================
   AI TOOL SELECTION
========================== */

export const useAIToolSelection = () => {
  const selectedTool = useAISlice(
    (state) => state.selectedTool
  );

  const setSelectedTool = useAISlice(
    (state) => state.setSelectedTool
  );

  return {
    selectedTool,
    setSelectedTool,
  };
};

/* ==========================
   AI RESULTS
========================== */

export const useAIResults = () => {
  const summary = useAISlice(
    (state) => state.summary
  );

  const suggestions = useAISlice(
    (state) => state.suggestions
  );

  const optimizedKeywords = useAISlice(
    (state) => state.optimizedKeywords
  );

  const coverLetter = useAISlice(
    (state) => state.coverLetter
  );

  const rewrittenContent = useAISlice(
    (state) => state.rewrittenContent
  );

  const atsOptimization = useAISlice(
    (state) => state.atsOptimization
  );

  const jobMatchResult = useAISlice(
    (state) => state.jobMatchResult
  );

  const skillGapResult = useAISlice(
    (state) => state.skillGapResult
  );

  return {
    summary,
    suggestions,
    optimizedKeywords,
    coverLetter,
    rewrittenContent,
    atsOptimization,
    jobMatchResult,
    skillGapResult,
  };
};

/* ==========================
   AI HISTORY
========================== */

export const useAIHistory = () => {
  const promptHistory = useAISlice(
    (state) => state.promptHistory
  );

  const responseHistory = useAISlice(
    (state) => state.responseHistory
  );

  const clearHistory = useAISlice(
    (state) => state.clearHistory
  );

  return {
    promptHistory,
    responseHistory,
    clearHistory,
  };
};

/* ==========================
   AI STATUS
========================== */

export const useAIStatus = () => {
  const isLoading = useAISlice(
    (state) => state.isLoading
  );

  const isGenerating = useAISlice(
    (state) => state.isGenerating
  );

  const error = useAISlice(
    (state) => state.error
  );

  const clearError = useAISlice(
    (state) => state.clearError
  );

  return {
    isLoading,
    isGenerating,
    error,
    clearError,
  };
};

/* ==========================
   AI ACTIONS
========================== */

export const useAIActions = () => {
  const clearAIResults = useAISlice(
    (state) => state.clearAIResults
  );

  const resetAI = useAISlice(
    (state) => state.resetAI
  );

  const addPromptHistory = useAISlice(
    (state) => state.addPromptHistory
  );

  const addResponseHistory = useAISlice(
    (state) => state.addResponseHistory
  );

  return {
    clearAIResults,
    resetAI,
    addPromptHistory,
    addResponseHistory,
  };
};

/* ==========================
   COMBINED AI RESUME ANALYSIS
========================== */

export const useAnalyzeResumeAI = () => {
  const generateSuggestions = useAISlice(
    (state) => state.generateSuggestions
  );

  const optimizeATS = useAISlice(
    (state) => state.optimizeATS
  );

  const optimizeKeywords = useAISlice(
    (state) => state.optimizeKeywords
  );

  return useMutation({
    mutationFn: async ({
      resume,
      jobDescription = "",
    }) => {
      const [
        suggestions,
        atsOptimization,
        keywordOptimization,
      ] = await Promise.all([
        generateSuggestions(resume),

        optimizeATS({
          resume,
          jobDescription,
        }),

        optimizeKeywords({
          resume,
          jobDescription,
        }),
      ]);

      return {
        suggestions,
        atsOptimization,
        keywordOptimization,
      };
    },

    onSuccess: () => {
      showSuccessToast(
        "AI resume analysis completed"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to analyze resume"
      );
    },
  });
};

/* ==========================
   COMBINED AI JOB ANALYSIS
========================== */

export const useAnalyzeJobAI = () => {
  const analyzeJobMatch = useAISlice(
    (state) => state.analyzeJobMatch
  );

  const analyzeSkillGap = useAISlice(
    (state) => state.analyzeSkillGap
  );

  return useMutation({
    mutationFn: async ({
      resume,
      jobDescription,
      job,
    }) => {
      const [
        jobMatch,
        skillGap,
      ] = await Promise.all([
        analyzeJobMatch({
          resume,
          jobDescription,
          job,
        }),

        analyzeSkillGap({
          resume,
          jobDescription,
          job,
        }),
      ]);

      return {
        jobMatch,
        skillGap,
      };
    },

    onSuccess: () => {
      showSuccessToast(
        "AI job analysis completed"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to analyze job"
      );
    },
  });
};