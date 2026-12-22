import type { Metadata } from "next";
import Link from "next/link";

import { Check } from "lucide-react";

import { AuthFooter } from "@/components/layout/auth/footer";
import { AuthNavbar } from "@/components/layout/auth/navbar";
import { Receipt } from "@/components/receipt";
import { FadeUpReveal } from "@/components/transitions/fade-up-reveal";
import { ReceiptReveal } from "@/components/transitions/receipt-reveal";
import { TextHighlightReveal } from "@/components/transitions/text-highlight-reveal";
import { Separator } from "@/components/ui/separator";
import { GoogleSignInButton } from "@/features/auth/components/google-sign-in-button";
import { SignInForm } from "@/features/auth/sign-in/components/sign-in-form";
import { appName } from "@/lib/app";

export const metadata: Metadata = {
  title: "Sign In",
  description:
    "Sign in to your Registrly account to manage your store and keep your business running smoothly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignInPage() {
  return (
    <>
      <AuthNavbar
        className="bg-foreground"
        cta={{
          href: "/auth/sign-up",
          label: "Start Free",
          prompt: `New here?`,
          variant: "outline-inverse",
          promptClassName: "text-background",
        }}
        logo={{
          className: "text-background [&_svg]:text-primary",
          linkClassName: "text-background",
        }}
      />

      <main>
        <section className="bg-foreground space-y-8 px-8 py-12 md:space-y-16 md:px-32 md:py-16">
          <FadeUpReveal className="mb-10 flex flex-col justify-start gap-8 md:flex-row md:justify-between">
            <h1
              id="sign-in-heading"
              className="tracking-tightest text-background w-full max-w-full text-6xl leading-[0.95] font-extrabold md:max-w-1/2 md:text-9xl"
            >
              <span className="block">Welcome</span>

              <span className="ps-[44vw] md:ps-[16vw]">
                <TextHighlightReveal
                  highlightClassName="bg-accent"
                  textClassName="text-foreground font-accent font-normal tracking-tighter"
                  delay={0.5}
                >
                  back.
                </TextHighlightReveal>
              </span>
            </h1>

            <p className="text-background w-full max-w-full text-base font-medium tracking-tighter md:max-w-1/2 md:text-lg">
              Your till&apos;s right where you left it.
            </p>
          </FadeUpReveal>

          <div className="flex flex-col-reverse justify-between gap-16 md:flex-row md:gap-8">
            <ReceiptReveal
              className="h-fit w-72 max-w-full pt-4 pl-0 md:max-w-1/2"
              delay={1.5}
            >
              <Receipt
                aria-hidden="true"
                className="w-full"
                slotColor="bg-primary"
              >
                <p className="font-utility text-foreground mb-1 text-center text-sm font-medium tracking-tight uppercase">
                  Open 06:45
                </p>

                <p className="font-utility text-foreground text-center text-xs tracking-tight uppercase">
                  {appName} · Ready
                </p>

                <Separator className="border-t-foreground my-2 h-0 border-t border-dashed bg-transparent" />

                <ul className="mb-4">
                  <li className="flex flex-row items-center justify-between gap-4">
                    <p className="font-utility text-foreground flex items-center justify-between text-sm tracking-tight uppercase">
                      Float counted
                    </p>
                    <Check className="size-4" />
                  </li>

                  <li className="flex flex-row items-center justify-between gap-4">
                    <p className="font-utility text-foreground flex items-center justify-between text-sm tracking-tight uppercase">
                      Reader awake
                    </p>
                    <Check className="size-4" />
                  </li>

                  <li className="flex flex-row items-center justify-between gap-4">
                    <p className="font-utility text-foreground flex items-center justify-between text-sm tracking-tight uppercase">
                      Menu synced
                    </p>
                    <Check className="size-4" />
                  </li>
                </ul>

                <p className="font-utility text-foreground mb-2 text-center text-xs tracking-tight uppercase">
                  Ready when you are.
                </p>
              </Receipt>
            </ReceiptReveal>

            <FadeUpReveal
              className="w-full max-w-full md:max-w-1/2"
              delay={1.5}
            >
              <span
                data-magnetic-button
                data-magnetic-strength="20"
                className="flex"
              >
                <GoogleSignInButton
                  variant="outline-inverse"
                  data-magnetic-content
                />
              </span>

              <div className="my-4 flex flex-row items-center gap-x-4 md:my-8">
                <div className="border-background w-full border-t border-dashed"></div>
                <span className="font-utility text-background flex-1 flex-nowrap text-sm tracking-tight text-nowrap uppercase">
                  Or with email
                </span>
                <div className="border-background w-full border-t border-dashed"></div>
              </div>

              <SignInForm className="mb-4 w-full" />

              <p className="text-background mb-4 text-center text-sm font-medium tracking-tight md:text-base">
                New to Registrly?{" "}
                <Link
                  href="/auth/sign-up"
                  className="text-accent font-semibold underline"
                >
                  Start your free trial
                </Link>
              </p>

              <span className="font-utility text-background block text-center text-xs tracking-tight uppercase md:text-sm">
                Support from real humans
              </span>
            </FadeUpReveal>
          </div>
        </section>

        <AuthFooter
          className="bg-background"
          textColor="text-foreground"
          zigzagColor="bg-foreground"
        />
      </main>
    </>
  );
}
