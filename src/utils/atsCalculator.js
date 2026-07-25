// src/utils/atsCalculator.js

/**
 * Extract keywords from text
 */
export const extractKeywords = (
  text = ""
) => {
  if (!text) return [];

  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(
      (word) =>
        word.length > 2
    );
};

/**
 * Remove duplicates
 */
export const uniqueKeywords = (
  keywords = []
) => {
  return [
    ...new Set(keywords),
  ];
};

/**
 * Calculate keyword match
 */
export const calculateKeywordMatch =
  (
    resumeText = "",
    jobDescription = ""
  ) => {
    const resumeKeywords =
      uniqueKeywords(
        extractKeywords(
          resumeText
        )
      );

    const jobKeywords =
      uniqueKeywords(
        extractKeywords(
          jobDescription
        )
      );

    const matched =
      jobKeywords.filter(
        (keyword) =>
          resumeKeywords.includes(
            keyword
          )
      );

    const missing =
      jobKeywords.filter(
        (keyword) =>
          !resumeKeywords.includes(
            keyword
          )
      );

    const matchPercentage =
      jobKeywords.length === 0
        ? 0
        : Math.round(
            (matched.length /
              jobKeywords.length) *
              100
          );

    return {
      matchedKeywords:
        matched,

      missingKeywords:
        missing,

      totalKeywords:
        jobKeywords.length,

      matchedCount:
        matched.length,

      matchPercentage,
    };
  };

/**
 * Resume completeness
 */
/*
export const calculateResumeCompleteness =
  (
    resumeData = {}
  ) => {
    const requiredFields =
      [
        "name",
        "email",
        "phone",
        "summary",
        "skills",
        "experience",
        "education",
      ];

    let completed = 0;

    requiredFields.forEach(
      (field) => {
        const value =
          resumeData[field];

        if (
          Array.isArray(
            value
          )
        ) {
          if (
            value.length > 0
          ) {
            completed++;
          }
        } else if (
          value
        ) {
          completed++;
        }
      }
    );

    return Math.round(
      (completed /
        requiredFields.length) *
        100
    );
  }; */

/**
* Resume completeness
*/
export const calculateResumeCompleteness =
  (resumeData = {}) => {
    const personalInfo =
      resumeData.personalInfo || {};

    const hasSkills =
      Array.isArray(resumeData.skills) &&
      resumeData.skills.some((skill) =>
        typeof skill === "string"
          ? skill.trim()
          : skill?.name?.trim()
      );

    const hasEducation =
      Array.isArray(resumeData.education) &&
      resumeData.education.some((edu) =>
        Boolean(
          edu?.degree?.trim() ||
          edu?.institution?.trim() ||
          edu?.fieldOfStudy?.trim()
        )
      );

    const hasExperience =
      Array.isArray(resumeData.experience) &&
      resumeData.experience.some((exp) =>
        Boolean(
          exp?.jobTitle?.trim() ||
          exp?.position?.trim() ||
          exp?.company?.trim() ||
          exp?.description?.trim()
        )
      );

    const checks = [
      personalInfo.fullName || resumeData.name,

      personalInfo.jobTitle || resumeData.jobTitle,

      personalInfo.email || resumeData.email,

      personalInfo.phone || resumeData.phone,

      personalInfo.location || resumeData.location,

      personalInfo.summary || resumeData.summary,

      hasSkills,
      hasExperience,
      hasEducation,
    ];

    const completed = checks.filter(Boolean).length;

    return Math.round( (completed / checks.length) * 100 );
  };


/**
 * Build resume text for ATS keyword scan
 */
export const buildResumeText =
  (resumeData = {}) => {
    const personalInfo =
      resumeData.personalInfo || {};

    const skillsText =
      Array.isArray(resumeData.skills)
        ? resumeData.skills
          .map((skill) => {
            if (typeof skill === "string") {
              return skill;
            }

            return (
              skill?.name ||
              skill?.skill ||
              skill?.label ||
              skill?.value ||
              ""
            );
          })
          .join(" ")
        : "";

    const experienceText =
      Array.isArray(resumeData.experience)
        ? resumeData.experience
          .map((item) =>
            [
              item?.company,
              item?.jobTitle,
              item?.employmentType,
              item?.location,
              item?.description,
            ]
              .filter(Boolean)
              .join(" ")
          )
          .join(" ")
        : "";

    const educationText =
      Array.isArray(resumeData.education)
        ? resumeData.education
          .map((item) =>
            [
              item?.degree,
              item?.school,
              item?.institution,
              item?.fieldOfStudy,
            ]
              .filter(Boolean)
              .join(" ")
          )
          .join(" ")
        : "";

    const projectsText =
      Array.isArray(resumeData.projects)
        ? resumeData.projects
          .map((item) =>
            [
              item?.name,
              item?.title,
              item?.description,
              item?.technologies,
            ]
              .filter(Boolean)
              .join(" ")
          )
          .join(" ")
        : "";

    return [
      personalInfo.fullName,
      personalInfo.email,
      personalInfo.phone,
      personalInfo.summary,
      skillsText,
      experienceText,
      educationText,
      projectsText,
    ]
      .filter(Boolean)
      .join(" ");
  };


/**
 * Skill Match
 */
/*
export const calculateSkillMatch =
  (
    resumeSkills = [],
    requiredSkills = []
  ) => {
    const normalizedResume =
      resumeSkills.map(
        (skill) =>
          skill.toLowerCase()
      );

    const normalizedRequired =
      requiredSkills.map(
        (skill) =>
          skill.toLowerCase()
      );

    const matched =
      normalizedRequired.filter(
        (skill) =>
          normalizedResume.includes(
            skill
          )
      );

    const missing =
      normalizedRequired.filter(
        (skill) =>
          !normalizedResume.includes(
            skill
          )
      );

    const score =
      requiredSkills.length === 0
        ? 0
        : Math.round(
            (matched.length /
              requiredSkills.length) *
              100
          );

    return {
      score,
      matchedSkills:
        matched,
      missingSkills:
        missing,
    };
  }; */ 


/**
 * Skill Match
 */
/**
 * Skill Match
 */
export const calculateSkillMatch =
  (
    resumeSkills = [],
    requiredSkills = []
  ) => {
    const normalizeSkill =
      (skill) => {
        if (typeof skill === "string") {
          return skill.toLowerCase().trim();
        }

        return String(
          skill?.name ||
          skill?.skill ||
          skill?.label ||
          skill?.value ||
          ""
        )
          .toLowerCase()
          .trim();
      };

    const normalizedResume =
      resumeSkills
        .map(normalizeSkill)
        .filter(Boolean);

    const normalizedRequired =
      requiredSkills
        .map(normalizeSkill)
        .filter(Boolean);

    const matched =
      normalizedRequired.filter((skill) =>
        normalizedResume.includes(skill)
      );

    const missing =
      normalizedRequired.filter((skill) =>
        !normalizedResume.includes(skill)
      );

    const score =
      normalizedRequired.length === 0
        ? 0
        : Math.round(
            (matched.length /
              normalizedRequired.length) *
              100
          );

    return {
      score,
      matchedSkills: matched,
      missingSkills: missing,
    };
  };  

/**
 * ATS Score
 */
/*
export const calculateATSScore =
  ({
    resumeData = {},
    resumeText = "",
    jobDescription = "",
    requiredSkills = [],
  }) => {
    const completeness =
      calculateResumeCompleteness(
        resumeData
      );

    const keywordData =
      calculateKeywordMatch(
        resumeText,
        jobDescription
      );

    const skillData =
      calculateSkillMatch(
        resumeData.skills ||
          [],
        requiredSkills
      );

    const atsScore =
      Math.round(
        completeness * 0.3 +
          keywordData.matchPercentage *
            0.4 +
          skillData.score * 0.3
      );

    let rating =
      "Needs Improvement";

    if (
      atsScore >= 90
    ) {
      rating =
        "Excellent";
    } else if (
      atsScore >= 75
    ) {
      rating = "Good";
    } else if (
      atsScore >= 60
    ) {
      rating =
        "Average";
    }

    return {
      atsScore,

      rating,

      completeness,

      keywordMatch:
        keywordData.matchPercentage,

      skillMatch:
        skillData.score,

      matchedKeywords:
        keywordData.matchedKeywords,

      missingKeywords:
        keywordData.missingKeywords,

      matchedSkills:
        skillData.matchedSkills,

      missingSkills:
        skillData.missingSkills,
    };
  }; */

/**
 * ATS Score
 */
export const calculateATSScore =
  ({
    resumeData = {},
    resumeText = "",
    jobDescription = "",
    requiredSkills = [],
  } = {}) => {
    const finalResumeText =
      resumeText ||
      buildResumeText(resumeData);

    const completeness =
      calculateResumeCompleteness(
        resumeData
      );

    const keywordData =
      calculateKeywordMatch(
        finalResumeText,
        jobDescription
      );

    const skillData =
      calculateSkillMatch(
        resumeData.skills || [],
        requiredSkills
      );

    const hasJobDescription =
      Boolean(jobDescription?.trim());

    const hasRequiredSkills =
      Array.isArray(requiredSkills) &&
      requiredSkills.length > 0;

    let atsScore = completeness;

    if (
      hasJobDescription ||
      hasRequiredSkills
    ) {
      atsScore =
        Math.round(
          completeness * 0.4 +
            keywordData.matchPercentage * 0.35 +
            skillData.score * 0.25
        );
    }

    let rating =
      "Needs Improvement";

    if (atsScore >= 90) {
      rating = "Excellent";
    } else if (atsScore >= 75) {
      rating = "Good";
    } else if (atsScore >= 60) {
      rating = "Average";
    }

    const suggestions = [];

    if (completeness < 100) {
      suggestions.push(
        "Complete all important resume sections like summary, skills, experience, and education."
      );
    }

    if (
      hasJobDescription &&
      keywordData.matchPercentage < 70
    ) {
      suggestions.push(
        "Add more relevant keywords from the job description."
      );
    }

    if (
      hasRequiredSkills &&
      skillData.score < 70
    ) {
      suggestions.push(
        "Add missing required skills to improve job match."
      );
    }

    if (!hasJobDescription) {
      suggestions.push(
        "Add a job description to calculate keyword match accurately."
      );
    }

    return {
      atsScore,
      score: atsScore,

      rating,

      completeness,

      keywordMatch:
        keywordData.matchPercentage,

      skillMatch:
        skillData.score,

      matchedKeywords:
        keywordData.matchedKeywords,

      missingKeywords:
        keywordData.missingKeywords,

      matchedSkills:
        skillData.matchedSkills,

      missingSkills:
        skillData.missingSkills,

      suggestions,
    };
  };


/**
 * Resume Readiness
 */
export const getResumeReadiness =
  (score) => {
    if (score >= 90)
      return {
        level:
          "Excellent",
        color: "green",
      };

    if (score >= 75)
      return {
        level: "Good",
        color:
          "emerald",
      };

    if (score >= 60)
      return {
        level:
          "Average",
        color: "yellow",
      };

    return {
      level:
        "Needs Improvement",
      color: "red",
    };
  };