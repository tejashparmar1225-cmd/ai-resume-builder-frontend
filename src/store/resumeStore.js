// src/store/resumeStore.js

import { create } from "zustand";
import { persist } from "zustand/middleware";

import {
  createResume,
  updateResume as updateResumeApi,
} from "@/services/resume.service";

const MAX_HISTORY = 30;
const STORAGE_KEY = "resume-builder-storage";

const getDefaultResume = () => ({
  title: "Untitled Resume",

  template: "modern",
  templateId: "modern",
  templateKey: "modern",
  templateConfig: {
    id: "modern",
    templateId: "modern",
    templateKey: "modern",
  },

  personalInfo: {
    profileImage: null,
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    location: "",
    website: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
  },

  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
});

const getTemplateKeyFromResume = (resumeData = {}) => {
  return (
    resumeData?.template ||
    resumeData?.templateId ||
    resumeData?.templateKey ||
    resumeData?.templateConfig?.templateId ||
    resumeData?.templateConfig?.id ||
    "modern"
  );
};

const createHistoryState = () => ({
  past: [],
  future: [],
});

const getInitialResumeState = () => ({
  resume: getDefaultResume(),

  template: "modern",

  currentResumeId: null,

  saveStatus: "saved", // saved | unsaved | error

  isSaving: false,

  isLoading: false,

  error: null,

  history: createHistoryState(),

  lastSavedAt: null,
});

const clearPersistedResumeStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear resume storage:", error);
  }
};

/*
const normalizeSavedResume = (response, fallbackPayload, fallbackId) => {
  const savedResume =
    response?.data?.resume ||
    response?.resume ||
    response?.data ||
    response;

  return {
    _id:
      savedResume?._id ||
      savedResume?.id ||
      fallbackId ||
      null,

    title:
      savedResume?.title ||
      fallbackPayload?.title ||
      "Untitled Resume",

    personalInfo:
      savedResume?.personalInfo ||
      fallbackPayload?.personalInfo ||
      getDefaultResume().personalInfo,

    education:
      savedResume?.education ||
      fallbackPayload?.education ||
      [],

    experience:
      savedResume?.experience ||
      fallbackPayload?.experience ||
      [],

    skills:
      savedResume?.skills ||
      fallbackPayload?.skills ||
      [],

    projects:
      savedResume?.projects ||
      fallbackPayload?.projects ||
      [],

    certifications:
      savedResume?.certifications ||
      fallbackPayload?.certifications ||
      [],
  };
}; */

const normalizeSkillsForUI = (skills = []) => {
  if (!Array.isArray(skills)) return [];

  return skills
    .map((skill) => {
      if (typeof skill === "string") {
        return {
          id: skill
            .toLowerCase()
            .replace(/\s+/g, "-"),
          name: skill,
          category: "technical",
        };
      }

      return {
        id:
          skill?.id ||
          skill?.name
            ?.toLowerCase()
            ?.replace(/\s+/g, "-") ||
          crypto.randomUUID(),

        name:
          skill?.name ||
          skill?.label ||
          skill?.value ||
          "",

        category:
          skill?.category ||
          "technical",
      };
    })
    .filter((skill) => skill.name);
};

const cleanText = (value) => {
  return typeof value === "string"
    ? value.trim()
    : "";
};

const cleanArray = (value) => {
  return Array.isArray(value)
    ? value
    : [];
};

const toStringArray = (value) => {
  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") {
          return item.trim();
        }

        return cleanText(
          item?.name ||
          item?.label ||
          item?.value
        );
      })
      .filter(Boolean);
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }

  return [];
};

const buildResumeApiPayload = (
  resumeData = {},
  state = {}
) => {
  const personalInfo =
    resumeData?.personalInfo || {};

  const templateKey =
    resumeData?.template ||
    resumeData?.templateId ||
    state?.resume?.template ||
    state?.template ||
    "modern";

  return {
    title:
      cleanText(resumeData?.title) ||
      cleanText(personalInfo?.fullName) ||
      "Untitled Resume",

    template: templateKey,
    templateId: templateKey,

    templateConfig:
      resumeData?.templateConfig ||
      state?.resume?.templateConfig ||
      {},

    personalInfo: {
      fullName: cleanText(personalInfo.fullName),
      email: cleanText(personalInfo.email),
      phone: cleanText(personalInfo.phone),
      location: cleanText(personalInfo.location),
      linkedin: cleanText(personalInfo.linkedin),
      github: cleanText(personalInfo.github),
      portfolio: cleanText(
        personalInfo.portfolio ||
        personalInfo.website
      ),
      summary: cleanText(personalInfo.summary),
    },

    education: cleanArray(
      resumeData.education
    ).map((item = {}) => ({
      institution: cleanText(item.institution),
      degree: cleanText(item.degree),
      fieldOfStudy: cleanText(item.fieldOfStudy),
      startDate: cleanText(item.startDate),
      endDate: cleanText(item.endDate),
      grade: cleanText(item.grade),
      description: cleanText(item.description),
    })),

    experience: cleanArray(
      resumeData.experience
    ).map((item = {}) => ({
      company: cleanText(item.company),

      // frontend field -> backend field
      position: cleanText(
        item.position ||
        item.jobTitle
      ),

      location: cleanText(item.location),
      startDate: cleanText(item.startDate),
      endDate: item.currentlyWorking
        ? ""
        : cleanText(item.endDate),
      currentlyWorking: Boolean(item.currentlyWorking),
      description: cleanText(item.description),
    })),

    // backend expects string[]
    skills: toStringArray(
      resumeData.skills
    ),

    projects: cleanArray(
      resumeData.projects
    ).map((item = {}) => ({
      // frontend name -> backend title
      title: cleanText(
        item.title ||
        item.name
      ),

      description: cleanText(item.description),

      // backend expects string[]
      technologies: toStringArray(
        item.technologies
      ),

      projectUrl: cleanText(
        item.projectUrl ||
        item.liveUrl
      ),

      githubUrl: cleanText(item.githubUrl),
    })),

    certifications: cleanArray(
      resumeData.certifications
    ).map((item = {}) => ({
      name: cleanText(item.name),
      issuer: cleanText(item.issuer),
      issueDate: cleanText(item.issueDate),
      credentialId: cleanText(item.credentialId),
      credentialUrl: cleanText(item.credentialUrl),
    })),
  };
};

const normalizeSavedResume = (
  response,
  fallbackPayload,
  fallbackId
) => {
  const savedResume =
    response?.data?.resume ||
    response?.resume ||
    response?.data ||
    response;

  const templateKey =
    getTemplateKeyFromResume(savedResume) ||
    getTemplateKeyFromResume(fallbackPayload);

  return {
    _id:
      savedResume?._id ||
      savedResume?.id ||
      fallbackId ||
      null,

    title:
      savedResume?.title ||
      fallbackPayload?.title ||
      "Untitled Resume",

    template: templateKey,
    templateId:
      savedResume?.templateId ||
      fallbackPayload?.templateId ||
      templateKey,

    templateKey:
      savedResume?.templateKey ||
      fallbackPayload?.templateKey ||
      templateKey,

    templateConfig:
      savedResume?.templateConfig ||
      fallbackPayload?.templateConfig ||
      {
        id: templateKey,
        templateId: templateKey,
        templateKey,
      },

    personalInfo:
      savedResume?.personalInfo ||
      fallbackPayload?.personalInfo ||
      getDefaultResume().personalInfo,

    education:
      savedResume?.education ||
      fallbackPayload?.education ||
      [],

    experience:
      savedResume?.experience ||
      fallbackPayload?.experience ||
      [],

    skills: normalizeSkillsForUI(
      savedResume?.skills ||
      fallbackPayload?.skills ||
      []
    ),

    projects:
      savedResume?.projects ||
      fallbackPayload?.projects ||
      [],

    certifications:
      savedResume?.certifications ||
      fallbackPayload?.certifications ||
      [],
  };
};


export const useResumeStore = create(
  persist(
    (set, get) => ({
      /*
      =====================================
      STATE
      =====================================
      */

      ...getInitialResumeState(),

      /*
      =====================================
      INTERNAL HELPERS
      =====================================
      */

      pushHistory: (snapshot) => {
        const state = get();

        const updatedPast = [
          ...state.history.past,
          JSON.parse(JSON.stringify(snapshot)),
        ].slice(-MAX_HISTORY);

        set({
          history: {
            past: updatedPast,
            future: [],
          },
        });
      },

      /*
      =====================================
      RESUME ACTIONS
      =====================================
      */

      updateResume: (resumeData) => {
        const state = get();

        state.pushHistory(state.resume);

        set({
          resume: resumeData || getDefaultResume(),
          saveStatus: "unsaved",
        });
      },

      /*resetResume: () => {
        set({
          resume: getDefaultResume(),
          currentResumeId: null,
          saveStatus: "unsaved",
          history: createHistoryState(),
          lastSavedAt: null,
          error: null,
        });
      },*/

      resetResume: () => {
        set({
          resume: getDefaultResume(),
          template: "modern",
          currentResumeId: null,
          saveStatus: "unsaved",
          history: createHistoryState(),
          lastSavedAt: null,
          error: null,
        });
      },

      resetResumeStore: () => {
        set({
          ...getInitialResumeState(),
        });

        clearPersistedResumeStorage();
      },

      /*
      loadResume: (resumeData) => {
        const normalizedResume = {
          ...getDefaultResume(),
          ...(resumeData || {}),
          personalInfo: {
            ...getDefaultResume().personalInfo,
            ...(resumeData?.personalInfo || {}),
          },
          education: Array.isArray(resumeData?.education)
            ? resumeData.education
            : [],
          experience: Array.isArray(resumeData?.experience)
            ? resumeData.experience
            : [],
          skills: Array.isArray(resumeData?.skills)
            ? resumeData.skills
            : [],
          projects: Array.isArray(resumeData?.projects)
            ? resumeData.projects
            : [],
          certifications: Array.isArray(resumeData?.certifications)
            ? resumeData.certifications
            : [],
        };

        set({
          resume: normalizedResume,
          currentResumeId:
            normalizedResume?._id ||
            normalizedResume?.id ||
            null,
          saveStatus: "saved",
          error: null,
          history: createHistoryState(),
        });
      }, */

      loadResume: (resumeData) => {
        const templateKey =
          getTemplateKeyFromResume(resumeData);

        const normalizedResume = {
          ...getDefaultResume(),
          ...(resumeData || {}),

          template: templateKey,
          templateId:
            resumeData?.templateId ||
            templateKey,

          templateKey:
            resumeData?.templateKey ||
            templateKey,

          templateConfig:
            resumeData?.templateConfig || {
              id: templateKey,
              templateId: templateKey,
              templateKey,
            },

          personalInfo: {
            ...getDefaultResume().personalInfo,
            ...(resumeData?.personalInfo || {}),
          },

          education: Array.isArray(resumeData?.education)
            ? resumeData.education
            : [],

          experience: Array.isArray(resumeData?.experience)
            ? resumeData.experience
            : [],

          skills: normalizeSkillsForUI(
            resumeData?.skills
          ),

          projects: Array.isArray(resumeData?.projects)
            ? resumeData.projects
            : [],

          certifications: Array.isArray(resumeData?.certifications)
            ? resumeData.certifications
            : [],
        };

        set({
          resume: normalizedResume,

          template: templateKey,

          currentResumeId:
            normalizedResume?._id ||
            normalizedResume?.id ||
            null,

          saveStatus: "saved",
          error: null,
          history: createHistoryState(),
        });
      },
       

/*
  =====================================
  TEMPLATE ACTIONS
  =====================================
*/
      /*
      setTemplate: (template) => {
        set({
          template: template || "modern",
          saveStatus: "unsaved",
        });
      }, */

      setTemplate: (template) => {
        const templateKey = template || "modern";

        const state = get();

        set({
          template: templateKey,

          resume: {
            ...state.resume,
            template: templateKey,
            templateId: templateKey,
            templateKey,
            templateConfig: {
              ...(state.resume?.templateConfig || {}),
              id: templateKey,
              templateId: templateKey,
              templateKey,
            },
          },

          saveStatus: "unsaved",
        });
      },

      /*
      =====================================
      SAVE ACTIONS
      =====================================
      */

      saveResume: async (resumeData) => {
        try {
          set({
            isSaving: true,
            error: null,
          });

          const state = get();

          const resumeId =
            state.currentResumeId ||
            resumeData?._id ||
            resumeData?.id ||
            null;

          const payload = buildResumeApiPayload(
            resumeData,
            state
          );

          let response;

          if (resumeId) {
            response = await updateResumeApi(resumeId, payload);
          } else {
            response = await createResume(payload);
          }

          const savedResume = normalizeSavedResume(
            response,
            payload,
            resumeId
          );

          set({
            resume: savedResume,
            currentResumeId: savedResume._id,
            //template: payload.template,
            template: getTemplateKeyFromResume(savedResume),
            saveStatus: "saved",
            isSaving: false,
            error: null,
            lastSavedAt: new Date().toISOString(),
          });

          return savedResume;
        } catch (error) {
          console.error("Save resume error:", {
            status: error?.response?.status,
            message: error?.response?.data?.message,
            errors: error?.response?.data?.errors,
            response: error?.response?.data,
          });

          set({
            saveStatus: "error",
            isSaving: false,
            error:
              error?.response?.data?.message ||
              error?.response?.data?.error ||
              error?.message ||
              "Failed to save resume",
          });

          throw error;
        }
      },

      /*
      =====================================
      UNDO
      =====================================
      */

      undo: () => {
        const state = get();

        const previous =
          state.history.past[
            state.history.past.length - 1
          ];

        if (!previous) return;

        const newPast =
          state.history.past.slice(0, -1);

        const future = [
          JSON.parse(JSON.stringify(state.resume)),
          ...state.history.future,
        ];

        set({
          resume: previous,

          history: {
            past: newPast,
            future,
          },

          saveStatus: "unsaved",
        });
      },

      /*
      =====================================
      REDO
      =====================================
      */

      redo: () => {
        const state = get();

        const next =
          state.history.future[0];

        if (!next) return;

        const future =
          state.history.future.slice(1);

        const past = [
          ...state.history.past,
          JSON.parse(JSON.stringify(state.resume)),
        ];

        set({
          resume: next,

          history: {
            past,
            future,
          },

          saveStatus: "unsaved",
        });
      },

      /*
      =====================================
      HISTORY
      =====================================
      */

      clearHistory: () => {
        set({
          history: createHistoryState(),
        });
      },

      /*
      =====================================
      CURRENT RESUME
      =====================================
      */

      setCurrentResumeId: (id) => {
        set({
          currentResumeId: id || null,
        });
      },

      /*
      =====================================
      LOADING
      =====================================
      */

      setLoading: (value) => {
        set({
          isLoading: Boolean(value),
        });
      },

      /*
      =====================================
      ERROR
      =====================================
      */

      setError: (error) => {
        set({
          error,
        });
      },
    }),

    {
      name: STORAGE_KEY,

      partialize: (state) => ({
        resume: state.resume,
        template: state.template,
        currentResumeId: state.currentResumeId,
        lastSavedAt: state.lastSavedAt,
      }),
    }
  )
);