// src/validations/resume.validation.js

import { z } from "zod";

/* ==================================
   PERSONAL INFORMATION
================================== */

export const personalInfoSchema =
  z.object({
    fullName: z
      .string()
      .trim()
      .min(
        2,
        "Full name must be at least 2 characters"
      )
      .max(
        100,
        "Full name cannot exceed 100 characters"
      ),

    email: z
      .string()
      .email(
        "Invalid email address"
      ),

    phone: z
      .string()
      .min(
        10,
        "Phone number is required"
      ),

    location: z
      .string()
      .min(
        2,
        "Location is required"
      ),

    linkedin: z
      .string()
      .url(
        "Invalid LinkedIn URL"
      )
      .optional()
      .or(z.literal("")),

    github: z
      .string()
      .url(
        "Invalid GitHub URL"
      )
      .optional()
      .or(z.literal("")),

    portfolio: z
      .string()
      .url(
        "Invalid portfolio URL"
      )
      .optional()
      .or(z.literal("")),

    summary: z
      .string()
      .min(
        20,
        "Professional summary is too short"
      )
      .max(
        1000,
        "Summary is too long"
      ),
  });

/* ==================================
   EXPERIENCE
================================== */

export const experienceSchema =
  z.object({
    company: z
      .string()
      .min(
        2,
        "Company name is required"
      ),

    position: z
      .string()
      .min(
        2,
        "Position is required"
      ),

    location: z
      .string()
      .optional(),

    startDate: z.string(),

    endDate: z.string().optional(),

    currentlyWorking:
      z.boolean().optional(),

    description: z
      .string()
      .min(
        10,
        "Description is required"
      ),
  });

/* ==================================
   EDUCATION
================================== */

export const educationSchema =
  z.object({
    institution: z
      .string()
      .min(
        2,
        "Institution is required"
      ),

    degree: z
      .string()
      .min(
        2,
        "Degree is required"
      ),

    fieldOfStudy: z
      .string()
      .min(
        2,
        "Field of study is required"
      ),

    startDate: z.string(),

    endDate: z.string(),

    grade: z
      .string()
      .optional(),

    description: z
      .string()
      .optional(),
  });

/* ==================================
   SKILLS
================================== */

export const skillsSchema =
  z.object({
    skills: z
      .array(
        z.string()
      )
      .min(
        1,
        "At least one skill is required"
      ),
  });

/* ==================================
   PROJECTS
================================== */

export const projectSchema =
  z.object({
    title: z
      .string()
      .min(
        2,
        "Project title is required"
      ),

    description: z
      .string()
      .min(
        20,
        "Project description is too short"
      ),

    technologies: z
      .array(
        z.string()
      )
      .min(
        1,
        "Add at least one technology"
      ),

    projectUrl: z
      .string()
      .url(
        "Invalid project URL"
      )
      .optional()
      .or(z.literal("")),

    githubUrl: z
      .string()
      .url(
        "Invalid GitHub URL"
      )
      .optional()
      .or(z.literal("")),
  });

/* ==================================
   CERTIFICATIONS
================================== */

export const certificationSchema =
  z.object({
    name: z
      .string()
      .min(
        2,
        "Certification name is required"
      ),

    issuer: z
      .string()
      .min(
        2,
        "Issuer is required"
      ),

    issueDate:
      z.string(),

    credentialId:
      z.string()
        .optional(),

    credentialUrl:
      z
        .string()
        .url(
          "Invalid credential URL"
        )
        .optional()
        .or(
          z.literal("")
        ),
  });

/* ==================================
   COMPLETE RESUME
================================== */

export const resumeSchema =
  z.object({
    personalInfo:
      personalInfoSchema,

    experience:
      z.array(
        experienceSchema
      ),

    education:
      z.array(
        educationSchema
      ),

    skills:
      z.array(
        z.string()
      ),

    projects:
      z
        .array(
          projectSchema
        )
        .optional(),

    certifications:
      z
        .array(
          certificationSchema
        )
        .optional(),
  });

/* ==================================
   EXPORT
================================== */

const resumeValidation = {
  personalInfoSchema,
  experienceSchema,
  educationSchema,
  skillsSchema,
  projectSchema,
  certificationSchema,
  resumeSchema,
};

export default resumeValidation;