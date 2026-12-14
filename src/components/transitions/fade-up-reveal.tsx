"use client";

import { useRef, type ComponentProps } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

import { useRevealBaseDelay } from "./page-transition-context";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type FadeUpRevealProps = ComponentProps<"div"> & {
  duration?: number;
  delay?: number;
  revealOnScroll?: boolean;
  y?: number;
};

export function FadeUpReveal({
  children,
  className,
  duration = 0.8,
  delay = 0,
  revealOnScroll = false,
  y = 32,
  ...props
}: FadeUpRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const baseDelay = useRevealBaseDelay();

  const animationDelay = revealOnScroll ? delay : baseDelay + delay;

  useGSAP(
    () => {
      const element = containerRef.current;

      if (!element) return;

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
    },
    {
      scope: containerRef,
      dependencies: [animationDelay, duration, revealOnScroll, y],
      revertOnUpdate: true,
    },
  );

  return (
    <div ref={containerRef} className={cn(className)} {...props}>
      {children}
    </div>
  );
}
