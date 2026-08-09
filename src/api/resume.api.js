// src/api/resume.api.js

import api from "./axios";

/* ==========================
   RESUME CRUD
========================== */

/**
 * Create Resume
 */
export const createResume = async (resumeData) => {

  //console.log("CREATE RESUME API PAYLOAD:", resumeData);
  
  const response = await api.post(
    "/resumes",
    resumeData
  );

  return response.data;
};

/**
 * Get All User Resumes
 */
export const getResumes = async (params = {}) => {
  const response = await api.get(
    "/resumes",
    {
      params,
    }
  );

  return response.data;
};

/**
 * Get Resume By ID
 */
export const getResumeById = async (resumeId) => {
  const response = await api.get(
    `/resumes/${resumeId}`
  );

  return response.data;
};

/**
 * Update Resume
 *
 */
export const updateResume = async (
  resumeId,
  resumeData
) => {
  try {
    const response = await api.patch(
      `/resumes/${resumeId}`,
      resumeData
    );

    return response.data;
  } catch (error) {
    const status = error?.response?.status;

    if (
      status === 404 ||
      status === 405
    ) {
      const response = await api.put(
        `/resumes/${resumeId}`,
        resumeData
      );

      return response.data;
    }

    throw error;
  }
};

/**
 * Delete Resume
 */
export const deleteResume = async (resumeId) => {
  const response = await api.delete(
    `/resumes/${resumeId}`
  );

  return response.data;
};

/**
 * Duplicate Resume
 */
export const duplicateResume = async (
  resumeId
) => {
  const response = await api.post(
    `/resumes/${resumeId}/duplicate`
  );

  return response.data;
};

/* ==========================
   TEMPLATE
========================== */

/**
 * Get Templates
 */
export const getTemplates = async () => {
  const response = await api.get(
    "/resumes/templates"
  );

  return response.data;
};

/**
 * Change Resume Template
 */
export const changeTemplate = async (
  resumeId,
  template
) => {
  const response = await api.patch(
    `/resumes/${resumeId}/template`,
    {
      template,
    }
  );

  return response.data;
};

/**
 * Alias for service compatibility
 */
export const applyTemplate = async (
  resumeId,
  templateId
) => {
  const response = await api.patch(
    `/resumes/${resumeId}/template`,
    {
      template: templateId,
      templateId,
    }
  );

  return response.data;
};

/* ==========================
   ATS
========================== */

/**
 * ATS Score Calculation
 */
export const getATSScore = async (
  resumeId,
  jobDescription = ""
) => {
  const response = await api.post(
    `/resumes/${resumeId}/ats-score`,
    {
      jobDescription,
    }
  );

  return response.data;
};

/**
 * ATS Recommendations
 */
export const getATSRecommendations = async (
  resumeId
) => {
  const response = await api.get(
    `/resumes/${resumeId}/ats-recommendations`
  );

  return response.data;
};

/* ==========================
   EXPORT
========================== */

/**
 * Export Resume PDF
 */
export const exportPDF = async (
  resumeId
) => {
  const response = await api.get(
    `/resumes/${resumeId}/export/pdf`,
    {
      responseType: "blob",
    }
  );

  return response.data;
};

/**
 * Old name alias
 */
export const exportResumePDF = exportPDF;

/**
 * Export Resume DOCX
 */
export const exportDOCX = async (
  resumeId
) => {
  const response = await api.get(
    `/resumes/${resumeId}/export/docx`,
    {
      responseType: "blob",
    }
  );

  return response.data;
};

/* ==========================
   UPLOAD
========================== */

/**
 * Upload Existing Resume
 */
export const uploadResume = async (
  file
) => {
  const formData = new FormData();

  formData.append(
    "resume",
    file
  );

  const response = await api.post(
    "/resumes/upload",
    formData,
    {
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
    }
  );

  return response.data;
};

/* ==========================
   ANALYTICS
========================== */

/**
 * Resume Analytics
 */
export const getResumeAnalytics =
  async (resumeId) => {
    const response = await api.get(
      `/resumes/${resumeId}/analytics`
    );

    return response.data;
  };

/* ==========================
   DEFAULT EXPORT
========================== */

const resumeApi = {
  createResume,
  getResumes,
  getResumeById,
  updateResume,
  deleteResume,
  duplicateResume,

  getTemplates,
  changeTemplate,
  applyTemplate,

  getATSScore,
  getATSRecommendations,

  exportPDF,
  exportResumePDF,
  exportDOCX,

  uploadResume,
  getResumeAnalytics,
};

export default resumeApi;