// src/features/ai-tools/aiUtils.js

import AI_PROMPTS from "@/utils/aiPrompts";
import { truncateText } from "@/utils/helpers";

/* ==========================
   AI TOOL TYPES
========================== */

export const AI_TOOLS = {
  SUMMARY: "summary",
  SUGGESTIONS: "suggestions",
  KEYWORDS: "keywords",
  COVER_LETTER: "cover-letter",
  REWRITE: "rewrite",
  ATS: "ats",
  JOB_MATCH: "job-match",
  SKILL_GAP: "skill-gap",
};

/* ==========================
   TOOL CONFIG
========================== */

export const AI_TOOL_CONFIG = [
  {
    id: AI_TOOLS.SUMMARY,
    title: "AI Summary Generator",
    description: "Generate a professional resume summary.",
    prompt: AI_PROMPTS.resumeSummary,
  },
  {
    id: AI_TOOLS.SUGGESTIONS,
    title: "Resume Suggestions",
    description: "Get AI-powered resume improvement suggestions.",
    prompt: AI_PROMPTS.resumeFeedback,
  },
  {
    id: AI_TOOLS.KEYWORDS,
    title: "Keyword Optimizer",
    description: "Optimize resume keywords for ATS.",
    prompt: AI_PROMPTS.skillsOptimizer,
  },
  {
    id: AI_TOOLS.COVER_LETTER,
    title: "Cover Letter Generator",
    description: "Generate a custom cover letter for a job.",
    prompt: AI_PROMPTS.coverLetter,
  },
  {
    id: AI_TOOLS.REWRITE,
    title: "AI Rewrite",
    description: "Rewrite resume sections professionally.",
    prompt: AI_PROMPTS.experienceRewrite,
  },
  {
    id: AI_TOOLS.ATS,
    title: "ATS Optimizer",
    description: "Improve resume ATS compatibility.",
    prompt: AI_PROMPTS.atsOptimizer,
  },
  {
    id: AI_TOOLS.JOB_MATCH,
    title: "Job Match Analyzer",
    description: "Analyze resume match against a job.",
    prompt: AI_PROMPTS.jobMatcher,
  },
  {
    id: AI_TOOLS.SKILL_GAP,
    title: "Skill Gap Analyzer",
    description: "Find missing skills for a job role.",
    prompt: AI_PROMPTS.jobDescriptionAnalyzer,
  },
];

/* ==========================
   TOOL HELPERS
========================== */

export const getAIToolById = (toolId) => {
  return AI_TOOL_CONFIG.find((tool) => tool.id === toolId);
};

export const getAIToolTitle = (toolId) => {
  return getAIToolById(toolId)?.title || "AI Tool";
};

export const isValidAITool = (toolId) => {
  return Boolean(getAIToolById(toolId));
};

/* ==========================
   RESPONSE FORMATTERS
========================== */

export const extractAIText = (response) => {
  if (!response) return "";

  return (
    response.text ||
    response.content ||
    response.result ||
    response.summary ||
    response.coverLetter ||
    response.rewrittenText ||
    response.data?.text ||
    response.data?.content ||
    response.data?.result ||
    ""
  );
};

export const extractAISuggestions = (response) => {
  return (
    response?.suggestions ||
    response?.recommendations ||
    response?.data?.suggestions ||
    response?.data?.recommendations ||
    []
  );
};

export const extractAIKeywords = (response) => {
  return (
    response?.keywords ||
    response?.optimizedKeywords ||
    response?.recommendedSkills ||
    response?.data?.keywords ||
    response?.data?.optimizedKeywords ||
    []
  );
};

export const extractAIMatchScore = (response) => {
  return (
    response?.matchScore ||
    response?.score ||
    response?.data?.matchScore ||
    response?.data?.score ||
    0
  );
};

export const extractMissingSkills = (response) => {
  return (
    response?.missingSkills ||
    response?.data?.missingSkills ||
    response?.skillGap?.missingSkills ||
    []
  );
};

export const extractMatchedSkills = (response) => {
  return (
    response?.matchedSkills ||
    response?.matchingSkills ||
    response?.data?.matchedSkills ||
    response?.data?.matchingSkills ||
    []
  );
};

/* ==========================
   PROMPT BUILDERS
========================== */

export const buildResumeSummaryPayload = ({
  resume = {},
  targetRole = "",
}) => {
  const personalInfo = resume.personalInfo || {};

  return {
    name: personalInfo.fullName || "",
    targetRole,
    summary: personalInfo.summary || resume.summary || "",
    skills: resume.skills || [],
    experience: resume.experience || [],
    education: resume.education || [],
    prompt: AI_PROMPTS.resumeSummary,
  };
};

export const buildSuggestionsPayload = ({
  resume = {},
  jobDescription = "",
}) => {
  return {
    resume,
    jobDescription,
    prompt: AI_PROMPTS.resumeFeedback,
  };
};

export const buildKeywordPayload = ({
  resume = {},
  jobDescription = "",
}) => {
  return {
    resume,
    jobDescription,
    skills: resume.skills || [],
    prompt: AI_PROMPTS.skillsOptimizer,
  };
};

export const buildCoverLetterPayload = ({
  resume = {},
  job = {},
  company = "",
  position = "",
}) => {
  const personalInfo = resume.personalInfo || {};

  return {
    candidateName: personalInfo.fullName || "",
    email: personalInfo.email || "",
    phone: personalInfo.phone || "",

    company: company || job.company || job.companyName || "",
    position: position || job.title || job.position || "",

    skills: resume.skills || [],
    experience: resume.experience || [],
    education: resume.education || [],

    jobDescription: job.description || job.jobDescription || "",

    prompt: AI_PROMPTS.coverLetter,
  };
};

export const buildRewritePayload = ({
  content = "",
  type = "experience",
  tone = "professional",
}) => {
  return {
    content,
    type,
    tone,
    prompt:
      type === "project"
        ? AI_PROMPTS.projectRewrite
        : AI_PROMPTS.experienceRewrite,
  };
};

export const buildATSPayload = ({
  resume = {},
  jobDescription = "",
}) => {
  return {
    resume,
    jobDescription,
    prompt: AI_PROMPTS.atsOptimizer,
  };
};

export const buildJobMatchPayload = ({
  resume = {},
  job = {},
}) => {
  return {
    resume,
    job,
    jobDescription: job.description || job.jobDescription || "",
    prompt: AI_PROMPTS.jobMatcher,
  };
};

/* ==========================
   HISTORY HELPERS
========================== */

export const createAIHistoryItem = ({
  tool,
  prompt = "",
  payload = {},
  response = null,
}) => {
  return {
    id: crypto.randomUUID(),
    tool,
    prompt,
    payload,
    response,
    createdAt: new Date().toISOString(),
  };
};

export const formatHistoryPreview = (item = {}) => {
  const content =
    typeof item.response === "string"
      ? item.response
      : JSON.stringify(item.response || item.payload || {});

  return truncateText(content, 120);
};

export const filterAIHistoryByTool = (history = [], tool) => {
  if (!tool || tool === "all") return history;

  return history.filter((item) => item.tool === tool);
};

/* ==========================
   USAGE HELPERS
========================== */

export const calculateAIUsagePercentage = ({
  usedCredits = 0,
  totalCredits = 0,
}) => {
  if (!totalCredits) return 0;

  return Math.min(
    100,
    Math.round((usedCredits / totalCredits) * 100)
  );
};

export const getRemainingCredits = ({
  usedCredits = 0,
  totalCredits = 0,
}) => {
  return Math.max(0, totalCredits - usedCredits);
};

export const buildAIUsageSummary = (stats = {}) => {
  const usedCredits = stats.usedCredits || 0;
  const totalCredits = stats.totalCredits || stats.monthlyCredits || 0;

  return {
    usedCredits,
    totalCredits,
    remainingCredits:
      stats.remainingCredits ||
      getRemainingCredits({
        usedCredits,
        totalCredits,
      }),

    usagePercentage: calculateAIUsagePercentage({
      usedCredits,
      totalCredits,
    }),

    requests:
      stats.requests ||
      stats.totalRequests ||
      0,
  };
};

export const isAICreditLow = (stats = {}) => {
  const summary = buildAIUsageSummary(stats);

  return summary.usagePercentage >= 80;
};

export const hasAICreditsRemaining = (stats = {}) => {
  const summary = buildAIUsageSummary(stats);

  return summary.remainingCredits > 0;
};

/* ==========================
   QUALITY HELPERS
========================== */

export const getAIScoreLevel = (score = 0) => {
  if (score >= 90) {
    return {
      label: "Excellent",
      variant: "success",
      color: "green",
    };
  }

  if (score >= 75) {
    return {
      label: "Good",
      variant: "success",
      color: "emerald",
    };
  }

  if (score >= 60) {
    return {
      label: "Average",
      variant: "warning",
      color: "yellow",
    };
  }

  return {
    label: "Needs Improvement",
    variant: "destructive",
    color: "red",
  };
};

export const normalizeAISuggestions = (suggestions = []) => {
  if (!Array.isArray(suggestions)) return [];

  return suggestions.map((suggestion, index) => {
    if (typeof suggestion === "string") {
      return {
        id: crypto.randomUUID(),
        title: `Suggestion ${index + 1}`,
        description: suggestion,
        priority: "medium",
      };
    }

    return {
      id: suggestion.id || crypto.randomUUID(),
      title: suggestion.title || `Suggestion ${index + 1}`,
      description:
        suggestion.description ||
        suggestion.message ||
        "",
      priority: suggestion.priority || "medium",
      category: suggestion.category || "general",
    };
  });
};

export const normalizeAIKeywords = (keywords = []) => {
  if (!Array.isArray(keywords)) return [];

  return keywords.map((keyword) => {
    if (typeof keyword === "string") {
      return {
        keyword,
        importance: "medium",
      };
    }

    return {
      keyword: keyword.keyword || keyword.name || "",
      importance: keyword.importance || keyword.priority || "medium",
      reason: keyword.reason || "",
    };
  });
};

/* ==========================
   COPY / EXPORT HELPERS
========================== */

export const copyAIResultText = async (content = "") => {
  if (!content) return false;

  try {
    await navigator.clipboard.writeText(content);
    return true;
  } catch (error) {
    console.error("Failed to copy AI result:", error);
    return false;
  }
};

export const downloadAIResult = ({
  content = "",
  filename = "ai-result.txt",
}) => {
  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

/* ==========================
   DEFAULT EXPORT
========================== */

const aiUtils = {
  AI_TOOLS,
  AI_TOOL_CONFIG,

  getAIToolById,
  getAIToolTitle,
  isValidAITool,

  extractAIText,
  extractAISuggestions,
  extractAIKeywords,
  extractAIMatchScore,
  extractMissingSkills,
  extractMatchedSkills,

  buildResumeSummaryPayload,
  buildSuggestionsPayload,
  buildKeywordPayload,
  buildCoverLetterPayload,
  buildRewritePayload,
  buildATSPayload,
  buildJobMatchPayload,

  createAIHistoryItem,
  formatHistoryPreview,
  filterAIHistoryByTool,

  calculateAIUsagePercentage,
  getRemainingCredits,
  buildAIUsageSummary,
  isAICreditLow,
  hasAICreditsRemaining,

  getAIScoreLevel,
  normalizeAISuggestions,
  normalizeAIKeywords,

  copyAIResultText,
  downloadAIResult,
};

export default aiUtils;