"use server";

import { redirect } from "next/navigation";

import { isAPIError } from "better-auth/api";
import z from "zod";

import { auth } from "@/lib/auth";

import { signUpSchema } from "./schema";

export type FormState = {
  message?: string;
  errors?: {
    businessType?: string[];
    pricingTier?: string[];
    fullName?: string[];
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
    termsAndConditions?: string[];
  };
  values?: {
    fullName?: string;
    email?: string;
  };
};

export async function signUp(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const fullNameEntry = formData.get("fullName");
  const emailEntry = formData.get("email");

  const data = {
    businessType: formData.get("businessType"),
    pricingTier: formData.get("pricingTier"),
    fullName: fullNameEntry,
    email: emailEntry,
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    termsAndConditions: formData.get("termsAndConditions") === "on",
  };

  const values = {
    fullName: typeof fullNameEntry === "string" ? fullNameEntry : "",
    email: typeof emailEntry === "string" ? emailEntry : "",
  };

  const validated = signUpSchema.safeParse(data);

  if (!validated.success) {
    const { fieldErrors } = z.flattenError(validated.error);

    return {
      errors: fieldErrors,
      values,
    };
  }

  const { fullName, email, password } = validated.data;

  try {
    await auth.api.signUpEmail({
      body: {
        name: fullName,
        email,
        password,
      },
    });
  } catch (error) {
    if (isAPIError(error)) {
      console.error("Sign-up API error:", error);

      return {
        message: "Unable to create your account. Please try again.",
        values,
      };
    }

    console.error("Unexpected sign-up error:", error);

    return {
      message: "Something went wrong. Please try again later.",
      values,
    };
  }

  redirect("/dashboard");
}
