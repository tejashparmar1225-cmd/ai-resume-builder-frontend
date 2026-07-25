// src/services/job.service.js

import jobsApi from "@/api/jobs.api";

/**
 * Search Jobs
 */
export const searchJobs = async (
  filters = {}
) => {
  return await jobsApi.searchJobs(
    filters
  );
};

/**
 * Get Job Details
 */
export const getJobById =
  async (jobId) => {
    return await jobsApi.getJobById(
      jobId
    );
  };

/**
 * Recommended Jobs
 */
export const getRecommendedJobs =
  async (resumeId) => {
    return await jobsApi.getRecommendedJobs(
      resumeId
    );
  };

/**
 * Matched Jobs
 * 
 */
export const getMatchedJobs = async (params = {}) => {
  const resumeId =
    typeof params === "string"
      ? params
      : params?.resumeId;

  if (resumeId) {
    return await jobsApi.getRecommendedJobs(resumeId);
  }

  return await jobsApi.searchJobs(params);
};


/**
 * Match Score
 */
export const getMatchScore =
  async (
    resumeId,
    jobId
  ) => {
    return await jobsApi.getMatchScore(
      resumeId,
      jobId
    );
  };

/**
 * Missing Skills
 */
export const getMissingSkills =
  async (
    resumeId,
    jobId
  ) => {
    return await jobsApi.getMissingSkills(
      resumeId,
      jobId
    );
  };

/**
 * Save Job
 */
export const saveJob =
  async (jobId) => {
    return await jobsApi.saveJob(
      jobId
    );
  };

/**
 * Unsave Job
 */
export const unsaveJob =
  async (jobId) => {
    return await jobsApi.unsaveJob(
      jobId
    );
  };

/**
 * Get Saved Jobs
 */
export const getSavedJobs =
  async () => {
    return await jobsApi.getSavedJobs();
  };

 /**
 * Update Saved Job
 */
export const updateSavedJob = async (
  savedJobId,
  payload
) => {
  return await jobsApi.updateSavedJob(
    savedJobId,
    payload
  );
};


/**
 * Apply To Job
 */
export const applyToJob =
  async ({
    jobId,
    resumeId,
    coverLetter,
  }) => {
    return await jobsApi.applyToJob({
      jobId,
      resumeId,
      coverLetter,
    });
  };

/**
 * Get Applications
 */
export const getApplications =
  async () => {
    return await jobsApi.getApplications();
  };

/**
 * Job Filters
 */
export const getJobFilters =
  async () => {
    return await jobsApi.getJobFilters();
  };

/**
 * Utility:
 * Extract missing skills as string list
 */
export const extractMissingSkills =
  (response) => {
    return (
      response?.missingSkills ||
      []
    );
  };

/**
 * Utility:
 * Extract match score
 */
export const extractMatchScore =
  (response) => {
    return (
      response?.matchScore ||
      0
    );
  };

const jobService = {
  searchJobs,
  getJobById,

  getRecommendedJobs,
  getMatchedJobs,
  
  getMatchScore,
  getMissingSkills,

  saveJob,
  unsaveJob,
  getSavedJobs,
  updateSavedJob,

  applyToJob,
  getApplications,

  getJobFilters,

  extractMissingSkills,
  extractMatchScore,
};

export default jobService;