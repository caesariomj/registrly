import { useState } from "react";
import Link from "next/link";

import { MoveLeft, MoveRight } from "lucide-react";

import { StickerBadge } from "@/components/sticker-badge";
import { FadeUpReveal } from "@/components/transitions/fade-up-reveal";
import { ReceiptReveal } from "@/components/transitions/receipt-reveal";
import { StampReveal } from "@/components/transitions/stamp-reveal";
import { TextHighlightReveal } from "@/components/transitions/text-highlight-reveal";
import { TextReveal } from "@/components/transitions/text-reveal";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  PRICING_TIER_VALUES,
  PRICING_TIERS,
  RECOMMENDED_PRICING_TIER,
  type PricingTier,
} from "@/features/pricing/constants";
import { helpHref } from "@/lib/app";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

import { BUSINESS_TYPES, type BusinessType } from "../constants";

const CARD_REVEAL_DURATION = 2;

type PricingTierStepProps = {
  businessType: BusinessType;
  defaultPricingTier?: PricingTier;
  onNext: (data: PricingTier) => void;
};

export function PricingTierStep({
  businessType,
  defaultPricingTier,
  onNext,
}: PricingTierStepProps) {
  const recommendedTier = RECOMMENDED_PRICING_TIER[businessType];

  const [pricingTier, setPricingTier] = useState<PricingTier>(
    defaultPricingTier ?? recommendedTier,
  );

  const selectedTier = PRICING_TIERS[pricingTier];

  const [hasInteracted, setHasInteracted] = useState(false);

  const handlePricingTierChange = (value: PricingTier) => {
    setHasInteracted(true);
    setPricingTier(value);
  };

  const handleContinue = () => onNext(pricingTier);

  return (
    <>
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-32 md:flex-row md:gap-16">
        <h1
          id="pricing-tier-heading"
          className="tracking-tightest text-background w-full max-w-full text-6xl leading-[0.95] font-extrabold md:max-w-2/3 md:text-9xl"
        >
          <TextReveal className="block">We&apos;d start</TextReveal>
          <TextReveal delay={0.25} className="block ps-[16vw]">
            you
            <TextHighlightReveal
              className="ms-6"
              highlightClassName="bg-accent"
              textClassName="text-foreground font-accent font-normal px-4 tracking-tighter"
              delay={0.5}
            >
              here.
            </TextHighlightReveal>
          </TextReveal>
        </h1>

        <p className="text-background mb-8 w-full text-base font-medium tracking-tighter md:w-1/3 md:text-lg">
          <TextReveal delay={0.5}>
            For your {BUSINESS_TYPES[businessType].title},{" "}
            {PRICING_TIERS[recommendedTier].title} covers{" "}
            {BUSINESS_TYPES[businessType].pricingCoverage}. Want more registers,
            or just a poke around first? Your call.
          </TextReveal>
        </p>
      </div>

      <RadioGroup<PricingTier>
        name="pricingTier"
        aria-labelledby="pricing-tier-heading"
        value={pricingTier}
        onValueChange={handlePricingTierChange}
        className="grid grid-cols-1 gap-4 md:grid-cols-2"
      >
        <div className="relative w-full">
          <ReceiptReveal
            duration={CARD_REVEAL_DURATION}
            className="block overflow-visible p-0"
          >
            <FieldLabel className="has-data-checked:border-accent relative border-transparent p-2 has-data-checked:bg-transparent has-[>[data-slot=field]]:border-3 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-transparent">
              <Field
                orientation="horizontal"
                className="bg-background min-h-96 md:min-h-144"
              >
                <FieldContent>
                  <FieldTitle className="font-heading mb-2 pt-24 text-5xl leading-none font-black tracking-tighter normal-case md:mb-4 md:pt-32 md:text-7xl">
                    {selectedTier.title}
                  </FieldTitle>
                  <FieldDescription
                    className={cn(
                      "font-accent text-xl tracking-tight normal-case md:text-2xl",
                      selectedTier.priceCents !== undefined
                        ? "mb-2"
                        : "mb-4 md:mb-8",
                    )}
                  >
                    {selectedTier.description}
                  </FieldDescription>
                  {selectedTier.priceCents !== undefined && (
                    <FieldDescription className="text-secondary mb-4 text-base font-medium tracking-tight md:mb-8 md:text-lg">
                      {`[${formatCurrency(selectedTier.priceCents)}/MO]`}
                    </FieldDescription>
                  )}
                  <ul>
                    {selectedTier.features.map((feature) => (
                      <li
                        key={feature}
                        className="border-t-2 border-dashed py-2"
                      >
                        <FieldDescription className="font-utility text-xs tracking-tight uppercase md:text-sm">
                          {feature}
                        </FieldDescription>
                      </li>
                    ))}
                  </ul>
                </FieldContent>
                {recommendedTier === pricingTier && (
                  <span className="text-foreground/50 absolute top-6 left-6 text-xs tracking-tight">
                    Recommended for your {BUSINESS_TYPES[businessType].title}
                  </span>
                )}

                <RadioGroupItem
                  id={pricingTier}
                  value={pricingTier}
                  className="border-foreground size-6 border-2"
                />
              </Field>
            </FieldLabel>
          </ReceiptReveal>

          <StampReveal
            delay={CARD_REVEAL_DURATION}
            className="pointer-events-none absolute -top-6 -right-4 z-10 md:-top-8 md:-right-6"
          >
            <StickerBadge className="-rotate-8 uppercase">
              {recommendedTier === pricingTier ? "Our Pick" : "Picked"}
            </StickerBadge>
          </StampReveal>
        </div>

        <div className="self-center">
          {PRICING_TIER_VALUES.filter((value) => pricingTier !== value).map(
            (value) => {
              const option = PRICING_TIERS[value];

              return (
                <FadeUpReveal key={value} enabled={!hasInteracted}>
                  <FieldLabel className="relative cursor-pointer border-transparent">
                    <Field
                      orientation="horizontal"
                      className={option.styles.card}
                    >
                      <FieldContent>
                        <FieldTitle
                          className={cn(
                            "font-heading mb-2 text-4xl leading-none font-black tracking-tighter normal-case md:mb-4 md:text-6xl",
                            option.styles.title,
                          )}
                        >
                          {option.title}
                        </FieldTitle>
                        <FieldDescription
                          className={cn(
                            "font-accent max-w-40 text-xl tracking-tight normal-case md:max-w-full md:text-2xl",
                            option.styles.text,
                          )}
                        >
                          {option.description}
                        </FieldDescription>
                        {option.priceCents !== undefined && (
                          <FieldDescription className="text-accent absolute top-1/2 right-3.5 -translate-y-1/2 text-sm font-medium tracking-tight md:text-base">
                            {`${formatCurrency(option.priceCents)}/MO`}
                          </FieldDescription>
                        )}
                      </FieldContent>
                      <RadioGroupItem
                        id={value}
                        value={value}
                        className={cn("size-6 border-2", option.styles.radio)}
                      />
                    </Field>
                  </FieldLabel>
                </FadeUpReveal>
              );
            },
          )}
        </div>
      </RadioGroup>

      <div className="flex flex-col items-center justify-between gap-8 py-8 md:flex-row md:gap-16 md:py-16">
        <FadeUpReveal delay={0.25} revealOnScroll>
          <Link
            href={`/auth/sign-up?type=${businessType}`}
            className="text-background hover:text-background/80 focus-visible:text-background/80 inline-flex items-center gap-4 font-bold tracking-tight transition-colors duration-200 ease-out focus-visible:outline-none"
          >
            <MoveLeft />
            Back to Step 1
          </Link>
        </FadeUpReveal>

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:gap-16">
          <FadeUpReveal delay={0.5} revealOnScroll>
            <p className="text-background font-medium tracking-tight">
              Need a hand?
              <Link
                href={helpHref}
                className="hover:text-background/80 focus-visible:text-background/80 ms-1 font-bold underline transition-colors duration-200 ease-out focus-visible:outline-none"
              >
                We&apos;re here to help.
              </Link>
            </p>
          </FadeUpReveal>

          <FadeUpReveal delay={0.75} revealOnScroll>
            <span
              data-magnetic-button
              data-magnetic-strength="20"
              className="inline-flex"
            >
              <Button
                type="button"
                onClick={handleContinue}
                variant="accent"
                size="5xl"
                className="hover:[&_svg]:text-accent active:[&_svg]:text-accent w-full cursor-pointer justify-between text-lg! font-bold tracking-tight md:w-96 md:text-xl!"
                data-magnetic-content
              >
                Continue <MoveRight className="text-foreground size-5" />
              </Button>
            </span>
          </FadeUpReveal>
        </div>
      </div>
    </>
  );
}
