"use client";

import { useRef, type ComponentProps } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

import { useRevealBaseDelay } from "./page-transition-context";

gsap.registerPlugin(useGSAP);

type TextHighlightRevealProps = ComponentProps<"span"> & {
  highlightClassName?: string;
  textClassName?: string;
  delay?: number;
  highlightDuration?: number;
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
  textDuration = 0.6,
  y = 12,
  ...props
}: TextHighlightRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const highlightRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const baseDelay = useRevealBaseDelay();

  const animationDelay = baseDelay + delay;

  useGSAP(
    () => {
      const highlight = highlightRef.current;
      const text = textRef.current;

      if (!highlight || !text) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          delay: animationDelay,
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
      dependencies: [animationDelay, highlightDuration, textDuration, y],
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
