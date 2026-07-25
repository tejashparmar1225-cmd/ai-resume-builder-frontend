// src/utils/resumeParser.js

const COMMON_SKILLS = [
  "javascript",
  "typescript",
  "react",
  "nextjs",
  "nodejs",
  "express",
  "mongodb",
  "mysql",
  "postgresql",
  "firebase",
  "redux",
  "tailwind",
  "bootstrap",
  "html",
  "css",
  "python",
  "java",
  "c",
  "c++",
  "c#",
  "php",
  "laravel",
  "django",
  "aws",
  "docker",
  "kubernetes",
  "git",
  "github",
  "rest api",
  "graphql",
  "figma",
  "ui/ux",
];

/* ==================================
   CLEAN TEXT
================================== */

export const cleanResumeText = (
  text = ""
) => {
  return text
    .replace(/\r/g, "")
    .replace(/\n{2,}/g, "\n")
    .replace(/\s{2,}/g, " ")
    .trim();
};

/* ==================================
   EMAIL EXTRACTION
================================== */

export const extractEmail = (
  text = ""
) => {
  const match = text.match(
    /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i
  );

  return match
    ? match[0]
    : null;
};

/* ==================================
   PHONE EXTRACTION
================================== */

export const extractPhone = (
  text = ""
) => {
  const match = text.match(
    /(\+?\d[\d\s\-()]{8,}\d)/
  );

  return match
    ? match[0]
    : null;
};

/* ==================================
   URL EXTRACTION
================================== */

export const extractUrls = (
  text = ""
) => {
  const regex =
    /(https?:\/\/[^\s]+)/gi;

  return (
    text.match(regex) || []
  );
};

/* ==================================
   SKILLS EXTRACTION
================================== */

export const extractSkills = (
  text = ""
) => {
  const lower =
    text.toLowerCase();

  return COMMON_SKILLS.filter(
    (skill) =>
      lower.includes(skill)
  );
};

/* ==================================
   EDUCATION EXTRACTION
================================== */

export const extractEducation =
  (text = "") => {
    const keywords = [
      "bachelor",
      "master",
      "b.tech",
      "m.tech",
      "bsc",
      "msc",
      "degree",
      "university",
      "college",
      "school",
    ];

    const lines =
      text.split("\n");

    return lines.filter(
      (line) =>
        keywords.some(
          (keyword) =>
            line
              .toLowerCase()
              .includes(
                keyword
              )
        )
    );
  };

/* ==================================
   EXPERIENCE EXTRACTION
================================== */

export const extractExperience =
  (text = "") => {
    const lines =
      text.split("\n");

    return lines.filter(
      (line) =>
        /\d+\s*(year|years|month|months)/i.test(
          line
        )
    );
  };

/* ==================================
   NAME EXTRACTION
================================== */

export const extractName = (
  text = ""
) => {
  const lines =
    text
      .split("\n")
      .map((line) =>
        line.trim()
      )
      .filter(Boolean);

  return lines[0] || "";
};

/* ==================================
   SUMMARY EXTRACTION
================================== */

export const extractSummary =
  (text = "") => {
    const words =
      text.split(" ");

    return words
      .slice(0, 80)
      .join(" ");
  };

/* ==================================
   EXPERIENCE YEARS
================================== */

export const estimateExperienceYears =
  (
    experienceList = []
  ) => {
    let total = 0;

    experienceList.forEach(
      (item) => {
        const match =
          item.match(
            /(\d+)/i
          );

        if (match) {
          total += Number(
            match[1]
          );
        }
      }
    );

    return total;
  };

/* ==================================
   PARSE RESUME
================================== */

export const parseResume =
  (resumeText = "") => {
    const cleaned =
      cleanResumeText(
        resumeText
      );

    const email =
      extractEmail(
        cleaned
      );

    const phone =
      extractPhone(
        cleaned
      );

    const urls =
      extractUrls(
        cleaned
      );

    const skills =
      extractSkills(
        cleaned
      );

    const education =
      extractEducation(
        cleaned
      );

    const experience =
      extractExperience(
        cleaned
      );

    return {
      name:
        extractName(
          cleaned
        ),

      email,

      phone,

      urls,

      summary:
        extractSummary(
          cleaned
        ),

      skills,

      education,

      experience,

      experienceYears:
        estimateExperienceYears(
          experience
        ),

      rawText:
        cleaned,
    };
  };

/* ==================================
   RESUME SCORE READINESS
================================== */

export const getResumeStrength =
  (
    parsedResume
  ) => {
    let score = 0;

    if (
      parsedResume.name
    )
      score += 10;

    if (
      parsedResume.email
    )
      score += 10;

    if (
      parsedResume.phone
    )
      score += 10;

    if (
      parsedResume.skills
        ?.length > 0
    )
      score += 25;

    if (
      parsedResume
        .education
        ?.length > 0
    )
      score += 20;

    if (
      parsedResume
        .experience
        ?.length > 0
    )
      score += 25;

    return {
      score,

      level:
        score >= 85
          ? "Strong"
          : score >= 60
          ? "Average"
          : "Weak",
    };
  };