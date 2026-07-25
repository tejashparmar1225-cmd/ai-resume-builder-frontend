// src/utils/constants.js

/* ==================================
   APP
================================== */

export const APP_NAME =
  "AI Resume Builder";

export const APP_VERSION =
  "1.0.0";

export const SUPPORT_EMAIL =
  "support@resumeai.com";

/* ==================================
   AUTH
================================== */

export const USER_ROLES = {
  USER: "user",
  ADMIN: "admin",
};

export const AUTH_STORAGE_KEYS = {
  TOKEN: "accessToken",
  REFRESH_TOKEN:
    "refreshToken",
  USER: "user",
};

/* ==================================
   THEMES
================================== */

export const THEMES = {
  LIGHT: "light",
  DARK: "dark",
  SYSTEM: "system",
};

/* ==================================
   RESUME
================================== */

export const RESUME_STATUS = {
  DRAFT: "draft",
  PUBLISHED:
    "published",
  ARCHIVED:
    "archived",
};

export const RESUME_TEMPLATES =
  [
    {
      id: "modern",
      name: "Modern",
    },

    {
      id: "professional",
      name: "Professional",
    },

    {
      id: "minimal",
      name: "Minimal",
    },

    {
      id: "creative",
      name: "Creative",
    },

    {
      id: "executive",
      name: "Executive",
    },
  ];

/* ==================================
   JOBS
================================== */

export const JOB_TYPES = {
  FULL_TIME:
    "Full Time",

  PART_TIME:
    "Part Time",

  INTERNSHIP:
    "Internship",

  CONTRACT:
    "Contract",

  FREELANCE:
    "Freelance",
};

export const EXPERIENCE_LEVELS =
  {
    ENTRY: "Entry",

    MID: "Mid",

    SENIOR:
      "Senior",

    LEAD: "Lead",
  };

/* ==================================
   ATS
================================== */

export const ATS_SCORE = {
  EXCELLENT: 90,
  GOOD: 75,
  AVERAGE: 60,
  POOR: 40,
};

/* ==================================
   SUBSCRIPTIONS
================================== */

export const PLANS = {
  FREE: "free",
  PRO: "pro",
  ENTERPRISE:
    "enterprise",
};

export const PLAN_LIMITS = {
  free: {
    resumes: 3,
    aiCredits: 50,
  },

  pro: {
    resumes: 100,
    aiCredits: 1000,
  },

  enterprise: {
    resumes: Infinity,
    aiCredits: 5000,
  },
};

/* ==================================
   NOTIFICATIONS
================================== */

export const NOTIFICATION_TYPES =
  {
    INFO: "info",

    SUCCESS:
      "success",

    WARNING:
      "warning",

    ERROR: "error",
  };

/* ==================================
   PAGINATION
================================== */

export const PAGE_SIZES =
  [10, 25, 50, 100];

/* ==================================
   FILE UPLOADS
================================== */

export const MAX_RESUME_SIZE =
  5 * 1024 * 1024;

export const MAX_IMAGE_SIZE =
  2 * 1024 * 1024;

export const ALLOWED_RESUME_TYPES =
  [
    "application/pdf",

    "application/msword",

    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ];

export const ALLOWED_IMAGE_TYPES =
  [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
  ];

/* ==================================
   API STATUS
================================== */

export const API_STATUS = {
  IDLE: "idle",

  LOADING:
    "loading",

  SUCCESS:
    "success",

  ERROR: "error",
};

/* ==================================
   ROUTES
================================== */

export const ROUTES = {
  HOME: "/",

  LOGIN:
    "/auth/login",

  REGISTER:
    "/auth/register",

  DASHBOARD:
    "/dashboard",

  PROFILE:
    "/dashboard/profile",

  SETTINGS:
    "/dashboard/settings",

  ANALYTICS:
    "/dashboard/analytics",

  JOB_MATCHER:
    "/dashboard/job-matcher",

  SUBSCRIPTION:
    "/dashboard/subscription",

  ADMIN:
    "/admin",
};