"use client";

import { useRef, type ComponentProps } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

import { useRevealBaseDelay } from "./page-transition-context";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type TextHighlightRevealProps = ComponentProps<"span"> & {
  highlightClassName?: string;
  textClassName?: string;
  delay?: number;
  highlightDuration?: number;
  revealOnScroll?: boolean;
  textDuration?: number;
  y?: number;
};

export function TextHighlightReveal({
  children,
  className,
  highlightClassName,
  textClassName,
  delay = 0,
  highlightDuration = 0.6,
  revealOnScroll = false,
  textDuration = 0.6,
  y = 12,
  ...props
}: TextHighlightRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const baseDelay = useRevealBaseDelay();

  const animationDelay = revealOnScroll ? delay : baseDelay + delay;

  useGSAP(
    () => {
      const container = containerRef.current;
      const highlight = highlightRef.current;
      const text = textRef.current;

      if (!container || !highlight || !text) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          delay: animationDelay,
          scrollTrigger: revealOnScroll
            ? {
                trigger: container,
                start: "top 85%",
                once: true,
              }
            : undefined,
        });

        timeline
          .fromTo(
            highlight,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: highlightDuration,
              ease: "power2.inOut",
            },
          )
          .fromTo(
            text,
            {
              autoAlpha: 0,
              y,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration: textDuration,
              ease: "power3.out",
            },
          );
      });

      return () => mm.revert();
    },
    {
      scope: containerRef,
      dependencies: [
        animationDelay,
        highlightDuration,
        revealOnScroll,
        textDuration,
        y,
      ],
      revertOnUpdate: true,
    },
  );

  return (
    <span
      ref={containerRef}
      className={cn("relative inline-block", className)}
      {...props}
    >
      <span
        ref={highlightRef}
        aria-hidden="true"
        className={cn("absolute inset-0 z-0 origin-left", highlightClassName)}
      />

      <span
        ref={textRef}
        className={cn("relative z-10 inline-block", textClassName)}
      >
        {children}
      </span>
    </span>
  );
}
