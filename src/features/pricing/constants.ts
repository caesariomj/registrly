import type { BusinessType } from "@/features/auth/sign-up/constants";

import type { PricingTierChoice } from "./types";

export const PRICING_TIER_VALUES = [
  "starter",
  "shop",
  "studio",
  "free-trial",
] as const;

export type PricingTier = (typeof PRICING_TIER_VALUES)[number];

export const PRICING_TIERS: Record<PricingTier, PricingTierChoice> = {
  starter: {
    title: "Starter",
    description: "One counter. Everything you saw.",
    priceCents: 500,
    features: [
      "Inventory, always current",
      "Tips & shifts",
      "Offline mode",
      "One-page report at close",
    ],
    styles: {
      card: "bg-transparent border-t-2 border-dashed border-background",
      radio: "bg-transparent border-background",
      text: "text-background",
      title: "text-background",
    },
  },
  shop: {
    title: "Shop",
    description: "More registers, more staff.",
    priceCents: 1000,
    features: [
      "Inventory, always current",
      "Tips & shifts",
      "Offline mode",
      "One-page report at close",
    ],
    styles: {
      card: "bg-transparent border-t-2 border-dashed border-background",
      radio: "bg-transparent border-background",
      text: "text-background",
      title: "text-background",
    },
  },
  studio: {
    title: "Studio",
    description: "Several locations, one report.",
    priceCents: 2000,
    features: [
      "Inventory, always current",
      "Tips & shifts",
      "Offline mode",
      "One-page report at close",
    ],
    styles: {
      card: "bg-transparent border-t-2 border-dashed border-background",
      radio: "bg-transparent border-background",
      text: "text-background",
      title: "text-background",
    },
  },
  "free-trial": {
    title: "Free trial",
    description: "14 days. No card required.",
    features: [
      "Inventory, always current",
      "Tips & shifts",
      "Offline mode",
      "One-page report at close",
    ],
    styles: {
      card: "bg-accent hover:bg-accent/80",
      radio: "bg-transparent border-foreground",
      text: "text-accent-foreground",
      title: "text-accent-foreground",
    },
  },
};

export const RECOMMENDED_PRICING_TIER: Record<
  BusinessType,
  Exclude<PricingTier, "free-trial">
> = {
  cafe: "starter",
  retail: "shop",
  studio: "studio",
};
