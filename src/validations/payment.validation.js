// src/validations/payment.validation.js

import { z } from "zod";

/* ==================================
   PLAN SELECTION
================================== */

export const planSelectionSchema = z.object({
  planId: z
    .string()
    .min(1, "Please select a plan"),

  billingCycle: z
    .enum(["monthly", "yearly"])
    .default("monthly"),
});

/* ==================================
   RAZORPAY CHECKOUT ORDER
================================== */

export const razorpayCheckoutSchema = z.object({
  planId: z
    .string()
    .min(1, "Plan is required"),

  billingCycle: z
    .enum(["monthly", "yearly"])
    .default("monthly"),
});

/* ==================================
   RAZORPAY PAYMENT VERIFY
================================== */

export const razorpayVerifySchema = z.object({
  planId: z
    .string()
    .min(1, "Plan is required")
    .optional(),

  billingCycle: z
    .enum(["monthly", "yearly"])
    .optional(),

  razorpay_order_id: z
    .string()
    .min(1, "Razorpay order ID is required"),

  razorpay_payment_id: z
    .string()
    .min(1, "Razorpay payment ID is required"),

  razorpay_signature: z
    .string()
    .min(1, "Razorpay signature is required"),

  paymentMongoId: z
    .string()
    .optional(),
});

/* ==================================
   PAYMENT FILTERS
================================== */

export const paymentFilterSchema = z.object({
  status: z
    .enum([
      "all",
      "pending",
      "paid",
      "success",
      "failed",
      "cancelled",
      "refunded",
    ])
    .default("all"),

  plan: z
    .enum([
      "all",
      "free",
      "pro",
      "premium",
      "enterprise",
    ])
    .default("all"),

  billingCycle: z
    .enum([
      "all",
      "monthly",
      "yearly",
    ])
    .default("all"),

  startDate: z
    .string()
    .optional(),

  endDate: z
    .string()
    .optional(),
});

/* ==================================
   REFUND REQUEST
================================== */

export const refundRequestSchema = z.object({
  paymentId: z
    .string()
    .min(1, "Payment ID is required"),

  amount: z
    .number()
    .min(0, "Refund amount cannot be negative")
    .optional(),

  reason: z
    .string()
    .min(10, "Please provide a reason")
    .max(500, "Reason is too long"),
});

/* ==================================
   INVOICE REQUEST
================================== */

export const invoiceRequestSchema = z.object({
  invoiceId: z
    .string()
    .min(1, "Invoice ID is required"),
});

/* ==================================
   SUBSCRIPTION
================================== */

export const subscriptionSchema = z.object({
  planId: z
    .string()
    .min(1, "Plan is required"),

  billingCycle: z
    .enum(["monthly", "yearly"])
    .default("monthly"),
});

/* ==================================
   CANCEL SUBSCRIPTION
================================== */

export const cancelSubscriptionSchema = z.object({
  reason: z
    .string()
    .max(500, "Reason is too long")
    .optional()
    .default(""),

  cancelAtPeriodEnd: z
    .boolean()
    .optional()
    .default(true),
});

/* ==================================
   EXPORTS
================================== */

const paymentValidation = {
  planSelectionSchema,

  razorpayCheckoutSchema,
  razorpayVerifySchema,

  paymentFilterSchema,
  refundRequestSchema,
  invoiceRequestSchema,

  subscriptionSchema,
  cancelSubscriptionSchema,
};

export default paymentValidation;
