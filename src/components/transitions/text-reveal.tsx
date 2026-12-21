"use client";

import { useRef, type ComponentProps } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

import { useRevealBaseDelay } from "./page-transition-context";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type TextRevealProps = ComponentProps<"span"> & {
  duration?: number;
  delay?: number;
  revealOnScroll?: boolean;
  y?: number;
};

export function TextReveal({
  children,
  className,
  duration = 0.8,
  delay = 0,
  revealOnScroll = false,
  y = 32,
  ...props
}: TextRevealProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  const baseDelay = useRevealBaseDelay();

  const animationDelay = revealOnScroll ? delay : baseDelay + delay;

  useGSAP(
    () => {
      const element = textRef.current;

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
      scope: textRef,
      dependencies: [animationDelay, duration, revealOnScroll, y],
      revertOnUpdate: true,
    },
  );

  return (
    <span ref={textRef} className={cn("inline-block", className)} {...props}>
      {children}
    </span>
  );
}
