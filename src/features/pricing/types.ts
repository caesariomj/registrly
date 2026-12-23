export type PricingTierChoice = {
  title: string;
  description: string;
  priceCents?: number;
  features: readonly string[];
  styles: { card: string; radio: string; text: string; title: string };
};
