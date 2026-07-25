// src/features/resume-builder/resumeUtils.js

import {
  calculateResumeCompleteness,
  calculateATSScore,
} from "@/utils/atsCalculator";

import {
  RESUME_TEMPLATES,
} from "@/utils/constants";

/* ==========================
   EMPTY SECTION FACTORIES
========================== */

export const createEmptyPersonalInfo = () => ({
  fullName: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  github: "",
  portfolio: "",
  summary: "",
});

export const createEmptyExperience = () => ({
  id: crypto.randomUUID(),
  company: "",
  position: "",
  location: "",
  startDate: "",
  endDate: "",
  currentlyWorking: false,
  description: "",
});

export const createEmptyEducation = () => ({
  id: crypto.randomUUID(),
  institution: "",
  degree: "",
  fieldOfStudy: "",
  startDate: "",
  endDate: "",
  grade: "",
  description: "",
});

export const createEmptyProject = () => ({
  id: crypto.randomUUID(),
  title: "",
  description: "",
  technologies: [],
  projectUrl: "",
  githubUrl: "",
});

export const createEmptyCertification = () => ({
  id: crypto.randomUUID(),
  name: "",
  issuer: "",
  issueDate: "",
  credentialId: "",
  credentialUrl: "",
});

export const createEmptyResume = () => ({
  title: "Untitled Resume",
  template: "modern",

  personalInfo: createEmptyPersonalInfo(),

  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
});

/* ==========================
   NORMALIZATION
========================== */

export const normalizeResume = (resume = {}) => {
  return {
    ...createEmptyResume(),
    ...resume,

    personalInfo: {
      ...createEmptyPersonalInfo(),
      ...(resume.personalInfo || {}),
    },

    experience: resume.experience || [],
    education: resume.education || [],
    skills: resume.skills || [],
    projects: resume.projects || [],
    certifications: resume.certifications || [],
  };
};

export const normalizeSectionItem = (item = {}) => {
  return {
    id: item.id || item._id || crypto.randomUUID(),
    ...item,
  };
};

export const normalizeSectionItems = (items = []) => {
  return items.map(normalizeSectionItem);
};

/* ==========================
   COMPLETION
========================== */

export const getResumeCompletion = (resume = {}) => {
  return calculateResumeCompleteness(resume);
};

export const isResumeReady = (resume = {}) => {
  return getResumeCompletion(resume) >= 80;
};

export const getMissingRequiredSections = (resume = {}) => {
  const missing = [];

  const personalInfo =
    resume.personalInfo || {};

  if (!personalInfo.fullName) {
    missing.push("Full Name");
  }

  if (!personalInfo.email) {
    missing.push("Email");
  }

  if (!personalInfo.phone) {
    missing.push("Phone");
  }

  if (!personalInfo.summary) {
    missing.push("Professional Summary");
  }

  if (!resume.skills?.length) {
    missing.push("Skills");
  }

  if (!resume.experience?.length) {
    missing.push("Experience");
  }

  if (!resume.education?.length) {
    missing.push("Education");
  }

  return missing;
};

/* ==========================
   SECTION VALIDATION HELPERS
========================== */

export const hasPersonalInfo = (resume = {}) => {
  const info = resume.personalInfo || {};

  return Boolean(
    info.fullName &&
      info.email &&
      info.phone
  );
};

export const hasSummary = (resume = {}) => {
  return Boolean(
    resume.personalInfo?.summary ||
      resume.summary
  );
};

export const hasSkills = (resume = {}) => {
  return Array.isArray(resume.skills) &&
    resume.skills.length > 0;
};

export const hasExperience = (resume = {}) => {
  return Array.isArray(resume.experience) &&
    resume.experience.length > 0;
};

export const hasEducation = (resume = {}) => {
  return Array.isArray(resume.education) &&
    resume.education.length > 0;
};

/* ==========================
   RESUME TO TEXT
========================== */

export const resumeToText = (resume = {}) => {
  const normalized =
    normalizeResume(resume);

  const info =
    normalized.personalInfo;

  const experienceText =
    normalized.experience
      .map(
        (item) => `
${item.position || ""} at ${item.company || ""}
${item.description || ""}
`
      )
      .join("\n");

  const educationText =
    normalized.education
      .map(
        (item) => `
${item.degree || ""} ${item.fieldOfStudy || ""}
${item.institution || ""}
`
      )
      .join("\n");

  const projectsText =
    normalized.projects
      .map(
        (item) => `
${item.title || ""}
${item.description || ""}
${(item.technologies || []).join(", ")}
`
      )
      .join("\n");

  const certificationsText =
    normalized.certifications
      .map(
        (item) => `
${item.name || ""}
${item.issuer || ""}
`
      )
      .join("\n");

  return `
${info.fullName || ""}
${info.email || ""}
${info.phone || ""}
${info.location || ""}

SUMMARY
${info.summary || normalized.summary || ""}

SKILLS
${normalized.skills.join(", ")}

EXPERIENCE
${experienceText}

EDUCATION
${educationText}

PROJECTS
${projectsText}

CERTIFICATIONS
${certificationsText}
`.trim();
};

/* ==========================
   ATS HELPERS
========================== */

export const calculateResumeATS = ({
  resume,
  jobDescription = "",
  requiredSkills = [],
}) => {
  return calculateATSScore({
    resumeData: resume,
    resumeText: resumeToText(resume),
    jobDescription,
    requiredSkills,
  });
};

export const getATSLevel = (score = 0) => {
  if (score >= 90) {
    return {
      label: "Excellent",
      className: "ats-excellent",
    };
  }

  if (score >= 75) {
    return {
      label: "Good",
      className: "ats-good",
    };
  }

  if (score >= 60) {
    return {
      label: "Average",
      className: "ats-average",
    };
  }

  return {
    label: "Needs Improvement",
    className: "ats-poor",
  };
};

/* ==========================
   SKILLS HELPERS
========================== */

export const addSkill = (
  skills = [],
  skill = ""
) => {
  const trimmed = skill.trim();

  if (!trimmed) {
    return skills;
  }

  const exists = skills.some(
    (item) =>
      item.toLowerCase() ===
      trimmed.toLowerCase()
  );

  if (exists) {
    return skills;
  }

  return [...skills, trimmed];
};

export const removeSkill = (
  skills = [],
  skillToRemove
) => {
  return skills.filter(
    (skill) => skill !== skillToRemove
  );
};

export const parseSkillsInput = (value = "") => {
  return value
    .split(",")
    .map((skill) => skill.trim())
    .filter(Boolean);
};

/* ==========================
   SECTION ITEM HELPERS
========================== */

export const reorderItems = (
  items = [],
  startIndex,
  endIndex
) => {
  const result = [...items];

  const [removed] = result.splice(
    startIndex,
    1
  );

  result.splice(endIndex, 0, removed);

  return result;
};

export const updateItemById = (
  items = [],
  itemId,
  updatedItem
) => {
  return items.map((item) =>
    item.id === itemId || item._id === itemId
      ? {
          ...item,
          ...updatedItem,
        }
      : item
  );
};

export const removeItemById = (
  items = [],
  itemId
) => {
  return items.filter(
    (item) =>
      item.id !== itemId &&
      item._id !== itemId
  );
};

/* ==========================
   TEMPLATE HELPERS
========================== */
export const PUBLIC_RESUME_TEMPLATE_SLUGS = [
  "modern",
  "professional",
  "minimal",
  "creative",
  "executive",
];

export const getPublicPath = (path) => {
  const baseUrl = import.meta.env.BASE_URL || "/";

  return `${baseUrl}${path}`.replace(/\/+/g, "/");
};

export const getPublicTemplatePreviewPath = (slug) => {
  return getPublicPath(
    `resume-templates/${slug}/preview.svg`
  );
};

export const getPublicTemplateJsonPath = (slug) => {
  return getPublicPath(
    `resume-templates/${slug}/template.json`
  );
};

export const formatTemplateName = (slug = "") => {
  return slug
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
};

export const normalizePublicResumeTemplate = (
  slug,
  json = {}
) => {
  const name =
    json.name ||
    json.title ||
    formatTemplateName(slug);

  return {
    ...json,

    _id: json._id || json.id || slug,
    id: json.id || json._id || slug,
    slug,

    name,
    title: json.title || name,

    description:
      json.description ||
      "ATS-friendly professional resume template.",

    category:
      json.category ||
      formatTemplateName(slug),

    industry:
      json.industry || "Software",

    atsScore:
      json.atsScore ||
      json.ats_score ||
      90,

    rating:
      json.rating || 4.8,

    usageCount:
      json.usageCount ||
      json.downloads ||
      0,

    atsFriendly:
      json.atsFriendly ?? true,

    isPremium:
      json.isPremium ?? false,

    preview:
      json.preview ||
      json.previewUrl ||
      getPublicTemplatePreviewPath(slug),

    previewUrl:
      json.previewUrl ||
      json.preview ||
      getPublicTemplatePreviewPath(slug),

    templateUrl:
      getPublicTemplateJsonPath(slug),

    config: json.config || json,
  };
};

export const loadPublicResumeTemplate = async (slug) => {
  const response = await fetch(
    getPublicTemplateJsonPath(slug)
  );

  if (!response.ok) {
    throw new Error(
      `Failed to load ${slug} template`
    );
  }

  const json = await response.json();

  return normalizePublicResumeTemplate(slug, json);
};

export const loadPublicResumeTemplates = async () => {
  const results = await Promise.allSettled(
    PUBLIC_RESUME_TEMPLATE_SLUGS.map(
      (slug) => loadPublicResumeTemplate(slug)
    )
  );

  return results
    .filter(
      (result) => result.status === "fulfilled"
    )
    .map((result) => result.value);
};

export const buildResumePayloadFromTemplate = (
  template = {}
) => {
  return {
    title: `${template.name || "Untitled"} Resume`,
    template: template.slug || template.id || "modern",
    templateId: template.id || template.slug || "modern",
    templateConfig: template.config || {},
  };
};


export const getResumeTemplates = () => {
  return RESUME_TEMPLATES;
};

export const getTemplateById = (templateId) => {
  return RESUME_TEMPLATES.find(
    (template) => template.id === templateId
  );
};

export const isValidTemplate = (templateId) => {
  return Boolean(getTemplateById(templateId));
};

/* ==========================
   FILE / EXPORT HELPERS
========================== */

export const generateResumeFileName = (
  resume = {},
  extension = "pdf"
) => {
  const name =
    resume.personalInfo?.fullName ||
    resume.title ||
    "resume";

  const cleanName = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return `${cleanName || "resume"}.${extension}`;
};

export const getResumeTitle = (resume = {}) => {
  return (
    resume.title ||
    `${resume.personalInfo?.fullName || "Untitled"} Resume`
  );
};

/* ==========================
   DATE FORMAT HELPERS
========================== */

export const formatResumeDate = (date) => {
  if (!date) return "Present";

  return new Date(date).toLocaleDateString(
    "en-US",
    {
      month: "short",
      year: "numeric",
    }
  );
};

export const formatDateRange = ({
  startDate,
  endDate,
  currentlyWorking = false,
}) => {
  const start =
    formatResumeDate(startDate);

  const end = currentlyWorking
    ? "Present"
    : formatResumeDate(endDate);

  return `${start} - ${end}`;
};

/* ==========================
   IMPORT HELPERS
========================== */

export const mapParsedResumeToBuilder = (
  parsedResume = {}
) => {
  return normalizeResume({
    title:
      parsedResume.name
        ? `${parsedResume.name} Resume`
        : "Imported Resume",

    personalInfo: {
      ...createEmptyPersonalInfo(),
      fullName: parsedResume.name || "",
      email: parsedResume.email || "",
      phone: parsedResume.phone || "",
      summary: parsedResume.summary || "",
    },

    skills: parsedResume.skills || [],

    education:
      parsedResume.education?.map((item) => ({
        ...createEmptyEducation(),
        institution: item,
      })) || [],

    experience:
      parsedResume.experience?.map((item) => ({
        ...createEmptyExperience(),
        description: item,
      })) || [],
  });
};

/* ==========================
   SUMMARY HELPERS
========================== */

export const getResumeStats = (resume = {}) => {
  const normalized =
    normalizeResume(resume);

  return {
    completion:
      getResumeCompletion(normalized),

    skillsCount:
      normalized.skills.length,

    experienceCount:
      normalized.experience.length,

    educationCount:
      normalized.education.length,

    projectsCount:
      normalized.projects.length,

    certificationsCount:
      normalized.certifications.length,

    isReady:
      isResumeReady(normalized),

    missingSections:
      getMissingRequiredSections(normalized),
  };
};

const resumeUtils = {
  createEmptyPersonalInfo,
  createEmptyExperience,
  createEmptyEducation,
  createEmptyProject,
  createEmptyCertification,
  createEmptyResume,

  normalizeResume,
  normalizeSectionItem,
  normalizeSectionItems,

  getResumeCompletion,
  isResumeReady,
  getMissingRequiredSections,

  hasPersonalInfo,
  hasSummary,
  hasSkills,
  hasExperience,
  hasEducation,

  resumeToText,

  calculateResumeATS,
  getATSLevel,

  addSkill,
  removeSkill,
  parseSkillsInput,

  reorderItems,
  updateItemById,
  removeItemById,

  PUBLIC_RESUME_TEMPLATE_SLUGS,
  getPublicPath,
  getPublicTemplatePreviewPath,
  getPublicTemplateJsonPath,
  formatTemplateName,
  normalizePublicResumeTemplate,
  loadPublicResumeTemplate,
  loadPublicResumeTemplates,
  buildResumePayloadFromTemplate,

  getResumeTemplates,
  getTemplateById,
  isValidTemplate,

  generateResumeFileName,
  getResumeTitle,

  formatResumeDate,
  formatDateRange,

  mapParsedResumeToBuilder,

  getResumeStats,
};

export default resumeUtils;