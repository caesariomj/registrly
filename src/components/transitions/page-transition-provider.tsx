"use client";

import { useRef, useState, type ReactNode } from "react";

import gsap from "gsap";
import { TransitionRouter } from "next-transition-router";
import { useGSAP } from "@gsap/react";

import { ClockReveal } from "./clock-reveal";
import { PageTransitionContext } from "./page-transition-context";
import { prefersReducedMotion, REDUCED_MOTION_QUERY } from "./reduced-motion";
import {
  INTRO_HOLD_DURATION,
  INTRO_SLIDE_DURATION,
  TRANSITION_DURATION,
} from "./timings";

type PageTransitionProviderProps = {
  children: ReactNode;
};

export function PageTransitionProvider({
  children,
}: PageTransitionProviderProps) {
  const overlay = useRef<HTMLDivElement>(null);

  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useGSAP(() => {
    const element = overlay.current;

    if (!element) return;

    const mm = gsap.matchMedia();

    mm.add(REDUCED_MOTION_QUERY, () => {
      setIsInitialLoad(false);
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          onComplete: () => {
            setIsInitialLoad(false);
            gsap.set(element, { autoAlpha: 0 });
          },
        })
        .to(element, {
          yPercent: -100,
          duration: INTRO_SLIDE_DURATION,
          delay: INTRO_HOLD_DURATION,
          ease: "power3.inOut",
        });
    });

    return () => mm.revert();
  });

  return (
    <PageTransitionContext.Provider value={{ isInitialLoad }}>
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

          return () => {
            animation.kill();
          };
        }}
      >
        {children}

        <div
          ref={overlay}
          className="bg-foreground page-transition-overlay pointer-events-none fixed inset-0 z-9999 w-screen motion-reduce:hidden"
        >
          <PageTransitionContext.Provider
            value={{ isInitialLoad, baseDelayOverride: 0 }}
          >
            {(isInitialLoad || isTransitioning) && (
              <div className="flex h-full flex-col items-center justify-center">
                {isInitialLoad ? (
                  <>
                    <ClockReveal
                      time="06:45"
                      duration={INTRO_HOLD_DURATION}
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
          </PageTransitionContext.Provider>
        </div>
      </TransitionRouter>
    </PageTransitionContext.Provider>
  );
}
