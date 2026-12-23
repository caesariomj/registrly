import type { BusinessTypeChoice } from "./types";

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
