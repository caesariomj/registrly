import { z } from "zod";

import { PRICING_TIER_VALUES } from "@/features/pricing/constants";

import { BUSINESS_TYPE_VALUES } from "./constants";

const FULL_NAME_REGEX = /^\p{L}[\p{L}\p{M}\s.'’-]*[\p{L}\p{M}.]$/u;

export const signUpSchema = z
  .object({
    businessType: z.enum(BUSINESS_TYPE_VALUES, {
      error: "Please select a valid business type: Cafe, Retail, or Studio",
    }),
    pricingTier: z.enum(PRICING_TIER_VALUES, {
      error:
        "Please select a valid pricing tier: Starter, Shop, Studio, or Free Trial",
    }),
    fullName: z
      .string({
        error: "Full name is required",
      })
      .transform((value) => value.trim().replace(/\s+/g, " "))
      .pipe(
        z
          .string()
          .min(2, {
            error: "Full name must be at least 2 characters",
          })
          .max(255, {
            error: "Full name must be 255 characters or fewer",
          })
          .regex(FULL_NAME_REGEX, {
            error: "Full name contains invalid characters",
          })
          .refine((value) => !/[.'’-]{2}/.test(value), {
            error: "Full name cannot contain consecutive punctuation",
          }),
      ),
    email: z
      .string({ error: "Email is required" })
      .trim()
      .min(1, { error: "Email cannot be empty" })
      .max(254, { error: "Email cannot exceed 254 characters" })
      .toLowerCase()
      .check(
        z.email({
          error: "Please enter a valid email address",
        }),
      ),
    password: z
      .string({ error: "Password is required" })
      .min(8, { error: "Password must be at least 8 characters long" })
      .max(128, { error: "Password must not exceed 128 characters" })
      .refine((value) => /[A-Z]/.test(value), {
        error: "Must contain at least one uppercase letter",
      })
      .refine((value) => /[a-z]/.test(value), {
        error: "Must contain at least one lowercase letter",
      })
      .refine((value) => /\d/.test(value), {
        error: "Must contain at least one number",
      })
      .refine((value) => /[^A-Za-z0-9]/.test(value), {
        error: "Must contain at least one special character",
      })
      .refine((value) => !/\s/.test(value), {
        error: "Password cannot contain spaces",
      }),
    confirmPassword: z
      .string({ error: "Please confirm your password" })
      .trim()
      .min(1, { error: "Please confirm your password" }),
    termsAndConditions: z.literal(true, {
      error: "You must accept the terms and conditions",
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Passwords do not match",
    path: ["confirmPassword"],
  });
