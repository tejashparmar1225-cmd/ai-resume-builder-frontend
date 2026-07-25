// src/store/jobStore.js

import { create } from "zustand";
import jobsApi from "@/api/jobs.api";

const useJobStore = create((set, get) => ({
  // ==================================
  // STATE
  // ==================================

  jobs: [],
  recommendedJobs: [],
  savedJobs: [],
  applications: [],

  selectedJob: null,

  matchScore: null,
  missingSkills: [],

  filters: {},

  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },

  isLoading: false,
  error: null,

  // ==================================
  // SEARCH JOBS
  // ==================================

  searchJobs: async (
    params = {}
  ) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await jobsApi.searchJobs(
          params
        );

      set({
        jobs:
          response.jobs ||
          response.data ||
          [],

        pagination:
          response.pagination ||
          get().pagination,

        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to load jobs",
        isLoading: false,
      });

      throw error;
    }
  },

  // ==================================
  // JOB DETAILS
  // ==================================

  getJobById: async (
    jobId
  ) => {
    try {
      set({
        isLoading: true,
      });

      const response =
        await jobsApi.getJobById(
          jobId
        );

      set({
        selectedJob:
          response.job ||
          response,
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to load job",
        isLoading: false,
      });

      throw error;
    }
  },

  // ==================================
  // RECOMMENDED JOBS
  // ==================================

  getRecommendedJobs:
    async (resumeId) => {
      try {
        set({
          isLoading: true,
        });

        const response =
          await jobsApi.getRecommendedJobs(
            resumeId
          );

        set({
          recommendedJobs:
            response.jobs ||
            response.data ||
            [],
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to load recommendations",
          isLoading: false,
        });

        throw error;
      }
    },

  // ==================================
  // MATCH SCORE
  // ==================================

  getMatchScore:
    async (
      resumeId,
      jobId
    ) => {
      try {
        set({
          isLoading: true,
        });

        const response =
          await jobsApi.getMatchScore(
            resumeId,
            jobId
          );

        set({
          matchScore:
            response.matchScore ||
            0,
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to calculate match score",
          isLoading: false,
        });

        throw error;
      }
    },

  // ==================================
  // MISSING SKILLS
  // ==================================

  getMissingSkills:
    async (
      resumeId,
      jobId
    ) => {
      try {
        set({
          isLoading: true,
        });

        const response =
          await jobsApi.getMissingSkills(
            resumeId,
            jobId
          );

        set({
          missingSkills:
            response.missingSkills ||
            [],
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to load missing skills",
          isLoading: false,
        });

        throw error;
      }
    },

  // ==================================
  // SAVED JOBS
  // ==================================

  fetchSavedJobs:
    async () => {
      try {
        set({
          isLoading: true,
        });

        const response =
          await jobsApi.getSavedJobs();

        set({
          savedJobs:
            response.jobs ||
            response.data ||
            [],
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to load saved jobs",
          isLoading: false,
        });

        throw error;
      }
    },

  saveJob: async (
    jobId
  ) => {
    try {
      const response =
        await jobsApi.saveJob(
          jobId
        );

      await get().fetchSavedJobs();

      return response;
    } catch (error) {
      throw error;
    }
  },

  unsaveJob: async (
    jobId
  ) => {
    try {
      const response =
        await jobsApi.unsaveJob(
          jobId
        );

      set((state) => ({
        savedJobs:
          state.savedJobs.filter(
            (job) =>
              job._id !== jobId
          ),
      }));

      return response;
    } catch (error) {
      throw error;
    }
  },

  // ==================================
  // APPLICATIONS
  // ==================================

  applyToJob: async (
    payload
  ) => {
    try {
      return await jobsApi.applyToJob(
        payload
      );
    } catch (error) {
      throw error;
    }
  },

  fetchApplications:
    async () => {
      try {
        set({
          isLoading: true,
        });

        const response =
          await jobsApi.getApplications();

        set({
          applications:
            response.applications ||
            response.data ||
            [],
          isLoading: false,
        });

        return response;
      } catch (error) {
        set({
          error:
            error.message ||
            "Failed to load applications",
          isLoading: false,
        });

        throw error;
      }
    },

  // ==================================
  // FILTERS
  // ==================================

  fetchFilters:
    async () => {
      try {
        const response =
          await jobsApi.getJobFilters();

        set({
          filters:
            response.filters ||
            response,
        });

        return response;
      } catch (error) {
        throw error;
      }
    },

  setFilters: (
    filters
  ) => {
    set({
      filters,
    });
  },

  clearFilters: () => {
    set({
      filters: {},
    });
  },

  // ==================================
  // HELPERS
  // ==================================

  clearError: () => {
    set({
      error: null,
    });
  },

  resetJobState: () => {
    set({
      jobs: [],
      recommendedJobs: [],
      savedJobs: [],
      applications: [],
      selectedJob: null,
      matchScore: null,
      missingSkills: [],
      filters: {},
      error: null,
    });
  },
}));

export default useJobStore;