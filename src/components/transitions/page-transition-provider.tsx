"use client";

import { type ReactNode, useRef, useState } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TransitionRouter } from "next-transition-router";

import { ClockReveal } from "./clock-reveal";
import { REDUCED_MOTION_QUERY, prefersReducedMotion } from "./reduced-motion";

type PageTransitionProviderProps = {
  children: ReactNode;
};

const TRANSITION_DURATION = 0.5;
const INTRO_DURATION = 1.5;

export function PageTransitionProvider({
  children,
}: PageTransitionProviderProps) {
  const overlay = useRef<HTMLDivElement>(null);

  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useGSAP(
    () => {
      if (!isInitialLoad) return;

      const element = overlay.current;

      if (!element) return;

      const mm = gsap.matchMedia();

      mm.add(REDUCED_MOTION_QUERY, () => {
        setIsInitialLoad(false);
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          onComplete: () => {
            setIsInitialLoad(false);
            gsap.set(element, { autoAlpha: 0 });
          },
        });

        timeline.to(element, {
          yPercent: -100,
          duration: 0.8,
          delay: INTRO_DURATION,
          ease: "power3.inOut",
        });
      });

      return () => mm.revert();
    },
    { dependencies: [isInitialLoad] },
  );

  return (
    <TransitionRouter
      auto
      leave={(next) => {
        const element = overlay.current;

        if (!element || prefersReducedMotion()) {
          next();
          return;
        }

        setIsTransitioning(true);
        gsap.set(element, { autoAlpha: 1 });

        const animation = gsap.to(element, {
          yPercent: 0,
          duration: TRANSITION_DURATION,
          ease: "power3.inOut",
          onComplete: next,
        });

        return () => animation.kill();
      }}
      enter={(next) => {
        const element = overlay.current;

        if (!element || prefersReducedMotion()) {
          next();
          return;
        }

        const animation = gsap.to(element, {
          yPercent: -100,
          duration: TRANSITION_DURATION,
          ease: "power3.inOut",
          onComplete: () => {
            gsap.set(element, { autoAlpha: 0 });
            setIsTransitioning(false);
            next();
          },
        });

        return () => animation.kill();
      }}
    >
      {children}

      <div
        ref={overlay}
        className="bg-foreground page-transition-overlay pointer-events-none fixed inset-0 z-9999 w-screen motion-reduce:hidden"
      >
        {(isInitialLoad || isTransitioning) && (
          <div className="flex h-full flex-col items-center justify-center">
            {isInitialLoad ? (
              <>
                <ClockReveal
                  time="06:45"
                  duration={INTRO_DURATION}
                  revealOnScroll={false}
                  className="font-utility text-accent text-7xl tracking-tight md:text-9xl"
                />

                <span className="font-utility text-background text-sm tracking-tight uppercase md:text-base">
                  Opening the till
                </span>
              </>
            ) : (
              <p
                role="status"
                className="animate-pulse-horizontal from-background via-primary to-background font-accent bg-linear-to-r bg-size-[200%_100%] bg-clip-text p-4 text-3xl tracking-tight text-transparent md:text-6xl"
              >
                Loading…
              </p>
            )}
          </div>
        )}
      </div>
    </TransitionRouter>
  );
}
