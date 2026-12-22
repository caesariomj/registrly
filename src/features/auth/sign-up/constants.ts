import type { BusinessTypeChoice, PricingTierChoice } from "./types";

export const BUSINESS_TYPE_VALUES = ["cafe", "retail", "studio"] as const;
export type BusinessType = (typeof BUSINESS_TYPE_VALUES)[number];

export const BUSINESS_TYPES: Record<BusinessType, BusinessTypeChoice> = {
  cafe: {
    title: "Café",
    description: "Flat whites, oat milk, a line out the door.",
    features: [
      "Modifiers up front",
      "Sold-out in one tap",
      "Tips split by hours",
    ],
    pricingCoverage: "one counter and everything you've seen",
    styles: {
      card: "bg-background",
      text: "text-foreground",
      rule: "border-foreground",
      radio: "bg-background border-foreground",
    },
  },
  retail: {
    title: "Retail",
    description: "Shelves, stock counts and a till that keeps up.",
    features: [
      "Inventory, always current",
      "Receipts by text or print",
      "Reports at close",
    ],
    pricingCoverage: "one till and everything you've seen",
    styles: {
      card: "bg-foreground",
      text: "text-background",
      rule: "border-background",
      radio: "bg-foreground border-background data-checked:border-foreground",
    },
  },
  studio: {
    title: "Studio",
    description: "Walk-ins, regulars and more than one location.",
    features: [
      "Several locations, one report",
      "Tips & shifts",
      "Keeps selling offline",
    ],
    pricingCoverage: "every location and everything you've seen",
    styles: {
      card: "bg-secondary",
      text: "text-background",
      rule: "border-background",
      radio: "bg-secondary border-background data-checked:border-foreground",
    },
  },
};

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
    price: "$5",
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
    price: "$10",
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
    price: "$20",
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
