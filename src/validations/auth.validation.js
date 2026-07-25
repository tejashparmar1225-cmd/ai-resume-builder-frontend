// src/validations/auth.validation.js

import { z } from "zod";

/* ==================================
   COMMON RULES
================================== */

const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .email("Invalid email address");

const password = z
  .string()
  .min(
    8,
    "Password must be at least 8 characters"
  )
  .regex(
    /(?=.*[a-z])/,
    "Password must contain at least one lowercase letter"
  )
  .regex(
    /(?=.*[A-Z])/,
    "Password must contain at least one uppercase letter"
  )
  .regex(
    /(?=.*\d)/,
    "Password must contain at least one number"
  );

const fullName = z
  .string()
  .trim()
  .min(
    2,
    "Full name must be at least 2 characters"
  )
  .max(
    100,
    "Full name cannot exceed 100 characters"
  );

const phoneNumber = z
  .string()
  .trim()
  .regex(
    /^[0-9]{10,15}$/,
    "Invalid phone number"
  );

/* ==================================
   LOGIN
================================== */

export const loginSchema =
  z.object({
    email,
    password: z
      .string()
      .min(
        1,
        "Password is required"
      ),
  });

/* ==================================
   REGISTER
================================== */

export const registerSchema =
  z
    .object({
      fullName,

      email,

      phoneNumber,

      password,

      confirmPassword:
        z.string(),
    })
    .refine(
      (data) =>
        data.password ===
        data.confirmPassword,
      {
        message:
          "Passwords do not match",
        path: [
          "confirmPassword",
        ],
      }
    );

/* ==================================
   FORGOT PASSWORD
================================== */

export const forgotPasswordSchema =
  z.object({
    email,
  });

/* ==================================
   RESET PASSWORD
================================== */

export const resetPasswordSchema =
  z
    .object({
      email,

      code: z
        .string()
        .trim()
        .regex(
          /^[0-9]{4}$/,
          "Reset code must be 4 digits"
        ),

      password,

      confirmPassword:
        z.string(),
    })
    .refine(
      (data) =>
        data.password ===
        data.confirmPassword,
      {
        message:
          "Passwords do not match",
        path: [
          "confirmPassword",
        ],
      }
    );

    
/* ==================================
   CHANGE PASSWORD
================================== */

export const changePasswordSchema =
  z
    .object({
      currentPassword:
        z
          .string()
          .min(
            1,
            "Current password is required"
          ),

      newPassword:
        password,

      confirmPassword:
        z.string(),
    })
    .refine(
      (data) =>
        data.newPassword ===
        data.confirmPassword,
      {
        message:
          "Passwords do not match",
        path: [
          "confirmPassword",
        ],
      }
    );

/* ==================================
   UPDATE EMAIL
================================== */

export const updateEmailSchema =
  z.object({
    email,
  });


/* ==================================
   VERIFY EMAIL CODE
================================== */

export const verifyEmailSchema =
  z.object({
    email,

    code: z
      .string()
      .trim()
      .regex(
        /^[0-9]{4}$/,
        "Verification code must be 4 digits"
      ),
  });

/* ==================================
   RESEND VERIFICATION CODE
================================== */

export const resendVerificationCodeSchema =
  z.object({
    email,
  });



/* ==================================
   EXPORT ALL
================================== */

const authValidation = {
  loginSchema,
  registerSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
  updateEmailSchema,
  verifyEmailSchema,
  resendVerificationCodeSchema,
};

export default authValidation;