// src/utils/aiPrompts.js

/* ==================================
   RESUME SUMMARY GENERATOR
================================== */

export const RESUME_SUMMARY_PROMPT = `
You are an expert resume writer.

Generate a professional resume summary based on:

- Name
- Skills
- Experience
- Education
- Career Goals

Requirements:

- 3 to 5 sentences
- ATS-friendly
- Professional tone
- Results-oriented
- No bullet points

Return only the summary.
`;

/* ==================================
   EXPERIENCE REWRITER
================================== */

export const EXPERIENCE_REWRITE_PROMPT = `
You are a professional resume expert.

Rewrite the work experience section.

Requirements:

- ATS optimized
- Action verbs
- Quantifiable achievements
- Professional language
- Clear bullet points

Return only the rewritten experience.
`;

/* ==================================
   PROJECT REWRITER
================================== */

export const PROJECT_REWRITE_PROMPT = `
Rewrite the project description.

Requirements:

- Professional tone
- Highlight technologies used
- Mention business impact
- ATS-friendly

Return only the improved project description.
`;

/* ==================================
   SKILLS OPTIMIZER
================================== */

export const SKILLS_OPTIMIZER_PROMPT = `
Analyze the resume and job description.

Tasks:

1. Find missing skills
2. Find matching skills
3. Suggest additional relevant skills
4. Improve ATS score

Return JSON format:
{
  "matchedSkills": [],
  "missingSkills": [],
  "recommendedSkills": []
}
`;

/* ==================================
   ATS OPTIMIZER
================================== */

export const ATS_OPTIMIZER_PROMPT = `
Analyze this resume for ATS compatibility.

Evaluate:

- Keywords
- Skills
- Formatting
- Readability
- Completeness

Return:

- ATS Score (0-100)
- Missing Keywords
- Improvement Suggestions

Use structured JSON output.
`;

/* ==================================
   JOB MATCHER
================================== */

export const JOB_MATCHER_PROMPT = `
Compare a candidate resume with a job description.

Calculate:

- Match Percentage
- Matching Skills
- Missing Skills
- Strengths
- Weaknesses

Return JSON:
{
  "matchScore": 0,
  "matchingSkills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": []
}
`;
/* ==================================
   COVER LETTER GENERATOR
================================== */

export const COVER_LETTER_PROMPT = `
Generate a professional cover letter.

Input:

- Candidate Information
- Job Title
- Company Name
- Skills
- Experience

Requirements:

- Professional tone
- Personalized
- ATS-friendly
- 250-400 words

Return only the cover letter.
`;

/* ==================================
   RESUME FEEDBACK
================================== */

export const RESUME_FEEDBACK_PROMPT = `
Act as a senior recruiter.

Review the resume and provide feedback.

Evaluate:

- Structure
- Skills
- Experience
- Education
- ATS readiness

Return:
{
  "score": 0,
  "strengths": [],
  "weaknesses": [],
  "recommendations": []
}
`;
/* ==================================
   INTERVIEW QUESTIONS
================================== */

export const INTERVIEW_QUESTIONS_PROMPT = `
Generate interview questions based on:

- Resume
- Job Description

Return:

{
  "technicalQuestions": [],
  "behavioralQuestions": [],
  "projectQuestions": []
}
`;
/* ==================================
   LINKEDIN HEADLINE GENERATOR
================================== */

export const LINKEDIN_HEADLINE_PROMPT = `
Generate 10 professional LinkedIn headlines.

Requirements:

- ATS friendly
- Recruiter focused
- Professional
- Maximum 120 characters

Return as a JSON array.
`;
/* ==================================
   LINKEDIN ABOUT GENERATOR
================================== */

export const LINKEDIN_ABOUT_PROMPT = `
Generate a professional LinkedIn About section.

Requirements:

- 200-300 words
- Professional tone
- Highlight achievements
- ATS-friendly

Return only the content.
`;
/* ==================================
   JOB DESCRIPTION ANALYZER
================================== */

export const JOB_DESCRIPTION_ANALYZER_PROMPT = `
Analyze the job description.

Extract:

- Required Skills
- Preferred Skills
- Responsibilities
- Experience Requirements
- Education Requirements

Return JSON:
{
  "requiredSkills": [],
  "preferredSkills": [],
  "responsibilities": [],
  "experience": "",
  "education": ""
}
`;
/* ==================================
   AI CAREER ADVISOR
================================== */

export const CAREER_ADVISOR_PROMPT = `
You are a professional career advisor.

Based on the user's profile:

Provide:

- Career Path Suggestions
- Skills To Learn
- Certifications
- Recommended Projects
- Salary Insights

Return structured JSON.
`;
/* ==================================
   AI RESUME SCORING
================================== */

export const RESUME_SCORING_PROMPT = `
Evaluate the resume.

Score:

- ATS Compatibility
- Experience
- Skills
- Formatting
- Overall Readiness

Return JSON:
{
  "atsScore": 0,
  "experienceScore": 0,
  "skillsScore": 0,
  "formatScore": 0,
  "overallScore": 0
}
`;
/* ==================================
   PROMPT MAP
================================== */

export const AI_PROMPTS = {
  resumeSummary:
    RESUME_SUMMARY_PROMPT,

  experienceRewrite:
    EXPERIENCE_REWRITE_PROMPT,

  projectRewrite:
    PROJECT_REWRITE_PROMPT,

  skillsOptimizer:
    SKILLS_OPTIMIZER_PROMPT,

  atsOptimizer:
    ATS_OPTIMIZER_PROMPT,

  jobMatcher:
    JOB_MATCHER_PROMPT,

  coverLetter:
    COVER_LETTER_PROMPT,

  resumeFeedback:
    RESUME_FEEDBACK_PROMPT,

  interviewQuestions:
    INTERVIEW_QUESTIONS_PROMPT,

  linkedinHeadline:
    LINKEDIN_HEADLINE_PROMPT,

  linkedinAbout:
    LINKEDIN_ABOUT_PROMPT,

  jobDescriptionAnalyzer:
    JOB_DESCRIPTION_ANALYZER_PROMPT,

  careerAdvisor:
    CAREER_ADVISOR_PROMPT,

  resumeScoring:
    RESUME_SCORING_PROMPT,
};

export default AI_PROMPTS;