// src/app/appConfig.js

const appConfig = {
  /* ==========================
     APP INFO
  ========================== */

  app: {
    name: "AI Resume Builder",

    shortName: "ResumeAI",

    version: "1.0.0",

    description:
      "AI Resume Builder & Job Matcher Platform",

    supportEmail:
      "support@resumeai.com",

    website:
      "https://resumeai.com",
  },

  /* ==========================
     API
  ========================== */

  api: {
    baseURL:
      import.meta.env.VITE_API_URL ||
      "http://localhost:5000/api",

    timeout: 300000,
  },

  /* ==========================
     AUTH
  ========================== */

  auth: {
    tokenKey: "accessToken",

    refreshTokenKey:
      "refreshToken",

    rememberMeKey:
      "rememberUser",
  },

  /* ==========================
     FILE UPLOADS
  ========================== */

  uploads: {
    maxResumeSize:
      5 * 1024 * 1024, // 5MB

    maxProfileImageSize:
      2 * 1024 * 1024, // 2MB

    allowedResumeFormats: [
      "pdf",
      "doc",
      "docx",
    ],

    allowedImageFormats: [
      "jpg",
      "jpeg",
      "png",
      "webp",
    ],
  },

  /* ==========================
     ATS
  ========================== */

  ats: {
    excellentScore: 90,

    goodScore: 75,

    averageScore: 60,

    poorScore: 40,
  },

  /* ==========================
     AI SETTINGS
  ========================== */

  ai: {
    freeMonthlyCredits: 50,

    proMonthlyCredits: 1000,

    maxPromptLength: 5000,

    maxResponseLength: 10000,
  },

  /* ==========================
     JOB MATCHING
  ========================== */

  jobMatching: {
    minimumMatchScore: 60,

    recommendedScore: 75,

    excellentScore: 90,
  },

  /* ==========================
     PAGINATION
  ========================== */

  pagination: {
    defaultPageSize: 10,

    largePageSize: 25,

    maxPageSize: 100,
  },

  /* ==========================
     RESUME TEMPLATES
  ========================== */

  resumeTemplates: [
    {
      id: "modern",
      name: "Modern",
      path:
        "/resume-templates/modern",
    },

    {
      id: "professional",
      name: "Professional",
      path:
        "/resume-templates/professional",
    },

    {
      id: "minimal",
      name: "Minimal",
      path:
        "/resume-templates/minimal",
    },

    {
      id: "creative",
      name: "Creative",
      path:
        "/resume-templates/creative",
    },

    {
      id: "executive",
      name: "Executive",
      path:
        "/resume-templates/executive",
    },
  ],

  /* ==========================
     SUBSCRIPTIONS
  ========================== */

  subscriptionPlans: [
    {
      id: "free",

      name: "Free",

      price: 0,

      aiCredits: 50,

      resumes: 3,

      templates: 2,
    },

    {
      id: "pro",

      name: "Pro",

      price: 9.99,

      aiCredits: 1000,

      resumes: 100,

      templates: 999,
    },

    {
      id: "enterprise",

      name: "Enterprise",

      price: 29.99,

      aiCredits: 5000,

      resumes: 999,

      templates: 999,
    },
  ],

  /* ==========================
     FEATURES
  ========================== */

  features: {
    aiResumeBuilder: true,

    aiSuggestions: true,

    aiCoverLetters: true,

    atsChecker: true,

    jobMatcher: true,

    analytics: true,

    notifications: true,

    subscriptions: true,

    adminPanel: true,
  },
};

export default appConfig;