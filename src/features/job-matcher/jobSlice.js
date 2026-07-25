// src/features/job-matcher/jobSlice.js

import { create } from "zustand";

import jobService from "@/services/job.service";

const initialState = {
  jobs: [],
  recommendedJobs: [],
  savedJobs: [],
  applications: [],

  selectedJob: null,
  selectedResumeId: null,

  matchScore: null,
  matchResult: null,
  missingSkills: [],

  filters: {
    keyword: "",
    location: "",
    jobType: "all",
    experience: "all",
    remote: "all",
    salaryMin: "",
  },

  pagination: {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  },

  isLoading: false,
  isMatching: false,
  isSaving: false,
  isApplying: false,

  error: null,
};

const useJobMatcherSlice = create((set, get) => ({
  ...initialState,

  /* ==========================
     BASIC STATE
  ========================== */

  setJobs: (jobs = []) => {
    set({ jobs });
  },

  setRecommendedJobs: (recommendedJobs = []) => {
    set({ recommendedJobs });
  },

  setSavedJobs: (savedJobs = []) => {
    set({ savedJobs });
  },

  setApplications: (applications = []) => {
    set({ applications });
  },

  setSelectedJob: (selectedJob) => {
    set({ selectedJob });
  },

  setSelectedResumeId: (selectedResumeId) => {
    set({ selectedResumeId });
  },

  setMatchResult: (matchResult) => {
    set({
      matchResult,
      matchScore:
        matchResult?.matchScore ||
        matchResult?.score ||
        null,
      missingSkills:
        matchResult?.missingSkills ||
        [],
    });
  },

  setPagination: (pagination = {}) => {
    set((state) => ({
      pagination: {
        ...state.pagination,
        ...pagination,
      },
    }));
  },

  clearError: () => {
    set({ error: null });
  },

  /* ==========================
     FILTERS
  ========================== */

  setFilters: (filters = {}) => {
    set((state) => ({
      filters: {
        ...state.filters,
        ...filters,
      },
      pagination: {
        ...state.pagination,
        page: 1,
      },
    }));
  },

  updateFilter: (field, value) => {
    set((state) => ({
      filters: {
        ...state.filters,
        [field]: value,
      },
      pagination: {
        ...state.pagination,
        page: 1,
      },
    }));
  },

  clearFilters: () => {
    set({
      filters: initialState.filters,
      pagination: initialState.pagination,
    });
  },

  setPage: (page) => {
    set((state) => ({
      pagination: {
        ...state.pagination,
        page,
      },
    }));
  },

  setLimit: (limit) => {
    set((state) => ({
      pagination: {
        ...state.pagination,
        limit,
        page: 1,
      },
    }));
  },

  /* ==========================
     SEARCH JOBS
  ========================== */

  searchJobs: async (params = {}) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const state = get();

      const queryParams = {
        ...state.filters,
        page: state.pagination.page,
        limit: state.pagination.limit,
        ...params,
      };

      const response =
        await jobService.searchJobs(queryParams);

      set({
        jobs:
          response?.jobs ||
          response?.data ||
          response ||
          [],

        pagination: {
          ...state.pagination,
          ...(response?.pagination || {}),
        },

        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to search jobs",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     JOB DETAILS
  ========================== */

  fetchJobById: async (jobId) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await jobService.getJobById(jobId);

      const job =
        response?.job ||
        response?.data ||
        response;

      set({
        selectedJob: job,
        isLoading: false,
      });

      return job;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch job details",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     RECOMMENDED JOBS
  ========================== */

  fetchRecommendedJobs: async (resumeId) => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await jobService.getRecommendedJobs(
          resumeId
        );

      set({
        recommendedJobs:
          response?.jobs ||
          response?.data ||
          response ||
          [],
        selectedResumeId: resumeId,
        isLoading: false,
      });

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch recommended jobs",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     MATCH SCORE
  ========================== */

  calculateMatchScore: async ({
    resumeId,
    jobId,
  }) => {
    try {
      set({
        isMatching: true,
        error: null,
      });

      const response =
        await jobService.getMatchScore(
          resumeId,
          jobId
        );

      const result =
        response?.match ||
        response?.data ||
        response;

      set({
        matchResult: result,
        matchScore:
          result?.matchScore ||
          result?.score ||
          0,
        missingSkills:
          result?.missingSkills ||
          [],
        isMatching: false,
      });

      return result;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to calculate match score",
        isMatching: false,
      });

      throw error;
    }
  },

  /* ==========================
     MISSING SKILLS
  ========================== */

  fetchMissingSkills: async ({
    resumeId,
    jobId,
  }) => {
    try {
      set({
        isMatching: true,
        error: null,
      });

      const response =
        await jobService.getMissingSkills(
          resumeId,
          jobId
        );

      const skills =
        response?.missingSkills ||
        response?.data ||
        [];

      set({
        missingSkills: skills,
        isMatching: false,
      });

      return skills;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to fetch missing skills",
        isMatching: false,
      });

      throw error;
    }
  },

  /* ==========================
     SAVED JOBS
  ========================== */

  fetchSavedJobs: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await jobService.getSavedJobs();

      set({
        savedJobs:
          response?.jobs ||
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
          "Failed to fetch saved jobs",
        isLoading: false,
      });

      throw error;
    }
  },

  saveJob: async (jobId) => {
    try {
      set({
        isSaving: true,
        error: null,
      });

      const response =
        await jobService.saveJob(jobId);

      const state = get();

      const existingJob =
        state.jobs.find(
          (job) =>
            job._id === jobId ||
            job.id === jobId
        ) ||
        state.recommendedJobs.find(
          (job) =>
            job._id === jobId ||
            job.id === jobId
        ) ||
        state.selectedJob;

      set((currentState) => ({
        savedJobs: existingJob
          ? [
              existingJob,
              ...currentState.savedJobs.filter(
                (job) =>
                  job._id !== jobId &&
                  job.id !== jobId
              ),
            ]
          : currentState.savedJobs,

        jobs: currentState.jobs.map((job) =>
          job._id === jobId || job.id === jobId
            ? {
                ...job,
                isSaved: true,
              }
            : job
        ),

        recommendedJobs:
          currentState.recommendedJobs.map((job) =>
            job._id === jobId || job.id === jobId
              ? {
                  ...job,
                  isSaved: true,
                }
              : job
          ),

        selectedJob:
          currentState.selectedJob?._id === jobId ||
          currentState.selectedJob?.id === jobId
            ? {
                ...currentState.selectedJob,
                isSaved: true,
              }
            : currentState.selectedJob,

        isSaving: false,
      }));

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to save job",
        isSaving: false,
      });

      throw error;
    }
  },

  unsaveJob: async (jobId) => {
    try {
      set({
        isSaving: true,
        error: null,
      });

      const response =
        await jobService.unsaveJob(jobId);

      set((state) => ({
        savedJobs: state.savedJobs.filter(
          (job) =>
            job._id !== jobId &&
            job.id !== jobId
        ),

        jobs: state.jobs.map((job) =>
          job._id === jobId || job.id === jobId
            ? {
                ...job,
                isSaved: false,
              }
            : job
        ),

        recommendedJobs:
          state.recommendedJobs.map((job) =>
            job._id === jobId || job.id === jobId
              ? {
                  ...job,
                  isSaved: false,
                }
              : job
          ),

        selectedJob:
          state.selectedJob?._id === jobId ||
          state.selectedJob?.id === jobId
            ? {
                ...state.selectedJob,
                isSaved: false,
              }
            : state.selectedJob,

        isSaving: false,
      }));

      return response;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to remove saved job",
        isSaving: false,
      });

      throw error;
    }
  },

  toggleSaveJob: async (job) => {
    const jobId = job?._id || job?.id;

    if (!jobId) {
      throw new Error("Invalid job");
    }

    if (job.isSaved) {
      return get().unsaveJob(jobId);
    }

    return get().saveJob(jobId);
  },

  /* ==========================
     APPLICATIONS
  ========================== */

  applyToJob: async ({
    jobId,
    resumeId,
    coverLetter = "",
  }) => {
    try {
      set({
        isApplying: true,
        error: null,
      });

      const response =
        await jobService.applyToJob({
          jobId,
          resumeId,
          coverLetter,
        });

      const application =
        response?.application ||
        response?.data ||
        response;

      set((state) => ({
        applications: [
          application,
          ...state.applications,
        ],

        jobs: state.jobs.map((job) =>
          job._id === jobId || job.id === jobId
            ? {
                ...job,
                hasApplied: true,
              }
            : job
        ),

        selectedJob:
          state.selectedJob?._id === jobId ||
          state.selectedJob?.id === jobId
            ? {
                ...state.selectedJob,
                hasApplied: true,
              }
            : state.selectedJob,

        isApplying: false,
      }));

      return application;
    } catch (error) {
      set({
        error:
          error.message ||
          "Failed to apply to job",
        isApplying: false,
      });

      throw error;
    }
  },

  fetchApplications: async () => {
    try {
      set({
        isLoading: true,
        error: null,
      });

      const response =
        await jobService.getApplications();

      set({
        applications:
          response?.applications ||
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
          "Failed to fetch applications",
        isLoading: false,
      });

      throw error;
    }
  },

  /* ==========================
     RESET
  ========================== */

  resetMatchResult: () => {
    set({
      matchScore: null,
      matchResult: null,
      missingSkills: [],
    });
  },

  resetJobMatcher: () => {
    set(initialState);
  },
}));

/* ==========================
   SELECTORS
========================== */

export const selectJobs = (state) =>
  state.jobs;

export const selectRecommendedJobs = (state) =>
  state.recommendedJobs;

export const selectSavedJobs = (state) =>
  state.savedJobs;

export const selectApplications = (state) =>
  state.applications;

export const selectSelectedJob = (state) =>
  state.selectedJob;

export const selectSelectedResumeId = (state) =>
  state.selectedResumeId;

export const selectMatchScore = (state) =>
  state.matchScore;

export const selectMatchResult = (state) =>
  state.matchResult;

export const selectMissingSkills = (state) =>
  state.missingSkills;

export const selectJobFilters = (state) =>
  state.filters;

export const selectJobPagination = (state) =>
  state.pagination;

export const selectJobLoading = (state) =>
  state.isLoading;

export const selectJobMatching = (state) =>
  state.isMatching;

export const selectJobSaving = (state) =>
  state.isSaving;

export const selectJobApplying = (state) =>
  state.isApplying;

export const selectJobError = (state) =>
  state.error;

export default useJobMatcherSlice;