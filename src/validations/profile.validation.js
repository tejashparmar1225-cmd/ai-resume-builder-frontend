// src/validations/profile.validation.js

import { z } from "zod";

/* ==================================
   SOCIAL LINKS
================================== */

const linkedInUrl = z
  .string()
  .url("Invalid LinkedIn URL")
  .optional()
  .or(z.literal(""));

const githubUrl = z
  .string()
  .url("Invalid GitHub URL")
  .optional()
  .or(z.literal(""));

const portfolioUrl = z
  .string()
  .url("Invalid Portfolio URL")
  .optional()
  .or(z.literal(""));

/* ==================================
   PROFILE INFORMATION
================================== */

export const profileSchema = z.object({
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
    .trim()
    .email("Invalid email address"),

  phone: z
    .string()
    .trim()
    .regex(
      /^[0-9]{10,15}$/,
      "Invalid phone number"
    ),

  bio: z
    .string()
    .max(
      500,
      "Bio cannot exceed 500 characters"
    )
    .optional()
    .or(z.literal("")),

  location: z
    .string()
    .max(
      100,
      "Location cannot exceed 100 characters"
    )
    .optional()
    .or(z.literal("")),

  jobTitle: z
    .string()
    .max(
      100,
      "Job title cannot exceed 100 characters"
    )
    .optional()
    .or(z.literal("")),

  linkedIn: linkedInUrl,

  github: githubUrl,

  portfolio: portfolioUrl,
});

/* ==================================
   AVATAR UPLOAD
================================== */

export const avatarSchema = z.object({
  avatar: z
    .any()
    .refine(
      (file) =>
        !file ||
        file?.size <=
          2 * 1024 * 1024,
      {
        message:
          "Avatar must be less than 2MB",
      }
    )
    .refine(
      (file) =>
        !file ||
        [
          "image/jpeg",
          "image/jpg",
          "image/png",
          "image/webp",
        ].includes(file?.type),
      {
        message:
          "Only JPG, PNG and WEBP images are allowed",
      }
    )
    .optional(),
});

/* ==================================
   ACCOUNT PREFERENCES
================================== */

export const preferencesSchema =
  z.object({
    theme: z.enum([
      "light",
      "dark",
      "system",
    ]),

    emailNotifications:
      z.boolean(),

    pushNotifications:
      z.boolean(),

    marketingEmails:
      z.boolean(),

    jobAlerts:
      z.boolean(),
  });

/* ==================================
   SOCIAL LINKS ONLY
================================== */

export const socialLinksSchema =
  z.object({
    linkedIn:
      linkedInUrl,

    github:
      githubUrl,

    portfolio:
      portfolioUrl,
  });

/* ==================================
   PROFILE UPDATE PAYLOAD
================================== */

export const profileUpdateSchema =
  z.object({
    profile:
      profileSchema,

    preferences:
      preferencesSchema
        .optional(),
  });

/* ==================================
   EXPORTS
================================== */

const profileValidation = {
  profileSchema,
  avatarSchema,
  preferencesSchema,
  socialLinksSchema,
  profileUpdateSchema,
};

export default profileValidation;