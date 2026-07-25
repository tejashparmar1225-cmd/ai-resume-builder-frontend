// src/api/jobs.api.js

import api from "./axios";

const JOB_ENDPOINTS = {
  JOBS: "/jobs",

  RECOMMENDED: "/jobs/recommended",

  SAVED_LIST: "/jobs/saved/list",

  MATCH_SCORE: "/jobs/match-score",

  MATCH_FROM_DATA: "/jobs/match-from-data",

  MISSING_SKILLS: "/jobs/missing-skills",

  APPLY: "/jobs/apply",

  APPLICATIONS_LIST: "/jobs/applications/list",

  APPLICATIONS: "/jobs/applications",

  STATS: "/jobs/me/stats",
};

/**
 * Search Jobs
 */
export const searchJobs = async (params = {}) => {
  const response = await api.get(JOB_ENDPOINTS.JOBS, {
    params,
  });

  return response.data;
};

/**
 * Get Job Details
 */
export const getJobById = async (jobId) => {
  const response = await api.get(
    `${JOB_ENDPOINTS.JOBS}/${jobId}`
  );

  return response.data;
};

/**
 * Recommended Jobs
 */
export const getRecommendedJobs = async (resumeId) => {
  const response = await api.get(
    `${JOB_ENDPOINTS.RECOMMENDED}/${resumeId}`
  );

  return response.data;
};

/**
 * Old name alias
 */
export const getRecommendations = async (resumeId) => {
  return await getRecommendedJobs(resumeId);
};

/**
 * Resume Job Match Score
 */
export const getMatchScore = async (
  resumeId,
  jobId
) => {
  const response = await api.post(
    JOB_ENDPOINTS.MATCH_SCORE,
    {
      resumeId,
      jobId,
    }
  );

  return response.data;
};

/**
 * Match From Resume Data
 */
export const calculateMatchFromData = async (
  payload = {}
) => {
  const response = await api.post(
    JOB_ENDPOINTS.MATCH_FROM_DATA,
    payload
  );

  return response.data;
};

/**
 * Missing Skills Analysis
 */
export const getMissingSkills = async (
  resumeId,
  jobId
) => {
  const response = await api.post(
    JOB_ENDPOINTS.MISSING_SKILLS,
    {
      resumeId,
      jobId,
    }
  );

  return response.data;
};

/**
 * Save Job
 */
export const saveJob = async (jobId) => {
  const response = await api.post(
    `${JOB_ENDPOINTS.JOBS}/${jobId}/save`
  );

  return response.data;
};

/**
 * Remove Saved Job
 */
export const unsaveJob = async (jobId) => {
  const response = await api.delete(
    `${JOB_ENDPOINTS.JOBS}/${jobId}/save`
  );

  return response.data;
};

/**
 * Old name alias
 */
export const removeSavedJob = async (jobId) => {
  return await unsaveJob(jobId);
};

/**
 * Get Saved Jobs
 */
export const getSavedJobs = async (params = {}) => {
  const response = await api.get(
    JOB_ENDPOINTS.SAVED_LIST,
    {
      params,
    }
  );

  return response.data;
};

/**
 * Update Saved Job
 */
export const updateSavedJob = async (
  savedJobId,
  payload = {}
) => {
  const response = await api.patch(
    `${JOB_ENDPOINTS.JOBS}/saved/${savedJobId}`,
    payload
  );

  return response.data;
};

/**
 * Apply To Job
 */
export const applyToJob = async ({
  jobId,
  resumeId,
  coverLetter,
}) => {
  const response = await api.post(
    JOB_ENDPOINTS.APPLY,
    {
      jobId,
      resumeId,
      coverLetter,
    }
  );

  return response.data;
};

/**
 * User Applications
 */
export const getApplications = async (
  params = {}
) => {
  const response = await api.get(
    JOB_ENDPOINTS.APPLICATIONS_LIST,
    {
      params,
    }
  );

  return response.data;
};

/**
 * Get Application By Id
 */
export const getApplicationById = async (
  applicationId
) => {
  const response = await api.get(
    `${JOB_ENDPOINTS.APPLICATIONS}/${applicationId}`
  );

  return response.data;
};

/**
 * Update Application Status
 */
export const updateApplicationStatus = async ({
  applicationId,
  status,
}) => {
  const response = await api.patch(
    `${JOB_ENDPOINTS.APPLICATIONS}/${applicationId}/status`,
    {
      status,
    }
  );

  return response.data;
};

/**
 * Update Application Notes
 */
export const updateApplicationNotes = async ({
  applicationId,
  notes,
}) => {
  const response = await api.patch(
    `${JOB_ENDPOINTS.APPLICATIONS}/${applicationId}/notes`,
    {
      notes,
    }
  );

  return response.data;
};

/**
 * Set Application Follow Up
 */
export const setApplicationFollowUp = async ({
  applicationId,
  followUpDate,
}) => {
  const response = await api.patch(
    `${JOB_ENDPOINTS.APPLICATIONS}/${applicationId}/follow-up`,
    {
      followUpDate,
    }
  );

  return response.data;
};

/**
 * Add Interview
 */
export const addInterview = async ({
  applicationId,
  interview,
}) => {
  const response = await api.post(
    `${JOB_ENDPOINTS.APPLICATIONS}/${applicationId}/interviews`,
    interview
  );

  return response.data;
};

/**
 * Withdraw Application
 */
export const withdrawApplication = async (
  applicationId
) => {
  const response = await api.patch(
    `${JOB_ENDPOINTS.APPLICATIONS}/${applicationId}/withdraw`
  );

  return response.data;
};

/**
 * Delete Application
 */
export const deleteApplication = async (
  applicationId
) => {
  const response = await api.delete(
    `${JOB_ENDPOINTS.APPLICATIONS}/${applicationId}`
  );

  return response.data;
};

/**
 * Job Statistics
 */
export const getJobStats = async () => {
  const response = await api.get(
    JOB_ENDPOINTS.STATS
  );

  return response.data;
};

/**
 * Job Filters
 *
 * Your backend job.routes.js does not currently show:
 * GET /jobs/filters
 *
 * So this may fail unless you add that backend route.
 */
export const getJobFilters = async () => {
  const response = await api.get(
    "/jobs/filters"
  );

  return response.data;
};

const jobsApi = {
  searchJobs,
  getJobById,

  getRecommendedJobs,
  getRecommendations,

  getMatchScore,
  calculateMatchFromData,
  getMissingSkills,

  saveJob,
  unsaveJob,
  removeSavedJob,
  getSavedJobs,
  updateSavedJob,

  applyToJob,

  getApplications,
  getApplicationById,
  updateApplicationStatus,
  updateApplicationNotes,
  setApplicationFollowUp,
  addInterview,
  withdrawApplication,
  deleteApplication,

  getJobStats,
  getJobFilters,
};

export default jobsApi;