// src/services/resume.service.js

import resumeApi from "@/api/resume.api";

/* ==========================
   RESUME CRUD
========================== */

/**
 * Get All User Resumes
 */
export const getResumes =
  async (params = {}) => {
    return await resumeApi.getResumes(
      params
    );
  };

/**
 * Get Resume By ID
 */
export const getResumeById =
  async (resumeId) => {
    return await resumeApi.getResumeById(
      resumeId
    );
  };

/**
 * Create Resume
 */
/*
export const createResume =
  async (resumeData) => {
    return await resumeApi.createResume(
      resumeData
    );
  }; */

  const normalizeResumePayload = (resumeData = {}) => {
  const templateKey =
    resumeData.template ||
    resumeData.templateId ||
    resumeData.templateKey ||
    resumeData.templateConfig?.templateId ||
    resumeData.templateConfig?.id ||
    "modern";

  const templateConfig = {
    ...(resumeData.templateConfig || {}),

    id:
      resumeData.templateConfig?.id ||
      templateKey,

    templateId:
      resumeData.templateConfig?.templateId ||
      templateKey,

    templateKey:
      resumeData.templateConfig?.templateKey ||
      templateKey,

    name:
      resumeData.templateConfig?.name ||
      resumeData.name ||
      templateKey,

    category:
      resumeData.templateConfig?.category ||
      resumeData.category ||
      templateKey,

    colors:
      resumeData.templateConfig?.colors ||
      resumeData.colors ||
      {},

    font:
      resumeData.templateConfig?.font ||
      resumeData.templateConfig?.fonts ||
      resumeData.font ||
      resumeData.fonts ||
      {
        heading: "Inter",
        body: "Inter",
      },

    fonts:
      resumeData.templateConfig?.fonts ||
      resumeData.templateConfig?.font ||
      resumeData.fonts ||
      resumeData.font ||
      {
        heading: "Inter",
        body: "Inter",
      },

    layout:
      resumeData.templateConfig?.layout ||
      resumeData.layout ||
      {},

    sections:
      resumeData.templateConfig?.sections ||
      resumeData.sections ||
      [],
  };

  const personalInfo = resumeData.personalInfo || {};

  return {
    ...resumeData,

    template: templateKey,
    templateId: templateKey,
    templateKey,

    templateConfig,

    personalInfo: {
      ...personalInfo,

      profileImage:
        personalInfo.profileImage || null,

      jobTitle:
        personalInfo.jobTitle || "",

      website:
        personalInfo.website ||
        personalInfo.portfolio ||
        "",

      portfolio:
        personalInfo.portfolio ||
        personalInfo.website ||
        "",
    },

    experience: Array.isArray(resumeData.experience)
      ? resumeData.experience.map((item) => ({
          ...item,

          jobTitle:
            item.jobTitle ||
            item.position ||
            "",

          position:
            item.position ||
            item.jobTitle ||
            "",

          employmentType:
            item.employmentType || "",
        }))
      : [],

    skills: Array.isArray(resumeData.skills)
      ? resumeData.skills
          .map((skill) => {
            if (typeof skill === "string") {
              return {
                id: "",
                name: skill.trim(),
                category: "technical",
              };
            }

            return {
              id: skill.id || "",
              name: skill.name?.trim() || "",
              category:
                skill.category || "technical",
            };
          })
          .filter((skill) => skill.name)
      : [],

    projects: Array.isArray(resumeData.projects)
      ? resumeData.projects.map((item) => ({
          ...item,

          name:
            item.name ||
            item.title ||
            "",

          title:
            item.title ||
            item.name ||
            "",

          technologies:
            item.technologies || "",

          liveUrl:
            item.liveUrl ||
            item.projectUrl ||
            "",

          projectUrl:
            item.projectUrl ||
            item.liveUrl ||
            "",

          githubUrl:
            item.githubUrl || "",

          startDate:
            item.startDate || "",

          endDate:
            item.endDate || "",

          description:
            item.description || "",
        }))
      : [],

    certifications: Array.isArray(resumeData.certifications)
      ? resumeData.certifications.map((item) => ({
          ...item,

          name:
            item.name || "",

          issuer:
            item.issuer || "",

          credentialId:
            item.credentialId || "",

          issueDate:
            item.issueDate || "",

          expiryDate:
            item.expiryDate || "",

          neverExpires:
            Boolean(item.neverExpires),

          credentialUrl:
            item.credentialUrl || "",

          description:
            item.description || "",
        }))
      : [],
  };
};

/**
 * Create Resume
 */

export const createResume =
  async (resumeData) => {
    const payload =
      normalizeResumePayload(resumeData);

    return await resumeApi.createResume(payload);
  };

/**
 * Update Resume
 */
export const updateResume =
  async (
    resumeId,
    resumeData
  ) => {
    const payload =
      normalizeResumePayload(resumeData);

    return await resumeApi.updateResume(
      resumeId,
      payload
    );
  };

/**
 * Rename Resume
 */
export const renameResume =
  async (
    resumeId,
    title
  ) => {
    return await resumeApi.updateResume(
      resumeId,
      { title }
    );
  };
  
  
/**
 * Delete Resume
 */
export const deleteResume =
  async (resumeId) => {
    return await resumeApi.deleteResume(
      resumeId
    );
  };

/**
 * Duplicate Resume
 */
export const duplicateResume =
  async (resumeId) => {
    return await resumeApi.duplicateResume(
      resumeId
    );
  };

/* ==========================
   EXPORT
========================== */

/**
 * Export PDF
 */
export const exportPDF =
  async (resumeId) => {
    return await resumeApi.exportPDF(
      resumeId
    );
  };

/**
 * Export DOCX
 */
export const exportDOCX =
  async (resumeId) => {
    return await resumeApi.exportDOCX(
      resumeId
    );
  };

/* ==========================
   TEMPLATES
========================== */

/**
 * Get Templates
 */
export const getTemplates =
  async () => {
    return await resumeApi.getTemplates();
  };


/**
 * Get Public Resume Templates
 * Loads templates from /public/resume-templates
 */
const TEMPLATE_SLUGS = [
  "modern",
  "professional",
  "minimal",
  "creative",
  "executive",
];

const getPublicPath = (path) => {
  const baseUrl = import.meta.env.BASE_URL || "/";

  return `${baseUrl}${path}`.replace(/\/+/g, "/");
};

export const getTemplatePreviewPath = (slug) => {
  return getPublicPath(
    `resume-templates/${slug}/preview.svg`
  );
};

export const getTemplateJsonPath = (slug) => {
  return getPublicPath(
    `resume-templates/${slug}/template.json`
  );
};

const formatTemplateName = (slug) => {
  return slug
    .split("-")
    .map(
      (word) =>
        word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");
};

/*
const normalizePublicTemplate = (slug, json = {}) => {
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
      getTemplatePreviewPath(slug),

    previewUrl:
      json.previewUrl ||
      json.preview ||
      getTemplatePreviewPath(slug),

    templateUrl: getTemplateJsonPath(slug),

    config: json.config || json,
  };
};  */

const normalizePublicTemplate = (slug, json = {}) => {
  const templateKey =
    json.templateId ||
    json.templateKey ||
    json.id ||
    json.slug ||
    slug;

  const name =
    json.name ||
    json.title ||
    formatTemplateName(slug);

  const font =
    json.font ||
    json.fonts ||
    {
      heading: "Inter",
      body: "Inter",
    };

  const fonts =
    json.fonts ||
    json.font ||
    {
      heading: "Inter",
      body: "Inter",
    };

  const previewPath =
    json.preview ||
    json.previewUrl ||
    json.previewImage ||
    getTemplatePreviewPath(slug);

  const templateConfig = {
    ...json,

    id: templateKey,
    templateId: templateKey,
    templateKey,
    slug,

    name,
    title: json.title || name,

    category:
      json.category ||
      formatTemplateName(slug),

    colors: json.colors || {},

    font,
    fonts,

    layout: json.layout || {},

    sections: json.sections || [],
  };

  return {
    ...json,

    _id: json._id || templateKey,
    id: templateKey,
    templateId: templateKey,
    templateKey,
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

    isActive:
      json.isActive ?? true,

    preview: previewPath,
    previewUrl: previewPath,
    previewImage: previewPath,
    thumbnail:
      json.thumbnail ||
      previewPath,

    templateUrl:
      json.templateUrl ||
      getTemplateJsonPath(slug),

    configPath:
      json.configPath ||
      getTemplateJsonPath(slug),

    colors: json.colors || {},
    font,
    fonts,
    layout: json.layout || {},
    sections: json.sections || [],

    config: json.config || templateConfig,
    templateConfig,
  };
};

export const getPublicTemplates = async () => {
  const results = await Promise.allSettled(
    TEMPLATE_SLUGS.map(async (slug) => {
      const response = await fetch(
        getTemplateJsonPath(slug)
      );

      if (!response.ok) {
        throw new Error(
          `Failed to load ${slug} template`
        );
      }

      const json = await response.json();

      return normalizePublicTemplate(slug, json);
    })
  );

  return results
    .filter(
      (result) => result.status === "fulfilled"
    )
    .map((result) => result.value);
};


/**
 * Apply Template
 */
export const applyTemplate =
  async (
    resumeId,
    templateId
  ) => {
    return await resumeApi.applyTemplate(
      resumeId,
      templateId
    );
  };

/* ==========================
   ATS ANALYSIS
========================== */

/**
 * ATS Score
 */
export const getATSScore =
  async (resumeId) => {
    return await resumeApi.getATSScore(
      resumeId
    );
  };

/**
 * ATS Recommendations
 */
export const getATSRecommendations =
  async (resumeId) => {
    return await resumeApi.getATSRecommendations(
      resumeId
    );
  };

/* ==========================
   HELPERS
========================== */

/**
 * Resume Completion %
 */
export const calculateCompletion =
  (
    resume = {}
  ) => {
    const sections = [
      "personalInfo",
      "summary",
      "experience",
      "education",
      "skills",
      "projects",
      "certifications",
    ];

    const completed =
      sections.filter(
        (section) => {
          const value =
            resume[section];

          if (
            Array.isArray(
              value
            )
          ) {
            return (
              value.length > 0
            );
          }

          return !!value;
        }
      ).length;

    return Math.round(
      (completed /
        sections.length) *
        100
    );
  };

/**
 * Resume Complete?
 */
export const isResumeComplete =
  (resume) => {
    return (
      calculateCompletion(
        resume
      ) >= 80
    );
  };

/**
 * Resume Summary
 */
export const buildResumeSummary =
  (resume = {}) => {
    return {
      id:
        resume._id,

      title:
        resume.title,

      template:
        resume.template,

      atsScore:
        resume.atsScore ||
        0,

      completion:
        calculateCompletion(
          resume
        ),

      updatedAt:
        resume.updatedAt,
    };
  };

/**
 * Validate Required Sections
 */
export const validateResumeSections =
  (resume = {}) => {
    const required = [
      "personalInfo",
      "experience",
      "education",
      "skills",
    ];

    const missing =
      required.filter(
        (section) =>
          !resume[
            section
          ]
      );

    return {
      valid:
        missing.length ===
        0,

      missing,
    };
  };

const resumeService = {
  getResumes,
  getResumeById,

  createResume,
  updateResume,
  renameResume,
  deleteResume,

  duplicateResume,

  exportPDF,
  exportDOCX,

  getTemplates,
  getPublicTemplates,
  getTemplatePreviewPath,
  getTemplateJsonPath,
  applyTemplate,

  getATSScore,
  getATSRecommendations,

  calculateCompletion,
  isResumeComplete,

  buildResumeSummary,

  validateResumeSections,
};

export default resumeService;