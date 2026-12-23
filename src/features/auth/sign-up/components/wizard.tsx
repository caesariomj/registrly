"use client";

import { type ComponentProps } from "react";
import { usePathname, useRouter } from "next/navigation";

import { FadeUpReveal } from "@/components/transitions/fade-up-reveal";
import { type PricingTier } from "@/features/pricing/constants";
import { cn } from "@/lib/utils";

import { type BusinessType } from "../constants";
import type { SignUpStep } from "../types";
import { AccountDetailsStep } from "./account-details-step";
import { BusinessTypeStep } from "./business-type-step";
import { PricingTierStep } from "./pricing-tier-step";
import { ProgressBar } from "./progress-bar";

type WizardProps = Omit<ComponentProps<"main">, "children"> & {
  currentStep: SignUpStep;
  selectedBusinessType?: BusinessType;
  selectedPricingTier?: PricingTier;
  stepLabelClassName?: string;
};

export function Wizard({
  className,
  currentStep,
  selectedBusinessType,
  selectedPricingTier,
  stepLabelClassName,
  ...props
}: WizardProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleBusinessTypeStep = (businessType: BusinessType) => {
    handleRedirect(2, businessType);
  };

  const handlePricingTierStep = (pricingTier: PricingTier) => {
    handleRedirect(3, selectedBusinessType, pricingTier);
  };

  const handleRedirect = (
    step: SignUpStep,
    type?: BusinessType,
    tier?: PricingTier,
  ) => {
    if (step === 1) {
      router.push(pathname);
      return;
    }

    const params = new URLSearchParams({
      step: step.toString(),
      ...(type && { type }),
      ...(tier && { tier }),
    });

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <main className={cn("flex-1", className)} {...props}>
      <section className="px-5 md:px-32">
        <FadeUpReveal className="mb-8 grid h-fit grid-cols-1 items-center gap-4 md:mb-32 md:grid-cols-[6rem_1fr] md:gap-8">
          <p
            className={cn(
              "font-utility text-sm whitespace-nowrap uppercase",
              stepLabelClassName,
            )}
          >
            Step {currentStep} of 3
          </p>

          <ProgressBar currentStep={currentStep} className="hidden md:block" />
        </FadeUpReveal>

        {currentStep === 1 && (
          <BusinessTypeStep
            defaultBusinessType={selectedBusinessType}
            onNext={handleBusinessTypeStep}
          />
        )}

        {currentStep === 2 && selectedBusinessType && (
          <PricingTierStep
            businessType={selectedBusinessType}
            defaultPricingTier={selectedPricingTier}
            onNext={handlePricingTierStep}
          />
        )}

        {currentStep === 3 && selectedBusinessType && selectedPricingTier && (
          <AccountDetailsStep
            selectedBusinessType={selectedBusinessType}
            selectedPricingTier={selectedPricingTier}
          />
        )}
      </section>
    </main>
  );
}
