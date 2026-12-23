import { z } from "zod";

export const signInSchema = z.object({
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
    .min(1, { error: "Password is required" })
    .max(128, { error: "Password must not exceed 128 characters" }),
});
