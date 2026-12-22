import { useState } from "react";
import Link from "next/link";

import { ExclamationMark, MoveLeft, MoveRight } from "lucide-react";

import { StickerBadge } from "@/components/sticker-badge";
import { FadeUpReveal } from "@/components/transitions/fade-up-reveal";
import { ReceiptReveal } from "@/components/transitions/receipt-reveal";
import { StampReveal } from "@/components/transitions/stamp-reveal";
import { TextHighlightReveal } from "@/components/transitions/text-highlight-reveal";
import { TextReveal } from "@/components/transitions/text-reveal";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { helpHref } from "@/lib/app";
import { cn } from "@/lib/utils";

import {
  BUSINESS_TYPE_VALUES,
  BUSINESS_TYPES,
  type BusinessType,
} from "../constants";

const CARD_REVEAL_DURATION = 2;

const CARD_OFFSETS: Record<BusinessType, string> = {
  cafe: "xl:mt-16",
  retail: "",
  studio: "xl:mt-32",
};

type BusinessTypeStepProps = {
  defaultBusinessType?: BusinessType;
  onNext: (data: BusinessType) => void;
};

export function BusinessTypeStep({
  defaultBusinessType,
  onNext,
}: BusinessTypeStepProps) {
  const [businessType, setBusinessType] = useState<BusinessType | null>(
    defaultBusinessType ?? null,
  );
  const [hasInteracted, setHasInteracted] = useState(false);
  const [selectionError, setSelectionError] = useState(false);

  const handleBusinessTypeChange = (value: BusinessType | null) => {
    if (value === null) return;

    setHasInteracted(true);
    setBusinessType(value);
    setSelectionError(false);
  };

  const shouldWaitForReveal = !hasInteracted;

  const handleContinue = () => {
    if (!businessType || !BUSINESS_TYPE_VALUES.includes(businessType)) {
      setSelectionError(true);

      return;
    }

    onNext(businessType);
  };

  return (
    <>
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-32 md:flex-row md:gap-16">
        <h1
          id="business-type-heading"
          className="tracking-tightest text-foreground w-full max-w-full text-6xl leading-[0.95] font-extrabold md:max-w-2/3 md:text-9xl"
        >
          <TextReveal className="block">What do</TextReveal>
          <TextReveal delay={0.25} className="block ps-[16vw]">
            you
            <TextHighlightReveal
              className="ms-6"
              highlightClassName="bg-accent"
              textClassName="text-foreground font-accent font-normal px-4 tracking-tighter"
              delay={0.5}
            >
              run?
            </TextHighlightReveal>
          </TextReveal>
        </h1>

        <p className="text-foreground w-full max-w-full text-base font-medium tracking-tighter md:max-w-1/3 md:text-lg">
          <TextReveal delay={0.5}>
            Pick the closest fit and we&apos;ll set up your counter to match.
            Not sure? Choose any. You can change it later.
          </TextReveal>
        </p>
      </div>

      <RadioGroup<BusinessType | null>
        name="businessType"
        aria-labelledby="business-type-heading"
        value={businessType}
        onValueChange={handleBusinessTypeChange}
        className="grid-cols-1 items-start justify-items-center gap-10 xl:grid-cols-3 xl:gap-4"
      >
        {BUSINESS_TYPE_VALUES.map((value) => {
          const option = BUSINESS_TYPES[value];

          return (
            <div
              key={value}
              className={cn("relative w-fit", CARD_OFFSETS[value])}
            >
              <ReceiptReveal
                duration={CARD_REVEAL_DURATION}
                className="block overflow-visible p-0"
              >
                <FieldLabel
                  htmlFor={value}
                  className="group after:border-foreground relative min-h-96 cursor-pointer border-transparent p-2 transition-[width] after:absolute after:inset-0 after:rounded-[inherit] after:border-3 after:opacity-0 after:transition-opacity after:duration-200 after:ease-out hover:bg-transparent has-data-checked:bg-transparent has-data-checked:after:opacity-100 has-[>[data-slot=field]]:w-96 has-[>[data-slot=field]]:max-w-full has-[>[data-slot=field]]:border-3 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-transparent has-[>[data-slot=field]]:has-focus-visible:scale-105 has-[>[data-slot=field]]:has-data-checked:w-lg md:min-h-144"
                >
                  <Field
                    orientation="horizontal"
                    className={cn("flex-1", option.styles.card)}
                  >
                    <FieldContent className="min-w-0 justify-end self-stretch">
                      <FieldTitle
                        className={cn(
                          "font-heading mb-2 max-w-full text-5xl leading-none font-black tracking-tighter wrap-anywhere normal-case transition-transform duration-200 ease-out group-hover:translate-x-4 md:mb-4 md:text-6xl",
                          option.styles.text,
                        )}
                      >
                        {option.title}
                      </FieldTitle>
                      <FieldDescription
                        className={cn(
                          "font-accent mb-4 text-xl tracking-tight normal-case md:mb-8 md:text-2xl",
                          option.styles.text,
                        )}
                      >
                        {option.description}
                      </FieldDescription>
                      <ul>
                        {option.features.map((feature) => (
                          <li
                            key={feature}
                            className={cn(
                              "border-t-2 border-dashed py-2",
                              option.styles.rule,
                            )}
                          >
                            <FieldDescription
                              className={cn(
                                "font-utility text-xs tracking-tight uppercase md:text-sm",
                                option.styles.text,
                              )}
                            >
                              {feature}
                            </FieldDescription>
                          </li>
                        ))}
                      </ul>
                    </FieldContent>
                    <RadioGroupItem
                      id={value}
                      value={value}
                      className={cn("size-6 border-2", option.styles.radio)}
                    />
                  </Field>
                </FieldLabel>
              </ReceiptReveal>
              {businessType === value && (
                <StampReveal
                  revealOnScroll={!shouldWaitForReveal}
                  delay={shouldWaitForReveal ? CARD_REVEAL_DURATION : 0}
                  className="pointer-events-none absolute -top-6 -right-4 z-10 md:-top-8 md:-right-6"
                >
                  <StickerBadge className="-rotate-8 uppercase">
                    Picked
                  </StickerBadge>
                </StampReveal>
              )}
            </div>
          );
        })}
      </RadioGroup>

      {selectionError && (
        <div className="pt-4 md:pt-16">
          <Alert className="bg-foreground ms-auto flex w-fit flex-row items-start gap-4">
            <div className="bg-primary flex size-7 items-center justify-center p-1">
              <ExclamationMark className="text-foreground size-4 shrink-0" />
            </div>
            <div className="flex flex-col items-start">
              <AlertTitle className="text-background">
                Pick one to keep going.
              </AlertTitle>
              <AlertDescription className="text-background/80">
                Choose what you run so we can set up the right menu and reports.
              </AlertDescription>
            </div>
          </Alert>
        </div>
      )}

      <div className="flex flex-col items-center justify-between gap-8 py-8 md:flex-row md:gap-16 md:py-16">
        <FadeUpReveal delay={0.25} revealOnScroll>
          <Link
            href="/"
            className="text-foreground hover:text-background focus-visible:text-background inline-flex items-center gap-4 text-sm font-bold tracking-tight transition-colors duration-200 ease-out focus-visible:outline-none"
          >
            <MoveLeft />
            Back to Homepage
          </Link>
        </FadeUpReveal>
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row md:gap-16">
          <FadeUpReveal delay={0.5} revealOnScroll>
            <p className="text-foreground text-sm font-medium tracking-tight">
              Not sure which fits?
              <Link
                href={helpHref}
                className="hover:text-background focus-visible:text-background ms-1 font-bold underline transition-colors duration-200 ease-out focus-visible:outline-none"
              >
                Learn about business types.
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
                variant="inverse"
                size="5xl"
                className="hover:[&_svg]:text-foreground active:[&_svg]:text-foreground w-full cursor-pointer justify-between text-lg! font-bold tracking-tight md:w-96 md:text-xl!"
                data-magnetic-content
              >
                Continue <MoveRight className="text-accent size-5" />
              </Button>
            </span>
          </FadeUpReveal>
        </div>
      </div>
    </>
  );
}
