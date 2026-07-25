// src/features/job-matcher/jobHooks.js

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import useJobMatcherSlice from "./jobSlice";

import {
  showSuccessToast,
  showErrorToast,
} from "@/components/ui/toast";

/* ==========================
   QUERY KEYS
========================== */

export const jobQueryKeys = {
  all: ["jobs"],

  lists: () => [
    ...jobQueryKeys.all,
    "list",
  ],

  list: (params = {}) => [
    ...jobQueryKeys.lists(),
    params,
  ],

  detail: (jobId) => [
    ...jobQueryKeys.all,
    "detail",
    jobId,
  ],

  recommendations: (resumeId) => [
    ...jobQueryKeys.all,
    "recommendations",
    resumeId,
  ],

  saved: () => [
    ...jobQueryKeys.all,
    "saved",
  ],

  applications: () => [
    ...jobQueryKeys.all,
    "applications",
  ],

  match: (resumeId, jobId) => [
    ...jobQueryKeys.all,
    "match",
    resumeId,
    jobId,
  ],

  missingSkills: (resumeId, jobId) => [
    ...jobQueryKeys.all,
    "missing-skills",
    resumeId,
    jobId,
  ],
};

/* ==========================
   SEARCH JOBS
========================== */

export const useSearchJobs = (
  params = {},
  options = {}
) => {
  const searchJobs = useJobMatcherSlice(
    (state) => state.searchJobs
  );

  return useQuery({
    queryKey: jobQueryKeys.list(params),

    queryFn: () => searchJobs(params),

    ...options,
  });
};

/* ==========================
   JOB DETAILS
========================== */

export const useJobDetails = (
  jobId,
  options = {}
) => {
  const fetchJobById = useJobMatcherSlice(
    (state) => state.fetchJobById
  );

  return useQuery({
    queryKey: jobQueryKeys.detail(jobId),

    queryFn: () => fetchJobById(jobId),

    enabled: Boolean(jobId),

    ...options,
  });
};

/* ==========================
   RECOMMENDED JOBS
========================== */

export const useRecommendedJobs = (
  resumeId,
  options = {}
) => {
  const fetchRecommendedJobs =
    useJobMatcherSlice(
      (state) =>
        state.fetchRecommendedJobs
    );

  return useQuery({
    queryKey:
      jobQueryKeys.recommendations(
        resumeId
      ),

    queryFn: () =>
      fetchRecommendedJobs(resumeId),

    enabled: Boolean(resumeId),

    ...options,
  });
};

/* ==========================
   SAVED JOBS
========================== */

export const useSavedJobs = (
  options = {}
) => {
  const fetchSavedJobs =
    useJobMatcherSlice(
      (state) =>
        state.fetchSavedJobs
    );

  return useQuery({
    queryKey: jobQueryKeys.saved(),

    queryFn: fetchSavedJobs,

    ...options,
  });
};

/* ==========================
   APPLICATIONS
========================== */

export const useApplications = (
  options = {}
) => {
  const fetchApplications =
    useJobMatcherSlice(
      (state) =>
        state.fetchApplications
    );

  return useQuery({
    queryKey:
      jobQueryKeys.applications(),

    queryFn: fetchApplications,

    ...options,
  });
};

/* ==========================
   MATCH SCORE
========================== */

export const useCalculateMatchScore =
  () => {
    const calculateMatchScore =
      useJobMatcherSlice(
        (state) =>
          state.calculateMatchScore
      );

    return useMutation({
      mutationFn:
        calculateMatchScore,

      onSuccess: () => {
        showSuccessToast(
          "Job match score calculated"
        );
      },

      onError: (error) => {
        showErrorToast(
          error?.message ||
            "Failed to calculate match score"
        );
      },
    });
  };

/* ==========================
   MISSING SKILLS
========================== */

export const useMissingSkills = () => {
  const fetchMissingSkills =
    useJobMatcherSlice(
      (state) =>
        state.fetchMissingSkills
    );

  return useMutation({
    mutationFn:
      fetchMissingSkills,

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to fetch missing skills"
      );
    },
  });
};

/* ==========================
   SAVE JOB
========================== */

export const useSaveJob = () => {
  const queryClient =
    useQueryClient();

  const saveJob =
    useJobMatcherSlice(
      (state) => state.saveJob
    );

  return useMutation({
    mutationFn: saveJob,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.saved(),
      });

      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.lists(),
      });

      showSuccessToast(
        "Job saved successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to save job"
      );
    },
  });
};

/* ==========================
   UNSAVE JOB
========================== */

export const useUnsaveJob = () => {
  const queryClient =
    useQueryClient();

  const unsaveJob =
    useJobMatcherSlice(
      (state) => state.unsaveJob
    );

  return useMutation({
    mutationFn: unsaveJob,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.saved(),
      });

      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.lists(),
      });

      showSuccessToast(
        "Job removed from saved jobs"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to remove saved job"
      );
    },
  });
};

/* ==========================
   TOGGLE SAVE JOB
========================== */

export const useToggleSaveJob = () => {
  const queryClient =
    useQueryClient();

  const toggleSaveJob =
    useJobMatcherSlice(
      (state) =>
        state.toggleSaveJob
    );

  return useMutation({
    mutationFn:
      toggleSaveJob,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.saved(),
      });

      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.lists(),
      });
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to update saved job"
      );
    },
  });
};

/* ==========================
   APPLY TO JOB
========================== */

export const useApplyToJob = () => {
  const queryClient =
    useQueryClient();

  const applyToJob =
    useJobMatcherSlice(
      (state) =>
        state.applyToJob
    );

  return useMutation({
    mutationFn:
      applyToJob,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.applications(),
      });

      queryClient.invalidateQueries({
        queryKey:
          jobQueryKeys.lists(),
      });

      showSuccessToast(
        "Application submitted successfully"
      );
    },

    onError: (error) => {
      showErrorToast(
        error?.message ||
          "Failed to apply to job"
      );
    },
  });
};

/* ==========================
   JOB FILTER STATE
========================== */

export const useJobFilters = () => {
  const filters =
    useJobMatcherSlice(
      (state) => state.filters
    );

  const pagination =
    useJobMatcherSlice(
      (state) =>
        state.pagination
    );

  const setFilters =
    useJobMatcherSlice(
      (state) =>
        state.setFilters
    );

  const updateFilter =
    useJobMatcherSlice(
      (state) =>
        state.updateFilter
    );

  const clearFilters =
    useJobMatcherSlice(
      (state) =>
        state.clearFilters
    );

  const setPage =
    useJobMatcherSlice(
      (state) => state.setPage
    );

  const setLimit =
    useJobMatcherSlice(
      (state) => state.setLimit
    );

  return {
    filters,
    pagination,

    setFilters,
    updateFilter,
    clearFilters,

    setPage,
    setLimit,
  };
};

/* ==========================
   JOB MATCHER STATE
========================== */

export const useJobMatcherState =
  () => {
    return useJobMatcherSlice();
  };

/* ==========================
   JOB DATA SELECTORS
========================== */

export const useJobsData = () => {
  const jobs =
    useJobMatcherSlice(
      (state) => state.jobs
    );

  const recommendedJobs =
    useJobMatcherSlice(
      (state) =>
        state.recommendedJobs
    );

  const savedJobs =
    useJobMatcherSlice(
      (state) =>
        state.savedJobs
    );

  const applications =
    useJobMatcherSlice(
      (state) =>
        state.applications
    );

  const selectedJob =
    useJobMatcherSlice(
      (state) =>
        state.selectedJob
    );

  return {
    jobs,
    recommendedJobs,
    savedJobs,
    applications,
    selectedJob,
  };
};

/* ==========================
   MATCH DATA SELECTORS
========================== */

export const useMatchData = () => {
  const matchScore =
    useJobMatcherSlice(
      (state) =>
        state.matchScore
    );

  const matchResult =
    useJobMatcherSlice(
      (state) =>
        state.matchResult
    );

  const missingSkills =
    useJobMatcherSlice(
      (state) =>
        state.missingSkills
    );

  const selectedResumeId =
    useJobMatcherSlice(
      (state) =>
        state.selectedResumeId
    );

  const selectedJob =
    useJobMatcherSlice(
      (state) =>
        state.selectedJob
    );

  const setSelectedResumeId =
    useJobMatcherSlice(
      (state) =>
        state.setSelectedResumeId
    );

  const setSelectedJob =
    useJobMatcherSlice(
      (state) =>
        state.setSelectedJob
    );

  const resetMatchResult =
    useJobMatcherSlice(
      (state) =>
        state.resetMatchResult
    );

  return {
    matchScore,
    matchResult,
    missingSkills,

    selectedResumeId,
    selectedJob,

    setSelectedResumeId,
    setSelectedJob,
    resetMatchResult,
  };
};

/* ==========================
   LOADING / ERROR STATE
========================== */

export const useJobStatus = () => {
  const isLoading =
    useJobMatcherSlice(
      (state) =>
        state.isLoading
    );

  const isMatching =
    useJobMatcherSlice(
      (state) =>
        state.isMatching
    );

  const isSaving =
    useJobMatcherSlice(
      (state) =>
        state.isSaving
    );

  const isApplying =
    useJobMatcherSlice(
      (state) =>
        state.isApplying
    );

  const error =
    useJobMatcherSlice(
      (state) => state.error
    );

  const clearError =
    useJobMatcherSlice(
      (state) =>
        state.clearError
    );

  return {
    isLoading,
    isMatching,
    isSaving,
    isApplying,
    error,
    clearError,
  };
};

/* ==========================
   COMBINED MATCH ACTION
========================== */

export const useAnalyzeJobMatch =
  () => {
    const calculateMatchScore =
      useJobMatcherSlice(
        (state) =>
          state.calculateMatchScore
      );

    const fetchMissingSkills =
      useJobMatcherSlice(
        (state) =>
          state.fetchMissingSkills
      );

    return useMutation({
      mutationFn: async ({
        resumeId,
        jobId,
      }) => {
        const [
          matchResult,
          missingSkills,
        ] = await Promise.all([
          calculateMatchScore({
            resumeId,
            jobId,
          }),

          fetchMissingSkills({
            resumeId,
            jobId,
          }),
        ]);

        return {
          matchResult,
          missingSkills,
        };
      },

      onSuccess: () => {
        showSuccessToast(
          "Job match analysis completed"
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