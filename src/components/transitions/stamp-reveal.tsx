"use client";

import { useRef, type ComponentProps } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

import { useRevealBaseDelay } from "./page-transition-context";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type StampRevealProps = ComponentProps<"div"> & {
  delay?: number;
  duration?: number;
  revealOnScroll?: boolean;
};

export function StampReveal({
  children,
  className,
  delay = 0,
  duration = 0.5,
  revealOnScroll = false,
  ...props
}: StampRevealProps) {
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
            autoAlpha: 0,
            scale: 1.6,
            rotation: -15,
            y: -8,
          },
          {
            autoAlpha: 1,
            scale: 1,
            rotation: 0,
            y: 0,
            duration,
            delay: animationDelay,
            ease: "power3.out",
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
      className={cn("inline-block", className)}
      {...props}
    >
      {children}
    </div>
  );
}
