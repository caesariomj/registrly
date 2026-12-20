"use client";

import { useRef, type ComponentProps } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

import { useRevealBaseDelay } from "./page-transition-context";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ReceiptRevealProps = ComponentProps<"div"> & {
  duration?: number;
  delay?: number;
  revealOnScroll?: boolean;
};

export function ReceiptReveal({
  children,
  className,
  duration = 2,
  delay = 0,
  revealOnScroll = false,
  ...props
}: ReceiptRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const baseDelay = useRevealBaseDelay();

  const animationDelay = revealOnScroll ? delay : baseDelay + delay;

  useGSAP(
    () => {
      const element = containerRef.current;

      if (!element) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          element,
          {
            clipPath: "inset(0 0 100% 0)",
          },
          {
            clipPath: "inset(0 0 0% 0)",
            duration,
            delay: animationDelay,
            ease: "none",
            clearProps: "clipPath",
            scrollTrigger: revealOnScroll
              ? {
                  trigger: element,
                  start: "top 85%",
                  once: true,
                }
              : undefined,
          },
        );
      });

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [animationDelay, duration, revealOnScroll],
      revertOnUpdate: true,
    },
  );

  return (
    <div
      ref={containerRef}
      className={cn("relative inline-block pb-4 pl-9", className)}
      {...props}
    >
      {children}
    </div>
  );
}
