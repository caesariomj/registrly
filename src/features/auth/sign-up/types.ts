import { type PricingTier } from "@/features/pricing/constants";

import type { BusinessType } from "./constants";

export type BusinessTypeChoice = {
  title: string;
  description: string;
  features: readonly string[];
  pricingCoverage: string;
  styles: { card: string; text: string; rule: string; radio: string };
};

export type SignUpDraft = {
  businessType: BusinessType;
  pricingTier: PricingTier;
};

export type SignUpStep = 1 | 2 | 3;
