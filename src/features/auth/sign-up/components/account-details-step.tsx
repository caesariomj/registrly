import { useActionState } from "react";
import Link from "next/link";

import { ExclamationMark, MoveLeft, MoveRight } from "lucide-react";

import { PasswordInput } from "@/components/password-input";
import { Receipt } from "@/components/receipt";
import { FadeUpReveal } from "@/components/transitions/fade-up-reveal";
import { ImageReveal } from "@/components/transitions/image-reveal";
import { ReceiptReveal } from "@/components/transitions/receipt-reveal";
import { TextHighlightReveal } from "@/components/transitions/text-highlight-reveal";
import { TextReveal } from "@/components/transitions/text-reveal";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import { PRICING_TIERS, type PricingTier } from "@/features/pricing/constants";
import { appName, privacyPolicyHref, termsOfServiceHref } from "@/lib/app";
import { formatCurrency } from "@/lib/format";
import { cn } from "@/lib/utils";

import { GoogleSignInButton } from "../../components/google-sign-in-button";
import { signUp, type FormState } from "../action";
import { BUSINESS_TYPES, type BusinessType } from "../constants";

const initialState: FormState = {
  message: "",
  errors: {},
};

type AccountDetailsStepProps = {
  selectedBusinessType: BusinessType;
  selectedPricingTier: PricingTier;
};

export function AccountDetailsStep({
  selectedBusinessType,
  selectedPricingTier,
}: AccountDetailsStepProps) {
  const [state, formAction, isPending] = useActionState(signUp, initialState);

  return (
    <>
      <div className="mb-12 flex flex-col items-start justify-between gap-6 md:mb-32 md:flex-row md:gap-16">
        <h1 className="tracking-tightest text-foreground w-full max-w-full text-6xl leading-[0.95] font-extrabold md:max-w-2/3 md:text-9xl">
          <TextReveal className="block">Set up</TextReveal>
          <TextReveal delay={0.25} className="block ps-[10vw]">
            your
            <TextHighlightReveal
              className="ms-6"
              highlightClassName="bg-accent"
              textClassName="text-foreground font-accent font-normal px-4 tracking-tighter"
              delay={0.5}
            >
              counter.
            </TextHighlightReveal>
          </TextReveal>
        </h1>

        <p className="text-foreground w-full text-base font-medium tracking-tighter md:w-1/3 md:text-lg">
          <TextReveal delay={0.5}>
            Last bit. Pop in your details and you&apos;re ringing up orders.
          </TextReveal>
        </p>
      </div>

      <div className="mb-12 flex flex-col-reverse gap-12 md:mb-32 md:flex-row md:justify-between md:gap-32">
        <div className="sticky top-36 w-full self-start">
          <ImageReveal
            src="/images/counter.webp"
            alt="A customer at a retail counter while a staff member demonstrates a touchscreen point-of-sale system."
            quality={75}
            containerClassName="text-foreground border-foreground aspect-4/3 border border-dashed"
            revealOnScroll
          />

          <ReceiptReveal>
            <Receipt className="ms-0 -mt-4 grid w-full grid-rows-2 gap-1 md:ms-auto md:w-96">
              <div className="flex items-center justify-between">
                <p className="font-utility text-foreground text-xs font-medium tracking-tight uppercase md:text-sm">
                  Business
                </p>
                <p className="font-utility text-foreground text-xs font-medium tracking-tight uppercase md:text-sm">
                  {BUSINESS_TYPES[selectedBusinessType].title}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <p className="font-utility text-foreground text-xs font-medium tracking-tight uppercase md:text-sm">
                  Plan
                </p>
                <p className="font-utility text-foreground text-xs font-medium tracking-tight uppercase md:text-sm">
                  {PRICING_TIERS[selectedPricingTier].title}
                </p>
              </div>

              <div className="flex items-center justify-between">
                <p className="font-utility text-foreground text-xs font-medium tracking-tight uppercase md:text-sm">
                  14-Day Trial
                </p>
                <p className="font-utility text-foreground text-xs font-medium tracking-tight uppercase md:text-sm">
                  {formatCurrency(0)}
                </p>
              </div>

              <Separator className="border-t-foreground row-span-2 my-2 h-0 border-t border-dashed bg-transparent" />

              <div className="flex items-center justify-between">
                <p className="font-utility text-foreground text-base font-medium tracking-tight uppercase md:text-lg">
                  Total Today
                </p>
                <p className="font-utility text-foreground text-base font-medium tracking-tight uppercase md:text-lg">
                  {formatCurrency(0)}
                </p>
              </div>
            </Receipt>
          </ReceiptReveal>
        </div>

        <FadeUpReveal delay={1.1} className="w-full">
          <span
            data-magnetic-button
            data-magnetic-strength="20"
            className="flex"
          >
            <GoogleSignInButton data-magnetic-content />
          </span>

          <div className="my-4 flex flex-row items-center gap-x-4 md:my-8">
            <div className="border-foreground w-full border-t border-dashed"></div>
            <span className="font-utility text-foreground flex-1 flex-nowrap text-sm tracking-tight text-nowrap uppercase">
              Or with email
            </span>
            <div className="border-foreground w-full border-t border-dashed"></div>
          </div>

          {state.message && (
            <div className="mb-4 md:mb-8">
              <Alert className="bg-foreground flex flex-row items-start gap-4">
                <div className="bg-primary flex size-7 items-center justify-center p-1">
                  <ExclamationMark className="text-foreground size-4 shrink-0" />
                </div>
                <div className="flex flex-col items-start">
                  <AlertTitle className="text-background">
                    Sign up failed.
                  </AlertTitle>
                  <AlertDescription className="text-background/80">
                    {state.message}
                  </AlertDescription>
                </div>
              </Alert>
            </div>
          )}

          <form action={formAction} className="w-full">
            <input
              type="hidden"
              name="businessType"
              value={selectedBusinessType}
            />

            <input
              type="hidden"
              name="pricingTier"
              value={selectedPricingTier}
            />

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="full-name">01 Full Name</FieldLabel>
                <Input
                  key={state.values?.fullName}
                  id="full-name"
                  name="fullName"
                  type="text"
                  placeholder="John Doe"
                  autoComplete="name"
                  defaultValue={state.values?.fullName}
                  aria-invalid={Boolean(state.errors?.fullName)}
                />
                {state.errors?.fullName &&
                  state.errors.fullName.map((message, index) => (
                    <FieldError key={index}>{message}</FieldError>
                  ))}
              </Field>

              <Field>
                <FieldLabel htmlFor="email">02 Work Email</FieldLabel>
                <Input
                  key={state.values?.email}
                  id="email"
                  name="email"
                  type="email"
                  placeholder="johndoe@yourbusiness.com"
                  autoComplete="email"
                  defaultValue={state.values?.email}
                  aria-invalid={Boolean(state.errors?.email)}
                />
                {state.errors?.email &&
                  state.errors.email.map((message, index) => (
                    <FieldError key={index}>{message}</FieldError>
                  ))}
              </Field>

              <Field>
                <FieldLabel htmlFor="password">03 Create a Password</FieldLabel>
                <PasswordInput
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  aria-invalid={Boolean(state.errors?.password)}
                />
                {state.errors?.password &&
                  state.errors.password.map((message, index) => (
                    <FieldError key={index}>{message}</FieldError>
                  ))}
              </Field>

              <Field>
                <FieldLabel htmlFor="confirm-password">
                  04 Re-type Your Password
                </FieldLabel>
                <PasswordInput
                  id="confirm-password"
                  name="confirmPassword"
                  placeholder="••••••••"
                  autoComplete="new-password"
                  aria-invalid={Boolean(state.errors?.confirmPassword)}
                />
                {state.errors?.confirmPassword &&
                  state.errors.confirmPassword.map((message, index) => (
                    <FieldError key={index}>{message}</FieldError>
                  ))}
              </Field>

              <Field orientation="horizontal">
                <Checkbox
                  id="terms"
                  name="termsAndConditions"
                  nativeButton
                  render={<button type="button" />}
                  aria-labelledby="terms-and-conditions-label"
                  aria-invalid={Boolean(state.errors?.termsAndConditions)}
                />

                <FieldContent>
                  <FieldLabel
                    id="terms-and-conditions-label"
                    htmlFor="terms"
                    className="w-full flex-wrap"
                  >
                    I agree to {`${appName}'s`}{" "}
                    <Link
                      href={termsOfServiceHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      href={privacyPolicyHref}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline"
                    >
                      Privacy Policy
                    </Link>
                  </FieldLabel>

                  {state.errors?.termsAndConditions &&
                    state.errors.termsAndConditions.map((message, index) => (
                      <FieldError key={index}>{message}</FieldError>
                    ))}
                </FieldContent>
              </Field>

              <span
                data-magnetic-button
                data-magnetic-strength="20"
                className="inline-flex"
              >
                <Button
                  type="submit"
                  size="5xl"
                  className="hover:[&_svg]:text-background active:[&_svg]:text-background w-full cursor-pointer justify-between text-lg! font-bold tracking-tight md:text-xl!"
                  disabled={isPending}
                  data-magnetic-content
                >
                  {isPending ? (
                    <>
                      Creating your account...
                      <Spinner className="text-primary-foreground size-5" />
                    </>
                  ) : (
                    <>
                      Create my account{" "}
                      <MoveRight className="text-primary-foreground size-5" />
                    </>
                  )}
                </Button>
              </span>

              <span className="font-utility text-foreground text-center text-xs tracking-tight uppercase md:text-sm">
                Free for 14 days · Cancel anytime · Support from real humans
              </span>
            </FieldGroup>
          </form>
        </FadeUpReveal>
      </div>

      <TextReveal className="mb-12 md:mb-32" revealOnScroll>
        <Link
          href={
            isPending
              ? "#"
              : `/auth/sign-up?step=2&type=${selectedBusinessType}&tier=${selectedPricingTier}`
          }
          aria-disabled={isPending}
          tabIndex={isPending ? -1 : undefined}
          className={cn(
            "text-foreground hover:text-foreground/80 focus-visible:text-foreground/80 inline-flex items-center gap-4 font-bold tracking-tight transition-colors duration-200 ease-out focus-visible:outline-none",
            isPending ? "pointer-events-none opacity-50" : "",
          )}
          onClick={(e) => {
            if (isPending) e.preventDefault();
          }}
        >
          <MoveLeft />
          Back to Step 2
        </Link>
      </TextReveal>
    </>
  );
}
