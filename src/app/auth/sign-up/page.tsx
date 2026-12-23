import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthFooter } from "@/components/layout/auth/footer";
import { AuthNavbar } from "@/components/layout/auth/navbar";
import { Wizard } from "@/features/auth/sign-up/components/wizard";
import {
  BUSINESS_TYPE_VALUES,
  type BusinessType,
} from "@/features/auth/sign-up/constants";
import type { SignUpStep } from "@/features/auth/sign-up/types";
import {
  PRICING_TIER_VALUES,
  type PricingTier,
} from "@/features/pricing/constants";
import { cn } from "@/lib/utils";

function firstValue(value?: string | string[]): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

function isBusinessType(value: unknown): value is BusinessType {
  return (
    typeof value === "string" &&
    BUSINESS_TYPE_VALUES.some((option) => option === value)
  );
}

function isPricingTier(value: unknown): value is PricingTier {
  return (
    typeof value === "string" &&
    PRICING_TIER_VALUES.some((option) => option === value)
  );
}

const STEPS: Record<
  SignUpStep,
  {
    title: string;
    description: string;
    bg: string;
    text: string;
    textHover: string;
  }
> = {
  1: {
    title: "Your Business",
    description:
      "Create your Registrly account. Select your business type to tailor your POS setup and start managing sales in minutes.",
    bg: "bg-primary",
    text: "text-primary-foreground",
    textHover:
      "group-hover:text-primary-foreground/70 group-focus-visible:text-primary-foreground/70",
  },
  2: {
    title: "Pricing Plan",
    description:
      "Choose the right Registrly POS pricing plan for your business. Compare features, select your tier, and finish setting up your account.",
    bg: "bg-secondary",
    text: "text-secondary-foreground",
    textHover:
      "group-hover:text-secondary-foreground/80 group-focus-visible:text-secondary-foreground/80",
  },
  3: {
    title: "Account Details",
    description:
      "Complete your Registrly POS registration. Enter your account details or sign up with Google to launch your POS dashboard.",
    bg: "bg-background",
    text: "text-foreground",
    textHover:
      "group-hover:text-foreground/80 group-focus-visible:text-foreground/80",
  },
};

function getCurrentStep(step?: string | string[]): SignUpStep {
  const value = firstValue(step);

  if (value === "2") return 2;
  if (value === "3") return 3;

  return 1;
}

export async function generateMetadata({
  searchParams,
}: SignUpPageProps): Promise<Metadata> {
  const { step } = await searchParams;

  const { title, description } = STEPS[getCurrentStep(step)];

  return {
    title,
    description,
    robots: {
      index: false,
      follow: false,
    },
  };
}

type SignUpPageProps = {
  searchParams: Promise<{
    step?: string | string[];
    type?: string | string[];
    tier?: string | string[];
  }>;
};

export default async function SignUpPage({ searchParams }: SignUpPageProps) {
  const { step, type, tier } = await searchParams;

  const typeParam = firstValue(type);
  const tierParam = firstValue(tier);

  const businessType = isBusinessType(typeParam) ? typeParam : undefined;
  const pricingTier = isPricingTier(tierParam) ? tierParam : undefined;

  const currentStep = getCurrentStep(step);

  const stepConfig = STEPS[currentStep];

  if (currentStep >= 2 && !businessType) redirect("/auth/sign-up");

  if (currentStep >= 3 && !pricingTier) {
    const params = new URLSearchParams({ step: "2" });
    if (businessType) params.set("type", businessType);
    redirect(`/auth/sign-up?${params.toString()}`);
  }

  return (
    <>
      <AuthNavbar
        className={stepConfig.bg}
        cta={{
          href: "/auth/sign-in",
          label: "Sign In",
          prompt: "Already have an account?",
          variant: currentStep === 2 ? "outline-inverse" : "outline",
          promptClassName: stepConfig.text,
        }}
        logo={{
          className: cn(stepConfig.text, stepConfig.textHover),
          linkClassName: stepConfig.text,
        }}
      />

      <Wizard
        currentStep={currentStep}
        selectedBusinessType={businessType}
        selectedPricingTier={pricingTier}
        stepLabelClassName={stepConfig.text}
        className={stepConfig.bg}
      />

      <AuthFooter
        className="bg-foreground"
        textColor="text-background"
        zigzagColor={stepConfig.bg}
      />
    </>
  );
}
