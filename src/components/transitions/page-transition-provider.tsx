"use client";

import { type ReactNode, useRef, useState } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { TransitionRouter } from "next-transition-router";

type PageTransitionProviderProps = {
  children: ReactNode;
};

const TRANSITION_DURATION = 0.5;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

export function PageTransitionProvider({
  children,
}: PageTransitionProviderProps) {
  const overlay = useRef<HTMLDivElement>(null);
  const timer = useRef<HTMLParagraphElement>(null);

  const [isInitialLoad, setIsInitialLoad] = useState(true);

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
        const clockElement = timer.current;

        if (!clockElement) return;

        const clock = { minutes: 0 };
        let lastLabel = "";

        const tl = gsap.timeline({
          onComplete: () => {
            setIsInitialLoad(false);
            gsap.set(element, { autoAlpha: 0 });
          },
        });

        tl.to(clock, {
          minutes: 45,
          duration: 1.5,
          ease: "power4.inOut",
          onUpdate: () => {
            const label = `06:${String(Math.round(clock.minutes)).padStart(2, "0")}`;

            if (label === lastLabel) return;

            lastLabel = label;
            clockElement.textContent = label;
          },
        }).to(element, {
          yPercent: -100,
          duration: 0.8,
          ease: "power3.inOut",
        });
      });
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
            next();
          },
        });

        return () => animation.kill();
      }}
    >
      {children}

      <div
        ref={overlay}
        className="bg-foreground page-transition-overlay pointer-events-none fixed inset-0 z-9999 motion-reduce:hidden"
      >
        {isInitialLoad && (
          <div className="flex h-full flex-col items-center justify-center">
            <p
              ref={timer}
              className="font-utility text-accent text-7xl tracking-tight md:text-9xl"
            >
              06:00
            </p>

            <span className="font-utility text-background text-sm tracking-tight uppercase md:text-base">
              Opening the till
            </span>
          </div>
        )}
      </div>
    </TransitionRouter>
  );
}
