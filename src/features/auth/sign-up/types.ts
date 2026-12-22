import type { BusinessType, PricingTier } from "./constants";

export type BusinessTypeChoice = {
  title: string;
  description: string;
  features: readonly string[];
  pricingCoverage: string;
  styles: { card: string; text: string; rule: string; radio: string };
};

export type PricingTierChoice = {
  title: string;
  description: string;
  price?: string;
  features: readonly string[];
  styles: { card: string; radio: string; text: string; title: string };
};

export type SignUpDraft = {
  businessType: BusinessType;
  pricingTier: PricingTier;
};

export type SignUpStep = 1 | 2 | 3;
