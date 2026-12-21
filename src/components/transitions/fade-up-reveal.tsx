"use client";

import { useRef, type ComponentProps } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { useRevealBaseDelay } from "./page-transition-context";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FadeUpRevealProps = ComponentProps<"div"> & {
  duration?: number;
  delay?: number;
  enabled?: boolean;
  revealOnScroll?: boolean;
  y?: number;
};

export function FadeUpReveal({
  children,
  className,
  duration = 0.8,
  delay = 0,
  enabled = true,
  revealOnScroll = false,
  y = 32,
  ...props
}: FadeUpRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const baseDelay = useRevealBaseDelay();

  const animationDelay = revealOnScroll ? delay : baseDelay + delay;

  useGSAP(
    () => {
      if (!enabled) return;

      const element = containerRef.current;

      if (!element) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(element, {
          autoAlpha: 0,
          y,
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
        });
      });

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [animationDelay, duration, enabled, revealOnScroll, y],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={className} {...props}>
      {children}
    </div>
  );
}
