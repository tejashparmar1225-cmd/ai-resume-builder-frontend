// src/features/resume-builder/resumeSlice.js

import { create } from "zustand";

import resumeService from "@/services/resume.service";
import {
  calculateATSScore,
} from "@/utils/atsCalculator";

const emptyResume = {
  title: "Untitled Resume",
  template: "modern",

  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
  },

  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
};

const initialState = {
  resumes: [],
  currentResume: emptyResume,
  templates: [],

  selectedTemplate: "modern",
  selectedSection: "personalInfo",

  atsResult: null,
  previewMode: false,
  isDirty: false,

  isLoading: false,
  isSaving: false,
  isExporting: false,

  error: null,
};

const useResumeSlice = create((set, get) => ({
  ...initialState,

  /* ==========================
     BASIC STATE
  ========================== */

  setCurrentResume: (resume) => {
    set({
      currentResume: {
        ...emptyResume,
        ...resume,
      },
      selectedTemplate:
        resume?.template || "modern",
      isDirty: false,
    });
  },

  resetCurrentResume: () => {
    set({
      currentResume: emptyResume,
      selectedTemplate: "modern",
      atsResult: null,
      isDirty: false,
    });
  },

  setSelectedSection: (section) => {
    set({
      selectedSection: section,
    });
  },

  setPreviewMode: (previewMode) => {
    set({
      previewMode,
    });
  },

  clearError: () => {
    set({
      error: null,
    });
  },

  /* ==========================
     UPDATE RESUME LOCALLY
  ========================== */

  updateResumeField: (section, value) => {
    set((state) => ({
      currentResume: {
        ...state.currentResume,
        [section]: value,
      },
      isDirty: true,
    }));
  },

  updatePersonalInfo: (field, value) => {
    set((state) => ({
      currentResume: {
        ...state.currentResume,
        personalInfo: {
          ...state.currentResume.personalInfo,
          [field]: value,
        },
      },
      isDirty: true,
    }));
  },

  addSectionItem: (section, item) => {
    set((state) => ({
      currentResume: {
        ...state.currentResume,
        [section]: [
          ...(state.currentResume[section] || []),
          {
            id: crypto.randomUUID(),
            ...item,
          },
        ],
      },
      isDirty: true,
    }));
  },

  updateSectionItem: (section, itemId, updatedItem) => {
    set((state) => ({
      currentResume: {
        ...state.currentResume,
        [section]: state.currentResume[section].map((item) =>
          item.id === itemId || item._id === itemId
            ? {
                ...item,
                ...updatedItem,
              }
            : item
        ),
      },
      isDirty: true,
    }));
  },

  removeSectionItem: (section, itemId) => {
    set((state) => ({
      currentResume: {
        ...state.currentResume,
        [section]: state.currentResume[section].filter(
          (item) => item.id !== itemId && item._id !== itemId
        ),
      },
      isDirty: true,
    }));
  },

  reorderSectionItems: (section, items) => {
    set((state) => ({
      currentResume: {
        ...state.currentResume,
        [section]: items,
      },
      isDirty: true,
    }));
  },

  updateSkills: (skills) => {
    set((state) => ({
      currentResume: {
        ...state.currentResume,
        skills,
      },
      isDirty: true,
    }));
  },

  setTemplate: (template) => {
    set((state) => ({
      selectedTemplate: template,
      currentResume: {
        ...state.currentResume,
        template,
      },
      isDirty: true,
    }));
  },

  /* ==========================
     RESUME API ACTIONS
  ========================== */

  fetchResumes: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await resumeService.getResumes(params);

      set({
        resumes:
          response?.resumes ||
          response?.data ||
          response ||
          [],
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch resumes",
        isLoading: false,
      });

      throw error;
    }
  },

  fetchResumeById: async (resumeId) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await resumeService.getResumeById(resumeId);

      const resume =
        response?.resume ||
        response?.data ||
        response;

      set({
        currentResume: {
          ...emptyResume,
          ...resume,
        },
        selectedTemplate:
          resume?.template || "modern",
        isDirty: false,
        isLoading: false,
      });

      return resume;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch resume",
        isLoading: false,
      });

      throw error;
    }
  },

  createResume: async (resumeData = {}) => {
    try {
      set({
        isSaving: true,
        error: null,
      });

      const response =
        await resumeService.createResume({
          ...emptyResume,
          ...resumeData,
        });

      const resume =
        response?.resume ||
        response?.data ||
        response;

      set((state) => ({
        resumes: [
          resume,
          ...state.resumes,
        ],
        currentResume: {
          ...emptyResume,
          ...resume,
        },
        selectedTemplate:
          resume?.template || "modern",
        isDirty: false,
        isSaving: false,
      }));

      return resume;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to create resume",
        isSaving: false,
      });

      throw error;
    }
  },

  saveResume: async () => {
    const resume = get().currentResume;

    if (!resume?._id) {
      return get().createResume(resume);
    }

    try {
      set({
        isSaving: true,
        error: null,
      });

      const response =
        await resumeService.updateResume(
          resume._id,
          resume
        );

      const updatedResume =
        response?.resume ||
        response?.data ||
        response;

      set((state) => ({
        resumes: state.resumes.map((item) =>
          item._id === updatedResume._id
            ? updatedResume
            : item
        ),
        currentResume: {
          ...emptyResume,
          ...updatedResume,
        },
        isDirty: false,
        isSaving: false,
      }));

      return updatedResume;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to save resume",
        isSaving: false,
      });

      throw error;
    }
  },

  deleteResume: async (resumeId) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      await resumeService.deleteResume(resumeId);

      set((state) => ({
        resumes: state.resumes.filter(
          (resume) => resume._id !== resumeId
        ),
        currentResume:
          state.currentResume?._id === resumeId
            ? emptyResume
            : state.currentResume,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to delete resume",
        isLoading: false,
      });

      throw error;
    }
  },

  duplicateResume: async (resumeId) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await resumeService.duplicateResume(resumeId);

      const duplicatedResume =
        response?.resume ||
        response?.data ||
        response;

      set((state) => ({
        resumes: [
          duplicatedResume,
          ...state.resumes,
        ],
        isLoading: false,
      }));

      return duplicatedResume;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to duplicate resume",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     TEMPLATES
  ========================== */

  fetchTemplates: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await resumeService.getTemplates();

      set({
        templates:
          response?.templates ||
          response?.data ||
          response ||
          [],
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch templates",
        isLoading: false,
      });

      throw error;
    }
  },

  fetchPublicTemplates: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const templates =
        await resumeService.getPublicTemplates();

      set({
        templates: templates || [],
        isLoading: false,
      });

      return templates;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch public templates",
        isLoading: false,
      });

      throw error;
    }
  },

  applyTemplate: async (templateId) => {
    const resumeId =
      get().currentResume?._id;

    if (!resumeId) {
      get().setTemplate(templateId);
      return;
    }

    try {
      set({
        isSaving: true,
        error: null,
      });

      const response =
        await resumeService.applyTemplate(
          resumeId,
          templateId
        );

      const updatedResume =
        response?.resume ||
        response?.data ||
        response;

      set({
        currentResume: {
          ...emptyResume,
          ...updatedResume,
        },
        selectedTemplate: templateId,
        isDirty: false,
        isSaving: false,
      });

      return updatedResume;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to apply template",
        isSaving: false,
      });

      throw error;
    }
  },

  /* ==========================
     ATS
  ========================== */

  calculateLocalATS: ({
    resumeText = "",
    jobDescription = "",
    requiredSkills = [],
  } = {}) => {
    const result =
      calculateATSScore({
        resumeData: get().currentResume,
        resumeText,
        jobDescription,
        requiredSkills,
      });

    set({
      atsResult: result,
    });

    return result;
  },

  fetchATSScore: async (jobDescription = "") => {
    const resumeId =
      get().currentResume?._id;

    if (!resumeId) {
      return get().calculateLocalATS({
        jobDescription,
      });
    }

    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await resumeService.getATSScore(
          resumeId,
          jobDescription
        );

      const result =
        response?.ats ||
        response?.data ||
        response;

      set({
        atsResult: result,
        isLoading: false,
      });

      return result;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to calculate ATS score",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     EXPORT
  ========================== */

  exportPDF: async () => {
    const resumeId =
      get().currentResume?._id;

    if (!resumeId) {
      throw new Error(
        "Please save resume before exporting"
      );
    }

    try {
      set({
        isExporting: true,
        error: null,
      });

      const response =
        await resumeService.exportPDF(resumeId);

      set({
        isExporting: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to export PDF",
        isExporting: false,
      });

      throw error;
    }
  },

  /* ==========================
     RESET
  ========================== */

  resetResumeBuilder: () => {
    set(initialState);
  },
}));

/* ==========================
   SELECTORS
========================== */

export const selectResumes = (state) =>
  state.resumes;

export const selectCurrentResume = (state) =>
  state.currentResume;

export const selectResumeTemplates = (state) =>
  state.templates;

export const selectSelectedTemplate = (state) =>
  state.selectedTemplate;

export const selectSelectedSection = (state) =>
  state.selectedSection;

export const selectATSResult = (state) =>
  state.atsResult;

export const selectPreviewMode = (state) =>
  state.previewMode;

export const selectResumeDirty = (state) =>
  state.isDirty;

export const selectResumeLoading = (state) =>
  state.isLoading;

export const selectResumeSaving = (state) =>
  state.isSaving;

export const selectResumeExporting = (state) =>
  state.isExporting;

export const selectResumeError = (state) =>
  state.error;

export default useResumeSlice;