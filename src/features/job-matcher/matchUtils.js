// src/features/job-matcher/matchUtils.js

import {
  calculateKeywordMatch,
  calculateSkillMatch,
} from "@/utils/atsCalculator";

/* ==========================
   NORMALIZATION
========================== */

export const normalizeText = (text = "") => {
  return String(text)
    .toLowerCase()
    .replace(/[^\w\s+#.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

export const normalizeSkill = (skill = "") => {
  return normalizeText(skill);
};

export const normalizeSkills = (skills = []) => {
  return skills
    .map(normalizeSkill)
    .filter(Boolean);
};

/* ==========================
   JOB DATA HELPERS
========================== */

export const getJobId = (job = {}) => {
  return job._id || job.id || job.jobId;
};

export const getJobTitle = (job = {}) => {
  return job.title || job.position || "Untitled Job";
};

export const getCompanyName = (job = {}) => {
  return job.company || job.companyName || "Unknown Company";
};

export const getJobLocation = (job = {}) => {
  if (job.remote) {
    return "Remote";
  }

  return job.location || job.city || "Not specified";
};

export const getJobSkills = (job = {}) => {
  return (
    job.requiredSkills ||
    job.skills ||
    job.keywords ||
    []
  );
};

export const getJobDescription = (job = {}) => {
  return (
    job.description ||
    job.jobDescription ||
    job.summary ||
    ""
  );
};

/* ==========================
   RESUME HELPERS
========================== */

export const getResumeSkills = (resume = {}) => {
  return resume.skills || [];
};

export const resumeToMatchText = (resume = {}) => {
  const personalInfo = resume.personalInfo || {};

  const experienceText = (resume.experience || [])
    .map(
      (item) => `
${item.position || ""}
${item.company || ""}
${item.description || ""}
`
    )
    .join("\n");

  const educationText = (resume.education || [])
    .map(
      (item) => `
${item.degree || ""}
${item.fieldOfStudy || ""}
${item.institution || ""}
`
    )
    .join("\n");

  const projectText = (resume.projects || [])
    .map(
      (item) => `
${item.title || ""}
${item.description || ""}
${(item.technologies || []).join(", ")}
`
    )
    .join("\n");

  return `
${personalInfo.summary || resume.summary || ""}
${(resume.skills || []).join(", ")}

${experienceText}

${educationText}

${projectText}
`.trim();
};

/* ==========================
   MATCH SCORE CALCULATION
========================== */

export const calculateLocalJobMatch = ({
  resume = {},
  job = {},
}) => {
  const resumeText = resumeToMatchText(resume);
  const jobDescription = getJobDescription(job);

  const resumeSkills = getResumeSkills(resume);
  const requiredSkills = getJobSkills(job);

  const keywordMatch = calculateKeywordMatch(
    resumeText,
    jobDescription
  );

  const skillMatch = calculateSkillMatch(
    resumeSkills,
    requiredSkills
  );

  const matchScore = Math.round(
    keywordMatch.matchPercentage * 0.45 +
      skillMatch.score * 0.55
  );

  return {
    matchScore,

    keywordMatch:
      keywordMatch.matchPercentage,

    skillMatch:
      skillMatch.score,

    matchedKeywords:
      keywordMatch.matchedKeywords,

    missingKeywords:
      keywordMatch.missingKeywords,

    matchedSkills:
      skillMatch.matchedSkills,

    missingSkills:
      skillMatch.missingSkills,

    totalRequiredSkills:
      requiredSkills.length,
  };
};

/* ==========================
   MATCH LEVEL
========================== */

export const getMatchLevel = (score = 0) => {
  if (score >= 90) {
    return {
      label: "Excellent Match",
      color: "green",
      variant: "success",
      description:
        "Your resume is highly aligned with this job.",
    };
  }

  if (score >= 75) {
    return {
      label: "Strong Match",
      color: "emerald",
      variant: "success",
      description:
        "You match most of the important requirements.",
    };
  }

  if (score >= 60) {
    return {
      label: "Good Match",
      color: "yellow",
      variant: "warning",
      description:
        "You match some requirements but can improve.",
    };
  }

  if (score >= 40) {
    return {
      label: "Partial Match",
      color: "orange",
      variant: "warning",
      description:
        "Your resume needs optimization for this role.",
    };
  }

  return {
    label: "Low Match",
    color: "red",
    variant: "destructive",
    description:
      "This job requires several skills missing from your resume.",
  };
};

export const getMatchBadgeVariant = (score = 0) => {
  if (score >= 75) return "success";
  if (score >= 60) return "warning";
  return "destructive";
};

/* ==========================
   SKILL GAP HELPERS
========================== */

export const getMissingSkills = ({
  resumeSkills = [],
  requiredSkills = [],
}) => {
  const normalizedResume =
    normalizeSkills(resumeSkills);

  return requiredSkills.filter((skill) => {
    return !normalizedResume.includes(
      normalizeSkill(skill)
    );
  });
};

export const getMatchedSkills = ({
  resumeSkills = [],
  requiredSkills = [],
}) => {
  const normalizedResume =
    normalizeSkills(resumeSkills);

  return requiredSkills.filter((skill) => {
    return normalizedResume.includes(
      normalizeSkill(skill)
    );
  });
};

export const calculateSkillGap = ({
  resumeSkills = [],
  requiredSkills = [],
}) => {
  const matchedSkills = getMatchedSkills({
    resumeSkills,
    requiredSkills,
  });

  const missingSkills = getMissingSkills({
    resumeSkills,
    requiredSkills,
  });

  const score =
    requiredSkills.length === 0
      ? 0
      : Math.round(
          (matchedSkills.length /
            requiredSkills.length) *
            100
        );

  return {
    score,
    matchedSkills,
    missingSkills,
    matchedCount: matchedSkills.length,
    missingCount: missingSkills.length,
    totalRequired: requiredSkills.length,
  };
};

/* ==========================
   JOB FILTER HELPERS
========================== */

export const filterJobs = (
  jobs = [],
  filters = {}
) => {
  return jobs.filter((job) => {
    const keyword = normalizeText(
      filters.keyword || ""
    );

    const location = normalizeText(
      filters.location || ""
    );

    const jobTitle = normalizeText(
      getJobTitle(job)
    );

    const company = normalizeText(
      getCompanyName(job)
    );

    const jobLocation = normalizeText(
      getJobLocation(job)
    );

    const jobType =
      job.type || job.jobType || "";

    const experience =
      job.experienceLevel ||
      job.experience ||
      "";

    const matchesKeyword =
      !keyword ||
      jobTitle.includes(keyword) ||
      company.includes(keyword) ||
      normalizeText(getJobDescription(job)).includes(
        keyword
      );

    const matchesLocation =
      !location ||
      jobLocation.includes(location);

    const matchesType =
      !filters.jobType ||
      filters.jobType === "all" ||
      jobType === filters.jobType;

    const matchesExperience =
      !filters.experience ||
      filters.experience === "all" ||
      experience === filters.experience;

    const matchesRemote =
      !filters.remote ||
      filters.remote === "all" ||
      String(Boolean(job.remote)) ===
        String(filters.remote);

    const matchesSalary =
      !filters.salaryMin ||
      Number(job.salaryMin || job.salary || 0) >=
        Number(filters.salaryMin);

    return (
      matchesKeyword &&
      matchesLocation &&
      matchesType &&
      matchesExperience &&
      matchesRemote &&
      matchesSalary
    );
  });
};

export const sortJobsByMatchScore = (
  jobs = []
) => {
  return [...jobs].sort(
    (a, b) =>
      Number(b.matchScore || 0) -
      Number(a.matchScore || 0)
  );
};

export const sortJobsByDate = (jobs = []) => {
  return [...jobs].sort(
    (a, b) =>
      new Date(b.createdAt || b.postedAt || 0) -
      new Date(a.createdAt || a.postedAt || 0)
  );
};

/* ==========================
   SAVED JOB HELPERS
========================== */

export const isJobSaved = (
  job = {},
  savedJobs = []
) => {
  const jobId = getJobId(job);

  return savedJobs.some(
    (savedJob) => getJobId(savedJob) === jobId
  );
};

export const markSavedJobs = (
  jobs = [],
  savedJobs = []
) => {
  return jobs.map((job) => ({
    ...job,
    isSaved: isJobSaved(job, savedJobs),
  }));
};

/* ==========================
   APPLICATION HELPERS
========================== */

export const hasAppliedToJob = (
  job = {},
  applications = []
) => {
  const jobId = getJobId(job);

  return applications.some((application) => {
    const applicationJobId =
      application.job?._id ||
      application.jobId ||
      application.job;

    return applicationJobId === jobId;
  });
};

export const markAppliedJobs = (
  jobs = [],
  applications = []
) => {
  return jobs.map((job) => ({
    ...job,
    hasApplied: hasAppliedToJob(
      job,
      applications
    ),
  }));
};

/* ==========================
   JOB SUMMARY
========================== */

export const buildJobSummary = (job = {}) => {
  return {
    id: getJobId(job),
    title: getJobTitle(job),
    company: getCompanyName(job),
    location: getJobLocation(job),
    type: job.type || job.jobType || "Full Time",
    salary:
      job.salary ||
      job.salaryRange ||
      "Not disclosed",
    skills: getJobSkills(job),
    matchScore: job.matchScore || 0,
    isSaved: Boolean(job.isSaved),
    hasApplied: Boolean(job.hasApplied),
  };
};

export const buildMatchSummary = (
  matchResult = {}
) => {
  const score =
    matchResult.matchScore ||
    matchResult.score ||
    0;

  const level = getMatchLevel(score);

  return {
    score,
    level: level.label,
    variant: level.variant,
    description: level.description,

    matchedSkills:
      matchResult.matchedSkills || [],

    missingSkills:
      matchResult.missingSkills || [],

    matchedKeywords:
      matchResult.matchedKeywords || [],

    missingKeywords:
      matchResult.missingKeywords || [],
  };
};

/* ==========================
   COVER LETTER HELPERS
========================== */

export const buildCoverLetterContext = ({
  resume = {},
  job = {},
}) => {
  const personalInfo =
    resume.personalInfo || {};

  return {
    candidateName:
      personalInfo.fullName || "",

    email:
      personalInfo.email || "",

    jobTitle:
      getJobTitle(job),

    company:
      getCompanyName(job),

    skills:
      resume.skills || [],

    experience:
      resume.experience || [],

    jobDescription:
      getJobDescription(job),
  };
};

/* ==========================
   RECOMMENDATION HELPERS
========================== */

export const getRecommendedLearningTopics = (
  missingSkills = []
) => {
  return missingSkills.map((skill) => ({
    skill,
    title: `Learn ${skill}`,
    type: "skill-gap",
    priority: "high",
  }));
};

export const getOptimizationTips = (
  matchResult = {}
) => {
  const tips = [];

  if (
    matchResult.missingSkills?.length
  ) {
    tips.push(
      "Add missing job-specific skills to your resume if you have experience with them."
    );
  }

  if (
    matchResult.missingKeywords?.length
  ) {
    tips.push(
      "Include relevant keywords from the job description naturally in your summary and experience."
    );
  }

  if (
    Number(matchResult.matchScore || 0) < 75
  ) {
    tips.push(
      "Rewrite your experience bullets to match the responsibilities in the job description."
    );
  }

  if (!tips.length) {
    tips.push(
      "Your resume is well aligned with this job. Focus on tailoring your cover letter."
    );
  }

  return tips;
};

/* ==========================
   EXPORT DEFAULT
========================== */

const matchUtils = {
  normalizeText,
  normalizeSkill,
  normalizeSkills,

  getJobId,
  getJobTitle,
  getCompanyName,
  getJobLocation,
  getJobSkills,
  getJobDescription,

  getResumeSkills,
  resumeToMatchText,

  calculateLocalJobMatch,
  getMatchLevel,
  getMatchBadgeVariant,

  getMissingSkills,
  getMatchedSkills,
  calculateSkillGap,

  filterJobs,
  sortJobsByMatchScore,
  sortJobsByDate,

  isJobSaved,
  markSavedJobs,

  hasAppliedToJob,
  markAppliedJobs,

  buildJobSummary,
  buildMatchSummary,

  buildCoverLetterContext,

  getRecommendedLearningTopics,
  getOptimizationTips,
};

export default matchUtils;