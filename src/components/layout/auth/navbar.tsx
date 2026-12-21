import { type ComponentProps } from "react";
import Link from "next/link";

import { type VariantProps } from "class-variance-authority";

import { FadeUpReveal } from "@/components/transitions/fade-up-reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { Logo } from "../../brand/logo";

type NavbarProps = Omit<ComponentProps<"header">, "children"> & {
  cta?: {
    href: string;
    label: string;
    prompt: string;
    variant?: VariantProps<typeof buttonVariants>["variant"];
    className?: string;
    promptClassName?: string;
  };
  logo?: {
    className?: string;
    linkClassName?: string;
  };
};

export function AuthNavbar({ className, cta, logo, ...props }: NavbarProps) {
  const { className: logoClassName, linkClassName: logoLinkClassName } =
    logo ?? {};

  return (
    <header className={className} {...props}>
      <FadeUpReveal>
        <nav
          aria-label="Main navigation"
          className="flex flex-col items-start justify-between gap-4 px-5 pt-6 pb-6 md:flex-row md:items-center md:gap-8 md:px-32 md:pt-16 md:pb-8"
        >
          <Link
            href="/"
            className={cn(
              "focus-visible:outline-2 focus-visible:outline-offset-4",
              logoLinkClassName,
            )}
          >
            <Logo
              className={cn(
                "transition-[color] duration-200 ease-out",
                logoClassName,
              )}
            />
          </Link>

          {cta && (
            <p
              className={cn(
                "ms-auto text-sm font-medium tracking-tight",
                cta.promptClassName,
              )}
            >
              {cta.prompt}
              <span
                data-magnetic-button
                data-magnetic-strength="20"
                className="inline-flex"
              >
                <Link
                  href={cta.href}
                  className={cn(
                    buttonVariants({
                      variant: cta.variant ?? "default",
                    }),
                    "focus-visible:ring-foreground ms-4 h-10 gap-1.5 px-4 font-semibold md:ms-8 md:h-12 md:gap-2 md:px-5",
                    cta.className,
                  )}
                  data-magnetic-content
                >
                  {cta.label}
                </Link>
              </span>
            </p>
          )}
        </nav>
      </FadeUpReveal>
    </header>
  );
}
